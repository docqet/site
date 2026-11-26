import Box from "@mui/material/Box";
import type { SxProps, Theme } from "@mui/material/styles";
import type { Shot } from "./screenshots";

type Props = {
  shot: Shot;
  /* Load it straight away, for one at the top of a page. */
  eager?: boolean;
  sx?: SxProps<Theme>;
};

/*
 * A screenshot of Docqet's UI in a browser window's frame, in the scheme
 * showing. Both images are in the page, and the scheme's class on <html>
 * hides the other, so it follows the header's toggle as well as the system.
 * A lazy image that isn't displayed is never fetched.
 */
export function Screenshot({ shot, eager, sx }: Props) {
  const img = {
    display: "block",
    width: "100%",
    height: "auto",
  } as const;
  return (
    <Box
      component="figure"
      sx={[
        (t) => ({
          m: 0,
          overflow: "hidden",
          borderRadius: 2,
          border: `1px solid ${t.vars.palette.surface.borderStrong}`,
          backgroundColor: t.vars.palette.background.paper,
          boxShadow: "0 2px 6px rgb(20 10 50 / 0.06), 0 30px 60px -24px rgb(40 20 100 / 0.35)",
        }),
        ...(Array.isArray(sx) ? sx : [sx]),
      ]}
    >
      {/* The window's bar: three dots, as on any desktop. */}
      <Box
        aria-hidden
        sx={(t) => ({
          display: "flex",
          gap: 0.75,
          px: 1.5,
          py: 1.1,
          borderBottom: `1px solid ${t.vars.palette.divider}`,
          "& span": { width: 9, height: 9, borderRadius: "50%", backgroundColor: t.vars.palette.surface.borderStrong },
        })}
      >
        <span />
        <span />
        <span />
      </Box>
      <Box
        component="img"
        src={shot.light}
        alt={shot.alt}
        width={shot.width}
        height={shot.height}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        sx={(t) => ({ ...img, ...t.applyStyles("dark", { display: "none" }) })}
      />
      <Box
        component="img"
        src={shot.dark}
        alt={shot.alt}
        width={shot.width}
        height={shot.height}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        sx={(t) => ({ ...img, display: "none", ...t.applyStyles("dark", { display: "block" }) })}
      />
    </Box>
  );
}
