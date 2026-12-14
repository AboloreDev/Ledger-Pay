import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../../../../../../components/ui/table";
import type { PaymentResponse } from "../../../../../../state/types/paymentTypes";
import PaymentStatusBadge from "../../overview/components/recents/PaymentStatusBadge";

interface Props {
  payments: PaymentResponse[];
   onPaymentClick: (paymentId: string) => void;
}

export function PaymentsTable({ payments, onPaymentClick }: Props) {
  return (
    <div className="overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Reference</TableHead>
            <TableHead>Amount</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Created</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {payments.map((payment) => (
            <TableRow key={payment.id} onClick={() => onPaymentClick(payment.id)}>
              <TableCell className="font-medium">
                {payment.reference}
              </TableCell>

              <TableCell>
                {new Intl.NumberFormat("en-NG", {
                  style: "currency",
                  currency: payment.currency,
                }).format(payment.amount)}
              </TableCell>

              <TableCell>
                <PaymentStatusBadge status={payment.status} />
              </TableCell>

              <TableCell className="text-muted-foreground">
                {new Date(payment.createdAt).toLocaleString()}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
