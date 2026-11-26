import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";

/* Any path that isn't a page: say so, and offer the way home. */
export default function NotFound() {
  return (
    <Container maxWidth="sm" sx={{ py: { xs: 10, md: 16 }, textAlign: "center" }}>
      <Typography variant="overline" component="p" sx={{ color: "primary.main", mb: 1.5 }}>
        404
      </Typography>
      <Typography variant="h2" component="h1">
        There&rsquo;s no page here
      </Typography>
      <Typography variant="subtitle1" component="p" sx={{ color: "text.secondary", mt: 2, mb: 4 }}>
        The link may be old, or the address mistyped.
      </Typography>
      <Button variant="contained" href="/">
        Go to the home page
      </Button>
    </Container>
  );
}
