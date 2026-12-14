import { useState } from "react";
import type { TransactionReconciliationResult } from "../../../../../../../state/types/reconciliationTypes";
import { useRunMerchantReconciliationMutation } from "../../../../../../../state/api/reconciliationApi";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../../../../../../../components/ui/dialog";
import { Alert, AlertDescription } from "../../../../../../../components/ui/alert";
import { Label } from "../../../../../../../components/ui/label";
import { Input } from "../../../../../../../components/ui/input";
import { Button } from "../../../../../../../components/ui/button";
import { ReconciliationResult } from "../ReconciliationResult";


interface RunReconciliationDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const MAX_RANGE_DAYS = 7;

function getDateDifference(start: string, end: string): number {
  const startDate = new Date(`${start}T00:00:00Z`);
  const endDate = new Date(`${end}T00:00:00Z`);

  return (endDate.getTime() - startDate.getTime()) / 86_400_000;
}

export function RunReconciliationDialog({open, onOpenChange}: RunReconciliationDialogProps) {
  const [periodStart, setPeriodStart] = useState("");
  const [periodEnd, setPeriodEnd] = useState("");

  const [result, setResult] = useState<TransactionReconciliationResult | null>(null);

  const [runReconciliation, { isLoading, isError }] = useRunMerchantReconciliationMutation();

  const dateDifference =
    periodStart && periodEnd
      ? getDateDifference(periodStart, periodEnd)
      : null;

  const isValidRange =
    dateDifference !== null &&
    dateDifference >= 0 &&
    dateDifference <= MAX_RANGE_DAYS;

  const canSubmit =
    Boolean(periodStart && periodEnd) &&
    isValidRange &&
    !isLoading;

  const handleSubmit = async () => {
    if (!canSubmit) return;

    try {
      const reconciliationResult = await runReconciliation({
        periodStart: new Date(`${periodStart}T00:00:00.000Z`).toISOString(),
        periodEnd: new Date(`${periodEnd}T23:59:59.999Z`).toISOString(),
      }).unwrap();

      setResult(reconciliationResult);
    } catch {
      // RTK Query exposes the error through isError.
    }
  };

  const handleClose = (nextOpen: boolean) => {
    if (!nextOpen && !isLoading) {
      setPeriodStart("");
      setPeriodEnd("");
      setResult(null);
    }

    onOpenChange(nextOpen);
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent
        className={`grid-cols-1 w-[calc(100%-1.5rem)] max-h-[90dvh] overflow-y-auto bg-slate-100 p-4 sm:p-6 ${
          result
            ? "max-w-3xl sm:max-w-3xl lg:max-w-5xl"
            : "max-w-lg sm:max-w-lg"
        }`}
      >
        <DialogHeader>
          <DialogTitle>Run Reconciliation</DialogTitle>
        </DialogHeader>

        {!result ? (
          <div className="min-w-0 space-y-4 sm:space-y-6">
            <Alert className="border-0 bg-transparent p-0">
              <AlertDescription className="font-bold text-black">
                To maintain reliable processing across high transaction
                volumes, automatic reconciliation is centrally managed by
                our operations team. You can initiate a manual reconciliation
                for a period of up to 7 days.
              </AlertDescription>
            </Alert>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="min-w-0 space-y-2">
                <Label htmlFor="periodStart">Start date</Label>
                <Input
                  id="periodStart"
                  type="date"
                  className="w-full"
                  value={periodStart}
                  max={periodEnd || undefined}
                  onChange={(event) => setPeriodStart(event.target.value)}
                />
              </div>

              <div className="min-w-0 space-y-2">
                <Label htmlFor="periodEnd">End date</Label>
                <Input
                  id="periodEnd"
                  type="date"
                  className="w-full"
                  value={periodEnd}
                  min={periodStart || undefined}
                  onChange={(event) => setPeriodEnd(event.target.value)}
                />
              </div>
            </div>

            {dateDifference !== null && (
              <p className="text-sm text-muted-foreground">
                {dateDifference < 0
                  ? "End date must be on or after the start date."
                  : dateDifference > MAX_RANGE_DAYS
                    ? "The selected period cannot exceed 7 days."
                    : `Selected period: ${dateDifference + 1} calendar days.`}
              </p>
            )}

            {isError && (
              <p className="text-sm text-destructive">
                Reconciliation could not be completed. Please try again.
              </p>
            )}

            <div className="flex justify-end">
              <Button
                className="w-full sm:w-auto"
                onClick={handleSubmit}
                disabled={!canSubmit}
              >
                {isLoading ? "Running reconciliation..." : "Run Reconciliation"}
              </Button>
            </div>
          </div>
        ) : (
          <div className="min-w-0 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-semibold">Reconciliation Results</h3>

              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setResult(null);
                  setPeriodStart("");
                  setPeriodEnd("");
                }}
                className="border-0 font-bold"
              >
                Run another
              </Button>
            </div>

            <ReconciliationResult result={result} />
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}