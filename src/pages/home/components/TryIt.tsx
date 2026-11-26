import Alert from "@mui/material/Alert";
import Grid from "@mui/material/Grid";
import Link from "@mui/material/Link";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { CodeBlock } from "../../../components/CodeBlock";
import { links } from "../../../components/links";
import { Section } from "./Section";

const INSTALL = `go install github.com/docqet/docqet/cmd/docqet@latest

docqet init --id my-app --name "My App"   # writes docqet.yaml
docqet kit install                        # the agent kit
docqet check                              # exit 1 on any problem`;

/* How to start, and the honest caveat that comes first. */
export function TryIt() {
  return (
    <Section id="try-it" overline="Try it" title="Add Docqet to a repository" lead="docqet is one Go program. Install it with Go 1.26 or later." tinted>
      <Grid container spacing={{ xs: 4, md: 6 }}>
        <Grid size={{ xs: 12, md: 7 }}>
          <CodeBlock code={INSTALL} copy />
        </Grid>
        <Grid size={{ xs: 12, md: 5 }}>
          <Stack spacing={3}>
            <Alert severity="warning" variant="outlined">
              Docqet is a <strong>Prototype</strong>. Anything here, the format included, may change completely or be thrown away. Don&rsquo;t build on it yet.
            </Alert>
            <Typography sx={{ color: "text.secondary" }}>
              <Link href={links.installing} color="primary">
                Installing
              </Link>{" "}
              covers CI, and{" "}
              <Link href={links.examples} color="primary">
                the examples
              </Link>{" "}
              are made-up projects to look at. Questions and ideas are welcome in{" "}
              <Link href={links.community} color="primary">
                the community
              </Link>
              .
            </Typography>
          </Stack>
        </Grid>
      </Grid>
    </Section>
  );
}
