/*
 * Condensed from Docqet's ui/README.md, with previewing from
 * docs/installing.md ("See it in your browser") and api/cmd/docqet/README.md
 * (docqet preview).
 */
import Link from "@mui/material/Link";
import { CodeBlock } from "../../../components/CodeBlock";
import { Screenshot } from "../../../components/Screenshot";
import { screenshots } from "../../../components/screenshots";
import { DocSection, P, Points, SubHeading } from "../components/DocSection";
import type { SectionProps } from "../toc";
import { DocTable } from "../components/DocTable";

const SERVER = `docker run -d --name docqet -p 127.0.0.1:8080:8080 -e MIGRATE=true ghcr.io/docqet/docqet`;

const PREVIEW = `docqet preview               # at http://localhost:8080
docqet preview --port 8090   # on another port`;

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
      lead="docqet preview shows your work, committed or not, the way your team's server will show it, on your own machine."
      more={[
        { label: "UI", path: "ui/README.md" },
        { label: "Installing: see it in your browser", path: "docs/installing.md#see-it-in-your-browser" },
        { label: "docqet preview", path: "api/cmd/docqet/README.md#docqet-preview" },
      ]}
    >
      <P>
        Start the server once, with <Link href="https://docs.docker.com/get-docker/">Docker</Link>, and leave it running:
      </P>
      <CodeBlock code={SERVER} copy />
      <P>Then, in your project, send it your work, again after each change, and reload the page:</P>
      <CodeBlock code={PREVIEW} copy />
      <Points
        items={[
          "It sends the working tree, uncommitted changes included, and only ever to your own machine, never to your team's server.",
          "A product's projects show together once you've run it in each of them.",
          <>
            Code is read from the repository&rsquo;s host at <code>HEAD</code>, not from your working tree, so lines can be off by what&rsquo;s changed since.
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
