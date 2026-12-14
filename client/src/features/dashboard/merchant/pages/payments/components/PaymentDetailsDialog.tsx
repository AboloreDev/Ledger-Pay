import { Button } from "../../../../../../components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../../../../../../components/ui/dialog";
import { Separator } from "../../../../../../components/ui/separator";
import { useGetPaymentByIdQuery } from "../../../../../../state/api/paymentApi";
import { PaymentStatusBadge } from "./PaymentStatusBadge";



interface Props {
  paymentId: string | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function PaymentDetailsDialog({paymentId,open,onOpenChange}: Props) {
  const {data: payment,isLoading,isFetching,isError,refetch} = useGetPaymentByIdQuery(paymentId ?? "", {
    skip: !open || !paymentId,
  });

  const formatAmount = (amount: number, currency: string) =>
    new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency,
    }).format(amount);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg bg-slate-100 rounded-2xl">
        <DialogHeader>
          <DialogTitle>Payment details</DialogTitle>
        </DialogHeader>

        {isLoading || isFetching ? (
          <p className="py-8 text-center text-sm text-muted-foreground">
            Loading payment details...
          </p>
        ) : isError ? (
          <div className="space-y-3 py-6 text-center">
            <p className="text-sm text-destructive">
              Unable to retrieve payment details.
            </p>
            <Button variant="outline" size="sm" onClick={refetch}>
              Try again
            </Button>
          </div>
        ) : payment ? (
          <div className="space-y-4">
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1">
                <p className="text-xs text-muted-foreground">
                  Payment reference
                </p>
                <p className="break-all font-semibold">
                  {payment.reference}
                </p>
              </div>

              <PaymentStatusBadge status={payment.status} />
            </div>

            <Separator />

            <div className="flex flex-col gap-4">
              <div>
                <p className="text-xs text-muted-foreground">Amount</p>
                <p className="font-semibold">
                  {formatAmount(payment.amount, payment.currency)}
                </p>
              </div>

              <div>
                <p className="text-xs text-muted-foreground">Currency</p>
                <p className="font-medium">{payment.currency}</p>
              </div>

              <div>
                <p className="text-xs text-muted-foreground">Payment ID</p>
                <p className="break-all text-sm">{payment.id}</p>
              </div>

              <div>
                <p className="text-xs text-muted-foreground">Created</p>
                <p className="text-sm">
                  {new Date(payment.createdAt).toLocaleString()}
                </p>
              </div>

              <div>
                <p className="text-xs text-muted-foreground">Last updated</p>
                <p className="text-sm">
                  {new Date(payment.updatedAt).toLocaleString()}
                </p>
              </div>
            </div>

            {payment.checkoutUrl && (
              <>
                <Separator />
                <Button
                  className="w-full"
                  onClick={() =>
                    window.open(
                      payment.checkoutUrl!,
                      "_blank",
                      "noopener,noreferrer"
                    )
                  }
                >
                  Open checkout
                </Button>
              </>
            )}
          </div>
        ) : null}
      </DialogContent>
    </Dialog>
  );
}
