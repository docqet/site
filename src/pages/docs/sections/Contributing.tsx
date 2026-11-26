/* Condensed from Docqet's CONTRIBUTING.md and README.md ("Contributing"). */
import Link from "@mui/material/Link";
import { links } from "../../../components/links";
import { DocSection, Points } from "../components/DocSection";
import type { SectionProps } from "../toc";
import { DocTable } from "../components/DocTable";

const PLACES: [string, string, string][] = [
  ["CONTRIBUTING.md", links.contributing, "How to set up, and what to check before a pull request"],
  ["The community", links.community, "Questions and open-ended ideas, in its discussions"],
  ["The examples", links.examples, "Made-up projects to look at, documented with Docqet"],
  ["The principles", links.principles, "How Docqet supports software engineering, what it isn't, and what belongs in it"],
];

export function Contributing({ id, title }: SectionProps) {
  return (
    <DocSection
      id={id}
      title={title}
      lead="Docqet is MIT licensed, and contributions are welcome: bug reports, ideas, docs, examples, tests and code."
      more={[
        { label: "CONTRIBUTING.md", path: "CONTRIBUTING.md" },
        { label: "Developing", path: "docs/developing.md" },
      ]}
    >
      <DocTable
        label="Where to go"
        head={["Where", "For"]}
        minWidth={420}
        rows={PLACES.map(([label, href, what]) => [
          <Link href={href} underline="hover" sx={{ fontWeight: 600 }}>
            {label}
          </Link>,
          what,
        ])}
      />
      <Points
        items={[
          "Small fixes, such as typos, broken links and clear bugs, can go straight to a pull request.",
          "Anything larger, such as a new command, a change to the format or a new dependency, starts as an issue, so we can agree on the problem first.",
          "Docqet is documented with Docqet: keep its docs true in the same pull request as the code.",
        ]}
      />
    </DocSection>
  );
}
