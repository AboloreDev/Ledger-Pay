import { useState } from "react";
import { useGetMerchantJournalsQuery } from "../../../../../../state/api/journalApi";



const PAGE_SIZE = 20;

export function useMerchantJournals() {
  const [page, setPage] = useState(0);

  const {
    data,
    isLoading,
    isFetching,
    isError,
    refetch,
  } = useGetMerchantJournalsQuery({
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
    journals: data?.content ?? [],
    page,
    pageSize: PAGE_SIZE,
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
