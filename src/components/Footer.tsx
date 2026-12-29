import { useApp } from '../context/AppContext';

export function Footer() {
  const { t } = useApp();
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <span>© {new Date().getFullYear()} Ezequiel Garay — {t.footer.rights}</span>
        <span>{t.footer.made}</span>
      </div>
    </footer>
  );
}
