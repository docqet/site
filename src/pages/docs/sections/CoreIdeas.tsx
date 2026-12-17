/*
 * Condensed from Docqet's docqet/domains/authoring/domain.md,
 * docqet/domains/authoring/concepts/declared-and-derived.md and
 * kit/skills/docqet-docs-maintain/SKILL.md ("Where things are").
 */
import { CodeBlock } from "../../../components/CodeBlock";
import { IntentLoop } from "../../../components/graphics/IntentLoop";
import { DocSection, P, Points, SubHeading } from "../components/DocSection";
import type { SectionProps } from "../toc";
import { DocTable } from "../components/DocTable";

const LAYOUT = `docqet.yaml              the project's id and name, and its product
docqet/
├── personas/            who it serves, across every domain
├── initiatives/         bodies of work, such as the MVP
├── domains/<domain>/
│   ├── domain.md        a part of the business with its own language
│   ├── features/        a job the product does, listing its capabilities
│   ├── capabilities/    one result of value; the only docs with a level
│   ├── rules/           one rule per file: what must always or never happen
│   └── concepts/        what a word means in this domain
├── mechanisms/          how something works across the whole project
└── components/          one area of the code, and the capabilities relying on it
.docqet/                 written by docqet, gitignored, never edited`;

export function CoreIdeas({ id, title }: SectionProps) {
  return (
    <DocSection
      id={id}
      title={title}
      lead="Everything in Docqet is either declared by people, or derived from what they declared."
      more={[
        { label: "The Authoring domain", path: "docqet/domains/authoring/domain.md" },
        { label: "Declared and derived", path: "docqet/domains/authoring/concepts/declared-and-derived.md" },
        { label: "The kit's skill", path: "kit/skills/docqet-docs-maintain/SKILL.md" },
      ]}
    >
      <DocTable
        label="Declared, linked and derived"
        head={["", "What it is", "Who writes it"]}
        rows={[
          [
            <strong>Intention is declared</strong>,
            "Small Markdown docs in the repository: capabilities, rules, stability levels, gaps, tradeoffs and decisions, in the domain's words.",
            "People and agents, in the same commit as the code",
          ],
          [
            <strong>Evidence is linked</strong>,
            <>
              Comments in code and tests, such as <code>docqet:implements</code> and <code>docqet:verifies</code>, pointing at what they&rsquo;re about.
              Optional at every level.
            </>,
            "People and agents, beside the code",
          ],
          [
            <strong>State is derived</strong>,
            "Each rule's evidence, each gap's risk, how mature and ready each part is, and any problems in the docs.",
            "docqet, worked out from both. Nobody edits it by hand",
          ],
        ]}
      />
      <IntentLoop />
      <Points
        items={[
          "Intention is only ever declared in a repository, so it's reviewed with the code. Servers and other tools read it and show it, but never change it.",
          "Structure is in each doc's frontmatter, never its body. The body is free Markdown for anything more worth saying.",
          "Where intention and reality differ, Docqet shows the difference instead of hiding it.",
        ]}
      />
      <SubHeading>Where things are</SubHeading>
      <P>
        Docs can be anywhere in the repository. Most projects use this layout. Product docs say what the software should do, in the domain&rsquo;s words;
        mechanisms and components are technical docs, in the code&rsquo;s words.
      </P>
      <CodeBlock code={LAYOUT} />
    </DocSection>
  );
}
