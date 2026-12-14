import type { PageResponse } from "../types/overviewTypes";
import type { CreatePaymentRequest, PaymentFilters, PaymentResponse } from "../types/paymentTypes";
import { baseApi } from "./baseApi";

export const paymentsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    createPayment: builder.mutation<PaymentResponse, CreatePaymentRequest>({
      query: (body) => ({
        url: "/merchant/payments",
        method: "POST",
        body,
      }),
      invalidatesTags: [{ type: "Payments", id: "LIST" }],
    }),

    getPayments: builder.query<
      PageResponse<PaymentResponse>, PaymentFilters
    >({
      query: ({ page, size, status, reference }) => ({
        url: "/merchant/payments",
        params: {
          page,
          size,
          ...(status && { status }),
          ...(reference && { reference }),
        },
      }),
     providesTags: (result) => [
        { type: "Payments", id: "LIST" },
        ...(result?.content ?? []).map(({ id }) => ({
          type: "Payments" as const,
          id,
        })),
    ],
    }),

    getPaymentById: builder.query<PaymentResponse, string>({
      query: (id) => `/merchant/payments/${id}`,
     providesTags: (_result, _error, id) => [{ type: "Payments", id }],
    }),

    getPaymentByReference: builder.query<PaymentResponse, string>({
      query: (ref) => `/merchant/payments/reference/${ref}`,
      providesTags: (_result, _error, ref) => [{ type: "Payments", ref }],
    }),
  }),
  overrideExisting: false,
});

export const { useCreatePaymentMutation,
    useGetPaymentsQuery,
    useGetPaymentByIdQuery,
    useGetPaymentByReferenceQuery
 } = paymentsApi;