
import { useGetReconciliationSummaryQuery } from "../../../../../../../state/api/overviewApi";
import ReconciliationSummaryView from "./ReconciliationSummaryView";

const ReconciliationSummary = () => {
  const {data, isLoading, isError, refetch} = useGetReconciliationSummaryQuery();



  return (
    <ReconciliationSummaryView
      data={data}
      isLoading={isLoading}
      isError={isError}
      onRetry={refetch}
    />
  );
};

export default ReconciliationSummary;