import { getCache } from '@vercel/functions';

// Route both halves of a room's handshake to the same regional cache. Match inputs
// travel directly over WebRTC. This endpoint only sees two sealed descriptions.
export const preferredRegion = 'iad1';
// Long enough to read a room code out or send its link.
const ttl = 600;
const limit = 16_384;
const cache = getCache({ namespace: 'slopbender-v1' });

function reply(status: number, value = '') {
  return new Response(value, {
    status,
    headers: { 'Cache-Control': 'private, no-store', 'Content-Type': 'text/plain' },
  });
}

export async function POST(request: Request) {
  const origin = request.headers.get('origin');
  if (!origin || !URL.canParse(origin) || new URL(origin).host !== request.headers.get('host') ||
      request.headers.get('sec-fetch-site') !== 'same-origin' ||
      request.headers.get('content-type') !== 'application/json') return reply(403);
  const size = Number(request.headers.get('content-length'));
  if (!Number.isInteger(size) || size < 1 || size > limit) return reply(413);
  const data = await request.json().catch(() => null);
  if (!data || typeof data.id !== 'string' || !/^[a-f0-9]{32}$/.test(data.id) ||
      (data.slot !== 'offer' && data.slot !== 'answer')) return reply(400);

  const key = data.id + '/' + data.slot;
  const entry = await cache.get(key) as { value: string; until: number } | null;
  const fresh = entry && entry.until > Date.now();
  if (data.value === undefined) return reply(200, fresh ? entry.value : '');
  // The host left or the match began, so the code stops working at once.
  if (data.value === '' && data.slot === 'offer') {
    await Promise.all([cache.delete(key), cache.delete(data.id + '/answer')]);
    return reply(200);
  }
  if (typeof data.value !== 'string' || !/^[A-Za-z0-9+/]{80,16000}={0,2}$/.test(data.value)) {
    return reply(400);
  }
  if (fresh) return reply(409);
  if (data.slot === 'answer' && !(await cache.get(data.id + '/offer'))) return reply(410);
  await cache.set(key, { value: data.value, until: Date.now() + ttl * 1000 }, { ttl });
  return reply(201);
}
