// Tadit app host. Files are served exactly as named (send.html stays send.html); only "/" needs help to reach index.html.
export default {
  async fetch(req, env) {
    const u = new URL(req.url);
    if (u.pathname === '/') u.pathname = '/index.html';
    const r = await env.ASSETS.fetch(new Request(u.toString(), req));
    const h = new Headers(r.headers);
    h.set('X-Frame-Options', 'DENY'); h.set('X-Content-Type-Options', 'nosniff'); h.set('Referrer-Policy', 'no-referrer');
    return new Response(r.body, { status: r.status, statusText: r.statusText, headers: h });
  },
};
