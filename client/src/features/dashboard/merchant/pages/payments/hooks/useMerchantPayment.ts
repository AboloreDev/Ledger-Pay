
import { useState } from "react";
import { useGetPaymentsQuery } from "../../../../../../state/api/paymentApi";
import type { PaymentStatus } from "../../../../../../state/types/paymentTypes";

export function useMerchantPayments() {
  const [page, setPage] = useState(0);
  const [status, setStatus] = useState<PaymentStatus | "ALL">("ALL");
  const [search, setSearch] = useState("");

  const query = useGetPaymentsQuery({
    page,
    size: 10,
    // @ts-nocheck
    status: status === "ALL" ? undefined : status,
    reference: search.trim() || undefined,
  });

  const handleSearch = (value: string) => {
    setSearch(value);
    setPage(0);
  };

  const handleStatusChange = (value: PaymentStatus | "ALL") => {
    setStatus(value);
    setPage(0);
  };

  return {
    page,
    setPage,
    paymentStatus: status,
    search,
    handleSearch,
    handleStatusChange,
    ...query,
  };
}
