import type { ReactNode } from "react";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";

type Props = {
  /* The anchor the header and other links jump to. */
  id: string;
  /* The small label over the heading. */
  overline: string;
  title: ReactNode;
  /* A paragraph under the heading. */
  lead?: ReactNode;
  /* A faint band behind the section, to set it apart from its neighbors. */
  tinted?: boolean;
  children?: ReactNode;
};

/* One section of the home page: a labeled heading, an optional lead paragraph, then its content. */
export function Section({ id, overline, title, lead, tinted, children }: Props) {
  return (
    <Box
      component="section"
      id={id}
      aria-labelledby={`${id}-title`}
      sx={(t) => ({
        py: { xs: 8, md: 12 },
        ...(tinted && { backgroundColor: t.vars.palette.background.paper, borderBlock: `1px solid ${t.vars.palette.divider}` }),
      })}
    >
      <Container maxWidth="lg">
        <Typography variant="overline" component="p" sx={{ color: "primary.main", mb: 1.5 }}>
          {overline}
        </Typography>
        <Typography id={`${id}-title`} variant="h2" sx={{ maxWidth: 760 }}>
          {title}
        </Typography>
        {lead && (
          <Typography variant="subtitle1" component="p" sx={{ color: "text.secondary", mt: 2.5, maxWidth: 680 }}>
            {lead}
          </Typography>
        )}
        {children && <Box sx={{ mt: { xs: 5, md: 7 } }}>{children}</Box>}
      </Container>
    </Box>
  );
}
