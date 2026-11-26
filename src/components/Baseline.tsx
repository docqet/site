import CssBaseline from "@mui/material/CssBaseline";
import GlobalStyles from "@mui/material/GlobalStyles";

/* What every page starts from: MUI's baseline in the scheme showing, then the few things that have to be global. */
export function Baseline() {
  return (
    <>
      <CssBaseline enableColorScheme />
      <GlobalStyles
        styles={(theme) => ({
          "*": { boxSizing: "border-box" },
          html: { scrollBehavior: "smooth", scrollPaddingTop: 80 },
          "@media (prefers-reduced-motion: reduce)": { html: { scrollBehavior: "auto" } },
          code: { fontFamily: theme.typography.fontFamilyMono, fontSize: "0.92em" },
        })}
      />
    </>
  );
}
