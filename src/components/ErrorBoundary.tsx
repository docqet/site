import { Component, type ReactNode } from "react";
import Alert from "@mui/material/Alert";
import AlertTitle from "@mui/material/AlertTitle";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";

/* Around each page, so one that crashes says so, with a way to reload or go home, while the header and footer keep working. */
export class ErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error: unknown) {
    console.error("A page couldn't be shown", error);
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <Box sx={{ px: 2, py: { xs: 6, md: 10 }, mx: "auto", maxWidth: 640 }}>
        <Alert
          severity="error"
          action={
            <Button color="inherit" size="small" onClick={() => window.location.reload()}>
              Reload
            </Button>
          }
        >
          <AlertTitle>This page couldn&rsquo;t be shown</AlertTitle>
          Something went wrong while drawing it. Reload to try again, or <a href="/">go to the home page</a>.
        </Alert>
      </Box>
    );
  }
}
