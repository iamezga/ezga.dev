import type { Lang } from './i18n';

export const SITE_URL = 'https://ezga.dev';

/** Spanish lives under `/es`; everything else is English (default at `/`). */
export function isSpanishPath(pathname: string): boolean {
    return pathname === '/es' || pathname.startsWith('/es/');
}

/**
 * Remove the locale prefix, returning the canonical (English, unprefixed) path.
 * `/es/...` is the current Spanish prefix; `/en/...` is kept as a legacy alias
 * for English URLs published before the inversion.
 */
export function stripLocale(pathname: string): string {
    for (const prefix of ['/es', '/en']) {
        if (pathname === prefix) return '/';
        if (pathname.startsWith(`${prefix}/`)) return pathname.slice(prefix.length) || '/';
    }
    return pathname || '/';
}

/**
 * Normalize a path (with or without a locale prefix, optional hash/query) and
 * return it prefixed with `/es` when locale is 'es'. English is unprefixed.
 */
export function localizePath(path: string, locale: Lang): string {
    const clean = stripLocale(path.split('#')[0].split('?')[0] || '/');
    if (locale === 'es') return clean === '/' ? '/es' : `/es${clean}`;
    return clean;
}

export function projectPath(slug: string, locale: Lang): string {
    return localizePath(`/projects/${slug}`, locale);
}

export function homePath(locale: Lang, hash?: string): string {
    return localizePath('/', locale) + (hash ? `#${hash}` : '');
}

export const COOKIES_PATH = '/cookies';

export function isCookiesPath(pathname: string): boolean {
    const path = stripLocale(pathname).replace(/\/+$/, '') || '/';
    return path === COOKIES_PATH;
}

export function cookiesPath(locale: Lang): string {
    return localizePath(COOKIES_PATH, locale);
}

export function projectSlugFromPath(pathname: string): string | null {
    const m = /^\/projects\/([a-z0-9-]+)\/?$/.exec(stripLocale(pathname));
    return m?.[1] ?? null;
}

export interface Route {
    locale: Lang;
    /** Project slug when the path is `/projects/<slug>` (locale-agnostic). */
    slug: string | null;
    /** Locale-agnostic base path: `/` or `/projects/<slug>`. */
    basePath: string;
}

export function parseRoute(pathname: string): Route {
    const slug = projectSlugFromPath(pathname);
    return {
        locale: isSpanishPath(pathname) ? 'es' : 'en',
        slug,
        basePath: slug ? `/projects/${slug}` : '/',
    };
}
