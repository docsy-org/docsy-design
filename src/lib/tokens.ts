/**
 * Brand values for places CSS variables cannot reach: Open Graph images,
 * the web app manifest, `<meta name="theme-color">` and email.
 * Keep them in step with src/styles/theme.css.
 */
export const brand = {
  name: "Docsy",
  /** Primary purple (brand-600), light theme. */
  primary: "#6e41db",
  /** Primary purple, dark theme. */
  primaryDark: "#8058ea",
  /** brand-50: the lightest tint, for soft backgrounds. */
  tint: "#f7f6ff",
  /** The magenta that ends the brand gradient. */
  accent: "#ca44c3",
  /** Light theme page and text. */
  background: "#ffffff",
  foreground: "#15151f",
  /** Dark theme page. */
  backgroundDark: "#0e0e13",
} as const;
