import cookie from "@/lib/cookie";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const { token, userId } = cookie;

export const apiSlice = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({
    // baseUrl: process.env.NEXT_PUBLIC_API_BASEURL,
    baseUrl: `https://api.via-trm-staging.com/api`
  }),
  tagTypes: ["Post", "letterTemplate"],
  endpoints: (builder) => ({
    getCurrentUser: builder.query({
      query: () => ({
        headers: token,
        // url: `/aas/v1/user/${userId}/auth`,
        url: `/client/traveler_profiles/61992/get_current_user`
      }),
    }),
  }),
});

export const {
  useGetCurrentUserQuery,
} = apiSlice;
