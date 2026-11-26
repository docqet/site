import type { ReactNode } from "react";
import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";
import Box from "@mui/material/Box";
import Link from "@mui/material/Link";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { source } from "./source";

type Props = {
  /* The anchor the sidebar and links jump to, such as `annotations` for /docs/#annotations. */
  id: string;
  title: string;
  /* One line saying what the section is about. */
  lead: ReactNode;
  /* The files in Docqet's repository the section is condensed from, linked at its end. */
  more: { label: string; path: string }[];
  children: ReactNode;
};

/* One section of the docs: a heading, a one-line lead, its content, and links to the full version in Docqet's repository. */
export function DocSection({ id, title, lead, more, children }: Props) {
  return (
    <Box
      component="section"
      id={id}
      aria-labelledby={`${id}-title`}
      sx={{
        /*
         * Baseline's scroll-padding-top already keeps a jump below the header. This takes back most of the section's own top padding,
         * so /docs/#annotations lands with its heading just under the header, and the section before it out of the sidebar's band.
         */
        scrollMarginTop: { xs: -24, md: -40 },
        py: { xs: 5, md: 7 },
        borderTop: 1,
        borderColor: "divider",
        "&:first-of-type": { borderTop: 0, pt: 0, scrollMarginTop: 0 },
      }}
    >
      <Typography id={`${id}-title`} variant="h2" sx={{ fontSize: { xs: "1.6rem", md: "1.9rem" } }}>
        {title}
      </Typography>
      <Typography variant="subtitle1" component="p" sx={{ color: "text.secondary", mt: 1.5, mb: 4 }}>
        {lead}
      </Typography>
      <Stack spacing={3}>{children}</Stack>
      <Stack direction="row" spacing={2} useFlexGap sx={{ mt: 4, flexWrap: "wrap", alignItems: "baseline" }}>
        <Typography variant="body2" sx={{ color: "text.secondary", fontWeight: 600 }}>
          Read more:
        </Typography>
        {more.map(({ label, path }) => (
          <Link key={path} href={source(path)} variant="body2" underline="hover" sx={{ display: "inline-flex", alignItems: "center", gap: 0.25 }}>
            {label}
            <ArrowOutwardIcon sx={{ fontSize: 14 }} />
          </Link>
        ))}
      </Stack>
    </Box>
  );
}

/* A heading inside a section. */
export function SubHeading({ children }: { children: ReactNode }) {
  return (
    <Typography variant="h3" sx={{ pt: 1 }}>
      {children}
    </Typography>
  );
}

/* A paragraph in a section, at reading width. */
export function P({ children }: { children: ReactNode }) {
  return <Typography sx={{ maxWidth: 720 }}>{children}</Typography>;
}

/* A short list of points, each a sentence or two. */
export function Points({ items, ordered }: { items: ReactNode[]; ordered?: boolean }) {
  return (
    <Box component={ordered ? "ol" : "ul"} sx={{ m: 0, pl: 3, maxWidth: 720, "& li": { mb: 1, lineHeight: 1.65 }, "& li:last-child": { mb: 0 } }}>
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </Box>
  );
}

/* Something worth stopping on: a single sentence set apart in the accent's soft fill. */
export function Callout({ children }: { children: ReactNode }) {
  return (
    <Box
      sx={(t) => ({
        px: 2.5,
        py: 2,
        borderLeft: `3px solid ${t.vars.palette.primary.main}`,
        borderRadius: 1,
        backgroundColor: t.vars.palette.surface.accentSoft,
        fontWeight: 600,
        maxWidth: 720,
      })}
    >
      {children}
    </Box>
  );
}
