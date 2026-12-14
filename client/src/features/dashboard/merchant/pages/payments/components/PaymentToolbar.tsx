import { Input } from "../../../../../../components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../../../../../components/ui/select";
import type { PaymentStatus } from "../../../../../../state/types/overviewTypes";



interface Props {
  search: string;
  status: PaymentStatus | "ALL";
  onSearchChange: (value: string) => void;
  onStatusChange: (value: PaymentStatus | "ALL") => void;
}

export function PaymentsToolbar({search, status, onSearchChange, onStatusChange,}: Props) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      <Input
        placeholder="Search by payment reference..."
        value={search}
        onChange={(event) => onSearchChange(event.target.value)}
        className="sm:max-w-sm"
      />

      <Select
        value={status}
        onValueChange={(value) =>
          onStatusChange(value as PaymentStatus | "ALL")
        }
      >
        <SelectTrigger className="sm:w-[180px]">
          <SelectValue placeholder="Filter by status" />
        </SelectTrigger>

        <SelectContent>
          <SelectItem value="ALL">All statuses</SelectItem>
          <SelectItem value="PENDING">Pending</SelectItem>
          <SelectItem value="SUCCEEDED">Succeeded</SelectItem>
          <SelectItem value="FAILED">Failed</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}
