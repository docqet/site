import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";
import { Section } from "./Section";

const POINTS = [
  {
    title: "A bug looks like a choice",
    body: "Code shows what software does, not what it should do. A bug looks just like a deliberate choice, and a half-built capability looks finished.",
  },
  {
    title: "Intention drifts",
    body: "What it should do lives in people's heads, or is scattered across wikis, tickets and chat. None of it is linked to the code, so it drifts with every change, and only people who read code can check it.",
  },
  {
    title: "Agents guess",
    body: "AI agents now write much of the code. Without the software's purpose and rules written down, they guess, and explain the bugs as if they were meant.",
  },
];

/* Why Docqet exists, in three short points. */
export function Problem() {
  return (
    <Section id="problem" overline="The problem" title="Nobody can say for sure which parts are ready to rely on">
      <Grid container spacing={{ xs: 4, md: 6 }}>
        {POINTS.map(({ title, body }) => (
          <Grid key={title} size={{ xs: 12, md: 4 }}>
            <Typography variant="h3" sx={{ mb: 1 }}>
              {title}
            </Typography>
            <Typography sx={{ color: "text.secondary" }}>{body}</Typography>
          </Grid>
        ))}
      </Grid>
    </Section>
  );
}
