// Toy SVG motifs, simple geometric shapes only

const isDark = () => document.documentElement.getAttribute("data-theme") === "dark";
const useDarkMode = () => {
  const [dark, setDark] = React.useState(isDark());
  React.useEffect(() => {
    const obs = new MutationObserver(() => setDark(isDark()));
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => obs.disconnect();
  }, []);
  return dark;
};

const Logo = ({ size = 22 }) => (
  <svg viewBox="0 0 32 32" width={size} height={size} fill="none">
    <rect x="3" y="13" width="9" height="9" rx="2" fill="currentColor"/>
    <circle cx="22" cy="11" r="5" fill="currentColor"/>
    <path d="M14 28 L20 22 L26 28 Z" fill="currentColor"/>
  </svg>
);

const ToyBlock = ({ color = "var(--cherry)", studColor = "white" }) => (
  <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <rect x="12" y="28" width="76" height="56" rx="8" fill={color}/>
    <rect x="12" y="28" width="76" height="10" rx="6" fill={color} opacity="0.85"/>
    <circle cx="32" cy="22" r="9" fill={color}/>
    <circle cx="32" cy="22" r="4" fill={studColor} opacity="0.4"/>
    <circle cx="68" cy="22" r="9" fill={color}/>
    <circle cx="68" cy="22" r="4" fill={studColor} opacity="0.4"/>
    <rect x="20" y="48" width="14" height="3" rx="1.5" fill="white" opacity="0.5"/>
  </svg>
);

const Ball = () => (
  <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <circle cx="50" cy="50" r="42" fill="var(--sky)"/>
    <path d="M50 8 Q 28 28 28 50 Q 28 72 50 92" stroke="white" strokeWidth="6" fill="none" strokeLinecap="round" opacity="0.55"/>
    <path d="M50 8 Q 72 28 72 50 Q 72 72 50 92" stroke="white" strokeWidth="6" fill="none" strokeLinecap="round" opacity="0.55"/>
    <ellipse cx="50" cy="50" rx="42" ry="14" stroke="white" strokeWidth="6" fill="none" opacity="0.55"/>
    <ellipse cx="40" cy="36" rx="8" ry="5" fill="white" opacity="0.4"/>
  </svg>
);

const Teddy = () => (
  <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    {/* ears */}
    <circle cx="32" cy="34" r="14" fill="var(--berry)"/>
    <circle cx="88" cy="34" r="14" fill="var(--berry)"/>
    <circle cx="32" cy="34" r="7" fill="oklch(from var(--berry) calc(l - 0.12) c h)"/>
    <circle cx="88" cy="34" r="7" fill="oklch(from var(--berry) calc(l - 0.12) c h)"/>
    {/* head */}
    <ellipse cx="60" cy="56" rx="32" ry="30" fill="var(--berry)"/>
    {/* muzzle */}
    <ellipse cx="60" cy="68" rx="16" ry="13" fill="oklch(from var(--berry) calc(l + 0.1) c h)"/>
    {/* eyes */}
    <circle cx="48" cy="52" r="3.5" fill="#22202E"/>
    <circle cx="72" cy="52" r="3.5" fill="#22202E"/>
    <circle cx="49" cy="51" r="1.2" fill="white"/>
    <circle cx="73" cy="51" r="1.2" fill="white"/>
    {/* nose */}
    <ellipse cx="60" cy="63" rx="4" ry="3" fill="#22202E"/>
    {/* smile */}
    <path d="M52 72 Q 60 78 68 72" stroke="#22202E" strokeWidth="2.2" fill="none" strokeLinecap="round"/>
    {/* body */}
    <ellipse cx="60" cy="100" rx="26" ry="18" fill="var(--berry)"/>
  </svg>
);

const PuzzlePiece = () => (
  <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <path d="M14 22 L46 22 Q 46 12 54 12 Q 62 12 62 22 L86 22 L86 46 Q 96 46 96 54 Q 96 62 86 62 L86 86 L62 86 Q 62 96 54 96 Q 46 96 46 86 L14 86 Z"
      fill="var(--mint)" stroke="oklch(from var(--mint) calc(l - 0.18) c h)" strokeWidth="2.5" strokeLinejoin="round"/>
    <circle cx="40" cy="50" r="3" fill="white" opacity="0.6"/>
  </svg>
);

const Star = () => (
  <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <path d="M50 8 L62 38 L94 42 L70 64 L77 96 L50 80 L23 96 L30 64 L6 42 L38 38 Z"
      fill="var(--butter)" stroke="oklch(from var(--butter) calc(l - 0.2) c h)" strokeWidth="2.5" strokeLinejoin="round"/>
    <circle cx="44" cy="46" r="3" fill="white" opacity="0.7"/>
  </svg>
);

const Balloon = () => (
  <svg viewBox="0 0 80 120" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="40" cy="44" rx="32" ry="38" fill="var(--cherry)"/>
    <ellipse cx="28" cy="32" rx="8" ry="12" fill="white" opacity="0.3"/>
    <path d="M34 82 L40 92 L46 82 Z" fill="oklch(from var(--cherry) calc(l - 0.15) c h)"/>
    <path d="M40 92 Q 36 100 42 110 Q 38 116 40 120" stroke="var(--ink-soft)" strokeWidth="1.5" fill="none"/>
  </svg>
);

const Dice = () => (
  <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <rect x="14" y="14" width="72" height="72" rx="14" fill="white" stroke="var(--ink)" strokeWidth="3"/>
    <circle cx="32" cy="32" r="6" fill="var(--ink)"/>
    <circle cx="50" cy="50" r="6" fill="var(--ink)"/>
    <circle cx="68" cy="68" r="6" fill="var(--ink)"/>
  </svg>
);

const Car = () => (
  <svg viewBox="0 0 120 80" xmlns="http://www.w3.org/2000/svg">
    <path d="M10 50 L20 30 Q 26 22 36 22 L80 22 Q 90 22 96 30 L110 50 L110 60 Q 110 64 106 64 L94 64 Q 90 56 82 56 Q 74 56 70 64 L50 64 Q 46 56 38 56 Q 30 56 26 64 L14 64 Q 10 64 10 60 Z"
      fill="var(--primary)"/>
    <rect x="34" y="28" width="22" height="14" rx="3" fill="white" opacity="0.7"/>
    <rect x="60" y="28" width="22" height="14" rx="3" fill="white" opacity="0.7"/>
    <circle cx="38" cy="62" r="10" fill="var(--ink)"/>
    <circle cx="38" cy="62" r="4" fill="white"/>
    <circle cx="82" cy="62" r="10" fill="var(--ink)"/>
    <circle cx="82" cy="62" r="4" fill="white"/>
  </svg>
);

const Crayons = () => (
  <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <g transform="rotate(-8 50 50)">
      <rect x="20" y="32" width="14" height="46" rx="2" fill="var(--cherry)"/>
      <path d="M20 32 L27 22 L34 32 Z" fill="oklch(from var(--cherry) calc(l - 0.15) c h)"/>
      <rect x="38" y="28" width="14" height="50" rx="2" fill="var(--mint)"/>
      <path d="M38 28 L45 18 L52 28 Z" fill="oklch(from var(--mint) calc(l - 0.18) c h)"/>
      <rect x="56" y="34" width="14" height="44" rx="2" fill="var(--sky)"/>
      <path d="M56 34 L63 24 L70 34 Z" fill="oklch(from var(--sky) calc(l - 0.18) c h)"/>
    </g>
  </svg>
);

const Heart = () => (
  <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <path d="M50 84 C 18 62 12 42 24 28 C 36 16 48 22 50 36 C 52 22 64 16 76 28 C 88 42 82 62 50 84 Z" fill="var(--cherry)"/>
  </svg>
);

const PlushBunny = () => (
  <svg viewBox="0 0 100 120" xmlns="http://www.w3.org/2000/svg">
    {/* ears */}
    <ellipse cx="36" cy="22" rx="8" ry="20" fill="var(--berry)"/>
    <ellipse cx="64" cy="22" rx="8" ry="20" fill="var(--berry)"/>
    <ellipse cx="36" cy="24" rx="3" ry="14" fill="oklch(from var(--berry) calc(l + 0.1) c h)"/>
    <ellipse cx="64" cy="24" rx="3" ry="14" fill="oklch(from var(--berry) calc(l + 0.1) c h)"/>
    {/* head */}
    <circle cx="50" cy="58" r="28" fill="var(--berry)"/>
    {/* eyes */}
    <circle cx="40" cy="56" r="3" fill="#22202E"/>
    <circle cx="60" cy="56" r="3" fill="#22202E"/>
    {/* nose + cheeks */}
    <ellipse cx="50" cy="66" rx="3" ry="2" fill="#22202E"/>
    <circle cx="34" cy="66" r="4" fill="oklch(from var(--cherry) l c h / 0.5)"/>
    <circle cx="66" cy="66" r="4" fill="oklch(from var(--cherry) l c h / 0.5)"/>
    {/* body */}
    <ellipse cx="50" cy="100" rx="22" ry="16" fill="var(--berry)"/>
  </svg>
);

// Decorative absolute-positioned blobs/squiggles
const Squiggle = ({ color = "var(--primary)" }) => (
  <svg viewBox="0 0 120 30" xmlns="http://www.w3.org/2000/svg" fill="none">
    <path d="M2 15 Q 15 2 30 15 T 60 15 T 90 15 T 118 15"
      stroke={color} strokeWidth="4" strokeLinecap="round"/>
  </svg>
);

const Burst = ({ color = "var(--butter)" }) => (
  <svg viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg" fill={color}>
    <path d="M30 0 L34 20 L54 12 L40 28 L60 30 L40 32 L54 48 L34 40 L30 60 L26 40 L6 48 L20 32 L0 30 L20 28 L6 12 L26 20 Z"/>
  </svg>
);

// Spooky-but-friendly motifs for dark mode (Halloween)
const Pumpkin = () => (
  <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="32" cy="58" rx="20" ry="26" fill="oklch(60% 0.18 50)"/>
    <ellipse cx="68" cy="58" rx="20" ry="26" fill="oklch(60% 0.18 50)"/>
    <ellipse cx="50" cy="58" rx="28" ry="30" fill="oklch(70% 0.20 55)"/>
    <path d="M50 32 Q 48 22 54 18 Q 60 16 58 24" stroke="oklch(40% 0.12 140)" strokeWidth="4" fill="none" strokeLinecap="round"/>
    {/* face */}
    <path d="M36 50 L44 60 L28 60 Z" fill="#22202E"/>
    <path d="M64 50 L72 60 L56 60 Z" fill="#22202E"/>
    <path d="M34 72 Q 40 76 46 72 L48 78 Q 54 74 56 78 Q 62 76 66 72 L66 80 Q 50 88 34 80 Z" fill="#22202E"/>
  </svg>
);
const Ghost = () => (
  <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <path d="M20 50 Q 20 18 50 18 Q 80 18 80 50 L 80 88 L 70 80 L 60 88 L 50 80 L 40 88 L 30 80 L 20 88 Z"
      fill="oklch(94% 0.02 290)"/>
    <ellipse cx="40" cy="46" rx="4" ry="6" fill="#22202E"/>
    <ellipse cx="60" cy="46" rx="4" ry="6" fill="#22202E"/>
    <ellipse cx="50" cy="62" rx="5" ry="3" fill="oklch(70% 0.14 350)"/>
    <circle cx="32" cy="56" r="3" fill="oklch(80% 0.10 350 / 0.6)"/>
    <circle cx="68" cy="56" r="3" fill="oklch(80% 0.10 350 / 0.6)"/>
  </svg>
);
const Skull = () => (
  <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <path d="M22 48 Q 22 18 50 18 Q 78 18 78 48 L 78 64 Q 78 72 70 72 L 66 72 L 66 84 L 56 84 L 56 78 L 44 78 L 44 84 L 34 84 L 34 72 L 30 72 Q 22 72 22 64 Z"
      fill="oklch(94% 0.02 90)"/>
    <ellipse cx="38" cy="52" rx="7" ry="9" fill="#22202E"/>
    <ellipse cx="62" cy="52" rx="7" ry="9" fill="#22202E"/>
    <circle cx="40" cy="50" r="2" fill="oklch(72% 0.18 60)"/>
    <circle cx="64" cy="50" r="2" fill="oklch(72% 0.18 60)"/>
    <path d="M48 64 L46 70 L50 72 L54 70 L52 64 Z" fill="#22202E"/>
    <rect x="40" y="78" width="3" height="6" fill="oklch(94% 0.02 90)"/>
    <rect x="48" y="78" width="3" height="6" fill="oklch(94% 0.02 90)"/>
    <rect x="56" y="78" width="3" height="6" fill="oklch(94% 0.02 90)"/>
  </svg>
);
const Bat = () => (
  <svg viewBox="0 0 120 80" xmlns="http://www.w3.org/2000/svg">
    <path d="M60 30 Q 50 8 30 14 Q 18 18 14 28 Q 22 26 26 32 Q 18 36 14 46 Q 30 44 38 50 Q 46 44 50 50 Q 54 56 60 54 Q 66 56 70 50 Q 74 44 82 50 Q 90 44 106 46 Q 102 36 94 32 Q 98 26 106 28 Q 102 18 90 14 Q 70 8 60 30 Z"
      fill="oklch(28% 0.06 290)"/>
    <circle cx="54" cy="34" r="3" fill="oklch(75% 0.18 60)"/>
    <circle cx="66" cy="34" r="3" fill="oklch(75% 0.18 60)"/>
    <path d="M56 42 L 58 46 L 62 46 L 64 42" stroke="oklch(94% 0.02 90)" strokeWidth="1.6" fill="none"/>
  </svg>
);
const WitchHat = () => (
  <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <path d="M50 12 Q 56 30 62 50 L 38 50 Q 44 30 50 12 Z" fill="oklch(28% 0.08 290)"/>
    <path d="M52 22 Q 56 30 50 36" stroke="oklch(45% 0.12 290)" strokeWidth="2" fill="none"/>
    <ellipse cx="50" cy="58" rx="38" ry="10" fill="oklch(22% 0.06 290)"/>
    <rect x="32" y="48" width="36" height="8" fill="oklch(72% 0.18 60)"/>
    <rect x="44" y="46" width="8" height="12" fill="oklch(75% 0.18 80)"/>
  </svg>
);
const Spider = () => (
  <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    {/* legs */}
    <path d="M50 50 L 18 30 M50 50 L 14 50 M50 50 L 18 70 M50 50 L 30 80" stroke="oklch(28% 0.06 290)" strokeWidth="3" fill="none" strokeLinecap="round"/>
    <path d="M50 50 L 82 30 M50 50 L 86 50 M50 50 L 82 70 M50 50 L 70 80" stroke="oklch(28% 0.06 290)" strokeWidth="3" fill="none" strokeLinecap="round"/>
    {/* body */}
    <ellipse cx="50" cy="56" rx="20" ry="18" fill="oklch(28% 0.06 290)"/>
    <circle cx="50" cy="42" r="12" fill="oklch(32% 0.08 290)"/>
    {/* friendly eyes */}
    <circle cx="44" cy="40" r="3" fill="oklch(94% 0.02 90)"/>
    <circle cx="56" cy="40" r="3" fill="oklch(94% 0.02 90)"/>
    <circle cx="44" cy="40" r="1.4" fill="#22202E"/>
    <circle cx="56" cy="40" r="1.4" fill="#22202E"/>
    {/* smile */}
    <path d="M44 48 Q 50 52 56 48" stroke="oklch(70% 0.14 350)" strokeWidth="1.8" fill="none" strokeLinecap="round"/>
  </svg>
);
const Moon = () => (
  <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <circle cx="50" cy="50" r="40" fill="oklch(94% 0.04 80)"/>
    <circle cx="62" cy="50" r="34" fill="oklch(16% 0.04 290)"/>
    <circle cx="38" cy="38" r="3" fill="oklch(80% 0.05 80)" opacity="0.6"/>
    <circle cx="32" cy="58" r="4" fill="oklch(80% 0.05 80)" opacity="0.6"/>
    <circle cx="42" cy="68" r="2" fill="oklch(80% 0.05 80)" opacity="0.6"/>
  </svg>
);

Object.assign(window, {
  Logo, ToyBlock, Ball, Teddy, PuzzlePiece, Star, Balloon, Dice, Car, Crayons, Heart, PlushBunny, Squiggle, Burst,
  Pumpkin, Ghost, Skull, Bat, WitchHat, Spider, Moon
});
