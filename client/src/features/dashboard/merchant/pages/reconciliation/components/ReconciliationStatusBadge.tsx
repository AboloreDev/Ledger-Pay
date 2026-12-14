import { Badge } from "../../../../../../components/ui/badge";
import type { ReconciliationRunStatus } from "../../../../../../state/types/reconciliationTypes";


interface ReconciliationStatusBadgeProps {
  status: ReconciliationRunStatus;
}

export function ReconciliationStatusBadge({
  status,
}: ReconciliationStatusBadgeProps) {
  const variants: Record<
    ReconciliationRunStatus,
    string
  > = {
    COMPLETED: "bg-emerald-100 text-emerald-700 hover:bg-emerald-100",
    RUNNING: "bg-blue-100 text-blue-700 hover:bg-blue-100",
    PENDING: "bg-yellow-100 text-yellow-700 hover:bg-yellow-100",
    FAILED: "bg-red-100 text-red-700 hover:bg-red-100",
  };

  return (
    <Badge className={variants[status]}>
      {status}
    </Badge>
  );
}
