
import { useState } from "react";

import {
  Table,
  TableHeader,
  TableHead,
  TableRow,
  TableBody,
  TableCell,
} from "../../../../../../components/ui/table";

import { Button } from "../../../../../../components/ui/button";

import type {
  MerchantReconciliationRunResponse,
} from "../../../../../../state/types/reconciliationTypes";

import { ReconciliationStatusBadge } from "./ReconciliationStatusBadge";
import { ReconciliationResultsDialog } from "./ReconciliationResultsDialog";
import { EyeIcon } from "@phosphor-icons/react";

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
  const [selectedRunId, setSelectedRunId] = useState<string | null>(null);
  const [resultsOpen, setResultsOpen] = useState(false);

  const handleViewResults = (runId: string) => {
    setSelectedRunId(runId);
    setResultsOpen(true);
  };

  return (
    <>
      <div className="rounded-md bg-slate-100 overflow-x-auto">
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
              <TableHead>Actions</TableHead>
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

                <TableCell>{run.matchedCount}</TableCell>

                <TableCell>{run.discrepancyCount}</TableCell>

                <TableCell>{formatDate(run.createdAt)}</TableCell>

                <TableCell>
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={run.status !== "COMPLETED"}
                    onClick={(event) => {
                      event.stopPropagation();
                      handleViewResults(run.id);
                    }}
                  >
                    <EyeIcon className="mr-2 h-4 w-4" />
                    View Results
                  </Button>
                </TableCell>
              </TableRow>
            ))}

            {runs.length === 0 && (
              <TableRow>
                <TableCell
                  colSpan={8}
                  className="h-24 text-center text-muted-foreground"
                >
                  No reconciliation runs found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      <ReconciliationResultsDialog
        open={resultsOpen}
        onOpenChange={setResultsOpen}
        runId={selectedRunId}
      />
    </>
  );
}
