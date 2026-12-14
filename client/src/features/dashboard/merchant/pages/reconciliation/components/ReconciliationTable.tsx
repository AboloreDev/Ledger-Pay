import { Table, TableHeader, TableHead, TableRow, TableBody, TableCell } from "../../../../../../components/ui/table";
import type { MerchantReconciliationRunResponse } from "../../../../../../state/types/reconciliationTypes";
import { ReconciliationStatusBadge } from "./ReconciliationStatusBadge";

interface ReconciliationTableProps {
  runs: MerchantReconciliationRunResponse[];
  onRunClick: (runId: string) => void;
}

function formatDate(value: string) {
  return new Date(value).toLocaleString();
}

export function ReconciliationTable({
  runs,
  onRunClick,
}: ReconciliationTableProps) {
  return (
    <div className="rounded-md bg-slate-100">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Provider</TableHead>
            <TableHead>Period</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Trigger</TableHead>
            <TableHead>Matched</TableHead>
            <TableHead>Discrepancies</TableHead>
            <TableHead>Created At</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {runs.map((run) => (
            <TableRow
              key={run.id}
              className="cursor-pointer"
              onClick={() => onRunClick(run.id)}
            >
              <TableCell className="font-medium">
                {run.provider}
              </TableCell>

              <TableCell>
                <div className="text-sm">
                  <p>{formatDate(run.periodStart)}</p>
                  <p className="text-muted-foreground">
                    to {formatDate(run.periodEnd)}
                  </p>
                </div>
              </TableCell>

              <TableCell>
                <ReconciliationStatusBadge status={run.status} />
              </TableCell>

              <TableCell>{run.triggerType}</TableCell>

              <TableCell>
                {run.matchedCount}
              </TableCell>

              <TableCell>
                {run.discrepancyCount}
              </TableCell>

              <TableCell>{formatDate(run.createdAt)}</TableCell>
            </TableRow>
          ))}

          {runs.length === 0 && (
            <TableRow>
              <TableCell
                colSpan={7}
                className="h-24 text-center text-muted-foreground"
              >
                No reconciliation runs found.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
}
