import { Badge } from "../../../../../../components/ui/badge";
import type { PaymentStatus } from "../../../../../../state/types/overviewTypes";


interface Props {
  status: PaymentStatus;
}

export function PaymentStatusBadge({ status }: Props) {
  const variants: Record<PaymentStatus, string> = {
    SUCCEEDED: "bg-green-100 text-green-700 hover:bg-green-100",
    PENDING: "bg-yellow-100 text-yellow-700 hover:bg-yellow-100",
    FAILED: "bg-red-100 text-red-700 hover:bg-red-100",
  };

  return (
    <Badge variant="outline" className={variants[status]}>
      {status}
    </Badge>
  );
}
