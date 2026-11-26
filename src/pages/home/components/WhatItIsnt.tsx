import BlockOutlinedIcon from "@mui/icons-material/BlockOutlined";
import Grid from "@mui/material/Grid";
import Link from "@mui/material/Link";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { links } from "../../../components/links";
import { Section } from "./Section";

/* From "What Docqet isn't" in Docqet's principles. */
const NOT = [
  { title: "A task tracker or roadmap", body: "It shows what's missing and what each level expects, never who will do the work or when." },
  { title: "A test runner or quality gate", body: "It doesn't run tests or decide whether the software passes. It shows the evidence for people to judge." },
  { title: "A guarantee of accuracy", body: "People write intention and annotations, and people make mistakes. Docqet gets you closer to the truth." },
  { title: "A copy of what the code says", body: "Lists of endpoints, tables or services, and diagrams drawn from the code, stay in the code." },
  { title: "A score to maximize", body: "Maturity is an indication, not a target. Readiness is a recommendation, and comes with what's left." },
  {
    title: "A second place to change intention",
    body: "Intention is only changed in a repository, so it's reviewed with the code. Other tools read it, never edit it.",
  },
];

/* What Docqet deliberately isn't, so nobody mistakes it for something else. */
export function WhatItIsnt() {
  return (
    <Section
      id="what-it-isnt"
      overline="What it isn't"
      title="It informs judgment. People make the call."
      lead={
        <>
          Docqet shows what&rsquo;s missing and the evidence for what holds; people decide what it means and when to act. See{" "}
          <Link href={links.principles} color="primary">
            Docqet&rsquo;s principles
          </Link>
          .
        </>
      }
      tinted
    >
      <Grid container spacing={{ xs: 3, md: 4 }}>
        {NOT.map(({ title, body }) => (
          <Grid key={title} size={{ xs: 12, sm: 6, md: 4 }}>
            <Stack direction="row" spacing={1.5}>
              <BlockOutlinedIcon sx={{ color: "text.disabled", fontSize: 20, mt: 0.25 }} />
              <div>
                <Typography variant="h3" sx={{ fontSize: "1rem", mb: 0.5 }}>
                  {title}
                </Typography>
                <Typography variant="body2" sx={{ color: "text.secondary", lineHeight: 1.65 }}>
                  {body}
                </Typography>
              </div>
            </Stack>
          </Grid>
        ))}
      </Grid>
    </Section>
  );
}
