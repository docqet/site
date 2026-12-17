/*
 * Condensed from Docqet's kit/skills/docqet-docs-maintain/docs.md and the concept docs in
 * docqet/domains/authoring/concepts/. The example is
 * examples/hotel-bookings/docqet/domains/guest-stays/capabilities/room-booking.md.
 */
import { CodeBlock } from "../../../components/CodeBlock";
import { DocSection, Points, SubHeading } from "../components/DocSection";
import type { SectionProps } from "../toc";
import { DocTable } from "../components/DocTable";

const TYPES: [string, string, string][] = [
  ["domain", "A part of the business with a language of its own, such as Guest stays.", "decisions"],
  ["feature", "A job the product does, grouping the capabilities that do it.", "domain, capabilities (required), tradeoffs (non-goals), decisions"],
  [
    "capability",
    "One result of value, such as “Clerks book a free room for a guest's stay”. The only doc with a stability level.",
    "domain, stability (required), personas, initiatives, rules, concepts, gaps, tradeoffs, decisions",
  ],
  ["rule", "What must always or never happen, one per file. Its name is the rule in a few words.", "domain, concepts, why"],
  ["concept", "What a word means in this domain.", "domain, confused-with"],
  ["persona", "A type of person the software serves, written as one invented person.", "role, title, image, initiatives"],
  ["initiative", "A body of work, such as the MVP, so it can be seen on its own.", "none beyond name and description"],
  ["mechanism", "Technical: how something works across the whole project, such as deployment.", "applies, meets, gaps, tradeoffs, decisions"],
  ["component", "Technical: one area of the code, named as the code names it.", "capabilities, meets, gaps, tradeoffs, decisions"],
];

const EXAMPLE = `---
docqet: capability
id: room-booking
domain: guest-stays
name: Room booking
description: Clerks book a free room for a guest's stay.
stability: beta
personas: [persona:front-desk-clerk]
rules:
  - rule:no-double-booking
  - rule:minimum-stay
  - rule:same-day-turnover
concepts: [concept:booking, concept:room]
gaps:
  - id: calendar-needs-a-mouse
    name: Calendar needs a mouse
    affects:
      - outcome:usability/beta/everyone
    impact: blocking
    likelihood: certain
    reach: all
    description: >-
      The room calendar can't be used from the keyboard, so clerks need a
      mouse to pick dates.
tradeoffs:
  - id: one-room-per-booking
    name: One room per booking
    description: A booking holds one room, not several.
    benefit: >-
      Booking, changing and cancelling stay simple: each booking is one room
      for one stay.
    drawback: >-
      A family that needs two rooms makes two bookings. Group bookings is
      where several rooms under one name is being explored.
---

## Includes

- Clerks see which rooms are free for a stay.
- Clerks move a booking to new dates.

## Success

- The front desk stops keeping the paper diary alongside the app.`;

export function DocTypes({ id, title }: SectionProps) {
  return (
    <DocSection
      id={id}
      title={title}
      lead={
        <>
          A Markdown file is a Docqet doc when its frontmatter says <code>docqet: &lt;type&gt;</code>. Where the file is doesn&rsquo;t matter.
        </>
      }
      more={[
        { label: "Writing Docqet docs", path: "kit/skills/docqet-docs-maintain/docs.md" },
        { label: "Doc", path: "docqet/domains/authoring/concepts/doc.md" },
        { label: "The concepts", path: "docqet/domains/authoring/domain.md" },
      ]}
    >
      <DocTable
        label="The nine doc types"
        head={["docqet:", "What it is", "Key fields"]}
        minWidth={640}
        rows={TYPES.map(([type, what, fields]) => [<code>{type}</code>, what, fields])}
      />
      <SubHeading>Every doc</SubHeading>
      <Points
        items={[
          <>
            Starts with <code>docqet</code>, its type, then <code>id</code>, then <code>domain</code> for a feature, capability, rule or concept. Then a{" "}
            <code>name</code>, and a <code>description</code> for every type but a rule.
          </>,
          <>
            Links to others by reference, <code>&lt;type&gt;:&lt;id&gt;</code>, such as <code>rule:no-double-booking</code>. A rule or concept in another domain
            adds <code>@&lt;domain&gt;</code>.
          </>,
          "Keeps its structure in frontmatter. The body is optional free Markdown that nothing reads, and no fact is in both.",
          <>
            Can be renamed or moved freely: file names and folders mean nothing. Changing an ID is a breaking change, made with <code>docqet rename</code>.
          </>,
          "Never names pages, buttons, endpoints, tables or functions, if it's a product doc, so a redesign doesn't make it wrong.",
        ]}
      />
      <SubHeading>A real capability</SubHeading>
      <CodeBlock title="examples/hotel-bookings/docqet/domains/guest-stays/capabilities/room-booking.md" code={EXAMPLE} />
    </DocSection>
  );
}
