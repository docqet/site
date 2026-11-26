import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import GitHubIcon from "@mui/icons-material/GitHub";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { links } from "../../../components/links";
import { Screenshot } from "../../../components/Screenshot";
import { screenshots } from "../../../components/screenshots";

/* The top of the home page: what Docqet is in a line, the two ways in, and what it looks like. */
export function Hero() {
  return (
    <Box
      sx={(t) => ({
        position: "relative",
        pt: { xs: 8, md: 14 },
        /* A field of dots behind the content that fades out toward the bottom, like the canvas in Docqet's UI. */
        "&::before": {
          content: '""',
          position: "absolute",
          inset: 0,
          backgroundImage: `radial-gradient(${t.vars.palette.surface.dot} 1px, transparent 1px)`,
          backgroundSize: "22px 22px",
          maskImage: "linear-gradient(to bottom, black 30%, transparent 70%)",
        },
      })}
    >
      <Container maxWidth="md" sx={{ position: "relative", textAlign: "center" }}>
        <Typography variant="h1">
          Intent as{" "}
          <Box
            component="span"
            sx={(t) => ({
              background: `linear-gradient(120deg, ${t.vars.palette.primary.main}, ${t.vars.palette.secondary.main})`,
              backgroundClip: "text",
              WebkitBackgroundClip: "text",
              color: "transparent",
            })}
          >
            Code.
          </Box>
        </Typography>
        <Typography variant="subtitle1" component="p" sx={{ mt: 3, fontWeight: 600, fontSize: { xs: "1.25rem", md: "1.5rem" }, lineHeight: 1.4 }}>
          Say what it&apos;s for. See where it stands. Know what&apos;s left.
        </Typography>
        <Typography variant="subtitle1" component="p" sx={{ color: "text.secondary", mt: 2, mx: "auto", maxWidth: 620, fontSize: { md: "1.25rem" } }}>
          What your software is meant to do, written beside the code, linked to the evidence of what it actually does, and readable by everyone with a stake in
          it.
        </Typography>
        <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5} sx={{ justifyContent: "center", mt: 5 }}>
          <Button variant="contained" size="large" href={`${links.docs}#getting-started`} endIcon={<ArrowForwardIcon />}>
            Get started
          </Button>
          <Button variant="outlined" size="large" color="inherit" href={links.github} startIcon={<GitHubIcon />} sx={{ borderColor: "surface.borderStrong" }}>
            View on GitHub
          </Button>
        </Stack>
      </Container>
      {/*
       * Docqet's UI, wider than the text. Its lower part fades into the page and
       * runs on under the next section's heading, so the hero has no hard edge.
       */}
      <Container maxWidth="lg" sx={{ position: "relative", mt: { xs: 6, md: 9 }, mb: { xs: -4, md: -8 } }}>
        <Box
          aria-hidden
          sx={(t) => ({
            position: "absolute",
            inset: "8% 10% 30%",
            background: `radial-gradient(closest-side, ${t.vars.palette.primary.main}, transparent)`,
            opacity: 0.18,
            filter: "blur(48px)",
          })}
        />
        <Box sx={{ position: "relative", maskImage: "linear-gradient(to bottom, black 62%, transparent 98%)" }}>
          <Screenshot shot={screenshots.overview} eager />
        </Box>
      </Container>
    </Box>
  );
}
