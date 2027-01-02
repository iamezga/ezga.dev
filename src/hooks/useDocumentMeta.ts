import { useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { projectSlug } from '../projectSlug';
import { COOKIES_PATH, isCookiesPath, localizePath, parseRoute, SITE_URL } from '../routing';
import { translations, type Lang, type ProjectCard } from '../i18n';

const OG_IMAGE = `${SITE_URL}/og-image.png`;
const PROJECT_LD_ID = 'seo-project-ld';
const HREFLANGS = ['es', 'en', 'x-default'] as const;

const HOME_TITLE = 'Ezequiel Garay — Backend-Leaning Fullstack Engineer | ezga.dev';
const PROJECT_TITLES: Record<string, Record<Lang, string>> = {
    'multi-tenant-saas-api': {
        es: 'Multi-tenant SaaS (API) — Clean Architecture & RBAC | ezga.dev',
        en: 'Multi-tenant SaaS (API) — Clean Architecture & RBAC | ezga.dev',
    },
    'financial-fns': {
        es: 'financial-fns — Librería Financiera TypeScript Zero-Deps | ezga.dev',
        en: 'financial-fns — Zero-Dependency TypeScript Financial Library | ezga.dev',
    },
};

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
    let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
    if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, key);
        document.head.appendChild(el);
    }
    el.setAttribute('content', content);
}

function upsertLink(rel: string, hreflang: string | null, href: string) {
    const selector = hreflang
        ? `link[rel="${rel}"][hreflang="${hreflang}"]`
        : `link[rel="${rel}"]:not([hreflang])`;
    let el = document.head.querySelector<HTMLLinkElement>(selector);
    if (!el) {
        el = document.createElement('link');
        el.setAttribute('rel', rel);
        if (hreflang) el.setAttribute('hreflang', hreflang);
        document.head.appendChild(el);
    }
    el.setAttribute('href', href);
}

function projectJsonLd(card: ProjectCard, canonical: string) {
    const graph: Record<string, unknown> = {
        '@context': 'https://schema.org',
        '@type': 'SoftwareSourceCode',
        name: card.title,
        description: card.desc,
        url: canonical,
        programmingLanguage: 'TypeScript',
        author: {
            '@type': 'Person',
            name: 'Ezequiel Garay',
            url: SITE_URL,
        },
    };
    if (card.url) {
        graph.codeRepository = {
            '@type': 'Repository',
            url: card.url,
        };
    }
    if (card.npmUrl) {
        graph.sameAs = card.npmUrl;
    }
    if (card.docsUrl) {
        graph.documentation = card.docsUrl;
    }
    return JSON.stringify(graph, null, 2).replace(/<\//g, '<\\/');
}

export function useDocumentMeta() {
    const { lang, t, pathname } = useApp();
    const route = parseRoute(pathname);
    const slug = route.slug;
    const card = slug
        ? translations[lang].projects.cards.find((c) => projectSlug(c.title) === slug)
        : undefined;
    // Unknown project slugs fall back to home meta/canonical
    const basePath = card ? route.basePath : '/';
    const isCookies = isCookiesPath(pathname);
    const pageBase = isCookies ? COOKIES_PATH : basePath;
    const canonicalPath = localizePath(pageBase, lang);
    const canonical = `${SITE_URL}${canonicalPath === '/' ? '/' : canonicalPath}`;

    useEffect(() => {
        const title = isCookies
            ? (lang === 'es'
                ? 'Política de Cookies | ezga.dev'
                : 'Cookie Policy | ezga.dev')
            : card
              ? (PROJECT_TITLES[projectSlug(card.title)]?.[lang] ?? `${card.title} | ezga.dev`)
              : HOME_TITLE;
        const description = isCookies ? t.cookies.page.intro : card ? card.desc : t.hero.desc;
        const ogLocale = lang === 'es' ? 'es_ES' : 'en_US';
        const ogLocaleAlt = lang === 'es' ? 'en_US' : 'es_ES';
        const titleShort = title.replace(/ \| ezga\.dev$/, '');

        document.title = title;
        document.documentElement.lang = lang;

        upsertMeta('name', 'description', description);
        upsertLink('canonical', null, canonical);

        // hreflang cluster: each page points to its es/en/x-default alternates
        const esUrl = `${SITE_URL}${localizePath(pageBase, 'es')}`;
        const enUrl = `${SITE_URL}${localizePath(pageBase, 'en')}`;
        upsertLink('alternate', 'es', esUrl);
        upsertLink('alternate', 'en', enUrl);
        upsertLink('alternate', 'x-default', enUrl);
        // remove stale hreflang links outside the managed set
        document.head
            .querySelectorAll<HTMLLinkElement>('link[rel="alternate"][hreflang]')
            .forEach((el) => {
                if (!HREFLANGS.includes(el.hreflang as (typeof HREFLANGS)[number])) el.remove();
            });

        upsertMeta('property', 'og:title', titleShort);
        upsertMeta('property', 'og:description', description);
        upsertMeta('property', 'og:url', canonical);
        upsertMeta('property', 'og:image', OG_IMAGE);
        upsertMeta('property', 'og:locale', ogLocale);
        upsertMeta('property', 'og:locale:alternate', ogLocaleAlt);

        upsertMeta('name', 'twitter:title', titleShort);
        upsertMeta('name', 'twitter:description', description);
        upsertMeta('name', 'twitter:image', OG_IMAGE);

        let ld = document.getElementById(PROJECT_LD_ID) as HTMLScriptElement | null;
        if (card) {
            if (!ld) {
                ld = document.createElement('script');
                ld.id = PROJECT_LD_ID;
                ld.type = 'application/ld+json';
                document.head.appendChild(ld);
            }
            ld.textContent = projectJsonLd(card, canonical);
        } else if (ld) {
            ld.remove();
        }
    }, [lang, t, card, canonical, basePath, pageBase, isCookies]);
}
