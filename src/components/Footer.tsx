import { useApp } from '../context/AppContext';
import { revokeConsent } from '../analytics/analyticsService';

export function Footer() {
  const { t } = useApp();
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <span>© {new Date().getFullYear()} Ezequiel Garay — {t.footer.rights}</span>
        <span className="footer-links">
          <span>{t.footer.made}</span>
          <button type="button" className="footer-cookies" onClick={revokeConsent}>
            {t.footer.settings}
          </button>
        </span>
      </div>
    </footer>
  );
}
