/*
 * Condensed from Docqet's kit/skills/docqet-docs-maintain/stability.md,
 * docqet/domains/authoring/concepts/stability-level.md and
 * docqet/domains/authoring/concepts/rubric.md.
 */
import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";
import { CodeBlock } from "../../../components/CodeBlock";
import { Callout, DocSection, P, Points, SubHeading } from "../components/DocSection";
import type { SectionProps } from "../toc";
import { DocTable } from "../components/DocTable";

const NO_PROMISE = "No compatibility promise. Take the quickest path.";

const LEVELS: [string, string, string, string, string][] = [
  ["Draft", "draft", "Not started", "Declared, with no work started. Not a level: it claims nothing.", NO_PROMISE],
  [
    "Prototype",
    "prototype",
    "Exploring",
    "Explores an idea so we can choose a direction. Data may be fake. May change completely or be thrown away.",
    NO_PROMISE,
  ],
  ["Alpha", "alpha", "Developing", "Works, but still taking shape. Frequent breaking changes and bugs.", NO_PROMISE],
  [
    "Beta",
    "beta",
    "Refining",
    "Settled enough for real use. Occasional breaking changes and bugs, announced ahead when we can.",
    "Non-breaking, unless someone decides otherwise.",
  ],
  [
    "GA",
    "ga",
    "Stable",
    "Keeps working as it does today. Breaking changes are rare, announced, and come with time to move over.",
    "Non-breaking only. A breaking change is a new capability or version, while the current one keeps working.",
  ],
];

const QUALITIES: [string, string][] = [
  ["Utility", "Is it worth building, and is this the right way to build it?"],
  ["Usability", "Can its users learn and use it on their own?"],
  ["Functionality", "Does it do what it should, and keep doing it?"],
  ["Reliability", "Does it keep working when something goes wrong?"],
  ["Efficiency", "Is it fast enough, at a cost that makes sense?"],
  ["Security", "Is it protected, and does it follow the rules?"],
  ["Compatibility", "Does it fit with what's around it?"],
  ["Observability", "When something goes wrong, does someone find out and see why?"],
  ["Maintainability", "Is it easy to understand and change?"],
  ["Supportability", "Who's responsible, and where do people turn?"],
];

const RUBRIC = `docqet rubric --level beta                            # everything Beta expects
docqet rubric --for capability:room-booking --to ga   # what promoting it needs`;

export function Stability({ id, title }: SectionProps) {
  return (
    <DocSection
      id={id}
      title={title}
      lead="Every capability that's been started is at a level. It says how much people can depend on it right now, not how good it is."
      more={[
        { label: "Stability", path: "kit/skills/docqet-docs-maintain/stability.md" },
        { label: "Stability level", path: "docqet/domains/authoring/concepts/stability-level.md" },
        { label: "Stability rubric", path: "docqet/domains/authoring/concepts/rubric.md" },
      ]}
    >
      <DocTable
        label="Stability levels"
        head={["Level", "stability:", "How stable", "What it means", "What a change may break"]}
        minWidth={760}
        rows={LEVELS.map(([name, value, how, means, breaks]) => [<strong>{name}</strong>, <code>{value}</code>, how, means, breaks])}
      />
      <Points
        items={[
          "Draft → Prototype → Alpha → Beta → GA. A draft becomes a Prototype when work starts. Every other move is a person's decision, never something Docqet works out.",
          "A part several capabilities share, such as a table or a component, holds to the strictest of their levels.",
          "Beta is the bar for real use.",
        ]}
      />
      <SubHeading>The rubric</SubHeading>
      <P>
        What each level generally expects, in ten qualities, each a question someone asks before depending on the work. It&rsquo;s built into{" "}
        <code>docqet</code>, and the same for every project.
      </P>
      <Grid container spacing={1.5} component="ul" sx={{ m: 0, p: 0, listStyle: "none" }}>
        {QUALITIES.map(([name, question]) => (
          <Grid key={name} size={{ xs: 12, sm: 6 }} component="li">
            <Box sx={{ display: "flex", gap: 1.5, alignItems: "baseline" }}>
              <Chip label={name} size="small" color="primary" variant="outlined" sx={{ flexShrink: 0, minWidth: 116, fontWeight: 600 }} />
              <Typography variant="body2" sx={{ color: "text.secondary" }}>
                {question}
              </Typography>
            </Box>
          </Grid>
        ))}
      </Grid>
      <CodeBlock code={RUBRIC} copy />
      <Points
        items={[
          "It's a guideline, not a gate. Work can be called a level, GA included, with outcomes unmet. What's unmet is written down as a gap, or a tradeoff if it's on purpose.",
          "An outcome that applies is met unless a gap, tradeoff or open decision affects it. Declaring a level claims everything it expects, except what's written down.",
          "Judgment about the work wins over the wording of any outcome.",
        ]}
      />
      <Callout>
        A level is a ceiling as well as a floor. Each outcome&rsquo;s overengineering examples show work that&rsquo;s likely too much at that level.
      </Callout>
    </DocSection>
  );
}
