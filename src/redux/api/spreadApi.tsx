import { generateParams } from "@/hooks/usePagination";
import { TQueryParam } from "@/types";
import { baseApi } from "./baseApi";

const spreadApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getFirms: builder.query<any, void>({
      query: () => ({ url: "/firms", method: "GET" }),

      providesTags: ["Firm"],
    }),
    getPlatforms: builder.query({
      query: (params: TQueryParam[]) => ({
        url: "/platforms",
        method: "GET",
        params: generateParams(params),
      }),

      providesTags: ["Platform"],
    }),
    createPlatforms: builder.mutation({
      query: (formData) => ({
        url: "/platforms",
        method: "POST",
        body: formData,
      }),

      invalidatesTags: ["Platform"],
    }),
    createSpread: builder.mutation({
      query: (payload: {
        firmId: string;
        platformId: string;
        type: string;
      }) => ({
        url: "/spreads",
        method: "POST",
        body: payload,
      }),
      invalidatesTags: ["Spread"],
    }),
    createSymbol: builder.mutation({
      query: (payload) => ({
        url: "/spreads/symbol",
        method: "POST",
        body: payload,
      }),
      invalidatesTags: ["Symbol"],
    }),
  }),
});

export const {
  useGetFirmsQuery,
  useGetPlatformsQuery,
  useCreateSpreadMutation,
  useCreateSymbolMutation,
  useCreatePlatformsMutation,
} = spreadApi;
