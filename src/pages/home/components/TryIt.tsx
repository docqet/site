import Grid from "@mui/material/Grid";
import Link from "@mui/material/Link";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { CodeBlock } from "../../../components/CodeBlock";
import { links } from "../../../components/links";
import { Section } from "./Section";

/* From Docqet's README.md. The docker command is split in two to fit the panel. */
const INSTALL = `go install github.com/docqet/docqet/api/cmd/docqet@latest

docqet init --id my-app --name "My App"   # writes docqet.yaml
docqet kit install                        # optional: the agent kit
docqet check                              # exit 1 on any problem
docqet show capability:<id>               # one doc, with what's worked out about it

# to see it in your browser, at http://localhost:8080
docker run -d --name docqet -p 127.0.0.1:8080:8080 \\
  -e MIGRATE=true ghcr.io/docqet/docqet
docqet preview                            # again after each change`;

/* How to start, and where to read on. */
export function TryIt() {
  return (
    <Section id="try-it" overline="Try it" title="Add Docqet to a repository" lead="docqet is one Go program. Install it with Go 1.26 or later." tinted>
      <Grid container spacing={{ xs: 4, md: 6 }}>
        <Grid size={{ xs: 12, md: 7 }}>
          <CodeBlock code={INSTALL} copy />
        </Grid>
        <Grid size={{ xs: 12, md: 5 }}>
          <Stack spacing={2}>
            <Typography sx={{ color: "text.secondary" }}>
              <Link href={links.docs} color="primary">
                Read the docs
              </Link>{" "}
              for the rest, from writing your first docs to checking them in CI.
            </Typography>
            <Typography sx={{ color: "text.secondary" }}>
              <Link href={links.examples} color="primary">
                The examples
              </Link>{" "}
              are made-up projects to look at, and questions and ideas are welcome in{" "}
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
