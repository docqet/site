/* Condensed from Docqet's kit/skills/docqet-docs-maintain/gaps-and-decisions.md, with room booking from examples/hotel-bookings. */
import { CodeBlock } from "../../../components/CodeBlock";
import { DocSection, Points, SubHeading } from "../components/DocSection";
import type { SectionProps } from "../toc";
import { DocTable } from "../components/DocTable";

const EXAMPLE = `gaps:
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
      where several rooms under one name is being explored.`;

const DECISION = `decisions:
  - topic: No-shows
    question: >-
      Is a guest who never arrives treated as a late cancellation, or charged
      for the whole stay?`;

export function Gaps({ id, title }: SectionProps) {
  return (
    <DocSection
      id={id}
      title={title}
      lead="Where intention and reality differ. Each is written in the frontmatter of the one doc it's about."
      more={[{ label: "Gaps, tradeoffs and decisions", path: "kit/skills/docqet-docs-maintain/gaps-and-decisions.md" }]}
    >
      <DocTable
        label="Gaps, tradeoffs and decisions"
        head={["Kind", "What it is", "Fields"]}
        rows={[
          [
            <strong>Gap</strong>,
            "Something we intend to close. When and how is up to people, so a gap never says.",
            <>
              <code>id</code>, <code>name</code>, <code>affects</code>, <code>impact</code>, <code>likelihood</code>, <code>reach</code>,{" "}
              <code>description</code>
            </>,
          ],
          [
            <strong>Tradeoff</strong>,
            "Something chosen over an alternative and lived with. It isn't rated: someone already weighed its drawback.",
            <>
              <code>id</code>, <code>name</code>, <code>affects</code>, <code>description</code>, <code>benefit</code>, <code>drawback</code>
            </>,
          ],
          [
            <strong>Decision</strong>,
            "A question about what's intended that nobody has answered. Every one written down is open.",
            <>
              <code>topic</code>, <code>question</code>, <code>affects</code>
            </>,
          ],
        ]}
      />
      <DocTable
        label="Where each is declared"
        head={["Declared on", "Gaps", "Tradeoffs", "Decisions"]}
        rows={[
          ["Capability", "What someone using it would notice", "Limits it has by choice", "Yes"],
          ["Feature", "None: a missing capability is a draft", "Non-goals: capabilities never to build", "Yes"],
          ["Domain", "None", "None", "Yes"],
          ["Mechanism or component", "What only someone working on the code would notice", "Technical choices", "Yes"],
        ]}
      />
      <SubHeading>Rating a gap</SubHeading>
      <DocTable
        label="Gap ratings"
        head={["Field", "Says", "Values, worst first"]}
        rows={[
          [
            <code>impact</code>,
            "How bad it is for those it reaches, if it bit",
            <>
              <code>damaging</code>, <code>blocking</code>, <code>inconvenient</code>, <code>negligible</code>
            </>,
          ],
          [
            <code>likelihood</code>,
            "How likely it is to bite within the next year",
            <>
              <code>certain</code>, <code>expected</code>, <code>possible</code>, <code>unlikely</code>
            </>,
          ],
          [
            <code>reach</code>,
            "How many of the people the software serves it would reach",
            <>
              <code>all</code>, <code>most</code>, <code>some</code>, <code>few</code>
            </>,
          ],
        ]}
      />
      <Points
        items={[
          "Every gap has all three. None has a default, and none needs to be exact: they make the judgement visible, so a person can correct it.",
          "Rate a gap as if people relied on the capability, even an early one. Docqet orders gaps by risk, worked out from the three ratings, the level of each capability the gap is on, and whether it breaks what that level claims.",
        ]}
      />
      <SubHeading>From room booking</SubHeading>
      <CodeBlock title="room-booking.md, frontmatter" code={EXAMPLE} />
      <CodeBlock title="A decision, from the kit" code={DECISION} />
      <Points
        items={[
          <>
            Mark where a gap shows in the code with <code>docqet:gap</code>, and code that looks wrong on purpose with <code>docqet:tradeoff</code>, so nobody
            &ldquo;fixes&rdquo; it.
          </>,
          "Closing a gap removes it and its annotations. A gap we decide never to close becomes a tradeoff, and that's a person's decision.",
          "A decision is answered only with a person's answer: delete it, and write the answer where it belongs, in the same change.",
        ]}
      />
    </DocSection>
  );
}
