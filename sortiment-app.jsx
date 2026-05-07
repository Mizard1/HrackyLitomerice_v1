// Sortiment page

const sortimentData = [
  {
    id: "nejmensi",
    title: "Hračky pro nejmenší",
    desc: "Od narození do předškolního věku: chrastítka, kousátka, dřevěné hračky, didaktické pomůcky.",
    icon: <PlushBunny/>,
    color: "var(--mint)",
    brands: ["LENA", "VISTA", "Chemoplast"],
    products: [
      { name: "Dřevěná pyramida", brand: "LENA" },
      { name: "Aktivní kostka", brand: "VISTA" },
      { name: "Sada chrastítek", brand: "Chemoplast" },
      { name: "Tahací zvířátko", brand: "LENA" },
    ],
  },
  {
    id: "lego",
    title: "LEGO a stavebnice",
    desc: "Od malých sad pro začátečníky až po sběratelské Icons. K tomu klasika v podobě Merkuru a Směru.",
    icon: <ToyBlock color="var(--cherry)"/>,
    color: "var(--cherry)",
    brands: ["LEGO", "Merkur", "Směr"],
    products: [
      { name: "Stavebnice City", brand: "LEGO" },
      { name: "Friends sada", brand: "LEGO" },
      { name: "Kovová stavebnice", brand: "Merkur" },
      { name: "Plastová stavebnice", brand: "Směr" },
    ],
  },
  {
    id: "panenky",
    title: "Panenky a figurky",
    desc: "Klasické i tematické panenky, kočárky, příslušenství a figurky postaviček.",
    icon: <PlushBunny/>,
    color: "var(--berry)",
    brands: ["Zapf", "Mattel", "Hasbro"],
    products: [
      { name: "Panenka Baby Born", brand: "Zapf" },
      { name: "Barbie sada", brand: "Mattel" },
      { name: "Akční figurka", brand: "Hasbro" },
      { name: "Kočárek pro panenky", brand: "Zapf" },
    ],
  },
  {
    id: "hry",
    title: "Společenské hry a puzzle",
    desc: "Rodinné deskovky, vědomostní hry, puzzle všech velikostí: od 24 dílků po tisíce.",
    icon: <Dice/>,
    color: "var(--butter)",
    brands: ["ALBI", "Piatnik", "Bonaparte", "Ravensburger"],
    products: [
      { name: "Dixit", brand: "ALBI" },
      { name: "Activity", brand: "Piatnik" },
      { name: "Člověče, nezlob se", brand: "Bonaparte" },
      { name: "Puzzle 1000 dílků", brand: "Ravensburger" },
    ],
  },
  {
    id: "modely",
    title: "Modely a kreativní tvoření",
    desc: "Plastikové modely letadel, aut a tanků. K tomu sady na tvoření, malování a výrobu šperků.",
    icon: <Car/>,
    color: "var(--sky)",
    brands: ["Revell", "Airfix", "Trumpeter", "Hobbyboss", "LENA"],
    products: [
      { name: "Model letadla 1:72", brand: "Revell" },
      { name: "Model tanku", brand: "Airfix" },
      { name: "Sada na malování", brand: "LENA" },
      { name: "Vyrob si náramek", brand: "LENA" },
    ],
  },
  {
    id: "plysaci",
    title: "Plyšové hračky",
    desc: "Plyšáci všech velikostí, od kapesních mazlíčků po obří medvědy. Rodinný klasik.",
    icon: <Teddy/>,
    color: "var(--berry)",
    brands: ["Rappa"],
    products: [
      { name: "Plyšový medvěd", brand: "Rappa" },
      { name: "Plyšový pejsek", brand: "Rappa" },
      { name: "Plyšový jednorožec", brand: "Rappa" },
      { name: "Plyšová liška", brand: "Rappa" },
    ],
  },
  {
    id: "karty",
    title: "Karty, hlavolamy a sběratelské",
    desc: "Sběratelské karty Pokémon a Magic, hrací karty, hlavolamy a malé dárky pod stromeček.",
    icon: <Star/>,
    color: "var(--grape)",
    brands: ["Pokémon", "Magic", "Piatnik", "ALBI"],
    products: [
      { name: "Pokémon booster", brand: "Pokémon" },
      { name: "Magic deck", brand: "Magic" },
      { name: "Hlavolam Rubikova kostka", brand: "ALBI" },
      { name: "Hrací karty", brand: "Piatnik" },
    ],
  },
  {
    id: "venku",
    title: "Kola, odrážedla a venkovní hračky",
    desc: "Odrážedla, koloběžky, míče, bublifuky a hračky na pískoviště, všechno pro pohyb venku.",
    icon: <Ball/>,
    color: "var(--mint)",
    brands: ["LENA", "VISTA"],
    products: [
      { name: "Odrážedlo", brand: "LENA" },
      { name: "Velká koloběžka", brand: "VISTA" },
      { name: "Míč", brand: "LENA" },
      { name: "Sada na pískoviště", brand: "LENA" },
    ],
  },
];

const allBrands = {
  "Stavebnice": ["LEGO", "Merkur", "Směr"],
  "Panenky a figurky": ["Hasbro", "Mattel", "Zapf"],
  "Hry a puzzle": ["ALBI", "Bonaparte", "Piatnik", "Ravensburger"],
  "Modely a tvoření": ["Airfix", "Hobbyboss", "Revell", "Trumpeter"],
  "Pro nejmenší": ["Chemoplast", "LENA", "VISTA"],
  "Plyšáci": ["Rappa"],
  "Sběratelské": ["Magic", "Pokémon"],
};
const allBrandsFlat = Object.values(allBrands).flat();

const SortimentApp = () => {
  const [activeCat, setActiveCat] = React.useState("all");
  const [activeBrand, setActiveBrand] = React.useState("all");

  const filtered = sortimentData.filter(c => activeCat === "all" || c.id === activeCat);

  const scrollTo = (id) => {
    setActiveCat(id);
    setTimeout(() => {
      const el = document.getElementById("cat-" + id);
      if (el) {
        const top = el.getBoundingClientRect().top + window.scrollY - 140;
        window.scrollTo({ top, behavior: "smooth" });
      }
    }, 50);
  };

  return (
    <>
      <NavBar activePage="sortiment"/>

      <section className="sortiment-hero">
        <div className="container">
          <span className="hero-eyebrow">
            <span className="dot"></span>
            8 kategorií · 20+ značek
          </span>
          <h1>
            Náš <span style={{ fontStyle: "italic", color: "var(--cherry)" }}>sortiment</span>
          </h1>
          <p>
            Tohle je výběr toho, co u nás obvykle najdete na pultech. Naskladňujeme průběžně, takže pokud něco nevidíte,
            stačí zavolat. Co nemáme, rádi objednáme.
          </p>
        </div>
      </section>

      <div className="filter-bar">
        <div className="container">
          <div className="filter-group">
            <span className="filter-label">Kategorie</span>
            <div className="filter-row">
              <span className={`brand-chip ${activeCat === "all" ? "active" : ""}`} onClick={() => setActiveCat("all")}>
                Vše
              </span>
              {sortimentData.map(c => (
                <span key={c.id} className={`brand-chip ${activeCat === c.id ? "active" : ""}`} onClick={() => scrollTo(c.id)}>
                  {c.title}
                </span>
              ))}
            </div>
          </div>
          <div className="filter-group">
            <span className="filter-label">Značky</span>
            <div className="filter-row">
              <span className={`brand-chip ${activeBrand === "all" ? "active" : ""}`}
                onClick={() => setActiveBrand("all")}
                style={activeBrand === "all" ? { background: "var(--primary)", borderColor: "var(--primary)", color: "var(--primary-ink)" } : {}}>
                Všechny značky
              </span>
              {allBrandsFlat.map(b => (
                <span key={b} className={`brand-chip ${activeBrand === b ? "active" : ""}`} onClick={() => setActiveBrand(activeBrand === b ? "all" : b)}>
                  {b}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <main className="container" style={{ paddingTop: 20, paddingBottom: 40 }}>
        {filtered.map(cat => {
          const products = activeBrand === "all"
            ? cat.products
            : cat.products.filter(p => p.brand === activeBrand);
          if (activeBrand !== "all" && products.length === 0 && !cat.brands.includes(activeBrand)) return null;
          return (
            <section key={cat.id} id={"cat-" + cat.id} className="cat-section">
              <div className="cat-section-head">
                <h2>
                  <span className="badge" style={{ background: cat.color }}>
                    <div style={{ width: 36, height: 36 }}>{cat.icon}</div>
                  </span>
                  {cat.title}
                </h2>
                <p style={{ color: "var(--ink-soft)", maxWidth: "44ch", margin: 0 }}>{cat.desc}</p>
              </div>

              <div className="brand-strip" style={{ marginTop: 0, marginBottom: 24 }}>
                {cat.brands.map(b => (
                  <span key={b} className={`brand-chip ${activeBrand === b ? "active" : ""}`}
                    onClick={() => setActiveBrand(activeBrand === b ? "all" : b)}>{b}</span>
                ))}
              </div>

              {products.length === 0 ? (
                <p style={{ color: "var(--ink-mute)", padding: "20px 0", fontStyle: "italic" }}>
                  Pro tuto značku v této kategorii zboží neevidujeme. Zeptejte se nás telefonicky.
                </p>
              ) : (
                <div className="product-grid">
                  {products.map((p, i) => (
                    <div key={i} className="product-card">
                      <div className="product-img" style={{ "--bg-color": cat.color }}>
                        foto produktu
                      </div>
                      <div className="product-body">
                        <h4>{p.name}</h4>
                        <span className="brand">{p.brand}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>
          );
        })}

        <section className="bg-soft-rounded" style={{ marginTop: 60, textAlign: "center" }}>
          <h2 style={{ maxWidth: "20ch", margin: "0 auto" }}>
            Nenašli jste, <span style={{ fontStyle: "italic", color: "var(--cherry)" }}>co hledáte?</span>
          </h2>
          <p style={{ maxWidth: "50ch", margin: "16px auto 0", color: "var(--ink-soft)", fontSize: "1.05rem" }}>
            Zavolejte nám. Co nemáme skladem, rádi pro vás objednáme. Po Litoměřicích a okolí navíc dovezeme zdarma.
          </p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap", marginTop: 24 }}>
            <a href="tel:777316205" className="btn btn-primary">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M22 16.92v3a2 2 0 01-2.18 2A19.8 19.8 0 012 4.18 2 2 0 014 2h3a2 2 0 012 1.72c.13.96.37 1.9.72 2.81a2 2 0 01-.45 2.11L8 10a16 16 0 006 6l1.36-1.27a2 2 0 012.11-.45c.91.35 1.85.59 2.81.72A2 2 0 0122 16.92z"/></svg>
              777 316 205
            </a>
            <a href="index.html#kontakt" className="btn btn-secondary">Napsat e-mail</a>
          </div>
        </section>
      </main>

      <Footer/>
      <MobileBar/>
      <SiteTweaks/>
    </>
  );
};

window.SortimentApp = SortimentApp;
