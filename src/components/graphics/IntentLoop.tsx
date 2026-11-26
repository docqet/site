import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import type { Theme } from "@mui/material/styles";
import Typography from "@mui/material/Typography";
import { Mark } from "../Logo";

const LABEL =
  "How Intent as Code works. Intent is small Markdown docs in docqet/, such as the rule no-double-booking: a room can't be double-booked. " +
  "Code and tests point back at it through comments such as docqet:implements and docqet:verifies, and docqet shows the link both ways. Where they differ is the work. " +
  "Both flow into docqet, which derives evidence, maturity, readiness and risk. That becomes one shared view, read by product, design, support, engineers and agents.";

/* The connectors' color: the accent, softened, a step less in dark, where it would fade into the page. Set on the graphic, read by its parts. */
const lineColor = (t: Theme) => ({
  "--line": t.alpha(t.vars.palette.primary.main, 0.45),
  ...t.applyStyles("dark", { "--line": t.alpha(t.vars.palette.primary.main, 0.6) }),
});
const LINE = "var(--line)";
const EDGE = `1.5px solid ${LINE}`;

/*
 * How Intent as Code works, as a diagram: intent in docqet/ and the code and
 * tests that point back at it, linked both ways, flowing into docqet, which
 * derives the state everyone reads as one shared view. Side by side from md,
 * stacked on phones.
 */
export function IntentLoop() {
  return (
    <Box role="img" aria-label={LABEL} sx={(t) => ({ width: "100%", maxWidth: 920, mx: "auto", ...lineColor(t) })}>
      <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "1fr 168px 1fr" } }}>
        <Side
          title="Intent"
          lead={
            <>
              Small Markdown docs in <Mono>docqet/</Mono>
            </>
          }
        >
          <Panel file="docqet/…/no-double-booking.md">
            <Line muted>---</Line>
            <Field name="docqet" value="rule" accent />
            <Field name="id" value="no-double-booking" />
            <Field name="name" value="A room can't be double-booked" />
            <Line muted>---</Line>
            <Box sx={{ mt: 1, color: "text.secondary", fontFamily: "fontFamily", fontSize: 13.5, lineHeight: 1.55 }}>
              Two bookings for the same room can&apos;t share a night.
            </Box>
          </Panel>
        </Side>
        <Link />
        <Side title="Code & tests" lead="Comments that point back at what they implement and verify">
          <Panel file="src/booking/availability.ts">
            <Annotation marker="//" verb="docqet:implements" />
          </Panel>
          <Panel file="features/booking.feature">
            <Annotation marker="#" verb="docqet:verifies" />
          </Panel>
        </Side>
      </Box>
      <Converge />
      <Card
        sx={(t) => ({
          maxWidth: 460,
          mx: "auto",
          p: { xs: 2, sm: 2.5 },
          textAlign: "center",
          borderColor: t.alpha(t.vars.palette.primary.main, 0.35),
          backgroundImage: `linear-gradient(180deg, ${t.vars.palette.surface.accentSoft}, transparent)`,
        })}
      >
        <Box sx={{ display: "inline-flex", alignItems: "center", gap: 1, mb: 1.25 }}>
          <Mark size={24} />
          <Typography component="span" sx={{ fontFamily: "fontFamilyMono", fontWeight: 600, fontSize: 16, letterSpacing: "-0.01em" }}>
            docqet
          </Typography>
          <Typography component="span" variant="body2" sx={{ color: "text.secondary" }}>
            derives
          </Typography>
        </Box>
        <Pills items={["evidence", "maturity", "readiness", "risk"]} />
      </Card>
      <Arrow length={32} />
      <Card sx={{ maxWidth: 460, mx: "auto", p: { xs: 2, sm: 2.5 }, textAlign: "center" }}>
        <Typography component="div" variant="h3" sx={{ mb: 0.25 }}>
          One shared view
        </Typography>
        <Typography component="div" variant="body2" sx={{ color: "text.secondary", mb: 1.5 }}>
          read by
        </Typography>
        <Pills items={["product", "design", "support", "engineers", "agents"]} quiet />
      </Card>
    </Box>
  );
}

/* One side of the loop: a card with a title, a line under it, and its files. */
function Side({ title, lead, children }: { title: string; lead: React.ReactNode; children: React.ReactNode }) {
  return (
    <Card sx={{ p: { xs: 2, sm: 2.5 }, display: "flex", flexDirection: "column", gap: 1.5 }}>
      <Box>
        <Typography component="div" variant="overline" sx={{ color: "primary.main", display: "block", mb: 0.25 }}>
          {title}
        </Typography>
        <Typography component="div" variant="body2" sx={{ color: "text.secondary", lineHeight: 1.5 }}>
          {lead}
        </Typography>
      </Box>
      {children}
    </Card>
  );
}

/* A file's lines, under its name. */
function Panel({ file, children }: { file: string; children: React.ReactNode }) {
  return (
    <Box sx={(t) => ({ border: `1px solid ${t.vars.palette.divider}`, borderRadius: "6px", backgroundColor: t.vars.palette.surface.code, overflow: "hidden" })}>
      <Box
        sx={{
          px: 1.5,
          py: 0.75,
          borderBottom: 1,
          borderColor: "divider",
          color: "text.secondary",
          fontFamily: "fontFamilyMono",
          fontSize: 11.5,
          overflowWrap: "anywhere",
        }}
      >
        {file}
      </Box>
      <Box sx={{ px: 1.5, py: 1.25, fontFamily: "fontFamilyMono", fontSize: 12.5, lineHeight: 1.7 }}>{children}</Box>
    </Box>
  );
}

/* A line of a file, wrapping with a hanging indent rather than overflowing. */
function Line({ muted, children }: { muted?: boolean; children: React.ReactNode }) {
  return <Box sx={{ pl: "2ch", textIndent: "-2ch", overflowWrap: "anywhere", color: muted ? "text.disabled" : "text.primary" }}>{children}</Box>;
}

/* A frontmatter field: its name muted, its value plain or in the accent. */
function Field({ name, value, accent }: { name: string; value: string; accent?: boolean }) {
  return (
    <Line>
      <Box component="span" sx={{ color: "text.secondary" }}>
        {name}:
      </Box>{" "}
      <Box component="span" sx={accent ? { color: "primary.main", fontWeight: 600 } : undefined}>
        {value}
      </Box>
    </Line>
  );
}

/* A comment pointing back at the rule, with its verb in the accent. */
function Annotation({ marker, verb }: { marker: string; verb: string }) {
  return (
    <Line>
      <Box component="span" sx={{ color: "text.disabled" }}>
        {marker}
      </Box>{" "}
      <Box component="span" sx={{ color: "primary.main", fontWeight: 600 }}>
        {verb}
      </Box>{" "}
      {/* Kept whole, so it wraps at the space before it rather than at a hyphen. */}
      <Box component="span" sx={{ display: "inline-block", textIndent: 0 }}>
        rule:no-double-booking@guest-stays
      </Box>
    </Line>
  );
}

/* Code-like words inside a sentence. */
function Mono({ children }: { children: React.ReactNode }) {
  return (
    <Box component="span" sx={{ fontFamily: "fontFamilyMono", fontSize: "0.92em", color: "text.primary" }}>
      {children}
    </Box>
  );
}

/* A row of words in small pills: the accent's soft fill, or `quiet` for outlined. */
function Pills({ items, quiet }: { items: string[]; quiet?: boolean }) {
  return (
    <Box sx={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 0.75 }}>
      {items.map((item) => (
        <Box
          key={item}
          component="span"
          sx={(t) => ({
            px: 1.25,
            py: 0.25,
            borderRadius: 99,
            fontSize: 13,
            fontWeight: 550,
            border: `1px solid ${quiet ? t.vars.palette.divider : t.alpha(t.vars.palette.primary.main, 0.25)}`,
            color: quiet ? t.vars.palette.text.primary : t.vars.palette.primary.main,
            backgroundColor: quiet ? t.vars.palette.surface.code : t.vars.palette.background.paper,
          })}
        >
          {item}
        </Box>
      ))}
    </Box>
  );
}

/* Code and tests pointing back at the intent, with its caption: across from md, up on phones. The doc never lists code; the comments point at it. */
function Link() {
  const caption = (
    <Typography component="div" variant="body2" sx={{ color: "text.secondary", fontSize: 13, lineHeight: 1.4, fontStyle: "italic", textWrap: "balance" }}>
      Where they differ is the work.
    </Typography>
  );
  return (
    <>
      <Box sx={{ display: { xs: "none", md: "flex" }, flexDirection: "column", justifyContent: "center", alignItems: "stretch", gap: 1, px: 1.5 }}>
        <Box sx={{ display: "flex", alignItems: "center", color: LINE }}>
          <Head direction="left" />
          <Box sx={{ flex: 1, height: 1.5, bgcolor: "currentColor" }} />
        </Box>
        <Box sx={{ textAlign: "center" }}>{caption}</Box>
      </Box>
      <Box sx={{ display: { xs: "grid", md: "none" }, gridTemplateColumns: "1fr auto 1fr", alignItems: "center", columnGap: 1.5, py: 0.5 }}>
        <span />
        <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", height: 56, color: LINE }}>
          <Head direction="up" />
          <Box sx={{ flex: 1, width: 1.5, bgcolor: "currentColor" }} />
        </Box>
        {caption}
      </Box>
    </>
  );
}

/* Both sides flowing down into docqet: a bracket from the two cards' centers from md, one arrow on phones. */
function Converge() {
  return (
    <>
      <Box sx={{ display: { xs: "none", md: "grid" }, gridTemplateColumns: "1fr 168px 1fr", height: 28 }}>
        <Box sx={{ ml: "50%", borderLeft: EDGE, borderBottom: EDGE, borderBottomLeftRadius: 12 }} />
        <Box sx={{ borderBottom: EDGE }} />
        <Box sx={{ mr: "50%", borderRight: EDGE, borderBottom: EDGE, borderBottomRightRadius: 12 }} />
      </Box>
      <Box sx={{ display: { xs: "none", md: "block" } }}>
        <Arrow length={22} />
      </Box>
      <Box sx={{ display: { xs: "block", md: "none" } }}>
        <Arrow length={32} />
      </Box>
    </>
  );
}

/* A short arrow pointing down, centered. */
function Arrow({ length }: { length: number }) {
  return (
    <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", height: length, color: LINE }}>
      <Box sx={{ flex: 1, width: 1.5, bgcolor: "currentColor" }} />
      <Head direction="down" />
    </Box>
  );
}

const HEADS = { down: 0, left: 90, up: 180 };

/* An arrowhead in the current color. */
function Head({ direction }: { direction: keyof typeof HEADS }) {
  return (
    <svg width="10" height="7" viewBox="0 0 10 7" aria-hidden style={{ flex: "none", transform: `rotate(${HEADS[direction]}deg)` }}>
      <path d="M0 0.5 5 6.5 10 0.5Z" fill="currentColor" />
    </svg>
  );
}
