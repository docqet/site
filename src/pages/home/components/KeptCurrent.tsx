import Box from "@mui/material/Box";
import { OnePullRequest } from "../../../components/graphics/OnePullRequest";
import { TwoWays } from "../../../components/graphics/TwoWays";
import { Section } from "./Section";

/* How intention stays true: it lives in the repository and changes in the same pull request as the code, by hand or by agent. */
export function KeptCurrent() {
  return (
    <Section
      id="kept-current"
      overline="Kept current"
      title="Intent as code, changed with the code"
      lead={
        <>
          Intention lives in the repository, so it changes in the same pull request as the code and is reviewed with it. Engineers do it by hand,{" "}
          <code>docqet check</code> in CI catches anything that points at nothing, and the optional agent kit has agents do the same as they work.
        </>
      }
    >
      <Box sx={{ mx: "auto", maxWidth: 1040 }}>
        <OnePullRequest />
      </Box>
      <Box sx={{ mx: "auto", maxWidth: 960, mt: { xs: 8, md: 12 } }}>
        <TwoWays />
      </Box>
    </Section>
  );
}
