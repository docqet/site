/* Condensed from Docqet's README.md and docs/installing.md. */
import Link from "@mui/material/Link";
import { CodeBlock } from "../../../components/CodeBlock";
import { DocSection, P, Points, SubHeading } from "../components/DocSection";
import type { SectionProps } from "../toc";

const INSTALL = `go install github.com/docqet/docqet/api/cmd/docqet@latest`;

const DQT = `ln -sf docqet "$(go env GOPATH)/bin/dqt"   # or $(go env GOBIN), if it's set`;

const INIT = `docqet init --id my-app --name "My App"   # writes docqet.yaml
docqet kit install                        # optional, for agents; --agent claude for Claude Code`;

const DOMAIN = `---
docqet: domain
id: bookings
name: Bookings
description: Taking guests' bookings and handling changes to them.
---`;

const CAPABILITY = `---
docqet: capability
id: room-booking
domain: bookings
name: Room booking
description: Clerks book a free room for a guest's stay.
stability: prototype
---`;

const CHECK = `docqet check   # exit 1 on any problem`;

const SEE = `docqet show capability:room-booking   # in the terminal`;

export function GettingStarted({ id, title }: SectionProps) {
  return (
    <DocSection
      id={id}
      title={title}
      lead="docqet is one Go program. Install it, mark a repository as a project, write a doc, and check it."
      more={[
        { label: "README", path: "README.md" },
        { label: "Installing", path: "docs/installing.md" },
      ]}
    >
      <SubHeading>Install</SubHeading>
      <P>With Go 1.26 or later:</P>
      <CodeBlock code={INSTALL} copy />
      <P>
        <code>dqt</code> is the same command under a shorter name: <code>dqt check</code> is <code>docqet check</code>. After <code>go install</code>, link it
        yourself, so completion works for it too:
      </P>
      <CodeBlock code={DQT} copy />

      <SubHeading>Five minutes</SubHeading>
      <Points
        ordered
        items={[
          <>
            <strong>Install</strong> <code>docqet</code>, as above.
          </>,
          <>
            <strong>Make the repository a project.</strong> <code>docqet init</code> writes <code>docqet.yaml</code> and adds <code>.docqet/</code> to{" "}
            <code>.gitignore</code>. The agent kit is optional: it teaches coding agents to keep the docs current (see{" "}
            <Link href="#agents">Working with agents</Link>).
          </>,
          <>
            <strong>Write a first capability</strong>: one result of value, in a domain. Two small Markdown files, anywhere in the repository.
          </>,
          <>
            <strong>Check it.</strong> <code>docqet check</code> reports any problem in the docs, with its file and line.
          </>,
          <>
            <strong>See it</strong>, in the terminal or the browser. <code>docqet preview</code> shows it in the browser, on a server you run on your own
            machine (see <Link href="#ui">Seeing it</Link>).
          </>,
        ]}
      />
      <CodeBlock code={INIT} copy />
      <CodeBlock title="docqet/domains/bookings/domain.md" code={DOMAIN} copy />
      <CodeBlock title="docqet/domains/bookings/capabilities/room-booking.md" code={CAPABILITY} copy />
      <CodeBlock code={CHECK} copy />
      <CodeBlock code={SEE} copy />
      <P>
        From here, point code and tests at what they implement and verify (<Link href="#annotations">Annotations</Link>), and write down the rules, gaps and
        tradeoffs you know about.
      </P>
    </DocSection>
  );
}
