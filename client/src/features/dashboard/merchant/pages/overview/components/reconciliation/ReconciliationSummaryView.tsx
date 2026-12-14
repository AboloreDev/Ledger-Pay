import { Link } from "react-router-dom";
import { ActivityIcon, ArrowCircleRightIcon, ArrowRightIcon, CheckCircleIcon, CheckIcon, InfoIcon } from "@phosphor-icons/react";
import ReconciliationStatusBadge from "./ReconciliationStatusBadge";
import { Separator } from "@base-ui/react";
import type { ReconciliationSummary } from "../../../../../../../state/types/overviewTypes";
import { Card, CardContent, CardHeader, CardTitle } from "../../../../../../../components/ui/card";
import { Button } from "../../../../../../../components/ui/button";
import { formatDateTime } from "../../utils/overview.utils";
import { Alert, AlertDescription, AlertTitle } from "../../../../../../../components/ui/alert";

interface ReconciliationSummaryViewProps {
  data?: ReconciliationSummary;
  isLoading: boolean;
  isError: boolean;
  onRetry: () => void;
}

const ReconciliationSummaryView = ({data,isLoading,isError,onRetry}: ReconciliationSummaryViewProps) => {
  const latestRun = data?.content?.[0];

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Recent Reconciliation Run</CardTitle>
        </CardHeader>

        <CardContent className="space-y-4">
          <div className="h-16 animate-pulse rounded-lg bg-muted" />
          <div className="grid grid-cols-2 gap-4">
            <div className="h-20 animate-pulse rounded-lg bg-muted" />
            <div className="h-20 animate-pulse rounded-lg bg-muted" />
          </div>
        </CardContent>
      </Card>
    );
  }

  if (isError) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Reconciliation</CardTitle>
        </CardHeader>

        <CardContent className="flex flex-col items-center gap-3 py-8">
          <p className="text-sm text-muted-foreground">
            Unable to load reconciliation summary.
          </p>

          <Button variant="outline" size="sm" onClick={onRetry}>
            Try again
          </Button>
        </CardContent>
      </Card>
    );
  }

  if (!data || !latestRun) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Recent Reconciliation Run</CardTitle>
        </CardHeader>

        <CardContent className="flex flex-col items-center gap-3 py-10">
          <CheckIcon className="h-10 w-10 text-muted-foreground" />

          <div className="text-center">
            <p className="font-medium">No reconciliation runs yet</p>
            <p className="text-sm text-muted-foreground">
              Your reconciliation results will appear here.
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  const metrics = [
    {
      label: "Provider transactions",
      value: latestRun.totalProviderTransactions,
      icon: <ActivityIcon className="h-4 w-4" />,
    },
    {
      label: "Internal payments",
      value: latestRun.totalInternalPayments,
      icon: <CheckIcon className="h-4 w-4" />,
    },
    {
      label: "Matched transactions",
      value: latestRun.matchedCount,
      icon: <CheckCircleIcon className="h-4 w-4 text-green-600" />,
    },
    {
      label: "Discrepancies",
      value: latestRun.discrepancyCount,
      icon: <ArrowCircleRightIcon className="h-4 w-4 text-amber-600" />,
    },
  ];

  return (
    <Card className="bg-slate-100 border-none! rounded-2xl">
      <CardHeader className="flex flex-row items-start justify-between">
        <div>
          <CardTitle>Recent Reconciliation Run</CardTitle>
        </div>

        <Button variant="ghost" size="sm"
        // @ts-expect-error"<>" 
        asChild className=" text-black hover:font-bold">
          <Link to="/merchant/reconciliation">
            View all
          </Link>
            <ArrowRightIcon className="ml-2 h-4 w-4" />
        </Button>
      </CardHeader>

      <CardContent className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-1">
            <p className="text-sm text-muted-foreground">
              Latest run
            </p>

            <p className="font-medium">
              {latestRun.provider}
            </p>

            <p className="text-xs text-muted-foreground">
              {latestRun.completedAt
                ? formatDateTime(latestRun.completedAt)
                : latestRun.startedAt
                  ? `Started ${formatDateTime(latestRun.startedAt)}`
                  : "Completion time unavailable"}
            </p>
          </div>

          <ReconciliationStatusBadge status={latestRun.status} />
        </div>

        <Separator />

        <div className="grid grid-cols-2 gap-4">
          {metrics.map((metric) => (
            <div key={metric.label} className="space-y-2">
              <div className="flex items-center gap-2 text-muted-foreground">
                {metric.icon}
                <span className="text-xs">{metric.label}</span>
              </div>

              <p className="text-2xl font-semibold tabular-nums">
                {metric.value.toLocaleString()}
              </p>
            </div>
          ))}
        </div>

        <Separator />

     <Separator />

<div className="space-y-3">
  <p className="text-sm font-medium">Journal validation</p>

  {latestRun.journalsChecked === 0 ? (
    <Alert>
      <InfoIcon className="h-4 w-4" />
      <AlertTitle>No journals to validate</AlertTitle>
      <AlertDescription>
        No successfully completed payments required journal validation
        during this reconciliation run. Pending or failed payments do
        not generate journal entries.
      </AlertDescription>
    </Alert>
  ) : (
    <div className="grid grid-cols-3 gap-2">
      <div>
        <p className="text-xs text-muted-foreground">Checked</p>
        <p className="font-semibold">
          {latestRun.journalsChecked}
        </p>
      </div>

      <div>
        <p className="text-xs text-muted-foreground">Valid</p>
        <p className="font-semibold text-green-600">
          {latestRun.validJournals}
        </p>
      </div>

      <div>
        <p className="text-xs text-muted-foreground">Invalid</p>
        <p className="font-semibold text-destructive">
          {latestRun.invalidJournals}
        </p>
      </div>
    </div>
  )}
</div>

        {latestRun.failureReason && (
          <>
            <Separator />
            <div className="rounded-lg bg-destructive/10 p-3">
              <p className="text-sm font-medium text-destructive">
                Reconciliation failure
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                {latestRun.failureReason}
              </p>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
};

export default ReconciliationSummaryView;