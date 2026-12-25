import crypto from 'node:crypto';

function sanitizeRedirectPath(path) {
  if (!path || typeof path !== 'string') return '/dashboard';
  const trimmed = path.trim();
  if (
    !trimmed.startsWith('/') ||
    trimmed.startsWith('//') ||
    trimmed.startsWith('/\\') ||
    trimmed.includes('\\')
  ) {
    return '/dashboard';
  }
  return trimmed;
}

function resolveOrigin(req) {
  const rawHost = req.headers?.['x-forwarded-host'] || req.headers?.host || '';
  const host = typeof rawHost === 'string' ? rawHost.split(',')[0].trim() : '';
  const rawProto = req.headers?.['x-forwarded-proto'];
  const proto = rawProto === 'http' ? 'http' : 'https';
  if (host && /^[a-zA-Z0-9.-]+(?::[0-9]{1,5})?$/.test(host)) {
    return { origin: `${proto}://${host}`, isHttps: proto === 'https' };
  }
  return { origin: 'https://mockfolder.com', isHttps: true };
}

function parseCookies(header) {
  const out = {};
  if (!header || typeof header !== 'string') return out;
  for (const part of header.split(';')) {
    const idx = part.indexOf('=');
    if (idx > 0) {
      out[part.slice(0, idx).trim()] = part.slice(idx + 1).trim();
    }
  }
  return out;
}

function timingSafeEquals(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string') return false;
  const bufA = Buffer.from(a, 'utf8');
  const bufB = Buffer.from(b, 'utf8');
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

export async function handleGoogleAuthStart(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const clientId = (process.env.GOOGLE_CLIENT_ID || '').trim();
  const clientSecret = (process.env.GOOGLE_CLIENT_SECRET || '').trim();
  const enabled = Boolean(clientId && clientSecret);

  if (req.query?.mode === 'check') {
    res.setHeader('Cache-Control', 'no-store');
    return res.status(200).json({ enabled });
  }

  const redirectTo = sanitizeRedirectPath(
    typeof req.query?.redirectTo === 'string' ? req.query.redirectTo : '/dashboard'
  );

  if (!enabled) {
    return res.redirect(302, '/login?oauth_error=google_not_configured');
  }

  const { origin, isHttps } = resolveOrigin(req);
  const state = crypto.randomBytes(24).toString('hex');
  const rawNonce = crypto.randomBytes(16).toString('hex');
  const hashedNonce = crypto.createHash('sha256').update(rawNonce).digest('hex');

  const cookiePayload = Buffer.from(
    JSON.stringify({ state, rawNonce, redirectTo }),
    'utf8'
  ).toString('base64url');

  const cookieAttrs = [
    `mf_google_oauth=${cookiePayload}`,
    'HttpOnly',
    'Path=/api/auth/google-callback',
    'SameSite=Lax',
    'Max-Age=600',
  ];
  if (isHttps) cookieAttrs.push('Secure');

  res.setHeader('Set-Cookie', cookieAttrs.join('; '));
  res.setHeader('Cache-Control', 'no-store');

  const googleUrl = new URL('https://accounts.google.com/o/oauth2/v2/auth');
  googleUrl.searchParams.set('client_id', clientId);
  googleUrl.searchParams.set('redirect_uri', `${origin}/api/auth/google-callback`);
  googleUrl.searchParams.set('response_type', 'code');
  googleUrl.searchParams.set('scope', 'openid email profile');
  googleUrl.searchParams.set('state', state);
  googleUrl.searchParams.set('nonce', hashedNonce);
  googleUrl.searchParams.set('prompt', 'select_account');

  return res.redirect(302, googleUrl.toString());
}

export async function handleGoogleAuthCallback(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { origin, isHttps } = resolveOrigin(req);
  const clearCookie = [
    'mf_google_oauth=',
    'HttpOnly',
    'Path=/api/auth/google-callback',
    'SameSite=Lax',
    'Max-Age=0',
    ...(isHttps ? ['Secure'] : []),
  ].join('; ');
  res.setHeader('Set-Cookie', clearCookie);
  res.setHeader('Cache-Control', 'no-store');

  if (req.query?.error) {
    return res.redirect(302, `/login?oauth_error=${encodeURIComponent(String(req.query.error))}`);
  }

  const code = typeof req.query?.code === 'string' ? req.query.code : '';
  const returnedState = typeof req.query?.state === 'string' ? req.query.state : '';
  if (!code || !returnedState) {
    return res.redirect(302, '/login?oauth_error=missing_code');
  }

  const cookies = parseCookies(req.headers?.cookie);
  const rawCookie = cookies.mf_google_oauth;
  if (!rawCookie) {
    return res.redirect(302, '/login?oauth_error=missing_state_cookie');
  }

  let parsedState;
  try {
    parsedState = JSON.parse(Buffer.from(rawCookie, 'base64url').toString('utf8'));
  } catch {
    return res.redirect(302, '/login?oauth_error=invalid_state_cookie');
  }

  if (!timingSafeEquals(returnedState, parsedState?.state)) {
    return res.redirect(302, '/login?oauth_error=state_mismatch');
  }

  const clientId = (process.env.GOOGLE_CLIENT_ID || '').trim();
  const clientSecret = (process.env.GOOGLE_CLIENT_SECRET || '').trim();
  if (!clientId || !clientSecret) {
    return res.redirect(302, '/login?oauth_error=google_not_configured');
  }

  try {
    const tokenRes = await fetch('https://oauth2.googleapis.com/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        code,
        client_id: clientId,
        client_secret: clientSecret,
        redirect_uri: `${origin}/api/auth/google-callback`,
        grant_type: 'authorization_code',
      }).toString(),
    });

    const tokenData = await tokenRes.json();
    if (!tokenRes.ok || !tokenData?.id_token) {
      return res.redirect(302, '/login?oauth_error=token_exchange_failed');
    }

    const redirectTo = sanitizeRedirectPath(parsedState?.redirectTo);
    const rawNonce = typeof parsedState?.rawNonce === 'string' ? parsedState.rawNonce : '';
    const fragment = new URLSearchParams({
      mf_google_id_token: tokenData.id_token,
      mf_google_nonce: rawNonce,
    }).toString();

    return res.redirect(302, `${redirectTo}#${fragment}`);
  } catch {
    return res.redirect(302, '/login?oauth_error=token_exchange_error');
  }
}
