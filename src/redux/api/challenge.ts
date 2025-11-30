import { TQueryParam } from "@/types";
import { baseApi } from "./baseApi";

const challengeApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // Create challenge mutation
    createChallenge: builder.mutation({
      query: (data) => ({
        url: "/challenges",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Challenge"],
    }),

    // Get all challenges query
    getAllChallenges: builder.query({
      query: (args: TQueryParam[] = []) => {
        const params = new URLSearchParams();
        args
          .filter((arg) => arg.value !== undefined && arg.value !== null)
          .forEach((arg) => params.append(arg.name, String(arg.value)));

        return {
          url: `/challenges`,
          method: "GET",
        };
      },
      providesTags: ["Challenge"],
    }),
  }),
});

export const { useCreateChallengeMutation, useGetAllChallengesQuery } =
  challengeApi;
