/*
 * Condensed from Docqet's docqet/domains/authoring/concepts/project.md, with
 * server from api/cmd/docqet/README.md ("Signing in") and docs/developing.md.
 */
import { CodeBlock } from "../../../components/CodeBlock";
import { DocSection, P, Points, SubHeading } from "../components/DocSection";
import type { SectionProps } from "../toc";
import { DocTable } from "../components/DocTable";

const YAML = `project:
  id: hotel-bookings
  name: Hotel Bookings
product:
  id: hotel
  name: Hotel
server: https://docqet.internal.example.com`;

const IGNORE = `# Docs about the format, with example annotations about other projects.
/docs/format/`;

export function Config({ id, title }: SectionProps) {
  return (
    <DocSection
      id={id}
      title={title}
      lead={
        <>
          A folder is a Docqet project when it has a <code>docqet.yaml</code>. A repository can have one at its root, or one in each package&rsquo;s folder.
        </>
      }
      more={[{ label: "Project", path: "docqet/domains/authoring/concepts/project.md" }]}
    >
      <CodeBlock title="docqet.yaml" code={YAML} />
      <DocTable
        label="docqet.yaml"
        head={["Field", "What it says"]}
        rows={[
          [
            <code>project</code>,
            <>
              Where each doc comes from. Its <code>id</code> is kebab case and unique among the product&rsquo;s projects, and its <code>name</code> is named for
              the software, not a domain.
            </>,
          ],
          [<code>product</code>, "Optional. The product it's part of, with its own id and name. A project that names no product is a product of its own."],
          [
            <code>server</code>,
            <>
              Optional. Where <code>docqet apply</code> sends states. <code>DOCQET_SERVER</code> in the environment wins over it.
            </>,
          ],
        ]}
      />
      <P>
        <code>.docqet/</code>, with a dot, holds only what <code>docqet</code> writes, and is gitignored. <code>docqet/</code>, without one, holds the docs
        people write.
      </P>
      <SubHeading>.docqetignore</SubHeading>
      <P>Beside docqet.yaml, it lists files and folders that aren&rsquo;t part of the project, so no docs or annotations are read from them.</P>
      <CodeBlock title=".docqetignore" code={IGNORE} copy />
      <Points
        items={[
          "It's written in gitignore's syntax, with paths relative to the project's folder. Only the project's own is read.",
          <>
            It adds to what&rsquo;s already left out: what git ignores, and folders with a <code>docqet.yaml</code> of their own.
          </>,
          <>
            <code>docqet kit install</code> adds its skill folders to it, so their example annotations aren&rsquo;t read as yours.
          </>,
        ]}
      />
    </DocSection>
  );
}
