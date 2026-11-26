import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import Link from "@mui/material/Link";
import Typography from "@mui/material/Typography";
import { CodeBlock } from "../../../components/CodeBlock";
import { links } from "../../../components/links";
import { Screenshot } from "../../../components/Screenshot";
import { screenshots } from "../../../components/screenshots";
import { Section } from "./Section";

/* From examples/hotel-bookings in Docqet's repository, a made-up project, kept as it is there. */
const RULE = `---
docqet: rule
id: no-double-booking
domain: guest-stays
name: A room can't be double-booked
concepts: [concept:booking, concept:room]
---

Two bookings for the same room can't share a night. A cancelled booking no
longer holds its nights.`;

const CODE = `// docqet:implements rule:no-double-booking@guest-stays component:bookings
export function assertRoomFree(roomId: string, stay: Stay, existing: Booking[]): void {
  const clash = existing.find(
    (booking) =>
      booking.roomId === roomId &&
      booking.status !== "cancelled" &&
      overlaps(booking.stay, stay),
  );
  if (clash) {
    throw new Error(\`Room \${roomId} is already booked for part of that stay\`);
  }
}`;

const TEST = `Feature: Room booking

  # docqet:verifies rule:no-double-booking@guest-stays
  Rule: A room can't be double-booked

    Scenario: A stay that overlaps an existing booking is refused
      Given room 12 is booked from 1 December to 4 December
      When a clerk books room 12 from 3 December to 5 December
      Then the booking is refused`;

const ANNOTATION = /docqet:\w+ \S+/;

/* What it looks like in a repository, one rule, the code that implements it, and the test that verifies it, then the same rule in Docqet's UI. */
export function Example() {
  return (
    <Section
      id="example"
      overline="In your repository"
      title="One rule, the code behind it, and the test that checks it"
      lead={
        <>
          A rule is written in the domain&rsquo;s words, not as a database constraint. The code and tests that keep it point back with a comment, so anyone can
          follow a rule to its evidence. From{" "}
          <Link href={`${links.examples}/hotel-bookings`} color="primary">
            a made-up hotel
          </Link>{" "}
          in Docqet&rsquo;s examples.
        </>
      }
    >
      <Grid container spacing={2.5}>
        <Grid size={{ xs: 12, md: 5 }}>
          <Typography variant="overline" component="h3" sx={{ color: "text.secondary", mb: 1, display: "block" }}>
            The intention
          </Typography>
          <CodeBlock title="docqet/domains/guest-stays/rules/booking/no-double-booking.md" code={RULE} />
        </Grid>
        <Grid size={{ xs: 12, md: 7 }} sx={{ display: "flex", flexDirection: "column", gap: 2.5 }}>
          <div>
            <Typography variant="overline" component="h3" sx={{ color: "text.secondary", mb: 1, display: "block" }}>
              The evidence
            </Typography>
            <CodeBlock title="src/booking/availability.ts" code={CODE} highlight={ANNOTATION} />
          </div>
          <CodeBlock title="features/booking.feature" code={TEST} highlight={ANNOTATION} />
        </Grid>
      </Grid>
      <Box component="figure" sx={{ m: 0, mt: { xs: 6, md: 9 } }}>
        <Typography component="figcaption" variant="subtitle1" sx={{ color: "text.secondary", mb: 3, maxWidth: 680 }}>
          &hellip;and what everyone else sees: the rule in plain words, with the code and tests that keep it.
        </Typography>
        <Screenshot shot={screenshots.rule} />
      </Box>
    </Section>
  );
}
