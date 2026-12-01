// Vercel serverless function: stores a packed Studity share code and hands back a short id.
//   POST /api/share        body = "SFM1.xxxx" (text/plain)  ->  { id }
//   GET  /api/share?id=ID                                     ->  the stored code (text/plain)
// Storage: Upstash Redis (Vercel Marketplace). Values are split into chunks because
// Upstash's free tier caps a single request at ~1 MB.
const crypto = require('crypto');

const URL_ = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
const TOKEN = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;
const TTL = 7 * 24 * 3600;        // shares disappear after 7 days
const MAX = 4_000_000;            // Vercel's request body limit is 4.5 MB
const CHUNK = 700_000;            // stay well under Upstash's 1 MB request cap
const PER_HOUR = 30;              // uploads per IP per hour

const redis = async cmd => {
  const r = await fetch(URL_, { method: 'POST', headers: { Authorization: `Bearer ${TOKEN}` }, body: JSON.stringify(cmd) });
  const d = await r.json();
  if (!r.ok || d.error) throw new Error(d.error || `redis ${r.status}`);
  return d.result;
};

module.exports = async (req, res) => {
  if (!URL_ || !TOKEN) return res.status(500).send('Storage is not configured');
  try {
    if (req.method === 'POST') {
      const ip = String(req.headers['x-forwarded-for'] || 'x').split(',')[0].trim();
      const rk = `rl:${ip}`;
      const n = await redis(['INCR', rk]);
      if (n === 1) await redis(['EXPIRE', rk, 3600]);
      if (n > PER_HOUR) return res.status(429).send('Too many shares');

      const body = typeof req.body === 'string' ? req.body : Buffer.isBuffer(req.body) ? req.body.toString('utf8') : '';
      if (body.length > MAX) return res.status(413).send('Too large');
      if (!/^SFM[01]\.[\w-]+$/.test(body)) return res.status(400).send('Not a Studity code');

      const id = crypto.randomBytes(9).toString('base64url');   // 12 unguessable chars
      const parts = [];
      for (let i = 0; i < body.length; i += CHUNK) parts.push(body.slice(i, i + CHUNK));
      await Promise.all(parts.map((p, i) => redis(['SET', `s:${id}:${i}`, p, 'EX', TTL])));
      await redis(['SET', `s:${id}`, String(parts.length), 'EX', TTL]);   // written last = upload complete
      return res.status(200).json({ id });
    }

    if (req.method === 'GET') {
      const id = String(req.query.id || '');
      if (!/^[\w-]{8,32}$/.test(id)) return res.status(400).send('Bad id');
      const count = Number(await redis(['GET', `s:${id}`]));
      if (!count) return res.status(404).send('Expired or not found');
      const parts = await Promise.all([...Array(count)].map((_, i) => redis(['GET', `s:${id}:${i}`])));
      if (parts.some(p => p == null)) return res.status(404).send('Expired or not found');
      res.setHeader('Content-Type', 'text/plain; charset=utf-8');
      res.setHeader('Cache-Control', 'public, max-age=3600');
      return res.status(200).send(parts.join(''));
    }

    res.setHeader('Allow', 'GET, POST');
    return res.status(405).end();
  } catch (e) {
    return res.status(500).send('Share server error');
  }
};
