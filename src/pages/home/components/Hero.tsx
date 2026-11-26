import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import GitHubIcon from "@mui/icons-material/GitHub";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { links } from "../../../components/links";

/* The top of the home page: what Docqet is in a line, where it stands, and the two ways in. */
export function Hero() {
  return (
    <Box
      sx={(t) => ({
        position: "relative",
        overflow: "hidden",
        pt: { xs: 8, md: 14 },
        pb: { xs: 8, md: 12 },
        /* A field of dots behind the content that fades out toward the bottom, like the canvas in Docqet's UI. */
        "&::before": {
          content: '""',
          position: "absolute",
          inset: 0,
          backgroundImage: `radial-gradient(${t.vars.palette.surface.dot} 1px, transparent 1px)`,
          backgroundSize: "22px 22px",
          maskImage: "linear-gradient(to bottom, black 40%, transparent)",
        },
      })}
    >
      <Container maxWidth="md" sx={{ position: "relative", textAlign: "center" }}>
        <Chip label="Prototype · Exploring" variant="outlined" size="small" sx={{ mb: 3, color: "text.secondary", borderColor: "surface.borderStrong" }} />
        <Typography variant="h1">
          See the{" "}
          <Box
            component="span"
            sx={(t) => ({
              background: `linear-gradient(120deg, ${t.vars.palette.primary.main}, ${t.vars.palette.secondary.main})`,
              backgroundClip: "text",
              WebkitBackgroundClip: "text",
              color: "transparent",
            })}
          >
            true state
          </Box>{" "}
          of your software
        </Typography>
        <Typography variant="subtitle1" component="p" sx={{ color: "text.secondary", mt: 3, mx: "auto", maxWidth: 620, fontSize: { md: "1.25rem" } }}>
          What your software is meant to do, written beside the code, linked to the evidence of what it actually does, and readable by everyone with a stake in
          it.
        </Typography>
        <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5} sx={{ justifyContent: "center", mt: 5 }}>
          <Button variant="contained" size="large" href="#try-it" endIcon={<ArrowForwardIcon />}>
            Try it
          </Button>
          <Button variant="outlined" size="large" color="inherit" href={links.github} startIcon={<GitHubIcon />} sx={{ borderColor: "surface.borderStrong" }}>
            View on GitHub
          </Button>
        </Stack>
      </Container>
    </Box>
  );
}
