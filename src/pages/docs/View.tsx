import { useEffect, useRef } from "react";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import { MobileToc, TocList } from "./components/Toc";
import { TOC } from "./toc";
import { useActiveSection } from "./useActiveSection";

const IDS = TOC.map((s) => s.id);

/* Under the 64px sticky header, with room to breathe. */
const SIDEBAR_TOP = 88;

/*
 * docqet.io/docs/: Docqet's own docs, condensed, one section after another.
 * On md and up a sticky sidebar lists the sections and highlights the one
 * being read; below that, a list at the top opens to show them.
 */
export default function Docs() {
  const end = useRef<HTMLDivElement>(null);
  const active = useActiveSection(IDS, end);
  /* The sections are drawn after the browser looks for a link's #section, so jump to it once they're here and the fonts have settled the layout. */
  useEffect(() => {
    const target = window.location.hash && document.getElementById(decodeURIComponent(window.location.hash.slice(1)));
    if (target) void document.fonts.ready.then(() => target.scrollIntoView({ behavior: "instant" }));
  }, []);
  return (
    <Container maxWidth="lg" sx={{ py: { xs: 5, md: 8 } }}>
      <Box component="header" sx={{ mb: { xs: 4, md: 7 }, maxWidth: 760 }}>
        <Typography variant="overline" component="p" sx={{ color: "primary.main", mb: 1.5 }}>
          Docs
        </Typography>
        <Typography variant="h2" component="h1">
          Everything you need to use Docqet
        </Typography>
        <Typography variant="subtitle1" component="p" sx={{ color: "text.secondary", mt: 2 }}>
          Install it, write your first docs, point code at them, and see where your software stands. Each section ends with a link to the full version in
          Docqet&rsquo;s repository.
        </Typography>
      </Box>

      <Box sx={{ display: { md: "grid" }, gridTemplateColumns: "220px minmax(0, 1fr)", columnGap: 7 }}>
        <Box
          component="nav"
          aria-label="Sections"
          sx={{
            display: { xs: "none", md: "block" },
            position: "sticky",
            top: SIDEBAR_TOP,
            alignSelf: "start",
            maxHeight: `calc(100vh - ${SIDEBAR_TOP + 24}px)`,
            overflowY: "auto",
            pb: 2,
          }}
        >
          <Typography variant="overline" component="p" sx={{ color: "text.secondary", mb: 1, pl: 2 }}>
            On this page
          </Typography>
          <TocList entries={TOC} active={active} />
        </Box>

        <Box sx={{ display: { md: "none" }, mb: 5 }}>
          <MobileToc entries={TOC} active={active} />
        </Box>

        <Box
          sx={(t) => ({
            minWidth: 0,
            maxWidth: 840,
            overflowWrap: "break-word",
            "& :not(pre) > code": {
              px: 0.6,
              py: 0.2,
              borderRadius: 1,
              border: `1px solid ${t.vars.palette.divider}`,
              backgroundColor: t.vars.palette.surface.code,
              boxDecorationBreak: "clone",
              WebkitBoxDecorationBreak: "clone",
            },
          })}
        >
          {TOC.map(({ id, title, Section }) => (
            <Section key={id} id={id} title={title} />
          ))}
          <div ref={end} />
        </Box>
      </Box>
    </Container>
  );
}
