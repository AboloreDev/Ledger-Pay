
import { baseApi } from "./baseApi";
import type {
    JournalEntryResponse,
  JournalPageResponse,
} from "../types/journalTypes";

export const journalApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getMerchantJournals: builder.query<JournalPageResponse, { page: number; size: number }
    >({
      query: ({ page, size }) => ({
        url: "/journal-entries",
        method: "GET",
        params: { page, size },
      }),
      providesTags: (result) =>
        result
          ? [
              ...result.content.map(({ id }) => ({
                type: "Journal" as const,
                id,
              })),
              { type: "Journal" as const, id: "LIST" },
            ]
          : [{ type: "Journal" as const, id: "LIST" }],
    }),

    getJournalById: builder.query<JournalEntryResponse, string>({
          query: (journalId) => `/journal-entries/${journalId}/merchant`,
         providesTags: (_result, _error, journalId) => [{ type: "Journal", journalId }],
    }),
  }),
});

export const { useGetMerchantJournalsQuery, useGetJournalByIdQuery } = journalApi;
