import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "../../../../../../components/ui/dialog";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../../../../../components/ui/table";

import { Badge } from "../../../../../../components/ui/badge";
import { Skeleton } from "../../../../../../components/ui/skeleton";

import { useGetReconciliationResultsQuery } from "../../../../../../state/api/reconciliationApi";

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  runId: string | null;
}

export function ReconciliationResultsDialog({open,onOpenChange,runId}: Props) {
  const {data: results,isLoading,isFetching,isError} = useGetReconciliationResultsQuery(runId ?? "", {
    skip: !open || !runId,
  });

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="grid-cols-1 w-[calc(100%-1.5rem)] max-h-[90dvh] max-w-5xl sm:max-w-5xl overflow-y-auto bg-slate-100 p-4 sm:p-6">
        <DialogHeader>
          <DialogTitle>Reconciliation Results</DialogTitle>
          <DialogDescription>
            Detailed payment matching results for this reconciliation run.
          </DialogDescription>
        </DialogHeader>

        {isLoading ? (
          <div className="space-y-3 py-4">
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-10 w-full" />
          </div>
        ) : isError ? (
          <div className="rounded-md border border-destructive/30 p-4 text-sm text-destructive">
            Unable to retrieve reconciliation results. Please try again.
          </div>
        ) : !results?.length ? (
          <div className="rounded-md border p-6 text-center text-sm text-muted-foreground">
            No reconciliation results are available for this run.
          </div>
        ) : (
          <>
            <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-muted-foreground">
              <span>{results.length} records</span>
              {isFetching && <span>Refreshing...</span>}
            </div>

            <div className="w-full max-w-full min-w-0 overflow-x-auto rounded-md">
              <Table className="min-w-[700px]">
                <TableHeader>
                  <TableRow>
                    <TableHead>Reference</TableHead>
                    <TableHead>Record Type</TableHead>
                    <TableHead>Internal Payment ID</TableHead>
                    <TableHead>Result</TableHead>
                    <TableHead>Discrepancies</TableHead>
                  </TableRow>
                </TableHeader>

                <TableBody>
                  {results.map((result) => (
                    <TableRow key={result.id}>
                      <TableCell className="font-medium whitespace-nowrap">
                        {result.reference}
                      </TableCell>

                      <TableCell>
                        {result.recordType.replaceAll("_", " ")}
                      </TableCell>

                      <TableCell className="max-w-[180px] truncate">
                        {result.internalPaymentId ?? "—"}
                      </TableCell>

                      <TableCell>
                        <Badge
                          variant={result.matched ? "default" : "destructive"}
                        >
                          {result.matched ? "Matched" : "Unmatched"}
                        </Badge>
                      </TableCell>

                      <TableCell className="min-w-[220px] whitespace-normal">
                        {result.discrepancies?.length ? (
                          <ul className="list-disc pl-4 space-y-1 text-sm text-destructive">
                            {result.discrepancies.map((item, index) => (
                              <li key={`${result.id}-${index}`}>{item}</li>
                            ))}
                          </ul>
                        ) : (
                          <span className="text-muted-foreground text-sm">
                            None
                          </span>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}