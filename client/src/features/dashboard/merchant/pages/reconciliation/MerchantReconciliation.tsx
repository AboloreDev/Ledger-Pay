
import { useState } from "react";
import { useMerchantReconciliation } from "./components/hooks/useMerchantReconciliation";
import { SiteHeader } from "../../../../../components/site-header";
import { Button } from "../../../../../components/ui/button";
import { ReconciliationTable } from "./components/ReconciliationTable";
import { ReconciliationPagination } from "./components/ReconciliationPagination";
import { RunReconciliationDialog } from "./components/run/RunReconciliationDialog";
import { ReconciliationDetailsDialog } from "./components/ReconciliationDetailsDialog";


export function MerchantReconciliation() {
  const [runDialogOpen, setRunDialogOpen] = useState(false);
  const [selectedRunId, setSelectedRunId] = useState<string | null>(null);

  const {
    runs,
    page,
    totalPages,
    totalElements,
    isFirstPage,
    isLastPage,
    isLoading,
    isFetching,
    isError,
    refetch,
    goToNextPage,
    goToPreviousPage,
  } = useMerchantReconciliation();

  return (
    <>
      <SiteHeader title="Reconciliation" subTitle="View and run your account reconciliation" />

      <main className="space-y-6 p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">
              Reconciliation
            </h1>
          </div>

          <Button onClick={() => setRunDialogOpen(true)}>
            Run Reconciliation
          </Button>
        </div>

        {isLoading && (
          <div className="py-12 text-center text-sm text-muted-foreground">
            Loading reconciliation history...
          </div>
        )}

        {isError && (
          <div className="space-y-3 py-12 text-center">
            <p className="text-sm text-destructive">
              Failed to load reconciliation history.
            </p>
            <Button variant="outline" size="sm" onClick={() => refetch()}>
              Try again
            </Button>
          </div>
        )}

        {!isLoading && !isError && (
          <>
            <ReconciliationTable
              runs={runs}
              onRunClick={setSelectedRunId}
            />

            <ReconciliationPagination
              page={page}
              totalPages={totalPages}
              totalElements={totalElements}
              isFirstPage={isFirstPage}
              isLastPage={isLastPage}
              onPrevious={goToPreviousPage}
              onNext={goToNextPage}
            />

            {isFetching && (
              <p className="text-xs text-muted-foreground">
                Updating reconciliation history...
              </p>
            )}
          </>
        )}

        <RunReconciliationDialog
          open={runDialogOpen}
          onOpenChange={setRunDialogOpen}
        />

        <ReconciliationDetailsDialog
          runId={selectedRunId}
          open={!!selectedRunId}
          onOpenChange={(open) => {
            if (!open) setSelectedRunId(null);
          }}
        />
      </main>
    </>
  );
}
