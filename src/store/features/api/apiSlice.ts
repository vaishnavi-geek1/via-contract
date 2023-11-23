import cookie from "@/lib/cookie";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const { token, userId } = cookie;

export const apiSlice = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({
    baseUrl: process.env.NEXT_PUBLIC_API_BASEURL,
  }),
  tagTypes: [],
  endpoints: (builder) => ({
    getCurrentUser: builder.query({
      query: () => ({
        headers: token,
        url: `/aas/v1/user/61992/auth`,
      }),
    }),
    addOrganization: builder.mutation({
      query: (organization) => ({
        url: `/cms/contracts/v1/admin-orgs/1/partner-orgs`,
        method: "POST",
        body: organization,
      }),
    }),
  }),
});

export const { useGetCurrentUserQuery, useAddOrganizationMutation } = apiSlice;
