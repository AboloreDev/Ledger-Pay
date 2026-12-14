import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../../../../../../components/ui/table";
import type { JournalLineResponse } from "../../../../../../state/types/journalTypes";


interface JournalLinesTableProps {
  lines: JournalLineResponse[];
}

export function JournalLinesTable({ lines }: JournalLinesTableProps) {

  const totalDebits = lines
    .filter((line) => line.side === "DEBIT")
    .reduce((total, line) => total + line.amount, 0);

  const totalCredits = lines
    .filter((line) => line.side === "CREDIT")
    .reduce((total, line) => total + line.amount, 0);

  const isBalanced = Math.abs(totalDebits - totalCredits) < 0.001;

  const formatAmount = (amount: number, currency: string) =>
    new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency,
    }).format(amount);

  return (
    <div className="space-y-4">
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Account Code</TableHead>
              <TableHead>Side</TableHead>
              <TableHead>Amount</TableHead>
              <TableHead>Currency</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {lines.map((line) => (
              <TableRow key={line.id}>
                <TableCell className="font-medium">
                  {line.accountCode}
                </TableCell>

                <TableCell>
                  <span
                    className={
                      line.side === "DEBIT"
                        ? "font-medium text-blue-600"
                        : "font-medium text-emerald-600"
                    }
                  >
                    {line.side}
                  </span>
                </TableCell>

                <TableCell>
                  {formatAmount(line.amount, line.currency)}
                </TableCell>

                <TableCell>{line.currency}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <div className="flex flex-col gap-2 rounded-md border p-4 sm:flex-row sm:justify-between">
        <div>
          <p className="text-sm text-muted-foreground">Total debits</p>
          <p className="font-semibold">
            {formatAmount(totalDebits, lines[0]?.currency ?? "NGN")}
          </p>
        </div>

        <div>
          <p className="text-sm text-muted-foreground">Total credits</p>
          <p className="font-semibold">
            {formatAmount(totalCredits, lines[0]?.currency ?? "NGN")}
          </p>
        </div>

        <div>
          <p className="text-sm text-muted-foreground">Balance</p>
          <p
            className={`font-semibold ${
              isBalanced ? "text-emerald-600" : "text-destructive"
            }`}
          >
            {isBalanced ? "Balanced" : "Unbalanced"}
          </p>
        </div>
      </div>
    </div>
  );
}
