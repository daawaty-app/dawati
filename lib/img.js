export function dataResponse(d, headers = {}) {
  const m = /^data:(image\/[a-z+]+);base64,(.+)$/.exec(d || '');
  if (!m) return null;
  return new Response(Buffer.from(m[2], 'base64'), { headers: { 'Content-Type': m[1], 'Content-Security-Policy': "default-src 'none'; style-src 'unsafe-inline'", 'Cache-Control': 'public, max-age=300', ...headers } });
}
