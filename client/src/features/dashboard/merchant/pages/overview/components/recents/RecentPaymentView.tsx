import { Link } from "react-router-dom";
import { ArrowRight, ReceiptIcon } from "@phosphor-icons/react";
import PaymentStatusBadge from "./PaymentStatusBadge";
import type { RecentPayment } from "../../../../../../../state/types/overviewTypes";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../../../../../../components/ui/card";
import { formatCurrency, formatDateTime } from "../../utils/overview.utils";
import { Button } from "../../../../../../../components/ui/button";

interface RecentPaymentsViewProps {
  payments: RecentPayment[];
  isLoading: boolean;
  isError: boolean;
  onRetry: () => void;
}

const RecentPaymentsView = ({
  payments,
  isLoading,
  isError,
  onRetry,
}: RecentPaymentsViewProps) => {
  return (
    <Card className="bg-slate-100 rounded-2xl">
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>Recent payments</CardTitle>
          <CardDescription>
            Your latest payment transactions.
          </CardDescription>
        </div>

        
        <Button
            // @ts-expect-error "<>"
         variant="ghost" size="sm" asChild className="flex  hover:font-bold">
          <Link to="/merchant/payments">
            View all
          </Link>
            <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </CardHeader>

      <CardContent>
        {isLoading ? (
          <div className="space-y-4">
            {Array.from({ length: 5 }).map((_, index) => (
              <div
                key={index}
                className="h-12 animate-pulse rounded-md bg-muted"
              />
            ))}
          </div>
        ) : isError ? (
          <div className="flex flex-col items-center gap-3 py-10">
            <p className="text-sm text-muted-foreground">
              Unable to load recent payments.
            </p>

            <Button 
                variant="outline" size="sm" onClick={onRetry}>
              Try again
            </Button>
          </div>
        ) : payments.length === 0 ? (
          <div className="flex flex-col items-center justify-center gap-3 py-12">
            <ReceiptIcon className="h-10 w-10 text-muted-foreground" />

            <div className="text-center">
              <p className="font-medium">No payments yet</p>
              <p className="text-sm text-muted-foreground">
                Your recent transactions will appear here.
              </p>
            </div>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b text-left text-black">
                  <th className="py-3 font-medium">Reference</th>
                  <th className="py-3 font-medium">Amount</th>
                  <th className="py-3 font-medium">Status</th>
                  <th className="py-3 text-right font-medium">Date</th>
                </tr>
              </thead>

              <tbody>
                {payments.map((payment) => (
                  <tr key={payment.id} className="border-b last:border-0">
                    <td className="py-4 font-medium">
                      {payment.reference}
                    </td>

                    <td className="py-4 whitespace-nowrap">
                      {formatCurrency(payment.amount, payment.currency)}
                    </td>

                    <td className="py-4">
                      <PaymentStatusBadge status={payment.status} />
                    </td>

                    <td className="py-4 text-right whitespace-nowrap text-black">
                      {formatDateTime(payment.createdAt)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default RecentPaymentsView;