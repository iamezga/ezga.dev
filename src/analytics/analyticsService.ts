import ReactGA from 'react-ga4';
import { getCookieConsentValue, resetCookieConsentValue } from 'react-cookie-consent';
import { clarity } from 'react-microsoft-clarity';

export const CONSENT_COOKIE_NAME = 'ezga_analytics_consent';

const GA_ID = import.meta.env.VITE_GA_MEASUREMENT_ID as string | undefined;
const CLARITY_ID = import.meta.env.VITE_CLARITY_PROJECT_ID as string | undefined;

let isInitialized = false;

export const hasUserConsented = () =>
    getCookieConsentValue(CONSENT_COOKIE_NAME) === 'true';

export const initAnalytics = () => {
    if (isInitialized || !hasUserConsented()) return;

    if (GA_ID) {
        ReactGA.initialize(GA_ID);
        ReactGA.send({
            hitType: 'pageview',
            page: window.location.pathname + window.location.search,
        });
    }

    if (CLARITY_ID) {
        clarity.init(CLARITY_ID);
        const w = window as unknown as {
            clarity?: (...args: unknown[]) => void;
        };
        if (typeof w.clarity === 'function') {
            w.clarity('consent');
            w.clarity('consentv2', {
                analytics_Storage: 'granted',
                ad_Storage: 'denied',
            });
        }
    }

    isInitialized = true;
};

export const trackPageView = (path: string) => {
    if (!isInitialized || !hasUserConsented()) return;

    if (GA_ID) {
        ReactGA.send({ hitType: 'pageview', page: path });
    }
};

export const revokeConsent = () => {
    const hadChoice = getCookieConsentValue(CONSENT_COOKIE_NAME) !== undefined;
    resetCookieConsentValue(CONSENT_COOKIE_NAME);
    isInitialized = false;
    // Recargar para limpiar las instancias en memoria y volver a mostrar el banner
    if (hadChoice) window.location.reload();
};
