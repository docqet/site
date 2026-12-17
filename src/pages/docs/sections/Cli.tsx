/*
 * Condensed from Docqet's api/cmd/docqet/README.md ("Commands at a glance" and
 * "Conventions") and api/internal/commands/root.go, listing only the commands that
 * are built, with flags checked against `docqet <command> --help`.
 */
import Box from "@mui/material/Box";
import { DocSection, P } from "../components/DocSection";
import type { SectionProps } from "../toc";
import { DocTable } from "../components/DocTable";

const COMMANDS: [string, string, string][] = [
  ["init", "Make a folder a Docqet project", `docqet init --id hotel-bookings --name "Hotel Bookings" --product hotel --product-name Hotel`],
  ["kit", "Install, update or remove the agent kit, for the agents the project uses", "docqet kit install --agent claude"],
  ["index", "Write the state for the working tree or a commit", "docqet index --at 4f2c9e1"],
  ["check", "Find problems in the docs, annotations and commit trailers", "docqet check --changed"],
  ["touches", "What a set of files or a change is about", "docqet touches src/booking/"],
  ["show", "One doc, gap or tradeoff in full", "docqet show capability:room-booking"],
  ["list", "Docs of one kind, or gaps, tradeoffs or decisions", "docqet list gaps --sort risk"],
  ["rubric", "What each stability level expects", "docqet rubric --for capability:room-booking --to ga"],
  ["rename", "Change an ID everywhere in the project, and say so in history", "docqet rename capability:early-arrival capability:early-check-in"],
  ["diff", "What changed in Docqet between two points", "docqet diff origin/main"],
  ["preview", "Show the working tree on a server running on this machine", "docqet preview"],
  ["apply", "Send the main branch's new commits to the server", "docqet apply --dry-run"],
  ["serve", "Run the Docqet server", "docqet serve --port 8080 --database data/docqet.db"],
  ["migrate", "Bring the server's database up to this version's schema", "docqet migrate --database data/docqet.db"],
  ["completion", "Print a script that completes commands and flags in bash, zsh, fish or PowerShell", "source <(docqet completion bash)"],
];

export function Cli({ id, title }: SectionProps) {
  return (
    <DocSection
      id={id}
      title={title}
      lead={
        <>
          One command for everything Docqet does with a repository. <code>docqet &lt;command&gt; --help</code> lists each one&rsquo;s flags.
        </>
      }
      more={[
        { label: "The docqet command", path: "api/cmd/docqet/README.md" },
        { label: "Conventions", path: "api/cmd/docqet/README.md#conventions" },
      ]}
    >
      <DocTable
        label="Commands"
        head={["Command", "What for", "Example"]}
        minWidth={680}
        rows={COMMANDS.map(([name, what, example]) => [
          <code>{name}</code>,
          <Box sx={{ minWidth: 200 }}>{what}</Box>,
          <Box component="code" sx={{ display: "inline-block", minWidth: 260 }}>
            {example}
          </Box>,
        ])}
      />
      <P>
        Reads look at the working tree, uncommitted changes included, or with <code>--at &lt;rev&gt;</code> any commit, branch or tag. Each says what it&rsquo;s
        showing in its first line.
      </P>
      <DocTable
        label="Conventions"
        head={["Convention", "What it means"]}
        rows={[
          [
            <code>--json</code>,
            <>
              On every command. stdout is then only JSON, even on failure, with an <code>error</code> field.
            </>,
          ],
          [
            "Exit codes",
            <>
              <code>0</code> when everything&rsquo;s fine, <code>1</code> when it found what it was asked to fail on, such as a problem in <code>check</code>,
              and <code>2</code> when it couldn&rsquo;t run, such as bad usage or not being in a project.
            </>,
          ],
          [
            <code>-C &lt;dir&gt;</code>,
            <>
              Run as if started in another directory, as git&rsquo;s does. It acts on the project whose <code>docqet.yaml</code> is nearest above.
            </>,
          ],
          [
            "References",
            <>
              <code>&lt;type&gt;:&lt;id&gt;</code>, such as <code>capability:room-booking</code>; a rule or concept with <code>@&lt;domain&gt;</code>, such as{" "}
              <code>rule:no-double-booking@guest-stays</code>; a gap or tradeoff with <code>#&lt;key&gt;</code>, such as{" "}
              <code>capability:room-booking#calendar-needs-a-mouse</code>.
            </>,
          ],
          [<code>dqt</code>, "The same command, under a shorter name. Its help and completion then say dqt."],
          ["Prompts", "None unless it's run in a terminal. Anything it would ask, it takes as a flag."],
        ]}
      />
    </DocSection>
  );
}
