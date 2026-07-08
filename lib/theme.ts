import { theme, type ThemeTokens } from "@/config/theme";

/**
 * Converts the active theme tokens into a CSS variable block that
 * we inject on :root. Tailwind utilities (see tailwind.config.ts)
 * read these same variables, so changing the theme file re-skins
 * both inline styles and Tailwind classes.
 */
export function themeToCssVars(t: ThemeTokens = theme): string {
  const { colors, fonts, radius, container } = t;
  return `:root{
  --color-bg:${colors.bg};
  --color-surface:${colors.surface};
  --color-paper:${colors.paper};
  --color-ink:${colors.ink};
  --color-muted:${colors.muted};
  --color-line:${colors.line};
  --color-accent:${colors.accent};
  --color-accent-dark:${colors.accentDark};
  --color-on-accent:${colors.onAccent};
  --color-accent-alt:${colors.accentAlt};
  --font-heading:${fonts.heading};
  --font-body:${fonts.body};
  --radius-sm:${radius.sm};
  --radius-card:${radius.card};
  --radius-pill:${radius.pill};
  --container:${container};
}`;
}
