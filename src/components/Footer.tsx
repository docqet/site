import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Link from "@mui/material/Link";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { links } from "./links";
import { Mark } from "./Logo";

const FOOTER_LINKS = [
  { label: "Docs", href: links.docs },
  { label: "GitHub", href: links.github },
  { label: "Community", href: links.community },
  { label: "Principles", href: links.principles },
  { label: "Contributing", href: links.contributing },
  { label: "Open source", href: "/#open-source" },
  { label: "License", href: links.license },
];

/* The foot of every page: Docqet's docs, where it lives, and that it's open source. */
export function Footer() {
  return (
    <Box component="footer" sx={{ borderTop: 1, borderColor: "divider", py: 5 }}>
      <Container maxWidth="lg">
        <Stack direction={{ xs: "column", sm: "row" }} spacing={3} sx={{ alignItems: { sm: "center" }, justifyContent: "space-between" }}>
          <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
            <Mark size={24} />
            <Typography variant="body2" sx={{ color: "text.secondary" }}>
              © 2026 Exalynt. Docqet is open source,{" "}
              <Link href={links.license} color="inherit">
                MIT licensed
              </Link>
              .
            </Typography>
          </Stack>
          <Stack component="nav" aria-label="Footer" direction="row" spacing={3} useFlexGap sx={{ flexWrap: "wrap" }}>
            {FOOTER_LINKS.map(({ label, href }) => (
              <Link key={label} href={href} variant="body2" color="textSecondary" underline="hover">
                {label}
              </Link>
            ))}
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
}
