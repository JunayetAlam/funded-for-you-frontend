import { TMeta, TResponse } from "@/types";
import { PropFirm_T } from "@/types/firm.types";
import { baseApi } from "./baseApi";

const firmApiApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getAllFirms: builder.query<
      { firms: PropFirm_T[]; meta: TMeta },
      { searchTerm?: string; limit?: number; page?: number } | void
    >({
      query: (params) => ({
        url: "/firms",
        params,
      }),
      transformResponse: (response: TResponse<PropFirm_T[]>) => ({
        firms: response.data as PropFirm_T[],
        meta: response.meta as TMeta,
      }),
      providesTags: ["Firms"],
    }),
  }),
});

export const { useGetAllFirmsQuery } = firmApiApi;
