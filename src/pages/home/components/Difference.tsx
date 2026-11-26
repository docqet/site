import Grid from "@mui/material/Grid";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { Screenshot } from "../../../components/Screenshot";
import { screenshots, type Shot } from "../../../components/screenshots";
import { Section } from "./Section";

/* What someone who never reads the code learns from each view of Docqet's UI, from its made-up hotel. */
const VIEWS: { shot: Shot; title: string; body: string }[] = [
  {
    shot: screenshots.capability,
    title: "What it's meant to be, and what holds it back",
    body: "Room booking is declared Beta, but it's only 15% ready: the calendar still needs a mouse to pick dates. The level is what people said; the gap is what they know is missing.",
  },
  {
    shot: screenshots.persona,
    title: "What it means for the people it serves",
    body: "Maria at the front desk relies on fourteen capabilities. Docqet says how ready they are for her, and what each still needs, without anyone working it out from a list of features.",
  },
  {
    shot: screenshots.left,
    title: "What's left, in one place",
    body: "Every known gap, riskiest first, each rated by how bad it is, how likely, and how many people it reaches, and marked where it breaks what a level claims.",
  },
];

/* Docqet's UI, view by view: where intent and reality differ, in words anyone can read. */
export function Difference() {
  return (
    <Section
      id="difference"
      overline="Know the difference"
      title="One shared view of where intent and reality differ"
      lead="Engineers, product owners, designers, clients and support all see the same thing: what each part is meant to do, how far it has got, and what's left."
      tinted
    >
      <Stack spacing={{ xs: 8, md: 12 }}>
        {VIEWS.map(({ shot, title, body }, i) => (
          <Grid key={title} container spacing={{ xs: 3, md: 6 }} sx={{ alignItems: "center" }}>
            <Grid size={{ xs: 12, md: 4 }} sx={{ order: { md: i % 2 ? 2 : 1 } }}>
              <Typography variant="h3" sx={{ fontSize: { md: "1.375rem" }, mb: 1.5 }}>
                {title}
              </Typography>
              <Typography sx={{ color: "text.secondary" }}>{body}</Typography>
            </Grid>
            <Grid size={{ xs: 12, md: 8 }} sx={{ order: { md: i % 2 ? 1 : 2 } }}>
              <Screenshot shot={shot} />
            </Grid>
          </Grid>
        ))}
      </Stack>
    </Section>
  );
}
