import type { DashboardPeriod, DashboardSummary, PaymentTrend, RecentPayment, ReconciliationSummary } from "../types/overviewTypes";
import { baseApi } from "./baseApi";


export const overviewApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getDashboardSummary: builder.query<DashboardSummary, void>({
      query: () => "/merchants/me/dashboard",
    
    }),

    getPaymentTrends: builder.query<PaymentTrend[], DashboardPeriod
    >({
      query: (period) => ({
        url: "/merchants/me/payment-trends",
        params: { period },
      }),
    }),

    getRecentPayments: builder.query<RecentPayment[], void>({
      query: () => "/merchants/me/payments/recent",
    }),

    getReconciliationSummary: builder.query<ReconciliationSummary,void
    >({
      query: () => "/merchant/reconciliations",
    }),
  }),

  overrideExisting: false,
});

export const {
  useGetDashboardSummaryQuery,
  useGetPaymentTrendsQuery,
  useGetRecentPaymentsQuery,
  useGetReconciliationSummaryQuery,
} = overviewApi;