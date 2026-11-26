import type { ComponentType } from "react";
import { Agents } from "./sections/Agents";
import { Annotations } from "./sections/Annotations";
import { Ci } from "./sections/Ci";
import { Cli } from "./sections/Cli";
import { Config } from "./sections/Config";
import { Contributing } from "./sections/Contributing";
import { CoreIdeas } from "./sections/CoreIdeas";
import { DocTypes } from "./sections/DocTypes";
import { Gaps } from "./sections/Gaps";
import { GettingStarted } from "./sections/GettingStarted";
import { SeeingIt } from "./sections/SeeingIt";
import { SelfHost } from "./sections/SelfHost";
import { Stability } from "./sections/Stability";

/* What each section gets from the list below: its anchor and its heading, the same in the sidebar. */
export type SectionProps = { id: string; title: string };

/* The docs' sections, in order. The id is each one's anchor, as in /docs/#annotations, so changing one breaks links to it. */
export const TOC: { id: string; title: string; Section: ComponentType<SectionProps> }[] = [
  { id: "getting-started", title: "Getting started", Section: GettingStarted },
  { id: "core-ideas", title: "How it works", Section: CoreIdeas },
  { id: "doc-types", title: "Doc types", Section: DocTypes },
  { id: "stability", title: "Stability levels", Section: Stability },
  { id: "gaps", title: "Gaps, tradeoffs and decisions", Section: Gaps },
  { id: "annotations", title: "Annotations", Section: Annotations },
  { id: "agents", title: "Working with agents", Section: Agents },
  { id: "ci", title: "Keeping it current, and CI", Section: Ci },
  { id: "ui", title: "Seeing it", Section: SeeingIt },
  { id: "self-host", title: "Run your own server", Section: SelfHost },
  { id: "cli", title: "CLI reference", Section: Cli },
  { id: "config", title: "Configuration", Section: Config },
  { id: "contributing", title: "Contributing", Section: Contributing },
];
