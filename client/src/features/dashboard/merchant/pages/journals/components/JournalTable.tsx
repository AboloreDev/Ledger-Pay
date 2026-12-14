import { Table, TableHeader, TableBody, TableHead, TableRow, TableCell } from "../../../../../../components/ui/table";
import type { JournalEntryResponse } from "../../../../../../state/types/journalTypes";



interface JournalTableProps {
  journals: JournalEntryResponse[];
  onJournalClick: (journalId: string) => void;
}

export function JournalTable({journals,onJournalClick}: JournalTableProps) {
  return (
    <div className="rounded-md bg-slate-100">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Reference</TableHead>
            <TableHead>Source Type</TableHead>
            <TableHead>Source ID</TableHead>
            <TableHead>Lines</TableHead>
            <TableHead>Created At</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {journals.map((journal) => (
            <TableRow
              key={journal.id}
              className="cursor-pointer"
              onClick={() => onJournalClick(journal.id)}
            >
              <TableCell className="font-medium">
                {journal.reference}
              </TableCell>

              <TableCell>{journal.sourceType}</TableCell>

              <TableCell className="max-w-[180px] truncate">
                {journal.sourceId}
              </TableCell>

              <TableCell>{journal.lines.length}</TableCell>

              <TableCell>
                {new Date(journal.createdAt).toLocaleString()}
              </TableCell>
            </TableRow>
          ))}

          {journals.length === 0 && (
            <TableRow>
              <TableCell
                colSpan={5}
                className="h-24 text-center text-muted-foreground"
              >
                No journal entries found.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
}
