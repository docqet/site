/*
 * Condensed from Docqet's kit/README.md, kit/AGENTS.md,
 * kit/skills/docqet-docs-maintain/SKILL.md and kit/skills/docqet-project-adopt/SKILL.md.
 */
import { CodeBlock } from "../../../components/CodeBlock";
import { TwoWays } from "../../../components/graphics/TwoWays";
import { Callout, DocSection, P, Points, SubHeading } from "../components/DocSection";
import type { SectionProps } from "../toc";
import { DocTable } from "../components/DocTable";

const INSTALL = `docqet kit install                    # for most agents, through AGENTS.md: the default
docqet kit install --agent claude     # for Claude Code
docqet kit install --agent claude --agent codex   # for both`;

const LOOP = `docqet touches src/booking/   # before planning: what it's about, and its level
# ... change the code, docs and annotations together ...
docqet check --changed        # before finishing: no problems
docqet diff                   # what the change does to Docqet, for the report`;

export function Agents({ id, title }: SectionProps) {
  return (
    <DocSection
      id={id}
      title={title}
      lead="The agent kit teaches any coding agent to read the intention before it changes code, and keep the docs current as it goes. It's optional: Docqet works without agents."
      more={[
        { label: "Agent kit", path: "kit/README.md" },
        { label: "AGENTS.md", path: "kit/AGENTS.md" },
        { label: "The everyday skill", path: "kit/skills/docqet-docs-maintain/SKILL.md" },
        { label: "Adopting", path: "kit/skills/docqet-project-adopt/SKILL.md" },
      ]}
    >
      <P>
        It&rsquo;s plain Markdown: a short block in <code>AGENTS.md</code> that agents load in every session, and skills they load when the work calls for them.
        It&rsquo;s built into <code>docqet</code>, so each release carries the kit written for its commands.
      </P>
      <CodeBlock code={INSTALL} copy />
      <DocTable
        label="What docqet kit install writes"
        head={["Written", "When", "What for"]}
        rows={[
          [<code>.agents/skills/docqet-*/</code>, "For any agent but Claude Code", "The skills"],
          [<code>.claude/skills/docqet-*/</code>, "For Claude Code", "The skills"],
          [<code>AGENTS.md</code>, "For any agent but Claude Code", "The kit's block, between its markers. The rest of the file is yours"],
          [
            <code>CLAUDE.md</code>,
            "For Claude Code, or if it exists",
            <>
              The block when it&rsquo;s only for Claude Code, or <code>@AGENTS.md</code>
            </>,
          ],
          [<code>.agents/docqet.lock</code>, "Always (in .claude/ for Claude Code only)", "What it installed, so removing it takes only that"],
          [<code>.docqetignore</code>, "Always", "Each skill folder, so its example annotations aren't read as yours"],
        ]}
      />
      <DocTable
        label="Supported agents"
        head={["Agent", "--agent", "Notes"]}
        rows={[
          ["Claude Code", <code>claude</code>, "The only name that installs different files"],
          ["Codex", <code>codex</code>, ""],
          ["Cursor", <code>cursor</code>, ""],
          ["GitHub Copilot", <code>copilot</code>, "In VS Code it finds the skill through AGENTS.md"],
          ["Gemini CLI", <code>gemini</code>, "Add AGENTS.md to its context.fileName setting"],
          ["Windsurf", <code>windsurf</code>, ""],
          ["Any other agent that reads AGENTS.md", <code>agents</code>, "Such as Aider or Zed"],
        ]}
      />
      <P>
        <code>docqet kit update</code> rewrites it after updating <code>docqet</code>, <code>docqet kit remove</code> takes it out, and{" "}
        <code>docqet kit agents</code> lists the agents.
      </P>
      <TwoWays />
      <SubHeading>The loop</SubHeading>
      <CodeBlock code={LOOP} copy />
      <SubHeading>What the kit always asks</SubHeading>
      <Points
        items={[
          <>
            <strong>Read before you change.</strong> Run <code>docqet touches</code> on what you&rsquo;re about to change: its capabilities, their levels,
            rules, gaps, tradeoffs and open decisions.
          </>,
          <>
            <strong>The level sets what the change may break.</strong> Prototype and Alpha may break. Beta stays non-breaking unless the user says otherwise. GA
            stays non-breaking.
          </>,
          <>
            <strong>Update Docqet in the same change as the code</strong>, and change an ID only with <code>docqet rename</code>.
          </>,
          <>
            <strong>Don&rsquo;t invent intention.</strong> Ask when the answer changes what you build. Otherwise take the simplest path and record an open
            decision.
          </>,
          <>
            <strong>Never change a stability level</strong> unless the user says to.
          </>,
          <>
            <strong>Finish clean</strong>, with <code>docqet check --changed</code> reporting no problems, and <strong>say what you changed</strong>, from{" "}
            <code>docqet diff</code>.
          </>,
        ]}
      />
      <SubHeading>Who decides what</SubHeading>
      <DocTable
        label="Who decides what"
        head={["Who", "Decides"]}
        rows={[
          [
            <strong>A person</strong>,
            "What the software should do, its rules, who it serves, each capability's level, which feature and initiatives a capability is in, and whether a gap is closed later or accepted as a tradeoff",
          ],
          [
            <strong>The agent</strong>,
            "Annotations, what a technical doc says about how the code works, gaps it found or left and how each is rated, and tradeoffs in how it built something, all listed in its report",
          ],
        ]}
      />
      <SubHeading>Bringing Docqet to an existing repository</SubHeading>
      <P>An agent can work out a lot of the intention from existing code, tests and docs. That repeats what the code does, bugs included, so:</P>
      <Points
        items={[
          <>
            <strong>Propose, then write.</strong> The agent shows what it would declare in small batches a person can check, and says what in the code each
            rests on.
          </>,
          <>
            <strong>Ask about what looks like a bug.</strong> Code that seems to contradict its own intent is a question, not a rule.
          </>,
          <>
            <strong>Start small</strong>, with one feature someone cares about: its domain, its capabilities and their levels, the personas they serve, the
            rules with their why, the gaps and tradeoffs people know about, then annotations.
          </>,
        ]}
      />
      <Callout>Nothing an agent infers counts until a person confirms it.</Callout>
    </DocSection>
  );
}
