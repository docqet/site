/*
 * Condensed from Docqet's kit/skills/docqet-docs-maintain/annotations.md and
 * docqet/domains/authoring/concepts/problem.md. The examples are from
 * examples/hotel-bookings.
 */
import { CodeBlock } from "../../../components/CodeBlock";
import { DocSection, Points, SubHeading } from "../components/DocSection";
import type { SectionProps } from "../toc";
import { DocTable } from "../components/DocTable";

const SYNTAX = `docqet:<verb> <type>:<id> [<type>:<id> ...]`;

const TS = `// docqet:implements capability:room-booking component:bookings
// docqet:gap component:bookings#clashes-logged-as-unknown
export async function saveBooking(db: Pool, booking: Booking): Promise<void> {`;

const SQL = `  -- docqet:implements rule:no-double-booking@guest-stays component:bookings
  -- docqet:tradeoff component:bookings#constraint-not-lock
  EXCLUDE USING gist (room_id WITH =, nights WITH &&) WHERE (status <> 'cancelled')`;

const FEATURE = `  # docqet:verifies rule:no-double-booking@guest-stays
  Rule: A room can't be double-booked`;

const ANNOTATION = /docqet:(?:[a-z]+|<verb>)/;

const PROBLEMS: [string, string][] = [
  ["unknown-id", "A link, annotation, affects or domain names a doc, gap or tradeoff that doesn't exist."],
  ["invalid-frontmatter", "A required field is missing, or a value isn't allowed."],
  ["duplicate-id", "Two docs of one type share an ID, or a doc has two gaps or tradeoffs with the same key."],
  ["broken-link", "A relative link in a doc's body or a text value doesn't resolve."],
  ["unlinked-rule", "No capability follows a rule."],
  ["in-two-features", "More than one feature lists the same capability."],
  ["contradiction", "Contributions from different projects that should agree don't."],
  ["invalid-annotation", "An annotation names a rule without its domain."],
  ["unknown-outcome", "An outcome named in affects or meets isn't in the stability rubric."],
  [
    "invalid-trailer",
    "With --commits, a Docqet-Became trailer that's malformed, names something that didn't exist before or doesn't exist after, or is outside the trailer block.",
  ],
];

export function Annotations({ id, title }: SectionProps) {
  return (
    <DocSection
      id={id}
      title={title}
      lead="A comment in code, tests or config that ties a place in the repository to Docqet, in whatever comment syntax the file uses."
      more={[
        { label: "Annotations", path: "kit/skills/docqet-docs-maintain/annotations.md" },
        { label: "Problem", path: "docqet/domains/authoring/concepts/problem.md" },
      ]}
    >
      <CodeBlock code={SYNTAX} highlight={ANNOTATION} />
      <DocTable
        label="Annotation verbs"
        head={["Verb", "Says", "Names"]}
        rows={[
          [
            <code>implements</code>,
            "This place makes it so",
            <>
              <code>rule:</code>, <code>capability:</code>, <code>mechanism:</code>, <code>component:</code>
            </>,
          ],
          [
            <code>verifies</code>,
            "This place checks that it holds or works",
            <>
              <code>rule:</code>, <code>capability:</code>, <code>mechanism:</code>, <code>component:</code>
            </>,
          ],
          [<code>gap</code>, "A known gap shows here, in place of a bare TODO", "A gap's ID"],
          [<code>tradeoff</code>, "This is deliberate, though it may look wrong, so nobody “fixes” it", "A tradeoff's ID"],
        ]}
      />
      <CodeBlock title="src/booking/repository.ts" code={TS} highlight={ANNOTATION} />
      <CodeBlock title="db/migrations/001_bookings.sql" code={SQL} highlight={ANNOTATION} />
      <CodeBlock title="features/booking.feature" code={FEATURE} highlight={ANNOTATION} />
      <SubHeading>Where it goes</SubHeading>
      <Points
        items={[
          "It's about the first line below it that isn't blank or another annotation. Put it directly above the function, test, constraint or step. One at the top of a file stands for the whole file.",
          <>
            A rule always names its domain, as <code>rule:&lt;id&gt;@&lt;domain&gt;</code>, since code is in no domain.
          </>,
          "Annotations go in code, tests and config, never in a Docqet doc.",
          "Annotations are claims: add one only where it's true. None is fine. Something with no evidence holds on trust.",
          <>
            <code>docqet touches &lt;file&gt;</code> shows what each annotation in a file names, and where it lands.
          </>,
        ]}
      />
      <SubHeading>What docqet check catches</SubHeading>
      <DocTable label="Problem types" head={["Problem", "Raised when"]} rows={PROBLEMS.map(([type, when]) => [<code>{type}</code>, when])} />
      <Points
        items={[
          "Problems are about the docs, never the software: they hold together or they don't.",
          "It reads frontmatter and annotations, never meaning. It can't catch an annotation that's missing, or one left on code that's no longer about what it names, so keep them true as code moves.",
        ]}
      />
    </DocSection>
  );
}
