import { useGetRecentPaymentsQuery } from "../../../../../../../state/api/overviewApi";
import RecentPaymentsView from "./RecentPaymentView";


const RecentPayments = () => {
const { data, isLoading, isError, refetch} = useGetRecentPaymentsQuery();

  return (
    <RecentPaymentsView
      payments={data ?? []}
      isLoading={isLoading}
      isError={isError}
      onRetry={refetch}
    />
  );
};

export default RecentPayments;