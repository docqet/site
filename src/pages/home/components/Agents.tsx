import BalanceOutlinedIcon from "@mui/icons-material/BalanceOutlined";
import CallSplitOutlinedIcon from "@mui/icons-material/CallSplitOutlined";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import LayersOutlinedIcon from "@mui/icons-material/LayersOutlined";
import PersonOutlineIcon from "@mui/icons-material/PersonOutlined";
import SmartToyOutlinedIcon from "@mui/icons-material/SmartToyOutlined";
import SyncOutlinedIcon from "@mui/icons-material/SyncOutlined";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Chip from "@mui/material/Chip";
import Grid from "@mui/material/Grid";
import Link from "@mui/material/Link";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import type { ReactNode } from "react";
import { CodeBlock } from "../../../components/CodeBlock";
import { links } from "../../../components/links";
import { Section } from "./Section";

/* What the kit has an agent do on every change, from Docqet's kit/AGENTS.md. */
const LOOP: { title: string; body: ReactNode }[] = [
  {
    title: "Read before changing",
    body: (
      <>
        <code>docqet touches</code> lists the capabilities a change is about, each one&rsquo;s level, its rules, and its gaps, tradeoffs and open decisions.
      </>
    ),
  },
  {
    title: "Change it all together",
    body: "The code, the docs and the annotations, in the same change, not later.",
  },
  {
    title: "Finish clean",
    body: (
      <>
        <code>docqet check --changed</code> has to report no problems before the agent is done.
      </>
    ),
  },
  {
    title: "Say what changed",
    body: (
      <>
        From <code>docqet diff</code>: what the change did to the docs, and anything waiting on a person to confirm.
      </>
    ),
  },
];

/*
 * Real output of `docqet touches src/booking/` in Docqet's examples/hotel-bookings,
 * cut down to one file, the component it implements, and one capability.
 */
const TOUCHES = `hotel-bookings · working tree (663d6d5)

src/booking/availability.ts
  4  implements rule:same-day-turnover@guest-stays
  9  implements rule:no-double-booking@guest-stays
  9  implements component:bookings

component:bookings
  relied on by capability:room-booking (beta), capability:group-bookings (prototype), capability:check-in (beta)

capability:room-booking   Beta in Guest stays
  rules      no-double-booking, minimum-stay, same-day-turnover
  gaps       calendar-needs-a-mouse (blocking, certain, all)
  tradeoffs  one-room-per-booking
  decisions  none open`;

const ROLES = [
  {
    Icon: PersonOutlineIcon,
    title: "People decide the intention",
    items: ["What the software should do, and its rules", "Who it serves", "How stable each capability is", "Whether a gap is closed, or accepted as it is"],
  },
  {
    Icon: SmartToyOutlinedIcon,
    title: "Agents maintain the evidence",
    items: ["The annotations in code and tests", "The wording of technical docs", "Gaps they find, rated by how much they matter", "A report of what changed"],
  },
];

const VALUES: { Icon: typeof SyncOutlinedIcon; title: string; body: ReactNode }[] = [
  {
    Icon: SyncOutlinedIcon,
    title: "No drift",
    body: "The intent is updated in the same pull request as the code, and reviewed with it.",
  },
  {
    Icon: LayersOutlinedIcon,
    title: "Levels are guardrails",
    body: "Prototype and Alpha may break. Beta stays non-breaking unless you say otherwise, and GA stays non-breaking: an agent asks before anything that would break it. It never changes a level unless you tell it to.",
  },
  {
    Icon: BalanceOutlinedIcon,
    title: "Deliberate stays deliberate",
    body: (
      <>
        A <code>docqet:tradeoff</code> comment marks code that&rsquo;s that way on purpose, so agents don&rsquo;t &ldquo;fix&rdquo; it.
      </>
    ),
  },
  {
    Icon: CallSplitOutlinedIcon,
    title: "Existing repositories too",
    body: "Bringing Docqet to code that's already written, the agent proposes the intention in small batches, and you confirm it before it's recorded.",
  },
];

/* From kit/README.md: the agents the kit is written for. */
const AGENTS = ["Claude Code", "Codex", "Cursor", "GitHub Copilot", "Gemini CLI", "Windsurf", "Any agent that reads AGENTS.md"];

/* What Docqet gives teams that use coding agents, through its optional agent kit. */
export function Agents() {
  return (
    <Section
      id="agents"
      overline="With agents"
      title="Your agents read the intent before they change the code"
      lead={
        <>
          Docqet works without agents. If you use them, its optional{" "}
          <Link href={links.kit} color="primary">
            agent kit
          </Link>{" "}
          teaches them to check what a change touches first, and to keep the docs and annotations current as they go.
        </>
      }
      tinted
    >
      <Grid container spacing={{ xs: 4, md: 6 }} sx={{ alignItems: "center" }}>
        <Grid size={{ xs: 12, md: 5 }}>
          <Box component="ol" sx={{ m: 0, p: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 3 }}>
            {LOOP.map(({ title, body }, i) => (
              <Stack key={title} component="li" direction="row" spacing={2}>
                <Box
                  aria-hidden
                  sx={(t) => ({
                    flexShrink: 0,
                    display: "grid",
                    placeItems: "center",
                    width: 28,
                    height: 28,
                    borderRadius: "50%",
                    fontSize: 13,
                    fontWeight: 650,
                    color: t.vars.palette.primary.main,
                    backgroundColor: t.vars.palette.surface.accentSoft,
                  })}
                >
                  {i + 1}
                </Box>
                <div>
                  <Typography variant="h3" sx={{ fontSize: "1rem", mb: 0.5 }}>
                    {title}
                  </Typography>
                  <Typography variant="body2" sx={{ color: "text.secondary", lineHeight: 1.65 }}>
                    {body}
                  </Typography>
                </div>
              </Stack>
            ))}
          </Box>
        </Grid>
        <Grid size={{ xs: 12, md: 7 }}>
          <CodeBlock title="docqet touches src/booking/" code={TOUCHES} />
        </Grid>
      </Grid>

      <Grid container spacing={2.5} sx={{ mt: { xs: 8, md: 12 } }}>
        {ROLES.map(({ Icon, title, items }) => (
          <Grid key={title} size={{ xs: 12, md: 6 }}>
            <Card sx={{ height: "100%" }}>
              <CardContent sx={{ p: 3 }}>
                <Stack direction="row" spacing={1.5} sx={{ alignItems: "center", mb: 2 }}>
                  <Icon sx={{ color: "primary.main" }} />
                  <Typography variant="h3">{title}</Typography>
                </Stack>
                <Box component="ul" sx={{ m: 0, pl: 2.5, color: "text.secondary", "& li + li": { mt: 0.75 } }}>
                  {items.map((item) => (
                    <li key={item}>
                      <Typography>{item}</Typography>
                    </li>
                  ))}
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
      <Typography sx={{ mt: 4, fontWeight: 650, fontSize: { xs: "1.125rem", md: "1.25rem" }, textAlign: "center" }}>
        Nothing an agent infers counts until a person confirms it.
      </Typography>

      <Grid container spacing={2.5} sx={{ mt: { xs: 8, md: 12 } }}>
        {VALUES.map(({ Icon, title, body }) => (
          <Grid key={title} size={{ xs: 12, sm: 6, lg: 3 }}>
            <Card sx={{ height: "100%" }}>
              <CardContent sx={{ p: 3 }}>
                <Box
                  sx={(t) => ({
                    display: "inline-flex",
                    p: 1,
                    mb: 2,
                    borderRadius: 2,
                    color: t.vars.palette.primary.main,
                    backgroundColor: t.vars.palette.surface.accentSoft,
                  })}
                >
                  <Icon />
                </Box>
                <Typography variant="h3" sx={{ mb: 1 }}>
                  {title}
                </Typography>
                <Typography variant="body2" sx={{ color: "text.secondary", lineHeight: 1.65 }}>
                  {body}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Box sx={{ mt: { xs: 8, md: 12 }, maxWidth: 760 }}>
        <Typography variant="h3" sx={{ mb: 2 }}>
          Works with the agents you use
        </Typography>
        <Stack direction="row" useFlexGap spacing={1} sx={{ flexWrap: "wrap", mb: 2.5 }}>
          {AGENTS.map((agent) => (
            <Chip key={agent} label={agent} variant="outlined" sx={{ borderColor: "surface.borderStrong", backgroundColor: "background.default" }} />
          ))}
        </Stack>
        <Typography sx={{ color: "text.secondary" }}>
          It&rsquo;s plain Markdown: an <code>AGENTS.md</code> block and a skill. Install it with <code>docqet kit install</code>, commit it, and{" "}
          <code>docqet kit check</code> in CI fails if the kit falls behind your <code>docqet</code>.
        </Typography>
        <Stack direction="row" spacing={1.5} sx={{ mt: 4, color: "text.secondary" }}>
          <InfoOutlinedIcon sx={{ fontSize: 20, mt: 0.25 }} />
          <Typography variant="body2" sx={{ lineHeight: 1.65 }}>
            <code>docqet check</code> catches references that point at nothing, but it can&rsquo;t tell when an annotation is missing. That still takes whoever
            makes the change, person or agent.
          </Typography>
        </Stack>
      </Box>
    </Section>
  );
}
