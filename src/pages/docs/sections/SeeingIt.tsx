/*
 * Condensed from Docqet's ui/README.md, with what docqet ui needs from
 * docs/installing.md, docs/developing.md and internal/commands/ui.go.
 */
import Link from "@mui/material/Link";
import { CodeBlock } from "../../../components/CodeBlock";
import { Screenshot } from "../../../components/Screenshot";
import { screenshots } from "../../../components/screenshots";
import { DocSection, P, Points, SubHeading } from "../components/DocSection";
import type { SectionProps } from "../toc";
import { DocTable } from "../components/DocTable";

const UI = `docqet index   # write .docqet/state.json; run it again, then reload, to see a change
docqet ui      # http://127.0.0.1:4100`;

const VIEWS: [string, string][] = [
  ["Overview", "How is it doing? Maturity, readiness and what it still needs, who it's least ready for, where each domain stands, the riskiest gaps"],
  ["Map", "How does it fit together? Domains, features and capabilities on a canvas, with their personas"],
  ["Features", "What can it do? Domains, features and capabilities as a tree"],
  ["Personas", "Who it serves, and how ready it is for each"],
  ["Initiatives", "Bodies of work, such as the MVP, and how ready each is"],
  ["Language", "What the words mean: concepts, and the rules that must hold"],
  ["How it's built", "Mechanisms and components"],
  ["What's left", "Gaps and open decisions, filtered and ordered by any part of risk"],
  ["Decided", "Tradeoffs and non-goals"],
  ["Doc problems", "Contradictions and mistakes in the docs"],
];

export function SeeingIt({ id, title }: SectionProps) {
  return (
    <DocSection
      id={id}
      title={title}
      lead="docqet ui shows a project in the same UI the server serves, on your own machine."
      more={[
        { label: "UI", path: "ui/README.md" },
        { label: "Developing: viewing a project locally", path: "docs/developing.md#viewing-a-project-locally" },
      ]}
    >
      <CodeBlock code={UI} copy />
      <Points
        items={[
          "It's only reachable from your machine: it listens on 127.0.0.1, needs no sign-in, and can't be told to listen anywhere else.",
          "It shows one project, as docqet index last wrote it, and only reads.",
          <>
            The UI is built into the binary when it&rsquo;s built from a checkout after <code>make ui-build</code>, and in the Docker image (see{" "}
            <Link href="#self-host">Run your own server</Link>). A binary from <code>go install</code> doesn&rsquo;t have it.
          </>,
        ]}
      />
      <Screenshot shot={screenshots.overview} />
      <SubHeading>What it shows</SubHeading>
      <P>A nav down the side picks which question you&rsquo;re asking.</P>
      <DocTable label="The UI's sections" head={["Section", "Answers"]} rows={VIEWS.map(([name, answers]) => [<strong>{name}</strong>, answers])} />
      <P>
        Every domain, feature, capability, persona, initiative, concept, rule, mechanism, component and gap has a page of its own, with tabs that each answer
        one question about it.
      </P>
      <Screenshot shot={screenshots.capability} />
      <SubHeading>Maturity and readiness</SubHeading>
      <P>Two different questions, each worked out from capabilities&rsquo; levels. Drafts count toward neither.</P>
      <DocTable
        label="Maturity and readiness"
        head={["", "The question", "How it's worked out"]}
        rows={[
          [<strong>Maturity</strong>, "How far along is the work? For planning.", "An average of its capabilities' levels, shown in one of four bands."],
          [
            <strong>Readiness</strong>,
            "How much can people rely on it? A recommendation.",
            "Maturity less what the open gaps put at stake: maturity × (1 − exposure). Every gap lowers it, an unacceptable one a lot. Shown as Unready, Partial, Viable or Ready, with what it still needs.",
          ],
        ]}
      />
    </DocSection>
  );
}
