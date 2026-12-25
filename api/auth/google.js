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

export default async function handler(req, res) {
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
    return res.redirect(302, `/login?oauth_error=google_not_configured`);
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
