import cookie from "@/lib/cookie";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const { token, userId } = cookie;

export const apiSlice = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({
    baseUrl: process.env.NEXT_PUBLIC_API_BASEURL,
  }),
  tagTypes: ["partnerOrgs"],
  endpoints: (builder) => ({
    getCurrentUser: builder.query({
      query: () => ({
        headers: token,
        url: `/aas/v1/user/61992/auth`,
      }),
    }),
    getPartnerOrgs: builder.query({
      query: () => `/cms/contracts/v1/admin-orgs/1/partner-orgs`,
      providesTags: ["partnerOrgs"],
    }),
    addOrganization: builder.mutation({
      query: (organization) => ({
        url: `/cms/contracts/v1/admin-orgs/1/partner-orgs`,
        method: "POST",
        body: organization,
      }),
      invalidatesTags: ["partnerOrgs"],
    }),
    addNote: builder.mutation({
      query: (arg) => ({
        url: `/cms/contracts/v1/admin-orgs/1/partner-orgs/${arg.partnerOrgId}/notes`,
        method: "POST",
        body: arg.note,
      }),
    }),
  }),
});

export const {
  useGetCurrentUserQuery,
  useGetPartnerOrgsQuery,
  useAddOrganizationMutation,
  useAddNoteMutation,
} = apiSlice;
