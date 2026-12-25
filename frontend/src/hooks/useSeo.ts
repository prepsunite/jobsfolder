import { useEffect } from 'react';
import { useLocation } from 'react-router';

interface SeoProps {
  title: string;
  description?: string;
  image?: string;
  url?: string;
  /** Query parameter names that define distinct canonical content (e.g. ['track', 'topic']). All other params (utm_*, ref, etc.) are stripped. */
  preserveQueryParams?: string[];
  noIndex?: boolean;
  /** Optional JSON-LD structured data object or graph injected into <head> */
  jsonLd?: Record<string, unknown> | Array<Record<string, unknown>> | null;
}

const DEFAULT_ORIGIN = 'https://mockfolder.com';

function buildCleanCanonicalUrl(
  pathname: string,
  search: string,
  explicitUrl?: string,
  preserveQueryParams?: string[]
): string {
  const origin =
    typeof window !== 'undefined' && window.location?.origin
      ? window.location.origin
      : DEFAULT_ORIGIN;

  if (explicitUrl) {
    try {
      const parsed = new URL(explicitUrl, origin);
      const cleanPath =
        parsed.pathname.length > 1 ? parsed.pathname.replace(/\/+$/, '') : parsed.pathname;
      return `${parsed.origin}${cleanPath}`;
    } catch {
      return `${origin}${pathname}`;
    }
  }

  const cleanPath = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname || '/';

  if (preserveQueryParams && preserveQueryParams.length > 0 && search) {
    const incoming = new URLSearchParams(search);
    const kept = new URLSearchParams();
    for (const key of preserveQueryParams) {
      const val = incoming.get(key);
      if (val !== null && val.trim() !== '') {
        kept.set(key, val.trim());
      }
    }
    const qs = kept.toString();
    return qs ? `${origin}${cleanPath}?${qs}` : `${origin}${cleanPath}`;
  }

  return `${origin}${cleanPath}`;
}

export function useSeo({
  title,
  description,
  image,
  url,
  preserveQueryParams,
  noIndex = false,
  jsonLd = null,
}: SeoProps) {
  const location = useLocation();
  const preserveKey = preserveQueryParams?.join(',') || '';
  const jsonLdString = jsonLd ? JSON.stringify(jsonLd).replace(/</g, '\\u003c') : '';

  useEffect(() => {
    const prevTitle = document.title;
    const formattedTitle = title.includes('MockFolder') ? title : `${title} – MockFolder`;
    document.title = formattedTitle;

    const setMeta = (attrName: string, attrVal: string, content: string) => {
      let el = document.querySelector(`meta[${attrName}="${attrVal}"]`);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attrName, attrVal);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    const setCanonical = (href: string) => {
      let el = document.querySelector('link[rel="canonical"]');
      if (!el) {
        el = document.createElement('link');
        el.setAttribute('rel', 'canonical');
        document.head.appendChild(el);
      }
      el.setAttribute('href', href);
    };

    const fullTitle = document.title;
    setMeta('property', 'og:title', fullTitle);
    setMeta('name', 'twitter:title', fullTitle);

    if (description) {
      setMeta('name', 'description', description);
      setMeta('property', 'og:description', description);
      setMeta('name', 'twitter:description', description);
    }

    const cleanUrl = buildCleanCanonicalUrl(
      location.pathname,
      location.search,
      url,
      preserveKey ? preserveKey.split(',') : undefined
    );
    setCanonical(cleanUrl);
    setMeta('property', 'og:url', cleanUrl);

    if (noIndex) {
      setMeta('name', 'robots', 'noindex, nofollow');
    } else {
      const existingRobots = document.querySelector('meta[name="robots"]');
      if (existingRobots) {
        existingRobots.setAttribute('content', 'index, follow');
      }
    }

    if (image) {
      const origin =
        typeof window !== 'undefined' && window.location?.origin
          ? window.location.origin
          : DEFAULT_ORIGIN;
      const fullImg = image.startsWith('http') ? image : `${origin}${image}`;
      setMeta('property', 'og:image', fullImg);
      setMeta('property', 'og:image:secure_url', fullImg);
      setMeta('name', 'twitter:image', fullImg);
    }

    const JSONLD_ID = 'mockfolder-jsonld';
    let ldEl = document.getElementById(JSONLD_ID) as HTMLScriptElement | null;
    if (jsonLdString) {
      if (!ldEl) {
        ldEl = document.createElement('script');
        ldEl.id = JSONLD_ID;
        ldEl.type = 'application/ld+json';
        document.head.appendChild(ldEl);
      }
      ldEl.textContent = jsonLdString;
    } else if (ldEl) {
      ldEl.remove();
    }

    return () => {
      document.title = prevTitle;
    };
  }, [title, description, image, url, location.pathname, location.search, preserveKey, noIndex, jsonLdString]);
}
