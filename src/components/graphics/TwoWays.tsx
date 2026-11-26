import HowToRegOutlinedIcon from "@mui/icons-material/HowToRegOutlined";
import PersonOutlineIcon from "@mui/icons-material/PersonOutlined";
import SmartToyOutlinedIcon from "@mui/icons-material/SmartToyOutlined";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import type { Theme } from "@mui/material/styles";
import Typography from "@mui/material/Typography";

const LABEL =
  "Two ways to keep intent current, by hand or by agent, converging on one review. Engineers edit the doc beside the code, and docqet check runs in pre-commit or CI. " +
  "Optionally, agents with the agent kit, installed with docqet kit install: docqet touches to read the level, rules, gaps and tradeoffs before planning; " +
  "change code, docs and annotations together; docqet check --changed for no problems; and docqet diff to report what changed, and what a person must confirm. " +
  "The kit works with Claude Code, Codex, Cursor, GitHub Copilot, Gemini CLI, Windsurf, or any agent that reads AGENTS.md. " +
  "Both end with a person, who reviews and confirms intent: nothing an agent infers counts until a person confirms it.";

type Step = { command?: string; text: string };

const ENGINEERS: Step[] = [{ text: "Edit the doc beside the code." }, { command: "docqet check", text: "In pre-commit or CI." }];

const AGENTS: Step[] = [
  { command: "docqet touches", text: "Read the level, rules, gaps and tradeoffs before planning." },
  { text: "Change code, docs and annotations together." },
  { command: "docqet check --changed", text: "No problems." },
  { command: "docqet diff", text: "Report what changed, and what a person must confirm." },
];

/* The lanes' columns from md: the engineers' narrower, since it has fewer steps. */
const COLUMNS = "1fr 40px 1.3fr";

/* The connectors' color: the accent, softened, a step less in dark, where it would fade into the page. Set on the graphic, read by its parts. */
const lineColor = (t: Theme) => ({
  "--line": t.alpha(t.vars.palette.primary.main, 0.45),
  ...t.applyStyles("dark", { "--line": t.alpha(t.vars.palette.primary.main, 0.6) }),
});
const LINE = "var(--line)";
const EDGE = `1.5px solid ${LINE}`;

/*
 * The two ways a change keeps intent current: an engineer by hand, or an agent
 * with the agent kit, step by step, converging on the one thing both need, a
 * person confirming the intent. Side by side from md, stacked on phones.
 */
export function TwoWays() {
  return (
    <Box role="img" aria-label={LABEL} sx={(t) => ({ width: "100%", maxWidth: 960, mx: "auto", ...lineColor(t) })}>
      <Box sx={{ display: "grid", gridTemplateColumns: { xs: "minmax(0, 1fr)", md: COLUMNS } }}>
        <Lane Icon={PersonOutlineIcon} title="Engineers" steps={ENGINEERS} />
        <Or />
        <Lane
          Icon={SmartToyOutlinedIcon}
          title="Agents with the agent kit"
          badge="Optional"
          command="docqet kit install"
          steps={AGENTS}
          footer="Claude Code, Codex, Cursor, GitHub Copilot, Gemini CLI, Windsurf, or any agent that reads AGENTS.md"
        />
      </Box>
      <Converge />
      <Card
        sx={(t) => ({
          maxWidth: 520,
          mx: "auto",
          p: { xs: 2, sm: 2.5 },
          display: "flex",
          alignItems: "flex-start",
          gap: 1.75,
          borderColor: t.alpha(t.vars.palette.primary.main, 0.35),
          backgroundImage: `linear-gradient(180deg, ${t.vars.palette.surface.accentSoft}, transparent)`,
        })}
      >
        <Tile>
          <HowToRegOutlinedIcon fontSize="small" />
        </Tile>
        <Box>
          <Typography component="div" variant="h3">
            A person reviews and confirms intent
          </Typography>
          <Typography component="div" variant="body2" sx={{ color: "text.secondary", mt: 0.5, lineHeight: 1.55 }}>
            Nothing an agent infers counts until a person confirms it.
          </Typography>
        </Box>
      </Card>
    </Box>
  );
}

type LaneProps = {
  Icon: typeof PersonOutlineIcon;
  title: string;
  steps: Step[];
  /* A small label beside the title. */
  badge?: string;
  /* A command that sets the lane up, under the title. */
  command?: string;
  /* Small print at the bottom. */
  footer?: string;
};

/* One way of working: a card with its title and its steps in order, and under it a line to where the lanes meet. */
function Lane({ Icon, title, steps, badge, command, footer }: LaneProps) {
  return (
    <Box sx={{ display: "flex", flexDirection: "column" }}>
      <Card sx={{ p: { xs: 2, sm: 2.5 }, display: "flex", flexDirection: "column" }}>
        <Box sx={{ display: "flex", alignItems: "flex-start", gap: 1.5, mb: 2.25 }}>
          <Tile>
            <Icon fontSize="small" />
          </Tile>
          <Box sx={{ minWidth: 0 }}>
            <Box sx={{ display: "flex", flexWrap: "wrap", alignItems: "center", columnGap: 1, rowGap: 0.5, minHeight: 34 }}>
              <Typography component="div" variant="h3">
                {title}
              </Typography>
              {badge && (
                <Box
                  component="span"
                  sx={(t) => ({
                    px: 0.875,
                    py: 0.125,
                    borderRadius: 99,
                    border: `1px solid ${t.vars.palette.divider}`,
                    color: t.vars.palette.text.secondary,
                    fontSize: 11,
                    fontWeight: 650,
                    letterSpacing: "0.06em",
                    textTransform: "uppercase",
                  })}
                >
                  {badge}
                </Box>
              )}
            </Box>
            {command && (
              <Box sx={{ mt: 0.5 }}>
                <Command quiet>{command}</Command>
              </Box>
            )}
          </Box>
        </Box>
        <Box component="ol" sx={{ m: 0, p: 0, listStyle: "none", flex: 1 }}>
          {steps.map((step, i) => (
            <Box key={i} component="li" sx={{ display: "flex", gap: 1.5, "&:not(:last-of-type) > :first-of-type::after": { content: '""' } }}>
              <Box
                sx={{
                  flex: "none",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  "&::after": { flex: 1, width: 1.5, my: 0.5, minHeight: 12, backgroundColor: LINE },
                }}
              >
                <Box
                  sx={(t) => ({
                    width: 24,
                    height: 24,
                    borderRadius: 99,
                    display: "grid",
                    placeItems: "center",
                    fontSize: 12,
                    fontWeight: 650,
                    color: t.vars.palette.primary.main,
                    border: `1px solid ${t.alpha(t.vars.palette.primary.main, 0.35)}`,
                    backgroundColor: t.vars.palette.surface.accentSoft,
                  })}
                >
                  {i + 1}
                </Box>
              </Box>
              <Box sx={{ minWidth: 0, pb: i < steps.length - 1 ? 2 : 0, pt: 0.25 }}>
                {step.command && <Command>{step.command}</Command>}
                <Typography
                  component="div"
                  variant="body2"
                  sx={{ lineHeight: 1.55, mt: step.command ? 0.5 : 0, color: step.command ? "text.secondary" : "text.primary" }}
                >
                  {step.text}
                </Typography>
              </Box>
            </Box>
          ))}
        </Box>
        {footer && (
          <Typography
            component="div"
            variant="caption"
            sx={{ display: "block", mt: 2.25, pt: 1.5, borderTop: 1, borderColor: "divider", color: "text.secondary", lineHeight: 1.5 }}
          >
            {footer}
          </Typography>
        )}
      </Card>
      {/* From md, the shorter lane's line runs on down to where the lanes meet. */}
      <Box sx={{ display: { xs: "none", md: "block" }, flex: 1, width: 1.5, mx: "auto", bgcolor: LINE }} />
    </Box>
  );
}

/* A command, in the accent on its soft fill, or `quiet` for muted. */
function Command({ quiet, children }: { quiet?: boolean; children: string }) {
  return (
    <Box
      component="span"
      sx={(t) => ({
        display: "inline-block",
        px: 0.75,
        py: 0.125,
        borderRadius: "4px",
        fontFamily: "fontFamilyMono",
        fontSize: 12.5,
        fontWeight: quiet ? 400 : 550,
        overflowWrap: "anywhere",
        color: quiet ? t.vars.palette.text.secondary : t.vars.palette.primary.main,
        backgroundColor: quiet ? t.vars.palette.surface.code : t.vars.palette.surface.accentSoft,
        border: quiet ? `1px solid ${t.vars.palette.divider}` : "1px solid transparent",
      })}
    >
      {children}
    </Box>
  );
}

/* An icon on the accent's soft fill. */
function Tile({ children }: { children: React.ReactNode }) {
  return (
    <Box
      sx={(t) => ({
        flex: "none",
        display: "inline-flex",
        p: 0.875,
        borderRadius: "8px",
        color: t.vars.palette.primary.main,
        backgroundColor: t.vars.palette.surface.accentSoft,
      })}
    >
      {children}
    </Box>
  );
}

/* Between the lanes: an empty gap beside them from md, keeping its grid column, and an "or" between them on phones. */
function Or() {
  return (
    <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, py: 1.5, color: "text.secondary", fontSize: 13, "& > *": { display: { md: "none" } } }}>
      <Box sx={{ flex: 1, height: "1px", bgcolor: "divider" }} />
      <span>or</span>
      <Box sx={{ flex: 1, height: "1px", bgcolor: "divider" }} />
    </Box>
  );
}

/* Both lanes flowing into the review: a bracket from the two cards' centers from md, one arrow on phones. */
function Converge() {
  return (
    <>
      <Box sx={{ display: { xs: "none", md: "grid" }, gridTemplateColumns: COLUMNS, height: 28 }}>
        <Box sx={{ ml: "50%", borderLeft: EDGE, borderBottom: EDGE, borderBottomLeftRadius: 12 }} />
        <Box sx={{ borderBottom: EDGE }} />
        <Box sx={{ mr: "50%", borderRight: EDGE, borderBottom: EDGE, borderBottomRightRadius: 12 }} />
      </Box>
      <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", height: { xs: 32, md: 22 }, color: LINE }}>
        <Box sx={{ flex: 1, width: 1.5, bgcolor: "currentColor" }} />
        <svg width="10" height="7" viewBox="0 0 10 7" aria-hidden style={{ flex: "none" }}>
          <path d="M0 0.5 5 6.5 10 0.5Z" fill="currentColor" />
        </svg>
      </Box>
    </>
  );
}
