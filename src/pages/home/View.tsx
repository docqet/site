import { Agents } from "./components/Agents";
import { Audience } from "./components/Audience";
import { Difference } from "./components/Difference";
import { Example } from "./components/Example";
import { Hero } from "./components/Hero";
import { HowItWorks } from "./components/HowItWorks";
import { KeptCurrent } from "./components/KeptCurrent";
import { OpenSource } from "./components/OpenSource";
import { Problem } from "./components/Problem";
import { TryIt } from "./components/TryIt";
import { WhatItIsnt } from "./components/WhatItIsnt";

/* docqet.io: what Docqet is, why, what it shows, how it stays current, for whom, and how to start. Sections alternate plain and tinted. */
export default function Home() {
  return (
    <>
      <Hero />
      <Problem />
      <HowItWorks />
      <Example />
      <Difference />
      <KeptCurrent />
      <Agents />
      <Audience />
      <WhatItIsnt />
      <OpenSource />
      <TryIt />
    </>
  );
}
