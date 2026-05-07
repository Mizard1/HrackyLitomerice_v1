// Homepage sections

const HeroSection = () => {
  const dark = useDarkMode();
  const sceneRef = React.useRef(null);
  React.useEffect(() => {
    const el = sceneRef.current;
    if (!el) return;
    const toys = [...el.querySelectorAll(".float-toy")];
    // Parallax on the scene: gentle drift based on cursor anywhere on page
    const onMove = (e) => {
      const r = el.getBoundingClientRect();
      const cx = (e.clientX - r.left - r.width / 2) / r.width;
      const cy = (e.clientY - r.top - r.height / 2) / r.height;
      toys.forEach((t, i) => {
        if (t.dataset.hover === "1") return; // hover takes over
        const depth = (i % 3 + 1) * 8;
        t.style.setProperty("--tx", `${cx * depth}px`);
        t.style.setProperty("--ty", `${cy * depth}px`);
        t.style.setProperty("--scale", "1");
      });
    };
    // Per-toy hover: pop and wobble
    const enter = (t) => () => {
      t.dataset.hover = "1";
      t.style.setProperty("--scale", "1.18");
      t.style.setProperty("--tx", "0px");
      t.style.setProperty("--ty", "-10px");
      t.classList.add("toy-poke");
    };
    const leave = (t) => () => {
      t.dataset.hover = "0";
      t.style.setProperty("--scale", "1");
      t.classList.remove("toy-poke");
    };
    const click = (t) => () => {
      t.classList.remove("toy-spin");
      void t.offsetWidth;
      t.classList.add("toy-spin");
    };
    toys.forEach((t) => {
      t.addEventListener("mouseenter", enter(t));
      t.addEventListener("mouseleave", leave(t));
      t.addEventListener("click", click(t));
    });
    window.addEventListener("mousemove", onMove);
    return () => {
      window.removeEventListener("mousemove", onMove);
    };
  }, [dark]);

  return (
    <section className="hero">
      <div className="container hero-grid">
        <div>
          <span className="hero-eyebrow">
            <span className="dot"></span>
            Rodinné hračkářství · od roku 1993
          </span>
          <h1>
            Dětský ráj, hračky pro <span className="accent">malé i velké</span> v srdci Litoměřic
          </h1>
          <p className="hero-lede">
            Rodinné hračkářství v Litoměřicích s tradicí od roku 1993. Široký výběr LEGA, společenských her, plyšáků,
            modelů a hraček pro nejmenší. To všechno najdete u nás na Novobranské.
          </p>
          <div className="hero-ctas">
            <a href="sortiment.html" className="btn btn-primary">
              Zobrazit sortiment
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
            </a>
            <a href="#kontakt" className="btn btn-secondary">
              Kontakt a otevírací doba
            </a>
          </div>
          <div className="hero-meta">
            <div>
              <strong>33 let</strong>
              <span>v Litoměřicích</span>
            </div>
            <div>
              <strong>160 m²</strong>
              <span>plných hraček</span>
            </div>
            <div>
              <strong>8 kategorií</strong>
              <span>od plyšáků po LEGO</span>
            </div>
          </div>
        </div>

        <div className="hero-scene" ref={sceneRef}>
          <div className="hero-blob"></div>
          {dark ? (
            <>
              <div className="float-toy f-block"  style={{ "--rot": "-8deg" }}><Pumpkin/></div>
              <div className="float-toy f-ball"   style={{ "--rot": "6deg" }}><Moon/></div>
              <div className="float-toy f-teddy"  style={{ "--rot": "-3deg" }}><Ghost/></div>
              <div className="float-toy f-puzzle" style={{ "--rot": "8deg" }}><Spider/></div>
              <div className="float-toy f-star"   style={{ "--rot": "12deg" }}><Skull/></div>
              <div className="float-toy f-balloon"style={{ "--rot": "-6deg" }}><WitchHat/></div>
            </>
          ) : (
            <>
              <div className="float-toy f-block"  style={{ "--rot": "-8deg" }}><ToyBlock color="var(--cherry)"/></div>
              <div className="float-toy f-ball"   style={{ "--rot": "6deg" }}><Ball/></div>
              <div className="float-toy f-teddy"  style={{ "--rot": "-3deg" }}><Teddy/></div>
              <div className="float-toy f-puzzle" style={{ "--rot": "8deg" }}><PuzzlePiece/></div>
              <div className="float-toy f-star"   style={{ "--rot": "12deg" }}><Star/></div>
              <div className="float-toy f-balloon"style={{ "--rot": "-6deg" }}><Balloon/></div>
            </>
          )}
        </div>
      </div>
    </section>
  );
};

const Highlights = () => {
  const items = [
    { icon: <ToyBlock color="oklch(35% 0.1 165)" />, title: "Široký výběr hraček", text: "Přes 8 kategorií od dřevěných hraček po sběratelské karty.", c: "c-1" },
    { icon: <Star />, title: "Tradice od roku 1993", text: "33 let na stejném místě v centru Litoměřic.", c: "c-2" },
    { icon: <Car />, title: "Rozvoz po Litoměřicích", text: "Po telefonické objednávce vám hračky přivezeme zdarma.", c: "c-3" },
    { icon: <PuzzlePiece />, title: "Možnost objednání", text: "Něco nemáme skladem? Rádi pro vás zboží objednáme.", c: "c-4" },
  ];
  return (
    <section className="section" style={{ paddingTop: 40 }}>
      <div className="container">
        <div className="highlights">
          {items.map((it, i) => (
            <div key={i} className={`highlight-card ${it.c}`}>
              <div className="icon">{it.icon}</div>
              <h3>{it.title}</h3>
              <p>{it.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const SortimentPreview = () => {
  const cats = [
    { title: "Hračky pro nejmenší", count: "od narození",   icon: <PlushBunny/> },
    { title: "LEGO a stavebnice",   count: "Merkur, Směr",  icon: <ToyBlock color="var(--cherry)"/> },
    { title: "Panenky a figurky",   count: "Zapf, Mattel",  icon: <PlushBunny/> },
    { title: "Společenské hry",     count: "ALBI, Piatnik", icon: <Dice/> },
    { title: "Modely a tvoření",    count: "Revell, LENA",  icon: <Car/> },
    { title: "Plyšové hračky",      count: "Rappa & spol.", icon: <Teddy/> },
    { title: "Karty a sběratelské", count: "Pokémon, Magic",icon: <Star/> },
    { title: "Kola a venkovní",     count: "odrážedla",     icon: <Ball/> },
  ];
  return (
    <section className="section" id="sortiment-preview" style={{ paddingTop: 30 }}>
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Sortiment</span>
          <h2>Něco pro každé dítě a každého dospělého, který si v duchu nikdy nepřestal hrát.</h2>
          <p>Osm hlavních kategorií, desítky značek. V obchodě toho máme ještě víc, a co u nás nenajdete, rádi objednáme.</p>
        </div>
        <div className="cat-grid">
          {cats.map((c, i) => (
            <a href="sortiment.html" key={i} className="cat-card">
              <div className="cat-emoji">{c.icon}</div>
              <h4>{c.title}</h4>
              <span className="count">{c.count}</span>
            </a>
          ))}
        </div>
        <div style={{ marginTop: 28, textAlign: "center" }}>
          <a href="sortiment.html" className="btn btn-primary">
            Celý sortiment
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
          </a>
        </div>
      </div>
    </section>
  );
};

const AboutSection = () => (
  <section className="section" id="o-nas">
    <div className="container">
      <div className="about">
        <div style={{ position: "relative" }}>
          <div className="about-image">
            foto výlohy obchodu<br/>na Novobranské
          </div>
          <span className="about-tag t1">
            <Heart/> <span style={{ width: 16, height: 16, display: "inline-block" }}></span>
            <span style={{ marginLeft: -6 }}>Rodinný podnik</span>
          </span>
          <span className="about-tag t2">📍 Centrum Litoměřic</span>
        </div>
        <div>
          <span className="eyebrow" style={{ fontSize: "0.78rem", fontWeight: 800, letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--cherry)" }}>O nás</span>
          <h2 style={{ marginTop: 8 }}>Tři dekády hraček v jednom obchodě.</h2>
          <p style={{ marginTop: 18, color: "var(--ink-soft)", fontSize: "1.05rem" }}>
            Dětský ráj otevřel své dveře v Litoměřicích už v roce <strong>1993</strong>. O tři roky později jsme se přestěhovali
            na současnou adresu v Novobranské ulici, a tady nás v centru města najdete dodnes.
          </p>
          <p style={{ marginTop: 14, color: "var(--ink-soft)", fontSize: "1.05rem" }}>
            Nejsme řetězec. Jsme rodinný obchod, kde si na výběr té správné hračky uděláme čas, ať už hledáte dárek
            pro vnoučata, nebo si jdete pro odměnu sami sobě. Poradíme podle věku, zájmů i příležitosti.
          </p>
          <div className="about-stats">
            <div className="about-stat"><strong>1993</strong><span>založení obchodu</span></div>
            <div className="about-stat"><strong>1996</strong><span>stěhování na Novobranskou</span></div>
            <div className="about-stat"><strong>160 m²</strong><span>prodejní plocha</span></div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const ServicesSection = () => {
  const items = [
    { n: "01", title: "Rozvoz zdarma po Litoměřicích", text: "Po telefonické objednávce vám hračky přivezeme až domů. V Litoměřicích a okolí zdarma." },
    { n: "02", title: "Objednání zboží na přání",     text: "Nenašli jste, co hledáte? Stačí říct, co nemáme skladem, rádi pro vás objednáme." },
    { n: "03", title: "Pomoc s výběrem dárku",        text: "Vybíráme s vámi podle věku, zájmů i příležitosti. Bez stresu, klidně i na poslední chvíli." },
    { n: "04", title: "Velký výběr přímo v obchodě",  text: "160 m² hraček, deskovek, modelů a plyšáků v centru města, můžete si vše prohlédnout naživo." },
  ];
  return (
    <section className="section" id="sluzby">
      <div className="container">
        <div className="bg-soft-rounded">
          <div className="section-head" style={{ marginBottom: 30 }}>
            <span className="eyebrow">Co u nás máte navíc</span>
            <h2>Služby, kvůli kterým k nám lidé chodí už 33 let.</h2>
          </div>
          <div className="services">
            {items.map((s, i) => (
              <div key={i} className="service">
                <div className="num">{s.n}</div>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const GallerySection = () => {
  const captions = [
    "interiér prodejny",
    "regál s LEGO sety",
    "polička plyšáků",
    "výlohy o Vánocích",
    "stůl s deskovkami",
  ];
  return (
    <section className="section" id="galerie">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Galerie</span>
          <h2>Podívejte se k nám.</h2>
          <p>Pár pohledů do obchodu: police, sezónní novinky a kousek atmosféry.</p>
        </div>
        <div className="gallery-grid">
          {captions.map((c, i) => (
            <div key={i} className="gallery-item">{c}</div>
          ))}
        </div>
      </div>
    </section>
  );
};

const aktualityData = [
  {
    tag: "Vánoce", tagClass: "tag-vanoce",
    date: "20. 12. 2025",
    title: "Vánoční otevírací doba 2025",
    body: "V týdnu před Štědrým dnem máme otevřeno déle: 22. a 23. 12. od 8:00 do 18:00. Štědrý den 24. 12. otevřeno 8:00–11:00. Mezi svátky zavřeno, otevřeno opět 27. 12. v běžném režimu. Přijďte si pro dárky na poslední chvíli, rádi vám pomůžeme s výběrem."
  },
  {
    tag: "Novinka", tagClass: "tag-novinka",
    date: "5. 12. 2025",
    title: "Nové LEGO Icons a sezónní sety už skladem",
    body: "Doplnili jsme regály o nejnovější LEGO Icons, City a Friends sety. Také máme rozšířenou nabídku stavebnic Merkur a modelů Revell, ideální tip na dárek pro starší děti i sběratele."
  },
  {
    tag: "Akce", tagClass: "tag-akce",
    date: "1. 12. 2025",
    title: "Sleva 15 % na vybrané společenské hry",
    body: "Po celý prosinec sleva 15 % na vybrané deskové hry od ALBI, Piatnik a Bonaparte. Akce platí pouze na prodejně, do vyprodání zásob."
  },
  {
    tag: "Info", tagClass: "",
    date: "15. 11. 2025",
    title: "Parkování u obchodu",
    body: "Připomínáme, že přímo u obchodu je k dispozici parkování asi 15 metrů od vstupu, u zahradnictví Gabriel. Můžete tedy zaparkovat i s nákupem na poslední chvíli."
  },
];

const AktualitySection = () => {
  const [open, setOpen] = React.useState(0);
  return (
    <section className="section" id="aktuality" style={{ background: "var(--bg-soft)" }}>
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Aktuality</span>
          <h2>Co je u nás nového.</h2>
          <p>Sezónní otevírací doba, novinky na pultech a krátké zprávy z obchodu.</p>
        </div>
        <div className="aktuality">
          {aktualityData.map((a, i) => (
            <div key={i} className={`akt-card ${open === i ? "open" : ""}`} onClick={() => setOpen(open === i ? -1 : i)}>
              <div className="akt-head">
                <div className="meta">
                  <span className={`akt-tag ${a.tagClass}`}>{a.tag}</span>
                  <span className="akt-date">{a.date}</span>
                </div>
                <span className="akt-toggle">+</span>
              </div>
              <h3 style={{ marginTop: 10 }}>{a.title}</h3>
              <div className="akt-body">
                <p style={{ paddingTop: 4 }}>{a.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// === Live opening hours
const hoursTable = [
  { day: "Pondělí",  open: "08:00", close: "17:00", idx: 1 },
  { day: "Úterý",    open: "08:00", close: "17:00", idx: 2 },
  { day: "Středa",   open: "08:00", close: "17:00", idx: 3 },
  { day: "Čtvrtek",  open: "08:00", close: "17:00", idx: 4 },
  { day: "Pátek",    open: "08:00", close: "17:00", idx: 5 },
  { day: "Sobota",   open: "08:00", close: "11:00", idx: 6 },
  { day: "Neděle",   open: null,    close: null,    idx: 0 },
];

const useOpenStatus = () => {
  const now = new Date();
  const day = now.getDay();
  const minutes = now.getHours() * 60 + now.getMinutes();
  const today = hoursTable.find(h => h.idx === day);
  if (!today || !today.open) return { open: false, today };
  const [oh, om] = today.open.split(":").map(Number);
  const [ch, cm] = today.close.split(":").map(Number);
  const open = minutes >= (oh * 60 + om) && minutes < (ch * 60 + cm);
  return { open, today };
};

const ContactSection = () => {
  const [form, setForm] = React.useState({ name: "", email: "", phone: "", topic: "Dotaz na produkt", message: "" });
  const [errors, setErrors] = React.useState({});
  const [sent, setSent] = React.useState(false);
  const { open, today } = useOpenStatus();

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Vyplňte prosím své jméno.";
    if (!form.email.trim()) e.email = "Bez e-mailu se vám nemůžeme ozvat.";
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = "E-mail nevypadá platně.";
    if (!form.message.trim() || form.message.trim().length < 10) e.message = "Napište prosím alespoň pár vět.";
    return e;
  };
  const submit = (ev) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length === 0) {
      setSent(true);
      setForm({ name: "", email: "", phone: "", topic: "Dotaz na produkt", message: "" });
      setTimeout(() => setSent(false), 6000);
    }
  };
  const set = (k) => (ev) => setForm({ ...form, [k]: ev.target.value });

  return (
    <section className="section" id="kontakt">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Kontakt</span>
          <h2>Stavte se, zavolejte, napište.</h2>
          <p>Najdete nás v centru Litoměřic na Novobranské ulici. Rádi pomůžeme s výběrem nebo objednáme zboží na míru.</p>
        </div>

        <div className="contact-grid">
          <div className="contact-info">
            <span className={`open-now ${open ? "" : "closed"}`}>
              <span className="live-dot"></span>
              {open ? `Teď otevřeno · do ${today.close}` : (today && today.open ? `Dnes otevřeno ${today.open}–${today.close}` : "Dnes zavřeno")}
            </span>

            <div className="contact-row">
              <div className="ico"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg></div>
              <div>
                <div className="label">Adresa</div>
                <div className="val">Novobranská 269/20</div>
                <div style={{ color: "var(--ink-soft)" }}>412 01 Litoměřice</div>
                <div style={{ marginTop: 6, fontSize: "0.85rem", color: "var(--ink-mute)" }}>
                  🅿️ Parkování ~15 m od obchodu, u zahradnictví Gabriel
                </div>
              </div>
            </div>

            <div className="contact-row">
              <div className="ico"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M22 16.92v3a2 2 0 01-2.18 2A19.8 19.8 0 012 4.18 2 2 0 014 2h3a2 2 0 012 1.72c.13.96.37 1.9.72 2.81a2 2 0 01-.45 2.11L8 10a16 16 0 006 6l1.36-1.27a2 2 0 012.11-.45c.91.35 1.85.59 2.81.72A2 2 0 0122 16.92z"/></svg></div>
              <div>
                <div className="label">Telefon</div>
                <a href="tel:777316205" className="val" style={{ color: "var(--ink)" }}>777 316 205</a>
              </div>
            </div>

            <div className="contact-row">
              <div className="ico"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg></div>
              <div>
                <div className="label">E-mail</div>
                <a href="mailto:kudlackovahana@seznam.cz" className="val" style={{ color: "var(--ink)", wordBreak: "break-all" }}>kudlackovahana@seznam.cz</a>
              </div>
            </div>

            <div className="contact-row">
              <div className="ico"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg></div>
              <div style={{ flex: 1 }}>
                <div className="label">Otevírací doba</div>
                <div className="hours-list">
                  {hoursTable.map((h, i) => (
                    <div key={i} className={today && today.idx === h.idx ? "today" : ""}>
                      <span>{h.day}</span>
                      <span>{h.open ? `${h.open} – ${h.close}` : "Zavřeno"}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="contact-actions">
              <a href="tel:777316205" className="btn btn-primary">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M22 16.92v3a2 2 0 01-2.18 2A19.8 19.8 0 012 4.18 2 2 0 014 2h3a2 2 0 012 1.72c.13.96.37 1.9.72 2.81a2 2 0 01-.45 2.11L8 10a16 16 0 006 6l1.36-1.27a2 2 0 012.11-.45c.91.35 1.85.59 2.81.72A2 2 0 0122 16.92z"/></svg>
                Zavolat
              </a>
              <a href="mailto:kudlackovahana@seznam.cz" className="btn btn-secondary">Napsat e-mail</a>
              <a href="https://www.google.com/maps?q=Novobranská+269/20,+Litoměřice" target="_blank" rel="noopener" className="btn btn-secondary">Zobrazit mapu</a>
              <a href="https://facebook.com" target="_blank" rel="noopener" className="btn btn-secondary">Facebook</a>
            </div>

            <iframe
              className="map-embed"
              loading="lazy"
              title="Mapa, Dětský ráj Litoměřice"
              src="https://www.openstreetmap.org/export/embed.html?bbox=14.1320%2C50.5310%2C14.1380%2C50.5350&layer=mapnik&marker=50.5333%2C14.1349"
            ></iframe>
          </div>

          <form className="contact-form" onSubmit={submit} noValidate>
            <h3 style={{ fontFamily: "var(--serif)", fontSize: "1.4rem", fontWeight: 600 }}>Napište nám</h3>
            <p style={{ color: "var(--ink-soft)", fontSize: "0.95rem", marginTop: -6 }}>
              Dotaz, objednávka, nebo prosba o doporučení dárku. Ozveme se obvykle do druhého dne.
            </p>
            {sent && (
              <div className="form-success">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><polyline points="20 6 9 17 4 12"/></svg>
                Děkujeme! Vaše zpráva byla odeslána, brzy se vám ozveme.
              </div>
            )}
            <div className={`field ${errors.name ? "error" : ""}`}>
              <label htmlFor="cn">Jméno</label>
              <input id="cn" type="text" value={form.name} onChange={set("name")} placeholder="Jak se jmenujete?"/>
              <span className="err">{errors.name}</span>
            </div>
            <div style={{ display: "grid", gap: 16, gridTemplateColumns: "1fr 1fr" }}>
              <div className={`field ${errors.email ? "error" : ""}`}>
                <label htmlFor="ce">E-mail</label>
                <input id="ce" type="email" value={form.email} onChange={set("email")} placeholder="vas@email.cz"/>
                <span className="err">{errors.email}</span>
              </div>
              <div className="field">
                <label htmlFor="cp">Telefon</label>
                <input id="cp" type="tel" value={form.phone} onChange={set("phone")} placeholder="(volitelné)"/>
              </div>
            </div>
            <div className="field">
              <label htmlFor="ct">Téma</label>
              <select id="ct" value={form.topic} onChange={set("topic")}>
                <option>Dotaz na produkt</option>
                <option>Objednání zboží</option>
                <option>Doporučení dárku</option>
                <option>Rozvoz po Litoměřicích</option>
                <option>Něco jiného</option>
              </select>
            </div>
            <div className={`field ${errors.message ? "error" : ""}`}>
              <label htmlFor="cm">Zpráva</label>
              <textarea id="cm" value={form.message} onChange={set("message")} placeholder="Co vás zajímá?"></textarea>
              <span className="err">{errors.message}</span>
            </div>
            <button type="submit" className="btn btn-primary" style={{ alignSelf: "flex-start" }}>
              Odeslat zprávu
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

Object.assign(window, { HeroSection, Highlights, SortimentPreview, AboutSection, ServicesSection, GallerySection, AktualitySection, ContactSection });
