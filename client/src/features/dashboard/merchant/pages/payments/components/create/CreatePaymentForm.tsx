
import { useState } from "react";
import { useCreatePaymentMutation } from "../../../../../../../state/api/paymentApi";
import { Label } from "../../../../../../../components/ui/label";
import { Input } from "../../../../../../../components/ui/input";
import { Button } from "../../../../../../../components/ui/button";
import { getErrorMessage } from "../../../../../../../lib/getErrorMessage";
import { toast } from "sonner";
import type { PaymentResponse } from "../../../../../../../state/types/paymentTypes";

interface Props {
  customerEmail: string;
  onSuccess: (payment: PaymentResponse) => void;
}

export function CreatePaymentForm({ customerEmail, onSuccess }: Props) {
  const [amount, setAmount] = useState("");
  const [createPayment, { isLoading, error }] = useCreatePaymentMutation();

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const parsedAmount = Number(amount);

    if (!Number.isFinite(parsedAmount) || parsedAmount <= 0) return;

    try {
      const payment = await createPayment({
        reference: `LP-${crypto.randomUUID()}`,
        amount: parsedAmount,
        currency: "NGN",
        customerEmail,
      }).unwrap();

      onSuccess(payment);
    } catch (err){
      toast.error(getErrorMessage(err));
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="space-y-2">
        <Label htmlFor="customerEmail">Customer email</Label>
        <Input
          id="customerEmail"
          type="email"
          value={customerEmail}
          readOnly
          disabled
        />
        <p className="text-xs text-muted-foreground">
          Your authenticated account email will be used.
        </p>
      </div>

      <div className="space-y-2">
        <Label htmlFor="currency">Currency</Label>
        <Input id="currency" value="NGN - Nigerian Naira" readOnly disabled />
      </div>

      <div className="space-y-2">
        <Label htmlFor="amount">Amount</Label>
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
            ₦
          </span>
          <Input
            id="amount"
            type="number"
            min="0.01"
            step="0.01"
            placeholder="0.00"
            className="pl-8"
            value={amount}
            onChange={(event) => setAmount(event.target.value)}
            required
          />
        </div>
        <p className="text-xs text-muted-foreground">
          Enter an amount greater than zero. Maximum two decimal places.
        </p>
      </div>

      {error && (
        <p className="text-sm text-destructive">
          Payment creation failed. Please check the amount and try again.
        </p>
      )}

      <Button
        type="submit"
        className="w-full"
        disabled={isLoading || !customerEmail || !amount}
      >
        {isLoading ? "Creating payment..." : "Create payment"}
      </Button>
    </form>
  );
}
