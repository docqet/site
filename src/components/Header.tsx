import GitHubIcon from "@mui/icons-material/GitHub";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import IconButton from "@mui/material/IconButton";
import Link from "@mui/material/Link";
import Stack from "@mui/material/Stack";
import Tooltip from "@mui/material/Tooltip";
import { ColorSchemeToggle } from "./ColorSchemeToggle";
import { links } from "./links";
import Logo from "./Logo";

/* The bar along the top of every page: the logo home, Docqet's docs, the repository, and light or dark. It stays put as the page scrolls. */
export function Header() {
  return (
    <Box
      component="header"
      sx={(t) => ({
        position: "sticky",
        top: 0,
        zIndex: t.zIndex.appBar,
        borderBottom: `1px solid ${t.vars.palette.divider}`,
        backgroundColor: `color-mix(in srgb, ${t.vars.palette.background.default} 82%, transparent)`,
        backdropFilter: "blur(12px)",
      })}
    >
      <Container maxWidth="lg" sx={{ display: "flex", alignItems: "center", gap: 1, height: 64 }}>
        <Link href="/" aria-label="Docqet home" underline="none" sx={{ display: "inline-flex", mr: "auto" }}>
          <Logo />
        </Link>
        {/* On a phone only Docs shows, so the bar still fits beside the logo. */}
        <Stack component="nav" aria-label="Main" direction="row" spacing={0.5}>
          <Button color="inherit" href="/#how-it-works" sx={{ display: { xs: "none", sm: "inline-flex" } }}>
            How it works
          </Button>
          <Button color="inherit" href="/#agents" sx={{ display: { xs: "none", sm: "inline-flex" } }}>
            Agents
          </Button>
          <Button color="inherit" href={links.docs}>
            Docs
          </Button>
        </Stack>
        <Tooltip title="Docqet on GitHub">
          <IconButton aria-label="GitHub" href={links.github} sx={{ color: "text.secondary" }}>
            <GitHubIcon sx={{ fontSize: 20 }} />
          </IconButton>
        </Tooltip>
        <ColorSchemeToggle />
      </Container>
    </Box>
  );
}
