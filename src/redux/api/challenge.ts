import { baseApi } from "./baseApi";

const challengeApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    craeteChallenge: builder.mutation({
      query: (data) => ({
        url: "/challenges",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Challenge"],
    }),
  }),
});

export const { useCraeteChallengeMutation } = challengeApi;
