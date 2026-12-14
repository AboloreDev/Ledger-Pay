import { Button } from "../../../../../../components/ui/button";


interface ReconciliationPaginationProps {
  page: number;
  totalPages: number;
  totalElements: number;
  isFirstPage: boolean;
  isLastPage: boolean;
  onPrevious: () => void;
  onNext: () => void;
}

export function ReconciliationPagination({page,totalPages,totalElements,isFirstPage,isLastPage,onPrevious,onNext}: ReconciliationPaginationProps) {
  if (totalElements === 0) return null;

  return (
    <div className="flex items-center justify-between">
      <p className="text-sm text-muted-foreground">
        Page {page + 1} of {totalPages} · {totalElements} reconciliation runs
      </p>

      <div className="flex gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={onPrevious}
          disabled={isFirstPage}
        >
          Previous
        </Button>

        <Button
          variant="outline"
          size="sm"
          onClick={onNext}
          disabled={isLastPage}
        >
          Next
        </Button>
      </div>
    </div>
  );
}
