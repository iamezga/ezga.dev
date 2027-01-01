import { useEffect, useState } from 'react';
import { useApp } from '../context/AppContext';
import { projectSlug } from '../projectSlug';
import { translations, type Lang, type ProjectCard } from '../i18n';

const SITE_URL = 'https://ezga.dev';
const OG_IMAGE = `${SITE_URL}/og-image.png`;
const PROJECT_LD_ID = 'seo-project-ld';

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

function useHash() {
    const [hash, setHash] = useState(() => window.location.hash);
    useEffect(() => {
        const onChange = () => setHash(window.location.hash);
        window.addEventListener('hashchange', onChange);
        return () => window.removeEventListener('hashchange', onChange);
    }, []);
    return hash;
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
    let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
    if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, key);
        document.head.appendChild(el);
    }
    el.setAttribute('content', content);
}

function upsertCanonical(href: string) {
    let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!el) {
        el = document.createElement('link');
        el.setAttribute('rel', 'canonical');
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
    const { lang, t } = useApp();
    const hash = useHash();

    const slug = hash.startsWith('#project/') ? hash.slice('#project/'.length) : null;
    const card = slug
        ? translations[lang].projects.cards.find((c) => projectSlug(c.title) === slug)
        : undefined;

    useEffect(() => {
        const canonical = card ? `${SITE_URL}/#project/${projectSlug(card.title)}` : `${SITE_URL}/`;
        const title = card
            ? (PROJECT_TITLES[projectSlug(card.title)]?.[lang] ?? `${card.title} | ezga.dev`)
            : HOME_TITLE;
        const description = card ? card.desc : t.hero.desc;
        const ogLocale = lang === 'es' ? 'es_ES' : 'en_US';

        document.title = title;
        document.documentElement.lang = lang;

        upsertMeta('name', 'description', description);
        upsertCanonical(canonical);

        upsertMeta('property', 'og:title', title.replace(/ \| ezga\.dev$/, ''));
        upsertMeta('property', 'og:description', description);
        upsertMeta('property', 'og:url', canonical);
        upsertMeta('property', 'og:image', OG_IMAGE);
        upsertMeta('property', 'og:locale', ogLocale);
        upsertMeta('property', 'og:locale:alternate', lang === 'es' ? 'en_US' : 'es_ES');

        upsertMeta('name', 'twitter:title', title.replace(/ \| ezga\.dev$/, ''));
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
    }, [lang, t, card]);
}
