/*
 * Condensed from Docqet's docs/parts.md, api/cmd/docqet/README.md (docqet apply
 * and docqet serve), docs/developing.md ("Configuration"), compose.yml, the
 * Dockerfile and .github/workflows/publish.yml, which publishes the image.
 */
import Alert from "@mui/material/Alert";
import { CodeBlock } from "../../../components/CodeBlock";
import { DocSection, P, Points, SubHeading } from "../components/DocSection";
import type { SectionProps } from "../toc";
import { DocTable } from "../components/DocTable";

const RUN = `docqet migrate   # bring the SQLite database up to this version's schema
docqet serve     # on port 8080`;

const DOCKER = `docker run --rm -v docqet-data:/var/lib/docqet -e DATABASE_PATH=/var/lib/docqet/docqet.db \\
  ghcr.io/docqet/docqet docqet migrate
docker run -d -p 8080:8080 -v docqet-data:/var/lib/docqet -e DATABASE_PATH=/var/lib/docqet/docqet.db \\
  ghcr.io/docqet/docqet`;

const SERVER = `server: https://docqet.internal.example.com`;

const APPLY = `docqet apply              # on every push to main
docqet apply --dry-run    # what would be sent`;

const PRODUCT = `# hotel-bookings/docqet.yaml
project:
  id: hotel-bookings
  name: Hotel Bookings
product:
  id: hotel
  name: Hotel

# hotel-billing/docqet.yaml
project:
  id: hotel-billing
  name: Hotel Billing
product:
  id: hotel
  name: Hotel`;

export function SelfHost({ id, title }: SectionProps) {
  return (
    <DocSection
      id={id}
      title={title}
      lead="Docqet is open source, so you run the server yourself. It brings a product's projects together and shows them to everyone with a stake in the software."
      more={[
        { label: "Docqet's parts", path: "docs/parts.md" },
        { label: "docqet serve", path: "api/cmd/docqet/README.md#docqet-serve" },
        { label: "docqet apply", path: "api/cmd/docqet/README.md#docqet-apply" },
        { label: "Configuration", path: "docs/developing.md#configuration" },
        { label: "compose.yml", path: "compose.yml" },
      ]}
    >
      <P>
        The server is the same <code>docqet</code> binary. It keeps everything in one SQLite file, so it runs with nothing beside it, and it never reads a
        repository: everything it holds was sent to it.
      </P>
      <CodeBlock code={RUN} copy />
      <P>
        Or run the image, <code>ghcr.io/docqet/docqet</code>, which always has the UI built in. A binary from <code>go install</code> doesn&rsquo;t, so it
        serves only the API. The image runs <code>docqet serve</code> unless told to run another command. Migrate first, as Docqet&rsquo;s{" "}
        <code>compose.yml</code> does:
      </P>
      <CodeBlock code={DOCKER} copy />
      <DocTable
        label="Server configuration"
        head={["Variable", "Flag", "Default", "What it does"]}
        rows={[
          [<code>PORT</code>, <code>--port</code>, <code>8080</code>, "The port serve listens on"],
          [<code>DATABASE_PATH</code>, <code>--database</code>, <code>data/docqet.db</code>, "The server's SQLite database"],
          [<code>LOG_LEVEL</code>, <code>--log-level</code>, <code>info</code>, "The lowest level logged: debug, info, warn, error"],
          [<code>LOG_FORMAT</code>, <code>--log-format</code>, <code>json</code>, "json for log pipelines, text for reading"],
        ]}
      />
      <SubHeading>Sending it states</SubHeading>
      <P>
        Each project says where its server is in <code>docqet.yaml</code>, or in <code>DOCQET_SERVER</code>, which wins. Then CI runs <code>docqet apply</code>{" "}
        on the main branch.
      </P>
      <CodeBlock title="docqet.yaml" code={SERVER} />
      <CodeBlock code={APPLY} copy />
      <Points
        items={[
          <>
            It sends each new commit on the main branch, oldest first. A project&rsquo;s first apply sends <code>HEAD</code> alone, unless <code>--from</code>{" "}
            says where to start.
          </>,
          "Sending a commit twice changes nothing, so a retried CI job is harmless.",
          "What leaves the repository is the state: every doc's frontmatter and body, and for each annotation its file, line and the one line of code below it. No other code.",
        ]}
      />
      <SubHeading>Several projects, one product</SubHeading>
      <P>
        Projects that name the same <code>product</code> in their <code>docqet.yaml</code> are shown together, as one product. Where two say different things,
        Docqet shows the contradiction rather than picking one.
      </P>
      <CodeBlock code={PRODUCT} />
      <Alert severity="warning" variant="outlined">
        The server has no sign-in yet, and one server serves one client. Run it where only your team can reach it, such as on a private network.
      </Alert>
    </DocSection>
  );
}
