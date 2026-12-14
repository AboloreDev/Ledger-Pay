import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { DashboardPeriod, PaymentTrend } from "../../../../../../../state/types/overviewTypes";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../../../../../../components/ui/card";
import { formatDate, periods } from "../../utils/overview.utils";
import { Button } from "@base-ui/react";


interface PaymentTrendsChartViewProps {
  data: PaymentTrend[];
  selectedPeriod: DashboardPeriod;
  isLoading: boolean;
  isFetching: boolean;
  isError: boolean;
  onPeriodChange: (period: DashboardPeriod) => void;
  onRetry: () => void;
}

const PaymentTrendsChartView = ({
  data,
  selectedPeriod,
  isLoading,
  isFetching,
  isError,
  onPeriodChange,
  onRetry,
}: PaymentTrendsChartViewProps) => {
  return (
    <Card className="bg-slate-100 rounded-2xl">
      <CardHeader className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <CardTitle>Payment trends</CardTitle>
          <CardDescription className="text-black">
            Monitor your daily payment activity.
          </CardDescription>
        </div>

        <div className="flex flex-wrap gap-4 ">
          {periods.map((period) => (
            <Button
              key={period.value}
              className="cursor-pointer hover:font-bold"
            // @ts-expect-error "<>"
              size="sm"
              variant={
                selectedPeriod === period.value
                  ? "default"
                  : "outline"
              }
              onClick={() => onPeriodChange(period.value)}
            >
              {period.label}
            </Button>
          ))}
        </div>
      </CardHeader>

      <CardContent>
        {isLoading ? (
          <div className="h-[320px] animate-pulse rounded-lg bg-muted" />
        ) : isError ? (
          <div className="flex h-[320px] flex-col items-center justify-center gap-3">
            <p className="text-sm text-muted-foreground">
              Unable to load payment trends.
            </p>

            {/* @ts-expect-error "<>" */}
            <Button variant="outline" size="sm" onClick={onRetry}>
              {/* <RefreshCw className="mr-2 h-4 w-4" /> */}
              Retry
            </Button>
          </div>
        ) : data.length === 0 ? (
          <div className="flex h-[320px] items-center justify-center">
            <p className="text-sm text-muted-foreground">
              No payment activity for this period.
            </p>
          </div>
        ) : (
          <div className="relative h-[320px] w-full">
            {isFetching && (
              <span className="absolute right-2 top-0 z-10 text-xs text-muted-foreground">
                Updating...
              </span>
            )}

            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={data}
                margin={{
                  top: 20,
                  right: 15,
                  left: -15,
                  bottom: 5,
                }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  className="stroke-muted"
                />

                <XAxis
                  dataKey="date"
                  tickFormatter={formatDate}
                  tickLine={false}
                  axisLine={false}
                  tick={{ fontSize: 12 }}
                  minTickGap={25}
                />

                <YAxis
                  allowDecimals={false}
                  tickLine={false}
                  axisLine={false}
                  tick={{ fontSize: 12 }}
                 
                />

                <Tooltip
                  labelFormatter={(label) =>
                    formatDate(String(label))
                  }
                />

                <Legend />

                <Line
                  type="monotone"
                  dataKey="successfulPayments"
                  name="Successful"
                  stroke="#16a34a"
                  strokeWidth={2}
                  dot={false}
                  activeDot={{ r: 5 }}
                />

                <Line
                  type="monotone"
                  dataKey="pendingPayments"
                  name="Pending"
                  stroke="#d97706"
                  strokeWidth={2}
                  dot={false}
                  activeDot={{ r: 5 }}
                />

                <Line
                  type="monotone"
                  dataKey="failedPayments"
                  name="Failed"
                  stroke="#dc2626"
                  strokeWidth={2}
                  dot={false}
                  activeDot={{ r: 5 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default PaymentTrendsChartView;