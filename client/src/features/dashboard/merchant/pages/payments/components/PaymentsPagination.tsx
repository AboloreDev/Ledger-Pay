import { Button } from "../../../../../../components/ui/button";



interface Props {
  page: number;
  totalPages: number;
  totalElements: number;
  first: boolean;
  last: boolean;
  isFetching: boolean;
  onPageChange: (page: number) => void;
}

export function PaymentsPagination({
  page,
  totalPages,
  totalElements,
  first,
  last,
  isFetching,
  onPageChange,
}: Props) {
  return (
    <div className="flex items-center justify-between border-t pt-4">
      <p className="text-xs text-muted-foreground">
        Page {page + 1} of {totalPages} · {totalElements} payments
      </p>

      <div className="flex gap-2">
        <Button
          variant="outline"
          size="sm"
          disabled={first || isFetching}
          onClick={() => onPageChange(page - 1)}
        >
          Previous
        </Button>

        <Button
          variant="outline"
          size="sm"
          disabled={last || isFetching}
          onClick={() => onPageChange(page + 1)}
        >
          Next
        </Button>
      </div>
    </div>
  );
}
