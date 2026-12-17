import ComputerOutlinedIcon from "@mui/icons-material/ComputerOutlined";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import GavelOutlinedIcon from "@mui/icons-material/GavelOutlined";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Grid from "@mui/material/Grid";
import Link from "@mui/material/Link";
import Typography from "@mui/material/Typography";
import type { ReactNode } from "react";
import { links } from "../../../components/links";
import { Section } from "./Section";

/* From Docqet's LICENSE, docs/parts.md and api/cmd/docqet/README.md. */
const POINTS: { Icon: typeof GavelOutlinedIcon; title: string; body: ReactNode }[] = [
  {
    Icon: GavelOutlinedIcon,
    title: "MIT licensed",
    body: (
      <>
        The format, the <code>docqet</code> command, the server and the UI are all under{" "}
        <Link href={links.license} color="primary">
          the MIT license
        </Link>
        . The format belongs to no one tool, so anyone can write another that reads it.
      </>
    ),
  },
  {
    Icon: ComputerOutlinedIcon,
    title: "Run it yourself",
    body: (
      <>
        <code>docqet serve</code>, or the{" "}
        <Link href={links.image} color="primary">
          <code>ghcr.io/docqet/docqet</code>
        </Link>{" "}
        image, runs a server for your team. Run the same image on your own machine, and <code>docqet preview</code> shows your work on it before it&rsquo;s
        merged. The server has no sign-in yet, so run it where only your team can reach it.{" "}
        <Link href={`${links.docs}#self-host`} color="primary">
          How to run it
        </Link>
        .
      </>
    ),
  },
  {
    Icon: FavoriteBorderIcon,
    title: "Contributions welcome",
    body: (
      <>
        Issues, ideas and pull requests are all welcome.{" "}
        <Link href={links.contributing} color="primary">
          CONTRIBUTING.md
        </Link>{" "}
        says where to start, and{" "}
        <Link href={links.community} color="primary">
          the community
        </Link>{" "}
        is the place for questions.
      </>
    ),
  },
];

/* Docqet is open source, and you run it yourself: no hosted service in between. */
export function OpenSource() {
  return (
    <Section
      id="open-source"
      overline="Open source"
      title="Open source, and yours to run"
      lead="Docqet is open source. You run it yourself, on your own machine or for your team, and your intention stays in your repository."
    >
      <Grid container spacing={2.5}>
        {POINTS.map(({ Icon, title, body }) => (
          <Grid key={title} size={{ xs: 12, md: 4 }}>
            <Card sx={{ height: "100%" }}>
              <CardContent sx={{ p: 3 }}>
                <Box
                  sx={(t) => ({
                    display: "inline-flex",
                    p: 1,
                    mb: 2,
                    borderRadius: 2,
                    color: t.vars.palette.primary.main,
                    backgroundColor: t.vars.palette.surface.accentSoft,
                  })}
                >
                  <Icon />
                </Box>
                <Typography variant="h3" sx={{ mb: 1 }}>
                  {title}
                </Typography>
                <Typography variant="body2" sx={{ color: "text.secondary", lineHeight: 1.65 }}>
                  {body}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Section>
  );
}
