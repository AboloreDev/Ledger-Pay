import { useGetPaymentTrendsQuery } from "../../../../../../../state/api/overviewApi";
import { useAppDispatch, useAppSelector } from "../../../../../../../state/redux";
import { setSelectedPeriod } from "../../../../../../../state/slice/overviewSlice";
import type { DashboardPeriod } from "../../../../../../../state/types/overviewTypes";
import PaymentTrendsChartView from "./PaymentChartView";



const PaymentTrendsChart = () => {
  const dispatch = useAppDispatch();

  const selectedPeriod = useAppSelector((state) => state.overview.selectedPeriod);

  const {data,isLoading,isFetching,isError,refetch} = useGetPaymentTrendsQuery(selectedPeriod);

  const handlePeriodChange = (period: DashboardPeriod) => {
    dispatch(setSelectedPeriod(period));
    };

  return (
    <PaymentTrendsChartView
      data={data ?? []}
      selectedPeriod={selectedPeriod}
      isLoading={isLoading}
      isFetching={isFetching}
      isError={isError}
      onPeriodChange={handlePeriodChange}
      onRetry={refetch}
    />
  );
};

export default PaymentTrendsChart;