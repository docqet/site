import type { ReactNode } from "react";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";

type Props = {
  /* What the table is, for screen readers. */
  label: string;
  head: string[];
  rows: ReactNode[][];
  /* Below this width the table scrolls sideways inside its card, rather than squeezing its columns. */
  minWidth?: number;
};

/* A table in an outlined card. On a phone it scrolls sideways inside the card, never the page. */
export function DocTable({ label, head, rows, minWidth = 560 }: Props) {
  return (
    <Card sx={{ boxShadow: "none" }}>
      <Box sx={{ overflowX: "auto" }}>
        <Table size="small" aria-label={label} sx={{ minWidth, "& td, & th": { px: 2, py: 1.25, verticalAlign: "top", lineHeight: 1.55 } }}>
          <TableHead>
            <TableRow>
              {head.map((h) => (
                <TableCell key={h} sx={{ fontWeight: 650, color: "text.secondary", whiteSpace: "nowrap" }}>
                  {h}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {rows.map((row, i) => (
              <TableRow key={i} sx={{ "&:last-child td": { borderBottom: 0 } }}>
                {row.map((cell, j) => (
                  <TableCell key={j}>{cell}</TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Box>
    </Card>
  );
}
