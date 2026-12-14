
import { useState } from "react";
import { useGetMerchantReconciliationRunsQuery } from "../../../../../../../state/api/reconciliationApi";

const PAGE_SIZE = 20;

export function useMerchantReconciliation() {
  const [page, setPage] = useState(0);

  const {data,isLoading,isFetching,isError,refetch} = useGetMerchantReconciliationRunsQuery({
    page,
    size: PAGE_SIZE,
  });

  const goToNextPage = () => {
    if (data && page < data.totalPages - 1) {
      setPage((currentPage) => currentPage + 1);
    }
  };

  const goToPreviousPage = () => {
    setPage((currentPage) => Math.max(0, currentPage - 1));
  };

  return {
    runs: data?.content ?? [],
    page,
    totalPages: data?.totalPages ?? 0,
    totalElements: data?.totalElements ?? 0,
    isFirstPage: data?.first ?? true,
    isLastPage: data?.last ?? true,
    isLoading,
    isFetching,
    isError,
    refetch,
    goToNextPage,
    goToPreviousPage,
  };
}
