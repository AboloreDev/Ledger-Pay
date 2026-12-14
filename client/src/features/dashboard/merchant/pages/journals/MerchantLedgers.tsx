import { useState } from "react";
import { useMerchantJournals } from "./hooks/useMerchantJournal";
import { SiteHeader } from "../../../../../components/site-header";
import { Button } from "../../../../../components/ui/button";
import { JournalTable } from "./components/JournalTable";
import { JournalPagination } from "./components/JournalPagination";
import { JournalDetailsDialog } from "./components/JournalDetailsDialog";

const MerchantLedgers = () => {
 const [selectedJournalId, setSelectedJournalId] = useState<string | null>(null);

  const {
    journals,
    page,
    totalPages,
    totalElements,
    isFirstPage,
    isLastPage,
    isLoading,
    isFetching,
    isError,
    refetch,
    goToNextPage,
    goToPreviousPage,
  } = useMerchantJournals();

  return (
    <>
      <SiteHeader title="Journal Entries" subTitle="" />

      <main className="space-y-6 p-6">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            Journal Entries
          </h1>
          <p className="text-sm text-muted-foreground">
            View the double-entry records generated from your payments.
          </p>
        </div>

        {isLoading && (
          <div className="py-12 text-center text-sm text-muted-foreground">
            Loading journal entries...
          </div>
        )}

        {isError && (
          <div className="space-y-3 py-12 text-center">
            <p className="text-sm text-destructive">
              Failed to load journal entries.
            </p>
            <Button variant="outline" size="sm" onClick={() => refetch()}>
              Try again
            </Button>
          </div>
        )}

        {!isLoading && !isError && (
          <>
            <div className="space-y-4">
              <JournalTable
                journals={journals}
                onJournalClick={setSelectedJournalId}
              />

              <JournalPagination
                page={page}
                totalPages={totalPages}
                totalElements={totalElements}
                isFirstPage={isFirstPage}
                isLastPage={isLastPage}
                onPrevious={goToPreviousPage}
                onNext={goToNextPage}
              />
            </div>

            {isFetching && (
              <p className="text-xs text-muted-foreground">
                Updating journal entries...
              </p>
            )}
          </>
        )}

        <JournalDetailsDialog
          journalId={selectedJournalId}
          open={!!selectedJournalId}
          onOpenChange={(open) => {
            if (!open) setSelectedJournalId(null);
          }}
        />
      </main>
    </>
  );
}

export default MerchantLedgers
