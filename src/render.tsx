import { StrictMode, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import Box from "@mui/material/Box";
import { ThemeProvider } from "@mui/material/styles";
import "@fontsource-variable/geist";
import "@fontsource-variable/geist-mono";
import { Baseline } from "./components/Baseline";
import { ErrorBoundary } from "./components/ErrorBoundary";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import theme from "./theme";

/* Renders a page into #root with what every page has: the theme, the header and footer, and an error boundary around the page itself. */
export function renderPage(page: ReactNode) {
  createRoot(document.getElementById("root")!).render(
    <StrictMode>
      {/* Light or dark follows the system until someone picks one with the toggle in the header, which this browser remembers. */}
      <ThemeProvider theme={theme} defaultMode="system" noSsr>
        <Baseline />
        <Box sx={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
          <Header />
          <Box component="main" sx={{ flex: 1 }}>
            <ErrorBoundary>{page}</ErrorBoundary>
          </Box>
          <Footer />
        </Box>
      </ThemeProvider>
    </StrictMode>,
  );
}
