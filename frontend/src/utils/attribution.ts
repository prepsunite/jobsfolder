export interface FirstTouchAttribution {
  channel: string;
  utmSource: string | null;
  utmMedium: string | null;
  utmCampaign: string | null;
  referrerHost: string | null;
  landingPath: string;
}

const ATTRIBUTION_STORAGE_KEY = 'prepunite_first_touch_attribution';

export function classifyAttributionChannel(params: {
  utmSource?: string | null;
  referrerHost?: string | null;
}): string {
  const utm = (params.utmSource || '').trim().toLowerCase();
  if (utm) {
    if (utm.includes('telegram') || utm === 'tg') return 'telegram';
    if (utm.includes('whatsapp') || utm === 'wa') return 'whatsapp';
    if (utm.includes('instagram') || utm === 'ig' || utm === 'insta') return 'instagram';
    if (utm.includes('linkedin')) return 'linkedin';
    if (utm.includes('youtube') || utm === 'yt') return 'youtube';
    if (utm.includes('google')) return 'google';
    return utm.replace(/[^a-z0-9_-]/g, '_').slice(0, 40) || 'utm';
  }

  const host = (params.referrerHost || '').trim().toLowerCase();
  if (!host) return 'direct';
  if (host.includes('google.')) return 'google_organic';
  if (host.includes('bing.') || host.includes('duckduckgo.') || host.includes('yahoo.')) return 'search_organic';
  if (host.includes('t.me') || host.includes('telegram')) return 'telegram';
  if (host.includes('wa.me') || host.includes('whatsapp')) return 'whatsapp';
  if (host.includes('linkedin.')) return 'linkedin';
  if (host.includes('instagram.') || host === 'ig.me') return 'instagram';
  if (host.includes('youtube.') || host.includes('youtu.be')) return 'youtube';
  if (host.includes('github.')) return 'github';
  if (host.includes('vercel.app') || host.includes('mockfolder') || host.includes('prepunite')) return 'direct';
  return host.slice(0, 60);
}

export function extractAttributionFromUrl(params: {
  pathname: string;
  search: string;
  referrer?: string;
  currentHost?: string;
}): FirstTouchAttribution {
  const searchParams = new URLSearchParams(params.search || '');
  const utmSource = searchParams.get('utm_source')?.trim() || null;
  const utmMedium = searchParams.get('utm_medium')?.trim() || null;
  const utmCampaign = searchParams.get('utm_campaign')?.trim() || null;

  let referrerHost: string | null = null;
  if (params.referrer) {
    try {
      const refUrl = new URL(params.referrer);
      if (!params.currentHost || refUrl.hostname.toLowerCase() !== params.currentHost.toLowerCase()) {
        referrerHost = refUrl.hostname.toLowerCase();
      }
    } catch {
      // Ignore malformed referrer
    }
  }

  const channel = classifyAttributionChannel({ utmSource, referrerHost });
  return {
    channel,
    utmSource,
    utmMedium,
    utmCampaign,
    referrerHost,
    landingPath: `${params.pathname || '/'}${params.search || ''}`.slice(0, 300),
  };
}

export function getOrCaptureFirstTouchAttribution(): FirstTouchAttribution | null {
  if (typeof window === 'undefined') return null;
  try {
    const captured = extractAttributionFromUrl({
      pathname: window.location.pathname,
      search: window.location.search,
      referrer: document.referrer,
      currentHost: window.location.hostname,
    });

    const existingRaw = localStorage.getItem(ATTRIBUTION_STORAGE_KEY);
    if (existingRaw) {
      const parsed = JSON.parse(existingRaw);
      if (parsed?.channel) {
        // If first touch was generic 'direct' and visitor now arrived via an explicit link (e.g. Instagram), upgrade it.
        if (parsed.channel === 'direct' && captured.channel !== 'direct') {
          localStorage.setItem(ATTRIBUTION_STORAGE_KEY, JSON.stringify(captured));
          return captured;
        }
        return parsed as FirstTouchAttribution;
      }
    }

    localStorage.setItem(ATTRIBUTION_STORAGE_KEY, JSON.stringify(captured));
    return captured;
  } catch {
    return null;
  }
}
