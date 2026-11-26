import { useState } from "react";
import CheckIcon from "@mui/icons-material/Check";
import ContentCopyIcon from "@mui/icons-material/ContentCopyOutlined";
import Box from "@mui/material/Box";
import IconButton from "@mui/material/IconButton";
import Tooltip from "@mui/material/Tooltip";
import Typography from "@mui/material/Typography";

type Props = {
  /* The code, as it would appear in the file or terminal. */
  code: string;
  /* A file name or label shown above the code. */
  title?: string;
  /* Text to pick out in the accent color wherever it appears, such as an annotation. */
  highlight?: RegExp;
  /* Offer a button that copies the code. */
  copy?: boolean;
};

/* Code or commands in a panel, with an optional title, highlighted parts, and a copy button. A long line scrolls inside the panel, never the page. */
export function CodeBlock({ code, title, highlight, copy }: Props) {
  const [copied, setCopied] = useState(false);
  const onCopy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };
  return (
    <Box
      sx={(t) => ({
        position: "relative",
        border: `1px solid ${t.vars.palette.divider}`,
        borderRadius: 2,
        backgroundColor: t.vars.palette.surface.code,
        overflow: "hidden",
      })}
    >
      {title && (
        <Typography
          component="div"
          variant="caption"
          sx={{ px: 2, py: 1, borderBottom: 1, borderColor: "divider", color: "text.secondary", fontFamily: "fontFamilyMono" }}
        >
          {title}
        </Typography>
      )}
      {copy && (
        <Tooltip title={copied ? "Copied" : "Copy to the clipboard"}>
          <IconButton aria-label="Copy" size="small" onClick={onCopy} sx={{ position: "absolute", top: 8, right: 8, color: "text.secondary" }}>
            {copied ? <CheckIcon fontSize="small" /> : <ContentCopyIcon fontSize="small" />}
          </IconButton>
        </Tooltip>
      )}
      <Box
        component="pre"
        sx={{ m: 0, p: 2, pr: copy ? 6 : 2, overflowX: "auto", fontFamily: "fontFamilyMono", fontSize: 13.5, lineHeight: 1.7, color: "text.primary" }}
      >
        <code>{highlight ? highlighted(code, highlight) : code}</code>
      </Box>
    </Box>
  );
}

/* Splits the code around each match, so the matches can be colored. */
function highlighted(code: string, pattern: RegExp) {
  const global = new RegExp(pattern.source, pattern.flags.includes("g") ? pattern.flags : pattern.flags + "g");
  const parts: React.ReactNode[] = [];
  let last = 0;
  for (const match of code.matchAll(global)) {
    parts.push(code.slice(last, match.index));
    parts.push(
      <Box key={match.index} component="span" sx={{ color: "primary.main", fontWeight: 600 }}>
        {match[0]}
      </Box>,
    );
    last = match.index + match[0].length;
  }
  parts.push(code.slice(last));
  return parts;
}
