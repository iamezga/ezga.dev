import CookieConsent from 'react-cookie-consent';
import { useApp } from '../context/AppContext';
import { cookiesPath } from '../routing';
import {
    CONSENT_COOKIE_NAME,
    hasUserConsented,
    initAnalytics,
} from './analyticsService';
import { useEffect } from 'react';

export function CookieConsentBanner() {
    const { t, lang } = useApp();

    useEffect(() => {
        if (hasUserConsented()) {
            initAnalytics();
        }
    }, []);

    return (
        <CookieConsent
            location="bottom"
            cookieName={CONSENT_COOKIE_NAME}
            buttonText={t.cookies.accept}
            declineButtonText={t.cookies.decline}
            enableDeclineButton
            flipButtons
            expires={180}
            onAccept={() => {
                initAnalytics();
            }}
            onDecline={() => {
                // No se inicializa ningún servicio de analítica
            }}
            containerClasses="rgpd-cookie-banner"
            style={{
                background: 'var(--bg-raise)',
                color: 'var(--text)',
                fontSize: '14px',
                padding: '12px 20px',
                alignItems: 'center',
                borderTop: '1px solid var(--line)',
                zIndex: 9999,
            }}
            contentStyle={{
                margin: '0 1rem 0 0',
                flex: 1,
            }}
            buttonStyle={{
                background: 'var(--accent)',
                color: 'var(--accent-ink)',
                fontWeight: 600,
                borderRadius: '6px',
                padding: '8px 16px',
                cursor: 'pointer',
            }}
            declineButtonStyle={{
                background: 'transparent',
                color: 'var(--text)',
                fontWeight: 600,
                borderRadius: '6px',
                padding: '8px 16px',
                cursor: 'pointer',
                border: '1px solid var(--line-strong)',
            }}
        >
            {t.cookies.banner}{' '}
            <a href={cookiesPath(lang)} style={{ color: 'var(--accent)', textDecoration: 'underline' }}>
                {t.cookies.policyLink}
            </a>
        </CookieConsent>
    );
}
