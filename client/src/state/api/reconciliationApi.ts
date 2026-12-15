
import { baseApi } from "./baseApi";

import type {
  MerchantReconciliationRunResponse,
  ReconciliationRequest,
  ReconciliationResultResponse,
  TransactionReconciliationResult,
} from "../types/reconciliationTypes";

export interface ReconciliationPageResponse {
  content: MerchantReconciliationRunResponse[];
  empty: boolean;
  first: boolean;
  last: boolean;
  number: number;
  numberOfElements: number;
  size: number;
  totalElements: number;
  totalPages: number;
}

export const reconciliationApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getMerchantReconciliationRuns: builder.query<ReconciliationPageResponse,{ page: number; size: number }
    >({
      query: ({ page, size }) => ({
        url: "/merchant/reconciliations",
        method: "GET",
        params: { page, size },
      }),
      providesTags: (result) =>
        result
          ? [
              ...result.content.map(({ id }) => ({
                type: "Reconciliation" as const,
                id,
              })),
              { type: "Reconciliation" as const, id: "LIST" },
            ]
          : [{ type: "Reconciliation" as const, id: "LIST" }],
    }),

    getMerchantReconciliationById: builder.query< MerchantReconciliationRunResponse, string
    >({
      query: (runId) => `/merchant/reconciliations/${runId}`,
      providesTags: (_result, _error, id) => [
        { type: "Reconciliation", id },
      ],
    }),

    runMerchantReconciliation: builder.mutation<
      TransactionReconciliationResult,
      ReconciliationRequest
    >({
      query: (body) => ({
        url: "/merchant/reconciliations",
        method: "POST",
        body,
      }),
      invalidatesTags: [{ type: "Reconciliation", id: "LIST" }],
    }),
    getReconciliationResults: builder.query<ReconciliationResultResponse[], string>({
      query: (runId) => ({
        url: `/merchant/reconciliations/${runId}/results`,
        method: "GET",
      }),
      providesTags: (_result, _error, runId) => [
        { type: "Reconciliation", id: runId },
      ],
    }),
  }),
  
});

export const {
  useGetMerchantReconciliationRunsQuery,
  useGetMerchantReconciliationByIdQuery,
  useRunMerchantReconciliationMutation,
  useGetReconciliationResultsQuery,
} = reconciliationApi;
