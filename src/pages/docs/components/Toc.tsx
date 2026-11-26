import { useRef, useState, type MouseEvent } from "react";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import Accordion from "@mui/material/Accordion";
import AccordionDetails from "@mui/material/AccordionDetails";
import AccordionSummary from "@mui/material/AccordionSummary";
import Box from "@mui/material/Box";
import Link from "@mui/material/Link";
import Typography from "@mui/material/Typography";

type Entry = { id: string; title: string };

type ListProps = {
  entries: Entry[];
  /* The section being read, highlighted. */
  active: string;
  /* Called when a link is clicked, with the section it goes to, such as to close the list on a phone first. */
  onFollow?: (e: MouseEvent, id: string) => void;
};

/* The sections as a list of links, the one being read in the accent color with a bar beside it. */
export function TocList({ entries, active, onFollow }: ListProps) {
  return (
    <Box component="ol" sx={{ listStyle: "none", m: 0, p: 0 }}>
      {entries.map(({ id, title }) => {
        const current = id === active;
        return (
          <li key={id}>
            <Link
              href={`#${id}`}
              onClick={onFollow && ((e) => onFollow(e, id))}
              underline="none"
              aria-current={current ? "location" : undefined}
              sx={(t) => ({
                display: "block",
                py: 0.75,
                pl: 1.75,
                fontSize: 14,
                lineHeight: 1.4,
                borderLeft: `2px solid ${current ? t.vars.palette.primary.main : t.vars.palette.divider}`,
                color: current ? t.vars.palette.primary.main : t.vars.palette.text.secondary,
                fontWeight: current ? 600 : 500,
                "&:hover": { color: t.vars.palette.text.primary },
              })}
            >
              {title}
            </Link>
          </li>
        );
      })}
    </Box>
  );
}

/*
 * On a phone, the sections in a list that opens from the top of the page,
 * saying which one is being read. Following a link closes the list first and
 * jumps once it has closed, since closing moves everything below it up.
 */
export function MobileToc({ entries, active }: Omit<ListProps, "onFollow">) {
  const [open, setOpen] = useState(false);
  const pending = useRef<string | null>(null);
  const current = entries.find((e) => e.id === active);
  const follow = (e: MouseEvent, id: string) => {
    e.preventDefault();
    pending.current = id;
    setOpen(false);
  };
  const jump = () => {
    const id = pending.current;
    pending.current = null;
    if (!id) return;
    window.history.pushState(null, "", `#${id}`);
    document.getElementById(id)?.scrollIntoView();
  };
  return (
    <Accordion
      expanded={open}
      onChange={(_, expanded) => setOpen(expanded)}
      slotProps={{ transition: { onExited: jump } }}
      disableGutters
      variant="outlined"
      sx={(t) => ({ borderRadius: 2, backgroundColor: t.vars.palette.background.paper, "&::before": { display: "none" } })}
    >
      <AccordionSummary expandIcon={<ExpandMoreIcon />} aria-controls="docs-toc" id="docs-toc-header">
        <Box sx={{ minWidth: 0 }}>
          <Typography variant="body2" sx={{ fontWeight: 650 }}>
            On this page
          </Typography>
          {current && (
            <Typography variant="caption" sx={{ color: "text.secondary", display: "block" }} noWrap>
              {current.title}
            </Typography>
          )}
        </Box>
      </AccordionSummary>
      <AccordionDetails id="docs-toc" sx={{ pt: 0 }}>
        <nav aria-label="On this page">
          <TocList entries={entries} active={active} onFollow={follow} />
        </nav>
      </AccordionDetails>
    </Accordion>
  );
}
