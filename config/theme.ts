/**
 * ─────────────────────────────────────────────────────────────
 *  THE DESI LAB — Theme configuration (single source of truth)
 * ─────────────────────────────────────────────────────────────
 *
 *  Everything visual is driven from this file. To re-skin the
 *  entire site, either:
 *    1. Edit the values inside one of the themes below, or
 *    2. Change `ACTIVE_THEME` to another key in `themes`.
 *
 *  These tokens are turned into CSS variables at runtime (see
 *  `lib/theme.ts` + `app/layout.tsx`) and are also wired into
 *  Tailwind (see `tailwind.config.ts`) so you can use classes
 *  like `bg-cream`, `text-ink`, `bg-accent`, `rounded-card`, etc.
 */

export type ThemeTokens = {
  colors: {
    /** Page background */
    bg: string;
    /** Slightly raised surface (cards, nav) */
    surface: string;
    /** Warm paper tone used for panels/sections */
    paper: string;
    /** Primary text */
    ink: string;
    /** Muted / secondary text */
    muted: string;
    /** Hairlines, dividers, borders */
    line: string;
    /** Primary brand accent (buttons, links, highlights) */
    accent: string;
    /** Accent text/hover state */
    accentDark: string;
    /** Text that sits on top of the accent color */
    onAccent: string;
    /** Secondary decorative accent (badges, motifs) */
    accentAlt: string;
  };
  fonts: {
    /** Display / headings */
    heading: string;
    /** Body copy */
    body: string;
  };
  radius: {
    sm: string;
    card: string;
    pill: string;
  };
  /** Max content width for the centered container */
  container: string;
};

export const themes: Record<string, ThemeTokens> = {
  /** Default — warm, earthy, editorial. Matches the logo paper tone. */
  earthy: {
    colors: {
      bg: "#f3ece1",
      surface: "#faf6ee",
      paper: "#eadfce",
      ink: "#211d18",
      muted: "#766a58",
      line: "#d8cab2",
      accent: "#a4561d",
      accentDark: "#823f12",
      onAccent: "#faf6ee",
      accentAlt: "#3f6f6b",
    },
    fonts: {
      heading: '"Times New Roman", Georgia, serif',
      body: 'ui-sans-serif, system-ui, "Helvetica Neue", Arial, sans-serif',
    },
    radius: { sm: "4px", card: "10px", pill: "999px" },
    container: "1240px",
  },

  /** Bolder, Tanjore-inspired — peacock blue + gold on cream. */
  vibrant: {
    colors: {
      bg: "#f5efe3",
      surface: "#fffaf0",
      paper: "#efe4cf",
      ink: "#1c2330",
      muted: "#5d6472",
      line: "#d9cdb4",
      accent: "#1f6f8b",
      accentDark: "#164e63",
      onAccent: "#fffaf0",
      accentAlt: "#c08a2c",
    },
    fonts: {
      heading: '"Times New Roman", Georgia, serif',
      body: 'ui-sans-serif, system-ui, "Helvetica Neue", Arial, sans-serif',
    },
    radius: { sm: "4px", card: "12px", pill: "999px" },
    container: "1240px",
  },

  /** Minimal modern — near-white, lots of air. */
  minimal: {
    colors: {
      bg: "#fbfaf8",
      surface: "#ffffff",
      paper: "#f3f1ec",
      ink: "#1a1a1a",
      muted: "#8a8780",
      line: "#e6e3dc",
      accent: "#1a1a1a",
      accentDark: "#000000",
      onAccent: "#ffffff",
      accentAlt: "#b08d57",
    },
    fonts: {
      heading: '"Times New Roman", Georgia, serif',
      body: 'ui-sans-serif, system-ui, "Helvetica Neue", Arial, sans-serif',
    },
    radius: { sm: "2px", card: "6px", pill: "999px" },
    container: "1320px",
  },
};

/** ← Change this one line to switch the whole site's look. */
export const ACTIVE_THEME: keyof typeof themes = "earthy";

export const theme: ThemeTokens = themes[ACTIVE_THEME];
