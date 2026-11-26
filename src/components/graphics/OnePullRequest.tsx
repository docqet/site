import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import type { Theme } from "@mui/material/styles";
import Typography from "@mui/material/Typography";

const LABEL =
  "Illustration of a pull request titled Make the room calendar work from the keyboard. In one commit, it adds src/booking/calendar.ts, " +
  "annotated docqet:implements capability:room-booking, and removes the gap Calendar needs a mouse from the room-booking capability's doc. " +
  "docqet diff reports the gap removed and the evidence added, docqet check finds no problems, and a person reviewed and approved it. " +
  "The intent changes in the same commit and review as the code, so it can't drift.";

/* Each diff's lines, as git shows them: the first character says whether the line was added, removed, or kept. */
const CALENDAR = [
  "+// docqet:implements capability:room-booking",
  "+export function onCalendarKey(event: KeyboardEvent, picker: DatePicker): void {",
  "+  const step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[event.key];",
  "+  if (step) picker.moveFocus(step);",
  '+  if (event.key === "Enter") picker.selectFocused();',
  "+}",
];

const ROOM_BOOKING = [
  "   - rule:same-day-turnover",
  " concepts: [concept:booking, concept:room]",
  "-gaps:",
  "-  - id: calendar-needs-a-mouse",
  "-    name: Calendar needs a mouse",
  "-    impact: blocking",
  "-    likelihood: certain",
  "-    reach: all",
  " tradeoffs:",
];

/* What `docqet diff` reports for the change: the kind of change, what it's on, and any detail. */
const DIFF = [
  { kind: "gap removed", ref: "capability:room-booking#calendar-needs-a-mouse" },
  { kind: "evidence added", ref: "capability:room-booking", detail: "implements src/booking/calendar.ts" },
];

/*
 * A mock pull request, labeled as an illustration, in which the code and the
 * intent change together: a new file implementing the capability, and the gap
 * it closes removed from the capability's doc, then what `docqet diff` and
 * the checks say. The two diffs sit side by side from md, stacked on phones.
 */
export function OnePullRequest() {
  return (
    <Card role="img" aria-label={LABEL} sx={{ width: "100%", maxWidth: 1040, mx: "auto" }}>
      <Box sx={{ px: { xs: 2, sm: 3 }, pt: { xs: 2, sm: 2.5 }, pb: 2, borderBottom: 1, borderColor: "divider" }}>
        <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 1, mb: 1.25 }}>
          <Box sx={{ display: "inline-flex", alignItems: "center", gap: 0.75, color: "primary.main", fontSize: 13, fontWeight: 600 }}>
            <PullRequestGlyph />
            Pull request
          </Box>
          <Box
            component="span"
            sx={(t) => ({
              px: 1,
              py: 0.25,
              borderRadius: 99,
              border: `1px dashed ${t.vars.palette.surface.borderStrong}`,
              color: t.vars.palette.text.secondary,
              fontSize: 11,
              fontWeight: 650,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
            })}
          >
            Illustration
          </Box>
        </Box>
        <Typography component="div" sx={{ fontSize: { xs: 18, sm: 20 }, fontWeight: 650, lineHeight: 1.3, letterSpacing: "-0.02em" }}>
          Make the room calendar work from the keyboard
        </Typography>
        <Box sx={{ mt: 0.75, display: "flex", flexWrap: "wrap", alignItems: "center", columnGap: 1, color: "text.secondary", fontSize: 13 }}>
          <span>1 commit · 2 files changed</span>
          <Counts added={6} removed={6} />
        </Box>
      </Box>
      <Box sx={{ p: { xs: 2, sm: 3 }, display: "flex", flexDirection: "column", gap: { xs: 2, sm: 2.5 } }}>
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "minmax(0, 1fr)", md: "repeat(2, minmax(0, 1fr))" }, gap: 2 }}>
          <FileDiff path="src/booking/calendar.ts" note="New file" lines={CALENDAR} />
          <FileDiff path="docqet/domains/guest-stays/capabilities/room-booking.md" lines={ROOM_BOOKING} />
        </Box>
        <Box sx={(t) => ({ border: `1px solid ${t.vars.palette.divider}`, borderRadius: "6px", backgroundColor: t.vars.palette.surface.code, px: 2, py: 1.5 })}>
          <Box sx={{ fontFamily: "fontFamilyMono", fontSize: 12.5, mb: 1, color: "text.secondary" }}>
            <Box component="span" sx={{ color: "primary.main", mr: 1 }}>
              $
            </Box>
            docqet diff
          </Box>
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "minmax(0, 1fr)", sm: "16ch minmax(0, 1fr)" },
              columnGap: 2,
              rowGap: { xs: 0, sm: 0.5 },
              fontFamily: "fontFamilyMono",
              fontSize: 12.5,
              lineHeight: 1.65,
            }}
          >
            {DIFF.map(({ kind, ref, detail }) => (
              <Box key={kind} sx={{ display: "contents" }}>
                <Box sx={{ color: "text.secondary", whiteSpace: "nowrap", mt: { xs: 0.75, sm: 0 } }}>{kind}</Box>
                <Box sx={{ overflowWrap: "anywhere", pl: { xs: 2, sm: 0 } }}>
                  {ref}
                  {detail && (
                    <Box component="span" sx={{ color: "text.secondary", display: { xs: "block", sm: "inline" }, ml: { sm: 2 } }}>
                      {detail}
                    </Box>
                  )}
                </Box>
              </Box>
            ))}
          </Box>
        </Box>
        <Box sx={(t) => ({ border: `1px solid ${t.vars.palette.divider}`, borderRadius: "6px", overflow: "hidden" })}>
          <Check>
            <Box component="span" sx={{ fontFamily: "fontFamilyMono", fontSize: "0.93em" }}>
              docqet check
            </Box>
            : No problems
          </Check>
          <Check>Reviewed and approved by a person</Check>
        </Box>
      </Box>
    </Card>
  );
}

/* A changed line's tint and its sign's color, by whether it was added or removed. Soft enough to read code on, in either scheme. */
const TINTS = {
  "+": (t: Theme) => ({
    row: t.alpha(t.vars.palette.success.light, 0.15),
    sign: t.vars.palette.success.main,
    dark: { row: t.alpha(t.vars.palette.success.main, 0.13) },
  }),
  "-": (t: Theme) => ({
    row: t.alpha(t.vars.palette.error.main, 0.08),
    sign: t.vars.palette.error.main,
    dark: { row: t.alpha(t.vars.palette.error.main, 0.1) },
  }),
};

/* One file's diff, under its path, with long lines wrapping under their own indent rather than scrolling. */
function FileDiff({ path, note, lines }: { path: string; note?: string; lines: string[] }) {
  const added = lines.filter((l) => l.startsWith("+")).length;
  const removed = lines.filter((l) => l.startsWith("-")).length;
  return (
    <Box sx={(t) => ({ border: `1px solid ${t.vars.palette.divider}`, borderRadius: "6px", overflow: "hidden", backgroundColor: t.vars.palette.surface.code })}>
      <Box
        sx={(t) => ({
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "space-between",
          gap: 1.5,
          px: 1.5,
          py: 1,
          borderBottom: 1,
          borderColor: "divider",
          backgroundColor: t.vars.palette.background.paper,
        })}
      >
        <Box sx={{ fontFamily: "fontFamilyMono", fontSize: 12, lineHeight: 1.6, overflowWrap: "anywhere", color: "text.primary" }}>{path}</Box>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1, flex: "none", fontSize: 12, lineHeight: 1.6 }}>
          {note && <Box sx={{ color: "text.secondary" }}>{note}</Box>}
          <Counts added={added} removed={removed} />
        </Box>
      </Box>
      <Box sx={{ py: 0.75, fontFamily: "fontFamilyMono", fontSize: 12, lineHeight: 1.65 }}>
        {lines.map((raw, i) => {
          const sign = raw[0] === "+" || raw[0] === "-" ? raw[0] : null;
          const text = raw.slice(1);
          const indent = text.length - text.trimStart().length;
          return (
            <Box
              key={i}
              sx={(t) => {
                const tint = sign ? TINTS[sign](t) : null;
                return {
                  display: "flex",
                  backgroundColor: tint?.row,
                  ...(tint && t.applyStyles("dark", { backgroundColor: tint.dark.row })),
                };
              }}
            >
              <Box
                component="span"
                aria-hidden
                sx={(t) => ({
                  flex: "none",
                  width: "3ch",
                  textAlign: "center",
                  userSelect: "none",
                  color: sign ? TINTS[sign](t).sign : t.vars.palette.text.disabled,
                })}
              >
                {sign ?? ""}
              </Box>
              <Box
                component="span"
                sx={{
                  flex: 1,
                  minWidth: 0,
                  pr: 1.5,
                  pl: `${indent + 2}ch`,
                  textIndent: "-2ch",
                  overflowWrap: "anywhere",
                  color: sign ? "text.primary" : "text.secondary",
                }}
              >
                {highlighted(text.trimStart())}
              </Box>
            </Box>
          );
        })}
      </Box>
    </Box>
  );
}

/* Picks out a docqet annotation in the accent color. */
function highlighted(text: string) {
  const match = /(docqet:implements) (capability:[\w-]+)/.exec(text);
  if (!match) return text;
  return (
    <>
      {text.slice(0, match.index)}
      <Box component="span" sx={{ color: "primary.main", fontWeight: 600 }}>
        {match[1]} {/* Kept whole, so it wraps at the space before it rather than at a hyphen. */}
        <Box component="span" sx={{ display: "inline-block", textIndent: 0 }}>
          {match[2]}
        </Box>
      </Box>
      {text.slice(match.index + match[0].length)}
    </>
  );
}

/* Lines added and removed, in the diff's colors. */
function Counts({ added, removed }: { added: number; removed: number }) {
  return (
    <Box component="span" sx={{ fontFamily: "fontFamilyMono", fontSize: 12, fontWeight: 600, whiteSpace: "nowrap" }}>
      <Box component="span" sx={{ color: "success.main" }}>
        +{added}
      </Box>{" "}
      <Box component="span" sx={{ color: "error.main" }}>
        −{removed}
      </Box>
    </Box>
  );
}

/* A passing check, one of the rows under the pull request. */
function Check({ children }: { children: React.ReactNode }) {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        gap: 1.25,
        px: 2,
        py: 1.25,
        fontSize: 14,
        "& + &": { borderTop: 1, borderColor: "divider" },
      }}
    >
      <CheckCircleIcon sx={{ fontSize: 18, color: "success.main", flex: "none" }} />
      <span>{children}</span>
    </Box>
  );
}

/* A pull request's mark: two commits on branches, one merging into the other. */
function PullRequestGlyph() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden>
      <circle cx="4" cy="3.5" r="1.75" />
      <circle cx="4" cy="12.5" r="1.75" />
      <circle cx="12" cy="12.5" r="1.75" />
      <path d="M4 5.25v5.5M12 10.75V6.5a2 2 0 0 0-2-2H7.5M9 3 7.5 4.5 9 6" strokeLinejoin="round" />
    </svg>
  );
}
