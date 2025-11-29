import { baseApi } from "./baseApi";

const spreadApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getFirms: builder.query<any[], void>({
      query: () => ({ url: "/firms", method: "GET" }),
      transformResponse: (response: any) => response?.data ?? [],
      providesTags: ["Firm"],
    }),
    getPlatforms: builder.query<any[], void>({
      query: () => ({ url: "/platforms", method: "GET" }),
      transformResponse: (response: any) => response?.data ?? [],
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
  }),
});

export const {
  useGetFirmsQuery,
  useGetPlatformsQuery,
  useCreateSpreadMutation,
} = spreadApi;
