// Tweaks panel for Dětský ráj

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "palette": "klasik",
  "darkMode": false,
  "showMotifs": true
}/*EDITMODE-END*/;

const SiteTweaks = () => {
  const [tweaks, setTweak] = useTweaks(TWEAK_DEFAULTS);

  // On mount, hydrate from localStorage if present (so the panel matches the page state)
  React.useEffect(() => {
    try {
      const t = localStorage.getItem("dr-theme");
      const p = localStorage.getItem("dr-palette");
      const m = localStorage.getItem("dr-motifs");
      const updates = {};
      if (t === "dark" || t === "light") updates.darkMode = t === "dark";
      if (p) updates.palette = p;
      if (m === "on" || m === "off") updates.showMotifs = m === "on";
      if (Object.keys(updates).length) setTweak(updates);
    } catch (e) {}
  }, []);

  React.useEffect(() => {
    document.documentElement.setAttribute("data-palette", tweaks.palette);
    document.documentElement.setAttribute("data-theme", tweaks.darkMode ? "dark" : "light");
    document.documentElement.setAttribute("data-motifs", tweaks.showMotifs ? "on" : "off");
    try {
      localStorage.setItem("dr-theme", tweaks.darkMode ? "dark" : "light");
      localStorage.setItem("dr-palette", tweaks.palette);
      localStorage.setItem("dr-motifs", tweaks.showMotifs ? "on" : "off");
    } catch (e) {}
  }, [tweaks]);

  return (
    <TweaksPanel title="Tweaks">
      <TweakSection title="Barvy">
        <TweakSelect
          label="Paleta"
          value={tweaks.palette}
          onChange={(v) => setTweak("palette", v)}
          options={[
            { value: "broskev",  label: "🍑 Broskev (výchozí)" },
            { value: "cukratka", label: "🍬 Cukrátka (pastel)" },
            { value: "klasik",   label: "🧱 Klasik (LEGO)" },
          ]}
        />
        <TweakToggle
          label="🎃 Tmavý režim (noční)"
          checked={tweaks.darkMode}
          onChange={(v) => setTweak("darkMode", v)}
        />
      </TweakSection>
      <TweakSection title="Dekorace">
        <TweakToggle
          label="Plovoucí hračky a motivy"
          checked={tweaks.showMotifs}
          onChange={(v) => setTweak("showMotifs", v)}
        />
      </TweakSection>
    </TweaksPanel>
  );
};

window.SiteTweaks = SiteTweaks;
