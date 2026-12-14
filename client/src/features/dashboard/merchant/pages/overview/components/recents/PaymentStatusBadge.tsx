import { Badge } from "../../../../../../../components/ui/badge";
import type { PaymentStatus } from "../../../../../../../state/types/overviewTypes";

interface PaymentStatusBadgeProps {
  status: PaymentStatus;
}

const statusConfig: Record<
  PaymentStatus,
  { label: string; className: string }
> = {
  SUCCEEDED: {
    label: "Successful",
    className:
      " bg-green-600 text-white dark:border-emerald-800 dark:bg-emerald-950 dark:text-emerald-300",
  },
  PENDING: {
    label: "Pending",
    className:
      " bg-amber-600 text-white dark:border-amber-800 dark:bg-amber-950 dark:text-amber-300",
  },
  FAILED: {
    label: "Failed",
    className:
      " bg-rose-600 text-white dark:border-rose-800 dark:bg-rose-950 dark:text-rose-300",
  },
};

const PaymentStatusBadge = ({ status }: PaymentStatusBadgeProps) => {
  const { label, className } = statusConfig[status];

  return (
    <Badge variant="outline" className={className}>
      {label}
    </Badge>
  );
};

export default PaymentStatusBadge;