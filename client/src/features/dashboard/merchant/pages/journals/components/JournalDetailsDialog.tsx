

import { Dialog, DialogContent, DialogTitle, DialogHeader } from "../../../../../../components/ui/dialog";
import { useGetJournalByIdQuery } from "../../../../../../state/api/journalApi";
import { JournalLinesTable } from "./JournalLinesTable";

interface JournalDetailsDialogProps {
  journalId: string | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function JournalDetailsDialog({journalId,open,onOpenChange}: JournalDetailsDialogProps) {
  const { data: journal, isLoading, isError, refetch} = useGetJournalByIdQuery(journalId ?? "", {
    skip: !open || !journalId,
  });

  console.log(journal)

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-3xl bg-slate-100 rounded-md">
        <DialogHeader>
          <DialogTitle>Journal Details</DialogTitle>
        </DialogHeader>

        {isLoading && (
          <p className="py-8 text-center text-sm text-muted-foreground">
            Loading journal details...
          </p>
        )}

        {isError && (
          <div className="space-y-3 py-6 text-center">
            <p className="text-sm text-destructive">
              Failed to load journal details.
            </p>
            <button
              onClick={() => refetch()}
              className="text-sm font-medium underline"
            >
              Try again
            </button>
          </div>
        )}

        {journal && (
          <div className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <p className="text-sm text-muted-foreground">
                  Reference
                </p>
                <p className="break-all font-medium">
                  {journal.reference}
                </p>
              </div>

              <div>
                <p className="text-sm text-muted-foreground">
                  Source Type
                </p>
                <p className="font-medium">{journal.sourceType}</p>
              </div>

              <div>
                <p className="text-sm text-muted-foreground">
                  Source ID
                </p>
                <p className="break-all font-medium">
                  {journal.sourceId}
                </p>
              </div>

              <div>
                <p className="text-sm text-muted-foreground">
                  Created At
                </p>
                <p className="font-medium">
                  {new Date(journal.createdAt).toLocaleString()}
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="font-semibold">Journal Lines</h3>
              <JournalLinesTable lines={journal.lines} />
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
