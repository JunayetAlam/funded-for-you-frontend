import { generateParams } from "@/hooks/usePagination";
import { TMeta, TQueryParam, TResponse } from "@/types";
import { PropFirm_T } from "@/types/firm.types";
import { baseApi } from "./baseApi";

const firmApiApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getAllFirms: builder.query({
      query: (params: TQueryParam[]) => ({
        url: "/firms",
        params: generateParams(params),
      }),
      transformErrorResponse: (response: TResponse<PropFirm_T[]>) => ({
        firms: response.data as PropFirm_T[],
        meta: response.meta as TMeta,
      }),
      providesTags: ["Firms"],
    }),
  }),
});

export const { useGetAllFirmsQuery } = firmApiApi;
