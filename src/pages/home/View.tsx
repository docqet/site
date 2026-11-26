import { Audience } from "./components/Audience";
import { Example } from "./components/Example";
import { Hero } from "./components/Hero";
import { HowItWorks } from "./components/HowItWorks";
import { Problem } from "./components/Problem";
import { TryIt } from "./components/TryIt";
import { WhatItIsnt } from "./components/WhatItIsnt";

/* docqet.io: what Docqet is, why, for whom, and how to start. */
export default function Home() {
  return (
    <>
      <Hero />
      <Problem />
      <HowItWorks />
      <Example />
      <Audience />
      <WhatItIsnt />
      <TryIt />
    </>
  );
}
