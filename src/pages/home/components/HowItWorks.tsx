import AccountTreeOutlinedIcon from "@mui/icons-material/AccountTreeOutlined";
import CompareArrowsIcon from "@mui/icons-material/CompareArrows";
import EditNoteOutlinedIcon from "@mui/icons-material/EditNoteOutlined";
import LinkIcon from "@mui/icons-material/Link";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";
import { IntentLoop } from "../../../components/graphics/IntentLoop";
import { Section } from "./Section";

const IDEAS = [
  {
    Icon: EditNoteOutlinedIcon,
    title: "Intention is declared",
    body: "Each capability, rule or gap is a small Markdown doc in the repository, in the domain's words, changed in the same commit as the code.",
  },
  {
    Icon: LinkIcon,
    title: "Evidence is linked",
    body: "Code and tests point back at what they implement and verify, with comments such as docqet:implements and docqet:verifies.",
  },
  {
    Icon: AccountTreeOutlinedIcon,
    title: "State is derived",
    body: "docqet reads both and works out the rest: each rule's evidence, each gap's risk, how mature and ready each part is, and any problems in the docs themselves.",
  },
  {
    Icon: CompareArrowsIcon,
    title: "The difference is the work",
    body: "Where intention and reality differ, Docqet shows it instead of hiding it.",
  },
];

/* What Docqet is: an open format and the tools that read it, drawn as a loop and then in four ideas. */
export function HowItWorks() {
  return (
    <Section
      id="how-it-works"
      overline="What Docqet is"
      title="An open format for what your software is meant to do"
      lead="Write down its capabilities, the rules they follow, the people they serve, how stable each one is, and the gaps and tradeoffs you know about. The tools that read it do the rest."
      tinted
    >
      <Box sx={{ mx: "auto", mb: { xs: 5, md: 7 }, maxWidth: 960 }}>
        <IntentLoop />
      </Box>
      <Grid container spacing={2.5}>
        {IDEAS.map(({ Icon, title, body }) => (
          <Grid key={title} size={{ xs: 12, sm: 6, lg: 3 }}>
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
