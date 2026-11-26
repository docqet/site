import CodeIcon from "@mui/icons-material/Code";
import GroupsOutlinedIcon from "@mui/icons-material/GroupsOutlined";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Grid from "@mui/material/Grid";
import Link from "@mui/material/Link";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { links } from "../../../components/links";
import { Section } from "./Section";

const AUDIENCES = [
  {
    Icon: CodeIcon,
    title: "People who build the software",
    body: "Engineers and agents, who need to know what it's meant to do before they change it.",
  },
  {
    Icon: GroupsOutlinedIcon,
    title: "People who depend on it",
    body: "Product owners, designers, clients and support, who need to know what they can rely on without reading code.",
  },
];

/* Who Docqet is for, and how agents fit in. */
export function Audience() {
  return (
    <Section
      id="who-its-for"
      overline="Who it's for"
      title="Anyone, technical or not, person or agent"
      lead="See what the software does and for whom, how stable each part is, what's left, and the code and tests behind each rule."
      tinted
    >
      <Grid container spacing={2.5}>
        {AUDIENCES.map(({ Icon, title, body }) => (
          <Grid key={title} size={{ xs: 12, md: 6 }}>
            <Card sx={{ height: "100%" }}>
              <CardContent sx={{ p: 3 }}>
                <Stack direction="row" spacing={2} sx={{ alignItems: "flex-start" }}>
                  <Icon sx={{ color: "primary.main", mt: 0.25 }} />
                  <div>
                    <Typography variant="h3" sx={{ mb: 1 }}>
                      {title}
                    </Typography>
                    <Typography sx={{ color: "text.secondary" }}>{body}</Typography>
                  </div>
                </Stack>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
      <Typography sx={{ color: "text.secondary", mt: 4, maxWidth: 760 }}>
        Docqet works without agents. With them, its{" "}
        <Link href={links.kit} color="primary">
          agent kit
        </Link>{" "}
        has them read the rules before changing code and keep the docs current as they go. Nothing an agent writes counts until a person confirms it.
      </Typography>
    </Section>
  );
}
