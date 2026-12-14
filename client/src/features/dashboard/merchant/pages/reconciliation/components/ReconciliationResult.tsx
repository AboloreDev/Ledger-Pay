import { Badge } from "../../../../../../components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "../../../../../../components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "../../../../../../components/ui/alert";
import {
  Table,
  TableHeader,
  TableHead,
  TableRow,
  TableBody,
  TableCell,
} from "../../../../../../components/ui/table";
import type { TransactionReconciliationResult } from "../../../../../../state/types/reconciliationTypes";
import { InfoIcon } from "@phosphor-icons/react";

interface ReconciliationResultProps {
  result: TransactionReconciliationResult;
}

export function ReconciliationResult({ result }: ReconciliationResultProps) {
  const summary = result.paymentMatchingSummary;

  const journalValidationPerformed = result.journalCheckedCount > 0;

  return (
    <div className="min-w-0 space-y-6">
      {/* Payment matching summary */}
      <section className="min-w-0 space-y-3">
        <h3 className="font-semibold">Payment Matching Summary</h3>

        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
          <SummaryCard
            title="Paystack Transactions"
            value={summary.totalPaystackTransactions}
          />
          <SummaryCard
            title="Internal Payments"
            value={summary.totalInternalPayments}
          />
          <SummaryCard
            title="Matched"
            value={summary.matchedCount}
          />
          <SummaryCard
            title="Discrepant"
            value={summary.discrepantCount}
          />
          <SummaryCard
            title="Unmatched Paystack"
            value={summary.unmatchedPaystackCount}
          />
          <SummaryCard
            title="Unmatched Internal"
            value={summary.unmatchedInternalCount}
          />
        </div>
      </section>

      {/* Payment matching records */}
      <section className="min-w-0 space-y-3">
        <h3 className="font-semibold">Payment Matching Details</h3>

        <div className="w-full max-w-full overflow-x-auto rounded-md border">
          <Table className="min-w-[800px]">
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
              {summary.results.map((item, index) => (
                <TableRow key={`${item.reference}-${index}`}>
                  <TableCell className="font-medium">
                    {item.reference}
                  </TableCell>
                  <TableCell>{item.reconciliationRecordType}</TableCell>
                  <TableCell className="max-w-[180px] truncate">
                    {item.internalPaymentId ?? "—"}
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant={item.matched ? "default" : "destructive"}
                    >
                      {item.matched ? "Matched" : "Not matched"}
                    </Badge>
                  </TableCell>
                  <TableCell className="min-w-[220px] whitespace-normal">
                    {item.discrepancies.length > 0 ? (
                      <ul className="list-inside list-disc text-sm text-destructive">
                        {item.discrepancies.map((message, i) => (
                          <li key={i}>{message}</li>
                        ))}
                      </ul>
                    ) : (
                      "—"
                    )}
                  </TableCell>
                </TableRow>
              ))}

              {summary.results.length === 0 && (
                <TableRow>
                  <TableCell colSpan={5} className="text-center">
                    No payment matching details.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </section>

      {/* Journal validation */}
      <section className="min-w-0 space-y-3">
        <h3 className="font-semibold">Journal Validation</h3>

        {!journalValidationPerformed ? (
          <Alert className="w-full">
            <InfoIcon className="h-4 w-4" />
            <AlertTitle>Journal Validation Not Required</AlertTitle>
            <AlertDescription>
              No successfully completed payments were identified for
              this reconciliation period. Consequently, no journal
              entries were expected or required to be validated.
              Please verify the status of pending or failed transactions
              with your payment provider.
            </AlertDescription>
          </Alert>
        ) : (
          <>
            <div className="grid grid-cols-3 gap-2">
              <SummaryCard
                title="Journals Checked"
                value={result.journalCheckedCount}
              />
              <SummaryCard
                title="Valid Journals"
                value={result.validJournalCount}
              />
              <SummaryCard
                title="Invalid Journals"
                value={result.invalidJournalCount}
              />
            </div>

            {/* Journal validation records */}
            <div className="min-w-0 space-y-3">
              <h3 className="font-semibold">Journal Validation Details</h3>

              <div className="w-full max-w-full overflow-x-auto rounded-md border">
                <Table className="min-w-[650px]">
                  <TableHeader>
                    <TableRow>
                      <TableHead>Payment ID</TableHead>
                      <TableHead>Journal Entries</TableHead>
                      <TableHead>Result</TableHead>
                      <TableHead>Discrepancies</TableHead>
                    </TableRow>
                  </TableHeader>

                  <TableBody>
                    {result.journalResults.map((item) => (
                      <TableRow key={item.paymentId}>
                        <TableCell className="max-w-[180px] truncate font-medium">
                          {item.paymentId}
                        </TableCell>
                        <TableCell>{item.journalEntryCount}</TableCell>
                        <TableCell>
                          <Badge
                            variant={item.valid ? "default" : "destructive"}
                          >
                            {item.valid ? "Valid" : "Invalid"}
                          </Badge>
                        </TableCell>
                        <TableCell className="min-w-[220px] whitespace-normal">
                          {item.discrepancies.length > 0 ? (
                            <ul className="list-inside list-disc text-sm text-destructive">
                              {item.discrepancies.map((message, index) => (
                                <li key={index}>{message}</li>
                              ))}
                            </ul>
                          ) : (
                            "—"
                          )}
                        </TableCell>
                      </TableRow>
                    ))}

                    {result.journalResults.length === 0 && (
                      <TableRow>
                        <TableCell colSpan={4} className="text-center">
                          No journal validation details.
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </div>
            </div>
          </>
        )}
      </section>
    </div>
  );
}

interface SummaryCardProps {
  title: string;
  value: number;
}

function SummaryCard({ title, value }: SummaryCardProps) {
  return (
    <Card className="flex min-w-0 flex-col gap-1 p-3">
      <CardHeader className="p-0">
        <CardTitle className="text-xs font-medium leading-snug text-muted-foreground sm:text-sm">
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent className="mt-auto p-0">
        <p className="text-xl font-semibold tabular-nums sm:text-2xl">{value}</p>
      </CardContent>
    </Card>
  );
}