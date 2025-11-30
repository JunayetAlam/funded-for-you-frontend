import { TQueryParam } from "@/types";
import { baseApi } from "./baseApi";

const spreadApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getFirms: builder.query<any, void>({
      query: () => ({ url: "/firms", method: "GET" }),

      providesTags: ["Firm"],
    }),
    getAllSymbol: builder.query<any, void>({
      query: () => ({ url: "/spreads/symbol/all", method: "GET" }),

      providesTags: ["Symbol"],
    }),
    getAllSpread: builder.query<any, TQueryParam[]>({
      query: (args) => {
        const params = new URLSearchParams();
        if (args.length > 0) {
          args
            .filter((arg: TQueryParam) => arg?.value)
            .forEach((arg: TQueryParam) => {
              if (arg) {
                params.append((arg.name), String(arg.value));
              }
            });
        }
        return {
          url: "/spreads",
          method: "GET",
          params,
        };
      },

      providesTags: ["Spreads"],
    }),
    getPlatforms: builder.query<any, void>({
      query: () => ({ url: "/platforms", method: "GET" }),

      providesTags: ["Platform"],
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
    createSymbolValue: builder.mutation({
      query: (payload) => ({
        url: "/spreads/symbol-value",
        method: "POST",
        body: payload,
      }),
      invalidatesTags: ["Spreads"],
    }),
    updateSymbolValue: builder.mutation({
      query: ({ payload, id }) => ({
        url: `/spreads/symbol-value/${id}`,
        method: "PATCH",
        body: payload,
      }),
      invalidatesTags: ["Spreads"],
    }),
    deleteSymbol: builder.mutation({
      query: (id) => ({
        url: `/spreads/symbol/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Symbol"],
    }),
  }),
});

export const {
  useGetFirmsQuery,
  useGetPlatformsQuery,
  useCreateSpreadMutation,
  useCreateSymbolValueMutation,
  useUpdateSymbolValueMutation,
  useCreateSymbolMutation,
  useGetAllSymbolQuery,
  useGetAllSpreadQuery,
  useDeleteSymbolMutation,
} = spreadApi;
