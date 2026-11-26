/* Types `theme.vars.*`, which the components read. */
import "@mui/material/themeCssVarsAugmentation";
import { createTheme, type Shadows } from "@mui/material/styles";

/*
 * The site's colors beyond MUI's own roles, taken from Docqet's UI so the two
 * look like one product. Each is defined for both schemes below, and reaches
 * components as `theme.vars.palette.<name>`.
 */
type SitePalette = {
  /* Panels and code: the accent's soft fill, stronger borders, the dots behind the hero, and code blocks' background. */
  surface: { accentSoft: string; borderStrong: string; dot: string; code: string };
  /*
   * The logo, the same in both schemes: its tile, from light to dark; the page,
   * a folded D; the page's fold; and its two rules, each a track (what's meant)
   * with a fill (what's met). `trackSmall` is a step darker, for 24px and below.
   * assets/logo/README.md says what each is.
   */
  brand: { light: string; main: string; dark: string; mark: string; fold: string; track: string; trackSmall: string; fill: string };
};

declare module "@mui/material/styles" {
  // eslint-disable-next-line @typescript-eslint/no-empty-object-type
  interface Palette extends SitePalette {}
  // eslint-disable-next-line @typescript-eslint/no-empty-object-type
  interface PaletteOptions extends Partial<SitePalette> {}
  /* Code and commands: `sx={{ fontFamily: "fontFamilyMono" }}`. */
  interface TypographyVariants {
    fontFamilyMono: string;
  }
  interface TypographyVariantsOptions {
    fontFamilyMono?: string;
  }
}

const brand = {
  light: "#a78bfa",
  main: "#7c3aed",
  dark: "#5b21b6",
  mark: "#ffffff",
  fold: "#cab9fc",
  track: "#eae0fc",
  trackSmall: "#ddd0fb",
  fill: "#ae85f4",
};

const base = createTheme();
const shadows = [...base.shadows] as Shadows;
/* Cards. */
shadows[1] = "0 1px 2px rgb(30 16 70 / 0.05), 0 8px 24px -8px rgb(60 30 140 / 0.14)";
/* Menus. */
shadows[8] = "0 2px 6px rgb(20 10 50 / 0.08), 0 18px 40px -12px rgb(40 20 100 / 0.32)";

/*
 * Docqet's theme: violet and fuchsia, Geist, cards with tight 8px corners.
 * Light or dark follows the system's setting until someone picks one.
 */
const theme = createTheme({
  cssVariables: { colorSchemeSelector: "class" },
  colorSchemes: {
    light: {
      palette: {
        primary: { main: "#7c3aed" },
        secondary: { main: "#c026d3" },
        background: { default: "#f6f5fb", paper: "#ffffff" },
        divider: "#e6e2f2",
        text: { primary: "#16121f", secondary: "#615a74", disabled: "#9a93ad" },
        action: { hover: "rgb(124 58 237 / 0.06)" },
        warning: { main: "#b45309" },
        surface: { accentSoft: "#f2ecff", borderStrong: "#d6d0e8", dot: "#d9d3ec", code: "#f8f6fd" },
        brand,
      },
    },
    dark: {
      palette: {
        primary: { main: "#a78bfa" },
        secondary: { main: "#e879f9" },
        background: { default: "#0b0a10", paper: "#14111b" },
        divider: "#262130",
        text: { primary: "#f4f1fa", secondary: "#aaa2bd", disabled: "#6f6882" },
        action: { hover: "rgb(167 139 250 / 0.08)" },
        warning: { main: "#fbbf24" },
        surface: { accentSoft: "rgb(167 139 250 / 0.12)", borderStrong: "#342d42", dot: "#26212f", code: "#100e16" },
        brand,
      },
    },
  },
  /* Docqet's breakpoints: sm is 720 rather than MUI's 600, so a phone held sideways still gets the stacked layout. */
  breakpoints: { values: { xs: 0, sm: 720, md: 900, lg: 1200, xl: 1536 } },
  shape: { borderRadius: 3 },
  shadows,
  typography: {
    fontFamily: '"Geist Variable", ui-sans-serif, system-ui, sans-serif',
    fontFamilyMono: '"Geist Mono Variable", ui-monospace, SFMono-Regular, Menlo, monospace',
    /* The hero's headline, shrinking on phones. */
    h1: { fontSize: "clamp(2.4rem, 6vw, 4rem)", fontWeight: 700, lineHeight: 1.05, letterSpacing: "-0.035em" },
    /* Each section's heading. */
    h2: { fontSize: "clamp(1.75rem, 3.6vw, 2.5rem)", fontWeight: 680, lineHeight: 1.15, letterSpacing: "-0.03em" },
    /* A card's heading. */
    h3: { fontSize: "1.125rem", fontWeight: 650, lineHeight: 1.3, letterSpacing: "-0.015em" },
    /* The paragraph under a heading. */
    subtitle1: { fontSize: "1.125rem", lineHeight: 1.6 },
    body1: { lineHeight: 1.65 },
    button: { textTransform: "none", fontWeight: 600 },
    /* The small uppercase label over a section's heading. */
    overline: { fontSize: 12, fontWeight: 650, lineHeight: 1.45, letterSpacing: "0.1em", textTransform: "uppercase" },
  },
  components: {
    MuiCard: {
      defaultProps: { variant: "outlined" },
      styleOverrides: {
        root: ({ theme }) => ({
          borderRadius: 8,
          boxShadow: theme.shadows[1],
          backgroundColor: theme.vars.palette.background.paper,
        }),
      },
    },
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: { root: { borderRadius: 7 } },
    },
    /* The appearance menu: a card like Docqet's popovers, with rounded rows lit in the accent's soft fill. */
    MuiMenu: {
      styleOverrides: {
        paper: ({ theme }) => ({
          backgroundColor: theme.vars.palette.background.paper,
          backgroundImage: "none",
          border: `1px solid ${theme.vars.palette.divider}`,
          borderRadius: 8,
          boxShadow: theme.shadows[8],
        }),
        list: { padding: 6 },
      },
    },
    MuiMenuItem: {
      styleOverrides: {
        root: ({ theme }) => ({
          gap: 10,
          minHeight: 0,
          padding: "7px 10px",
          borderRadius: 5,
          "&:hover, &.Mui-focusVisible, &.Mui-selected, &.Mui-selected:hover, &.Mui-selected.Mui-focusVisible": {
            backgroundColor: theme.vars.palette.surface.accentSoft,
          },
        }),
      },
    },
    MuiTooltip: {
      defaultProps: { describeChild: true, disableInteractive: true, enterDelay: 300, enterNextDelay: 150 },
      styleOverrides: {
        tooltip: ({ theme }) => ({
          fontSize: 12,
          fontWeight: 500,
          borderRadius: 4,
          padding: "5px 9px",
          backgroundColor: theme.vars.palette.grey[900],
        }),
      },
    },
  },
});

export default theme;
