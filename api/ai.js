// Vercel serverless function: forwards Gemini requests using a server-side key,
// so the key never ships to the browser. Set GEMINI_API_KEY in Vercel -> Settings -> Environment Variables.
const REDIS_URL = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
const REDIS_TOKEN = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;
const PER_HOUR = 40;           // AI requests per IP per hour (raise or lower as you like)
const fail = (res, code, message) => res.status(code).json({ error: { message } });

const redis = async cmd => {
  const r = await fetch(REDIS_URL, { method: 'POST', headers: { Authorization: `Bearer ${REDIS_TOKEN}` }, body: JSON.stringify(cmd) });
  return (await r.json()).result;
};

module.exports = async (req, res) => {
  if (req.method !== 'POST') return fail(res, 405, 'POST only');
  const key = process.env.GEMINI_API_KEY;
  if (!key) return fail(res, 500, 'Built-in AI is not configured');
  const { model, body } = req.body || {};
  if (typeof model !== 'string' || !/^(gemini|gemma)-[\w.-]+$/.test(model) || !body || JSON.stringify(body).length > 100000) return fail(res, 400, 'Bad request');

  if (REDIS_URL && REDIS_TOKEN) {
    try {
      const ip = String(req.headers['x-forwarded-for'] || 'x').split(',')[0].trim(), k = `ai:${ip}`;
      const n = await redis(['INCR', k]);
      if (n === 1) await redis(['EXPIRE', k, 3600]);
      if (n > PER_HOUR) return fail(res, 429, 'Daily AI limit reached for now, try again later or use your own key');
    } catch {}   // if the limiter is down, still serve the request
  }

  const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
    method: 'POST', headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key }, body: JSON.stringify(body)
  }).catch(() => null);
  if (!r) return fail(res, 502, 'AI service unreachable');
  const text = await r.text();
  res.status(r.status).setHeader('Content-Type', 'application/json').send(text);
};
