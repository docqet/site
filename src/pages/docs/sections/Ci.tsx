/*
 * Condensed from Docqet's docs/installing.md ("In CI") and
 * api/cmd/docqet/README.md (docqet rename, Trailers, and "An engineer's pre-commit
 * hook").
 */
import { CodeBlock } from "../../../components/CodeBlock";
import { OnePullRequest } from "../../../components/graphics/OnePullRequest";
import { DocSection, P, Points, SubHeading } from "../components/DocSection";
import type { SectionProps } from "../toc";

const CI = `go install github.com/docqet/docqet/api/cmd/docqet@latest
docqet check --changed --base "origin/$BASE_BRANCH" --commits "origin/$BASE_BRANCH..HEAD"
docqet kit check     # the kit committed is the one this docqet carries`;

const HOOK = `#!/bin/sh
exec docqet check --changed --base HEAD`;

const RENAME = `docqet rename capability:early-arrival capability:early-check-in --dry-run   # what would change
docqet rename capability:early-arrival capability:early-check-in
git commit --trailer "Docqet-Became: capability:early-arrival -> capability:early-check-in"`;

export function Ci({ id, title }: SectionProps) {
  return (
    <DocSection
      id={id}
      title={title}
      lead="The docs change in the same pull request as the code, and CI checks that they still hold together."
      more={[
        { label: "Installing: in CI", path: "docs/installing.md#in-ci" },
        { label: "The docqet command", path: "api/cmd/docqet/README.md#docqet-rename" },
        { label: "Trailer", path: "docqet/domains/authoring/concepts/trailer.md" },
      ]}
    >
      <OnePullRequest />
      <SubHeading>On every pull request</SubHeading>
      <CodeBlock title="CI" code={CI} copy />
      <Points
        items={[
          <>
            <code>--changed</code> reports only problems in files the branch changed, so a repository that already has some can still keep new work clean.{" "}
            <code>--commits</code> also checks the <code>Docqet-Became</code> trailers in those commits.
          </>,
          <>
            <code>docqet kit check</code> exits 1 if the kit isn&rsquo;t installed, or isn&rsquo;t the one this <code>docqet</code> carries.
          </>,
          <>
            Install it with <code>go install</code> in CI. The image published to GHCR is the server&rsquo;s, and has no <code>git</code>, which the commands
            that compare with a branch need.
          </>,
        ]}
      />
      <SubHeading>Before every commit</SubHeading>
      <CodeBlock title=".git/hooks/pre-commit" code={HOOK} copy />
      <SubHeading>Renames and trailers</SubHeading>
      <P>
        Changing an ID is a breaking change, so it&rsquo;s done on purpose with <code>docqet rename</code>. It changes the ID and every reference to it in the
        project&rsquo;s frontmatter and annotations, and prints a <code>Docqet-Became</code> trailer, so history knows it&rsquo;s the same thing.
      </P>
      <CodeBlock code={RENAME} copy />
      <Points
        items={[
          <>
            When a change removes something that became something else, such as a gap accepted as a tradeoff under another key, the commit says so with a
            trailer. <code>docqet diff</code> lists what a change removed with no trailer yet.
          </>,
          "Trailers go in the commit message's last paragraph. When the work will be squash-merged, put them in the pull request's description too.",
        ]}
      />
    </DocSection>
  );
}
