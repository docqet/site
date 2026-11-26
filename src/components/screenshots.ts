import capabilityDark from "../assets/screenshots/capability-dark.webp";
import capabilityLight from "../assets/screenshots/capability-light.webp";
import leftDark from "../assets/screenshots/left-dark.webp";
import leftLight from "../assets/screenshots/left-light.webp";
import overviewDark from "../assets/screenshots/overview-dark.webp";
import overviewLight from "../assets/screenshots/overview-light.webp";
import personaDark from "../assets/screenshots/persona-dark.webp";
import personaLight from "../assets/screenshots/persona-light.webp";
import ruleDark from "../assets/screenshots/rule-dark.webp";
import ruleLight from "../assets/screenshots/rule-light.webp";

/* A screenshot of Docqet's UI in both schemes, and its size in pixels, so the page saves its space before it loads. */
export type Shot = { light: string; dark: string; width: number; height: number; alt: string };

/*
 * Docqet's UI showing its made-up hotel examples (hotel-bookings and
 * hotel-billing), taken from a local server. README.md says how to retake them.
 */
export const screenshots = {
  overview: {
    light: overviewLight,
    dark: overviewDark,
    width: 2880,
    height: 1800,
    alt: "Docqet's overview of a hotel product: 52% maturity but 35% readiness, least ready for Ana at 8%, 8 gaps and 16 open decisions, and the capabilities that still need to reach Beta.",
  },
  capability: {
    light: capabilityLight,
    dark: capabilityDark,
    width: 2880,
    height: 1800,
    alt: 'Room booking, declared Beta, is only 15% ready: its readiness says to close 1 unacceptable gap, and the riskiest gap, "Calendar needs a mouse", scores 70.',
  },
  rule: {
    light: ruleLight,
    dark: ruleDark,
    width: 2880,
    height: 1800,
    alt: 'The rule "A room can\'t be double-booked" in plain words, held by 4 of 4 capabilities, with the 4 tests and 2 pieces of code that point at it.',
  },
  persona: {
    light: personaLight,
    dark: personaDark,
    width: 2880,
    height: 1800,
    alt: "The persona Maria, a front desk clerk: 28% ready across 14 capabilities, with Check-out, City tax, Pay by link and others meant to reach Beta but still at Alpha or Prototype.",
  },
  left: {
    light: leftLight,
    dark: leftDark,
    width: 2880,
    height: 1800,
    alt: 'What\'s left across both hotel projects: 8 gaps, riskiest first, led by "Calendar needs a mouse" (blocking, certain, reaches all, risk 70), and 16 open decisions.',
  },
} satisfies Record<string, Shot>;
