/* Jazz UI Kit — theme registry (44 themes). Pair with src/themes.css.
   Usage: document.documentElement.dataset.jkTheme = "sapphire";
   Mode stays separate: data-theme="dark|day|system". */
export type JazzThemeCategory = "gem" | "material" | "scene";
export type JazzThemeMode = "dark" | "day" | "both";
export interface JazzTheme {
  id: string; name: string; category: JazzThemeCategory;
  accent: string; borderRgb: string; recommendedMode: JazzThemeMode;
  description: string; wallpaper: string | null;
}
export const JAZZ_THEMES: JazzTheme[] = [
  {
    "id": "amber",
    "name": "Amber",
    "category": "gem",
    "accent": "#f59e0b",
    "borderRgb": "255,235,200",
    "recommendedMode": "both",
    "description": "Warm gold, the kit default.",
    "wallpaper": "warm-classical.webp"
  },
  {
    "id": "ruby",
    "name": "Ruby",
    "category": "gem",
    "accent": "#e11d48",
    "borderRgb": "255,205,215",
    "recommendedMode": "both",
    "description": "Deep red jewel.",
    "wallpaper": null
  },
  {
    "id": "emerald",
    "name": "Emerald",
    "category": "gem",
    "accent": "#10b981",
    "borderRgb": "200,255,230",
    "recommendedMode": "both",
    "description": "Green jewel, finance and growth.",
    "wallpaper": null
  },
  {
    "id": "sapphire",
    "name": "Sapphire",
    "category": "gem",
    "accent": "#2563eb",
    "borderRgb": "200,220,255",
    "recommendedMode": "both",
    "description": "Trust blue, enterprise.",
    "wallpaper": "dubai-night.webp"
  },
  {
    "id": "amethyst",
    "name": "Amethyst",
    "category": "gem",
    "accent": "#9333ea",
    "borderRgb": "230,210,255",
    "recommendedMode": "both",
    "description": "Violet jewel, creative AI.",
    "wallpaper": null
  },
  {
    "id": "topaz",
    "name": "Topaz",
    "category": "gem",
    "accent": "#f97316",
    "borderRgb": "255,225,195",
    "recommendedMode": "both",
    "description": "Orange jewel, energy.",
    "wallpaper": null
  },
  {
    "id": "aquamarine",
    "name": "Aquamarine",
    "category": "gem",
    "accent": "#14b8a6",
    "borderRgb": "195,250,240",
    "recommendedMode": "both",
    "description": "Teal water jewel.",
    "wallpaper": null
  },
  {
    "id": "rose",
    "name": "Rose Quartz",
    "category": "gem",
    "accent": "#f472b6",
    "borderRgb": "255,215,235",
    "recommendedMode": "both",
    "description": "Soft pink quartz.",
    "wallpaper": null
  },
  {
    "id": "onyx",
    "name": "Onyx",
    "category": "gem",
    "accent": "#e5e7eb",
    "borderRgb": "235,238,245",
    "recommendedMode": "both",
    "description": "Monochrome black jewel.",
    "wallpaper": null
  },
  {
    "id": "pearl",
    "name": "Pearl",
    "category": "gem",
    "accent": "#e7c98a",
    "borderRgb": "255,246,225",
    "recommendedMode": "both",
    "description": "Ivory champagne.",
    "wallpaper": null
  },
  {
    "id": "rubellite",
    "name": "Rubellite",
    "category": "gem",
    "accent": "#c2185b",
    "borderRgb": "255,205,228",
    "recommendedMode": "both",
    "description": "Hot pink tourmaline.",
    "wallpaper": null
  },
  {
    "id": "peridot",
    "name": "Peridot",
    "category": "gem",
    "accent": "#a3c614",
    "borderRgb": "235,250,190",
    "recommendedMode": "both",
    "description": "Lime-green jewel, fresh.",
    "wallpaper": null
  },
  {
    "id": "tourmaline",
    "name": "Tourmaline",
    "category": "gem",
    "accent": "#0f766e",
    "borderRgb": "190,250,245",
    "recommendedMode": "both",
    "description": "Teal-pink watermelon jewel.",
    "wallpaper": null
  },
  {
    "id": "diamond",
    "name": "Diamond",
    "category": "gem",
    "accent": "#dbeafe",
    "borderRgb": "240,248,255",
    "recommendedMode": "both",
    "description": "Ice-white sparkle.",
    "wallpaper": null
  },
  {
    "id": "neumorphic",
    "name": "Neumorphic",
    "category": "material",
    "accent": "#4f5bd5",
    "borderRgb": "255,255,255",
    "recommendedMode": "day",
    "description": "Soft extruded, dual shadow.",
    "wallpaper": null
  },
  {
    "id": "skeuomorphic",
    "name": "Skeuomorphic",
    "category": "material",
    "accent": "#8a5f1a",
    "borderRgb": "255,230,190",
    "recommendedMode": "both",
    "description": "Leather, brass and bevel.",
    "wallpaper": null
  },
  {
    "id": "material-dark",
    "name": "Dark Material",
    "category": "material",
    "accent": "#f5f5f4",
    "borderRgb": "240,240,245",
    "recommendedMode": "dark",
    "description": "Near-black opaque material.",
    "wallpaper": null
  },
  {
    "id": "soft",
    "name": "Soft",
    "category": "material",
    "accent": "#f9a8d4",
    "borderRgb": "255,230,242",
    "recommendedMode": "both",
    "description": "Pillow-soft pastel glass.",
    "wallpaper": null
  },
  {
    "id": "frosted",
    "name": "Frosted",
    "category": "material",
    "accent": "#0369a1",
    "borderRgb": "235,248,255",
    "recommendedMode": "both",
    "description": "Milky frosted glass, high blur.",
    "wallpaper": null
  },
  {
    "id": "chrome",
    "name": "Chrome",
    "category": "material",
    "accent": "#cbd5e1",
    "borderRgb": "248,250,252",
    "recommendedMode": "both",
    "description": "Polished metal edge.",
    "wallpaper": null
  },
  {
    "id": "acrylic",
    "name": "Acrylic",
    "category": "material",
    "accent": "#2563eb",
    "borderRgb": "220,238,255",
    "recommendedMode": "both",
    "description": "Blur plus grain feel.",
    "wallpaper": null
  },
  {
    "id": "clay",
    "name": "Clay",
    "category": "material",
    "accent": "#c2410c",
    "borderRgb": "255,255,255",
    "recommendedMode": "day",
    "description": "Matte claymorphism.",
    "wallpaper": null
  },
  {
    "id": "glossy",
    "name": "Glossy",
    "category": "material",
    "accent": "#0e7490",
    "borderRgb": "220,252,255",
    "recommendedMode": "both",
    "description": "Wet-look gloss.",
    "wallpaper": null
  },
  {
    "id": "iridescent",
    "name": "Iridescent",
    "category": "material",
    "accent": "#9333ea",
    "borderRgb": "250,230,255",
    "recommendedMode": "both",
    "description": "Oil-slick rainbow sheen.",
    "wallpaper": null
  },
  {
    "id": "liquid-glass",
    "name": "Liquid Glass",
    "category": "scene",
    "accent": "#f59e0b",
    "borderRgb": "255,235,200",
    "recommendedMode": "both",
    "description": "Transparent shell over rich art.",
    "wallpaper": "classical-painting.webp"
  },
  {
    "id": "classical-painting",
    "name": "Classical Painting",
    "category": "scene",
    "accent": "#b45309",
    "borderRgb": "255,238,205",
    "recommendedMode": "dark",
    "description": "Golden oil-painting valley.",
    "wallpaper": "classical-painting.webp"
  },
  {
    "id": "dubai-night",
    "name": "Dubai Night",
    "category": "scene",
    "accent": "#0369a1",
    "borderRgb": "210,240,255",
    "recommendedMode": "dark",
    "description": "Skyline glow, cyan waves.",
    "wallpaper": "dubai-night.webp"
  },
  {
    "id": "marble",
    "name": "Marble",
    "category": "scene",
    "accent": "#7c3aed",
    "borderRgb": "238,232,255",
    "recommendedMode": "both",
    "description": "Molten marble swirls.",
    "wallpaper": "marble-glass.webp"
  },
  {
    "id": "sunset",
    "name": "Sunset",
    "category": "scene",
    "accent": "#e11d48",
    "borderRgb": "255,228,220",
    "recommendedMode": "both",
    "description": "Coral dusk over violet.",
    "wallpaper": null
  },
  {
    "id": "ocean",
    "name": "Ocean",
    "category": "scene",
    "accent": "#0f766e",
    "borderRgb": "205,250,245",
    "recommendedMode": "both",
    "description": "Deep sea teal to blue.",
    "wallpaper": null
  },
  {
    "id": "forest",
    "name": "Forest",
    "category": "scene",
    "accent": "#15803d",
    "borderRgb": "220,252,225",
    "recommendedMode": "both",
    "description": "Canopy greens, calm.",
    "wallpaper": null
  },
  {
    "id": "rose-gold",
    "name": "Rose Gold",
    "category": "scene",
    "accent": "#e8a2a2",
    "borderRgb": "255,232,228",
    "recommendedMode": "both",
    "description": "Blush metal, premium.",
    "wallpaper": null
  },
  {
    "id": "midnight",
    "name": "Midnight",
    "category": "scene",
    "accent": "#4f46e5",
    "borderRgb": "225,230,255",
    "recommendedMode": "dark",
    "description": "Indigo night.",
    "wallpaper": null
  },
  {
    "id": "arctic",
    "name": "Arctic",
    "category": "scene",
    "accent": "#0369a1",
    "borderRgb": "255,255,255",
    "recommendedMode": "day",
    "description": "Ice light, pale blue.",
    "wallpaper": null
  },
  {
    "id": "desert",
    "name": "Desert",
    "category": "scene",
    "accent": "#b45309",
    "borderRgb": "255,238,205",
    "recommendedMode": "both",
    "description": "Dune gold, terracotta.",
    "wallpaper": null
  },
  {
    "id": "neon-cyber",
    "name": "Neon Cyber",
    "category": "scene",
    "accent": "#22ffcc",
    "borderRgb": "190,255,240",
    "recommendedMode": "dark",
    "description": "Optional neon, sparingly.",
    "wallpaper": null
  },
  {
    "id": "pastel",
    "name": "Pastel",
    "category": "scene",
    "accent": "#db2777",
    "borderRgb": "255,255,255",
    "recommendedMode": "day",
    "description": "Candy pastel, friendly.",
    "wallpaper": null
  },
  {
    "id": "mono",
    "name": "Mono",
    "category": "scene",
    "accent": "#111827",
    "borderRgb": "31,41,55",
    "recommendedMode": "day",
    "description": "Neutral, zero colour.",
    "wallpaper": null
  },
  {
    "id": "royal",
    "name": "Royal",
    "category": "scene",
    "accent": "#facc15",
    "borderRgb": "255,244,205",
    "recommendedMode": "dark",
    "description": "Purple and gold.",
    "wallpaper": null
  },
  {
    "id": "coffee",
    "name": "Coffee",
    "category": "scene",
    "accent": "#7c4a1e",
    "borderRgb": "255,236,214",
    "recommendedMode": "both",
    "description": "Espresso browns.",
    "wallpaper": null
  },
  {
    "id": "mint",
    "name": "Mint",
    "category": "scene",
    "accent": "#047857",
    "borderRgb": "255,255,255",
    "recommendedMode": "day",
    "description": "Fresh mint light.",
    "wallpaper": null
  },
  {
    "id": "lavender",
    "name": "Lavender",
    "category": "scene",
    "accent": "#7c3aed",
    "borderRgb": "255,255,255",
    "recommendedMode": "day",
    "description": "Soft violet fields.",
    "wallpaper": null
  },
  {
    "id": "coral",
    "name": "Coral",
    "category": "scene",
    "accent": "#e11d48",
    "borderRgb": "255,255,255",
    "recommendedMode": "both",
    "description": "Warm coral reef light.",
    "wallpaper": null
  },
  {
    "id": "indigo",
    "name": "Indigo",
    "category": "scene",
    "accent": "#4f46e5",
    "borderRgb": "228,230,255",
    "recommendedMode": "both",
    "description": "Deep indigo, SaaS.",
    "wallpaper": null
  }
];
export const JAZZ_THEME_IDS = JAZZ_THEMES.map((t) => t.id);
export type JazzThemeId = (typeof JAZZ_THEMES)[number]["id"];
export function applyJazzTheme(id: string, root: HTMLElement = document.documentElement) {
  root.dataset.jkTheme = id;
}
