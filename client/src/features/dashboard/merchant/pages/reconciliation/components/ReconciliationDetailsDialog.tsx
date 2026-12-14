import { InfoIcon } from "@phosphor-icons/react/dist/ssr";
import { Alert, AlertDescription, AlertTitle } from "../../../../../../components/ui/alert";
import { Badge } from "../../../../../../components/ui/badge";
import { Button } from "../../../../../../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../../../../../../components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../../../../../../components/ui/dialog";
import { useGetMerchantReconciliationByIdQuery } from "../../../../../../state/api/reconciliationApi";
import { ReconciliationStatusBadge } from "./ReconciliationStatusBadge";



interface ReconciliationDetailsDialogProps {
  runId: string | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

function formatDate(value: string | null) {
  if (!value) return "—";
  return new Date(value).toLocaleString();
}

function SummaryCard({title,value,}: {title: string; value: number}) {
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-2xl font-semibold tabular-nums">{value}</p>
      </CardContent>
    </Card>
  );
}

export function ReconciliationDetailsDialog({runId,open,onOpenChange}: ReconciliationDetailsDialogProps) {
  const {data: run,isLoading,isError,refetch} = useGetMerchantReconciliationByIdQuery(runId ?? "", {
    skip: !open || !runId,
  });

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-3xl bg-slate-100">
        <DialogHeader>
          <DialogTitle>Reconciliation Run Details</DialogTitle>
        </DialogHeader>

        {isLoading && (
          <p className="py-10 text-center text-sm text-muted-foreground">
            Loading reconciliation details...
          </p>
        )}

        {isError && (
          <div className="space-y-3 py-8 text-center">
            <p className="text-sm text-destructive">
              Failed to load reconciliation details.
            </p>
            <Button variant="outline" size="sm" onClick={() => refetch()}>
              Try again
            </Button>
          </div>
        )}

        {run && (
          <div className="space-y-6">
            {/* Run information */}
            <section className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-sm text-muted-foreground">Provider</p>
                  <p className="font-semibold">{run.provider}</p>
                </div>

                <ReconciliationStatusBadge status={run.status} />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <p className="text-sm text-muted-foreground">Run ID</p>
                  <p className="break-all text-sm font-medium">{run.id}</p>
                </div>

                <div>
                  <p className="text-sm text-muted-foreground">Merchant</p>
                  <p className="font-medium">{run.merchantName}</p>
                </div>

                <div>
                  <p className="text-sm text-muted-foreground">Trigger type</p>
                  <Badge variant="outline" className="bg-black text-white border-0">{run.triggerType}</Badge>
                </div>

                <div>
                  <p className="text-sm text-muted-foreground">Initiated by</p>
                  <p className="font-medium">{run.initiatedBy || "—"}</p>
                </div>

                <div>
                  <p className="text-sm text-muted-foreground">Period start</p>
                  <p className="font-medium">{formatDate(run.periodStart)}</p>
                </div>

                <div>
                  <p className="text-sm text-muted-foreground">Period end</p>
                  <p className="font-medium">{formatDate(run.periodEnd)}</p>
                </div>
              </div>
            </section>

          

            {/* Payment reconciliation */}
            <section className="space-y-3">
              <h3 className="font-semibold">Payment Reconciliation</h3>

              <div className="grid gap-3 lg:grid-cols-4 border-0">
                <SummaryCard
                  title="Provider Transactions"
                  value={run.totalProviderTransactions}
                />
                <SummaryCard
                  title="Internal Payments"
                  value={run.totalInternalPayments}
                />
                <SummaryCard
                  title="Matched"
                  value={run.matchedCount}
                />
                <SummaryCard
                  title="Discrepancies"
                  value={run.discrepancyCount}
                />
              </div>
            </section>


        {/* Journal reconciliation */}
<section className="space-y-3">
  <h3 className="font-semibold">Journal Validation</h3>

  {run.journalsChecked === 0 ? (
    <Alert>
      <InfoIcon className="h-4 w-4" />
      <AlertTitle>No journals to validate</AlertTitle>
      <AlertDescription>
        No successfully completed payments were found in this reconciliation
        run that required journal validation. Pending or failed payments do
        not generate journal entries.
      </AlertDescription>
    </Alert>
  ) : (
    <div className="grid gap-3 sm:grid-cols-3">
      <SummaryCard
        title="Journals Checked"
        value={run.journalsChecked}
      />
      <SummaryCard
        title="Valid Journals"
        value={run.validJournals}
      />
      <SummaryCard
        title="Invalid Journals"
        value={run.invalidJournals}
      />
    </div>
  )}
</section>

          

            {/* Execution information */}
            <section className="grid gap-4 sm:grid-cols-2">
              <div>
                <p className="text-sm text-muted-foreground">Created at</p>
                <p className="font-medium">{formatDate(run.createdAt)}</p>
              </div>

              <div>
                <p className="text-sm text-muted-foreground">Started at</p>
                <p className="font-medium">{formatDate(run.startedAt)}</p>
              </div>

              <div>
                <p className="text-sm text-muted-foreground">Completed at</p>
                <p className="font-medium">{formatDate(run.completedAt)}</p>
              </div>
            </section>

            {run.failureReason && (
              <div className="rounded-md border border-destructive/30 bg-destructive/5 p-4">
                <p className="text-sm font-semibold text-destructive">
                  Failure reason
                </p>
                <p className="mt-1 text-sm">{run.failureReason}</p>
              </div>
            )}
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
