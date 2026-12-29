/*
 * Cloudflare Worker: GitHub OAuth code exchange for the portfolio admin page.
 *
 * Required environment variables (Worker -> Settings -> Variables and Secrets):
 *   GITHUB_CLIENT_ID      - OAuth App client ID
 *   GITHUB_CLIENT_SECRET  - OAuth App client secret (Secret)
 */
const ALLOWED_ORIGINS = new Set([
  'https://ahmadyamen-radwan.github.io'
]);
const REDIRECT_URI = 'https://ahmadyamen-radwan.github.io/AhmadYRadwanPortfolio/panel-e10f89e0/oauth-callback.html';

function corsHeaders(origin) {
  if (!ALLOWED_ORIGINS.has(origin)) return { 'Vary': 'Origin' };
  return {
    'Access-Control-Allow-Origin': origin,
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Max-Age': '86400',
    'Vary': 'Origin'
  };
}

function json(body, status, origin) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...corsHeaders(origin) }
  });
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin') || '';
    const url = new URL(request.url);

    if (request.method === 'OPTIONS') {
      if (!ALLOWED_ORIGINS.has(origin)) return new Response(null, { status: 403 });
      return new Response(null, { status: 204, headers: corsHeaders(origin) });
    }

    if (url.pathname !== '/exchange') return json({ error: 'not_found' }, 404, origin);
    if (request.method !== 'POST') return json({ error: 'method_not_allowed' }, 405, origin);
    if (!ALLOWED_ORIGINS.has(origin)) return json({ error: 'forbidden_origin' }, 403, origin);

    let body;
    try { body = await request.json(); } catch (error) { return json({ error: 'bad_json' }, 400, origin); }
    const code = body && typeof body.code === 'string' ? body.code : '';
    const verifier = body && typeof body.code_verifier === 'string' ? body.code_verifier : '';
    const redirect = body && typeof body.redirect_uri === 'string' ? body.redirect_uri : '';
    if (!code) return json({ error: 'missing_code' }, 400, origin);
    if (redirect !== REDIRECT_URI) return json({ error: 'bad_redirect_uri' }, 400, origin);
    if (!env.GITHUB_CLIENT_ID || !env.GITHUB_CLIENT_SECRET) return json({ error: 'worker_not_configured' }, 500, origin);

    const params = new URLSearchParams({
      client_id: env.GITHUB_CLIENT_ID,
      client_secret: env.GITHUB_CLIENT_SECRET,
      code,
      redirect_uri: REDIRECT_URI,
      code_verifier: verifier
    });
    const upstream = await fetch('https://github.com/login/oauth/access_token', {
      method: 'POST',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/x-www-form-urlencoded',
        'User-Agent': 'portfolio-admin-oauth-worker'
      },
      body: params.toString()
    });
    let data = null;
    try { data = await upstream.json(); } catch (error) { data = null; }
    if (!data) return json({ error: 'upstream_error' }, 502, origin);
    if (data.error) return json({ error: data.error, error_description: data.error_description || '' }, 400, origin);
    if (!data.access_token) return json({ error: 'no_token' }, 502, origin);
    return json({ access_token: data.access_token, scope: data.scope || '', token_type: data.token_type || 'bearer' }, 200, origin);
  }
};
