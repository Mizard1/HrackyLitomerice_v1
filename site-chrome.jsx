// Shared site components: Nav, Footer, MobileBar, ThemeToggle

const ThemeToggle = () => {
  const [dark, setDark] = React.useState(() => {
    if (typeof document === "undefined") return false;
    return document.documentElement.getAttribute("data-theme") === "dark";
  });

  // Sync from localStorage on mount + listen for tweak changes via attribute observer
  React.useEffect(() => {
    const stored = localStorage.getItem("dr-theme");
    if (stored === "dark") {
      document.documentElement.setAttribute("data-theme", "dark");
      setDark(true);
    } else if (stored === "light") {
      document.documentElement.setAttribute("data-theme", "light");
      setDark(false);
    }
    const obs = new MutationObserver(() => {
      setDark(document.documentElement.getAttribute("data-theme") === "dark");
    });
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => obs.disconnect();
  }, []);

  const toggle = () => {
    const next = !dark;
    document.documentElement.setAttribute("data-theme", next ? "dark" : "light");
    localStorage.setItem("dr-theme", next ? "dark" : "light");
    setDark(next);
    // Notify Tweaks panel host so its state stays consistent
    try {
      window.parent.postMessage({ type: "__edit_mode_set_keys", edits: { darkMode: next } }, "*");
    } catch (e) {}
  };

  return (
    <button
      type="button"
      className={`theme-toggle ${dark ? "is-dark" : "is-light"}`}
      onClick={toggle}
      aria-label={dark ? "Přepnout na denní režim" : "Přepnout na noční režim"}
      title={dark ? "Denní režim 🧸" : "Noční režim 🎃"}
    >
      <span className="theme-toggle-track">
        <span className="theme-toggle-stars" aria-hidden="true">
          <svg width="10" height="10" viewBox="0 0 10 10"><path d="M5 0 L6 4 L10 5 L6 6 L5 10 L4 6 L0 5 L4 4 Z" fill="currentColor"/></svg>
        </span>
        <span className="theme-toggle-stars s2" aria-hidden="true">
          <svg width="7" height="7" viewBox="0 0 10 10"><path d="M5 0 L6 4 L10 5 L6 6 L5 10 L4 6 L0 5 L4 4 Z" fill="currentColor"/></svg>
        </span>
        <span className="theme-toggle-thumb">
          {/* Teddy face (light) */}
          <svg className="thumb-icon thumb-teddy" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <circle cx="11" cy="12" r="5" fill="oklch(48% 0.10 50)"/>
            <circle cx="29" cy="12" r="5" fill="oklch(48% 0.10 50)"/>
            <circle cx="11" cy="12" r="2.5" fill="oklch(70% 0.14 50)"/>
            <circle cx="29" cy="12" r="2.5" fill="oklch(70% 0.14 50)"/>
            <circle cx="20" cy="22" r="13" fill="oklch(58% 0.12 50)"/>
            <ellipse cx="20" cy="26" rx="7" ry="6" fill="oklch(78% 0.10 60)"/>
            <circle cx="15" cy="20" r="1.6" fill="#22202E"/>
            <circle cx="25" cy="20" r="1.6" fill="#22202E"/>
            <circle cx="15.4" cy="19.6" r="0.5" fill="#fff"/>
            <circle cx="25.4" cy="19.6" r="0.5" fill="#fff"/>
            <ellipse cx="20" cy="24" rx="1.6" ry="1.2" fill="#22202E"/>
            <path d="M17 27 Q 20 29 23 27" stroke="#22202E" strokeWidth="1" fill="none" strokeLinecap="round"/>
          </svg>
          {/* Pumpkin (dark) */}
          <svg className="thumb-icon thumb-pumpkin" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <path d="M20 8 Q 19 5 21 3 Q 23 2 22 5" stroke="oklch(45% 0.12 140)" strokeWidth="2" fill="none" strokeLinecap="round"/>
            <ellipse cx="11" cy="22" rx="8" ry="11" fill="oklch(60% 0.18 50)"/>
            <ellipse cx="29" cy="22" rx="8" ry="11" fill="oklch(60% 0.18 50)"/>
            <ellipse cx="20" cy="22" rx="11" ry="12" fill="oklch(72% 0.20 55)"/>
            <path d="M14 18 L17 23 L11 23 Z" fill="#22202E"/>
            <path d="M26 18 L29 23 L23 23 Z" fill="#22202E"/>
            <path d="M13 27 Q 16 29 19 27 L 20 30 Q 23 28 24 30 Q 27 29 28 27 L 28 30 Q 20 34 13 30 Z" fill="#22202E"/>
          </svg>
        </span>
      </span>
    </button>
  );
};

const NavBar = ({ activePage = "home" }) => (
  <nav className="nav">
    <div className="container nav-inner">
      <a href="index.html" className="logo" aria-label="Dětský ráj, domů">
        <span className="logo-mark">
          <Logo size={22}/>
        </span>
        <span>
          Dětský ráj
          <small>Hračky Litoměřice</small>
        </span>
      </a>
      <div className="nav-links">
        <a href="index.html" style={activePage === "home" ? { color: "var(--ink)", background: "var(--bg-soft)" } : {}}>Domů</a>
        <a href="sortiment.html" style={activePage === "sortiment" ? { color: "var(--ink)", background: "var(--bg-soft)" } : {}}>Sortiment</a>
        <a href="index.html#o-nas">O nás</a>
        <a href="index.html#aktuality">Aktuality</a>
        <a href="index.html#kontakt">Kontakt</a>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <ThemeToggle/>
        <a href="tel:777316205" className="btn btn-primary nav-cta">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M22 16.92v3a2 2 0 01-2.18 2A19.8 19.8 0 012 4.18 2 2 0 014 2h3a2 2 0 012 1.72c.13.96.37 1.9.72 2.81a2 2 0 01-.45 2.11L8 10a16 16 0 006 6l1.36-1.27a2 2 0 012.11-.45c.91.35 1.85.59 2.81.72A2 2 0 0122 16.92z"/></svg>
          777 316 205
        </a>
      </div>
    </div>
  </nav>
);

const MobileBar = () => (
  <div className="mobile-bar" aria-label="Rychlý kontakt">
    <a href="tel:777316205" className="primary">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M22 16.92v3a2 2 0 01-2.18 2A19.8 19.8 0 012 4.18 2 2 0 014 2h3a2 2 0 012 1.72c.13.96.37 1.9.72 2.81a2 2 0 01-.45 2.11L8 10a16 16 0 006 6l1.36-1.27a2 2 0 012.11-.45c.91.35 1.85.59 2.81.72A2 2 0 0122 16.92z"/></svg>
      Zavolat
    </a>
    <a href="https://www.google.com/maps?q=Novobranská+269/20,+Litoměřice" target="_blank" rel="noopener">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>
      Mapa
    </a>
    <a href="index.html#kontakt">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
      Otevřeno
    </a>
  </div>
);

const Footer = () => (
  <footer className="footer">
    <div className="container">
      <div className="footer-grid">
        <div>
          <a href="index.html" className="logo" style={{ color: "oklch(95% 0.02 60)" }}>
            <span className="logo-mark"><Logo size={22}/></span>
            <span>Dětský ráj<small>Hračky Litoměřice</small></span>
          </a>
          <p style={{ marginTop: 16, maxWidth: "32ch", color: "oklch(75% 0.03 60)", fontSize: "0.95rem" }}>
            Rodinné hračkářství v srdci Litoměřic. Už od roku 1993 pomáháme vybírat radost.
          </p>
        </div>
        <div>
          <h4>Návštěva</h4>
          <ul>
            <li>Novobranská 269/20</li>
            <li>412 01 Litoměřice</li>
            <li style={{ marginTop: 8 }}>Po–Pá &nbsp; 8:00–17:00</li>
            <li>Sobota &nbsp; 8:00–11:00</li>
          </ul>
        </div>
        <div>
          <h4>Kontakt</h4>
          <ul>
            <li><a href="tel:777316205">777 316 205</a></li>
            <li><a href="mailto:kudlackovahana@seznam.cz">kudlackovahana@seznam.cz</a></li>
            <li><a href="https://facebook.com" target="_blank" rel="noopener">Facebook</a></li>
          </ul>
        </div>
        <div>
          <h4>Stránky</h4>
          <ul>
            <li><a href="index.html">Domů</a></li>
            <li><a href="sortiment.html">Sortiment</a></li>
            <li><a href="index.html#o-nas">O nás</a></li>
            <li><a href="index.html#aktuality">Aktuality</a></li>
            <li><a href="index.html#kontakt">Kontakt</a></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 1993–2026 Dětský ráj · Hana Kudláčková</span>
        <span>Vyrobeno s láskou v Litoměřicích</span>
      </div>
    </div>
  </footer>
);

Object.assign(window, { NavBar, MobileBar, Footer });
