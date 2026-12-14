/* eslint-disable react-hooks/set-state-in-effect */

import { useEffect, useState } from "react";
import type { PaymentResponse } from "../../../../../../../state/types/paymentTypes";
import { useGetPaymentByReferenceQuery } from "../../../../../../../state/api/paymentApi";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "../../../../../../../components/ui/dialog";
import { Button } from "../../../../../../../components/ui/button";
import { CreatePaymentForm } from "./CreatePaymentForm";


interface Props {
  customerEmail: string;
  onPaymentCreated: () => void;
}

export function CreatePaymentDialog({customerEmail, onPaymentCreated}: Props) {
  const [open, setOpen] = useState(false);
  const [createdPayment, setCreatedPayment] = useState<PaymentResponse | null>(null);

  const shouldPoll =
    open &&
    !!createdPayment &&
    !createdPayment.checkoutUrl &&
    createdPayment.status === "PENDING";

  const {data: updatedPayment, isError: paymentFetchError, isFetching} = useGetPaymentByReferenceQuery(createdPayment?.reference ?? "", {
    skip: !shouldPoll,
    pollingInterval: shouldPoll ? 2000 : 0,
  });

  // Stop polling when checkout is ready or payment is no longer pending.
  useEffect(() => {
    if (!updatedPayment) return;

    if (updatedPayment.checkoutUrl ||updatedPayment.status !== "PENDING") {
      setCreatedPayment(updatedPayment);
    }
  }, [updatedPayment]);

  const payment = updatedPayment ?? createdPayment;

  const handleSuccess = (newPayment: PaymentResponse) => {
    setCreatedPayment(newPayment);
    onPaymentCreated();
  };

  const handleClose = (value: boolean) => {
    setOpen(value);

    if (!value) {
      setCreatedPayment(null);
    }
  };

  const formatAmount = (amount: number, currency: string) =>
    new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency,
    }).format(amount);

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogTrigger 
    // @ts-expect-error"<>""
      asChild>
        <Button className={"rounded-xl"}>Create payment</Button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-[425px] rounded-2xl">
        {payment ? (
          <>
            <DialogHeader>
              <DialogTitle>
                {payment.checkoutUrl
                  ? "Payment ready"
                  : "Payment initiated"}
              </DialogTitle>

              <DialogDescription>
                {payment.checkoutUrl
                  ? "Your checkout session is ready."
                  : " waiting to generate your checkout session."}
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-4">
              <div className="space-y-3 rounded-lg p-4">
                <div>
                  <p className="text-xs text-muted-foreground">
                    Payment reference
                  </p>
                  <p className="break-all font-medium">
                    {payment.reference}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-muted-foreground">
                    Amount
                  </p>
                  <p className="font-semibold">
                    {formatAmount(payment.amount, payment.currency)}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-muted-foreground">
                    Status
                  </p>
                  <p className="font-medium">{payment.status}</p>
                </div>
              </div>

              {payment.checkoutUrl ? (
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
              ) : payment.status !== "PENDING" ? (
                <p className="text-sm text-muted-foreground">
                  This payment is no longer pending and has no checkout URL.
                </p>
              ) : (
                <div className="space-y-2 text-center">
                  <p className="text-sm text-muted-foreground">
                    {isFetching
                      ? "Checking payment initiation..."
                      : "Waiting for checkout URL..."}
                  </p>

                  {paymentFetchError && (
                    <p className="text-xs text-destructive">
                      Could not refresh payment details. Retrying...
                    </p>
                  )}
                </div>
              )}

              <Button
                variant="outline"
                className="w-full"
                onClick={() => handleClose(false)}
              >
                Close
              </Button>
            </div>
          </>
        ) : (
          <>
            <DialogHeader>
              <DialogTitle>Create a payment</DialogTitle>
              <DialogDescription>
                Enter the amount to initiate a new NGN payment.
              </DialogDescription>
            </DialogHeader>

            <CreatePaymentForm
              customerEmail={customerEmail}
              onSuccess={handleSuccess}
            />
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
