import { render, screen } from "@testing-library/react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./Table.tsx";

function HostTable() {
  return (
    <Table aria-label="Physical hosts">
      <TableHeader>
        <TableRow>
          <TableHead>Name</TableHead>
          <TableHead>State</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell mono>bmh-r12-04</TableCell>
          <TableCell>InUse</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  );
}

describe("Table", () => {
  it("renders a named table inside a scrolling frame", () => {
    render(<HostTable />);
    const table = screen.getByRole("table", { name: "Physical hosts" });
    expect(table.parentElement).toHaveClass("overflow-x-auto", "border-line");
    expect(table.parentElement).toHaveAttribute("tabindex", "0");
  });

  it("gives column headings their scope and the overline style", () => {
    render(<HostTable />);
    const head = screen.getByRole("columnheader", { name: "Name" });
    expect(head).toHaveAttribute("scope", "col");
    expect(head).toHaveClass("bg-head", "font-mono", "uppercase");
  });

  it("sets identifiers in mono", () => {
    render(<HostTable />);
    expect(screen.getByRole("cell", { name: "bmh-r12-04" })).toHaveClass("font-mono");
    expect(screen.getByRole("cell", { name: "InUse" })).not.toHaveClass("font-mono");
  });
});
