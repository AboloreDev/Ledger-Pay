import { CheckCircleIcon, ClockIcon, CreditCardIcon, XCircleIcon } from "@phosphor-icons/react";
import { useGetDashboardSummaryQuery } from "../../../../../../../state/api/overviewApi";
import { formatNumber } from "../../utils/overview.utils";
import SummaryCard from "./SummaryCard";

const SummaryCards = () => {
  const { data, isLoading, isError } = useGetDashboardSummaryQuery();


  if (isLoading) {
    return (
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <div
            key={index}
            className="h-32 animate-pulse rounded-xl bg-muted"
          />
        ))}
      </div>
    );
  }

  if (isError || !data) {
    return (
      <p className="text-sm text-destructive">
        Unable to load payment statistics.
      </p>
    );
  }

  const cards = [
    {
      title: "Total Payments",
      value: formatNumber(data.totalPayments),
      icon: <CreditCardIcon className="h-5 w-5" />,
    },
    {
      title: "Successful Payments",
      value: formatNumber(data.successfulPayments),
      icon: <CheckCircleIcon className="h-5 w-5 text-black" />,
    },
    {
      title: "Pending Payments",
      value: formatNumber(data.pendingPayments),
      icon: <ClockIcon className="h-5 w-5 text-black" />,
    },
    {
      title: "Failed Payments",
      value: formatNumber(data.failedPayments),
      icon: <XCircleIcon className="h-5 w-5 texblack" />,
    },
  ];

  return (
    <div className="grid gap-2 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map((card) => (
        <SummaryCard key={card.title} {...card} />
      ))}
    </div>
  );
};

export default SummaryCards;