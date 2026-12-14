import { Badge } from "../../../../../../../components/ui/badge";

interface ReconciliationStatusBadgeProps {
  status: string;
}

const statusConfig: Record<string, { label: string; className: string }> = {
  COMPLETED: {
    label: "Successful",
    className:
      "border-transparent bg-green-600 text-white dark:border-emerald-800 dark:bg-emerald-950 dark:text-emerald-300",
  },
  PENDING: {
    label: "Pending",
    className:
      "border-transparent bg-amber-600 text-white dark:border-amber-800 dark:bg-amber-950 dark:text-amber-300",
  },
  RUNNING: {
    label: "Running",
    className:
      "border-transparent bg-sky-600 text-white dark:border-sky-800 dark:bg-sky-950 dark:text-sky-300",
  },
  FAILED: {
    label: "Failed",
    className:
      "border-transparent bg-rose-600 text-white dark:border-rose-800 dark:bg-rose-950 dark:text-rose-300",
  },
};

const ReconciliationStatusBadge = ({
  status,
}: ReconciliationStatusBadgeProps) => {
  const normalizedStatus = status.toUpperCase();
  const config = statusConfig[normalizedStatus] ?? {
    label: status.replaceAll("_", " ").toLowerCase(),
    className: "border-slate-400 text-slate-800 capitalize",
  };

  return (
    <Badge variant="outline" className={config.className}>
      {config.label}
    </Badge>
  );
};

export default ReconciliationStatusBadge;
