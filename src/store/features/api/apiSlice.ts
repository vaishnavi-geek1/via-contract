import cookie from "@/lib/cookie";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const { token, userId, org_id } = cookie;

export const apiSlice = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({
    baseUrl: process.env.NEXT_PUBLIC_API_BASEURL,
  }),
  tagTypes: [
    "partnerOrgs",
    "Contacts",
    "OrgNotes",
    "Documents",
    "contractsList",
    "contractNotes",
    "Students",
    "Tags",
  ],

  endpoints: (builder) => ({
    getCurrentUser: builder.query({
      query: () => ({
        headers: token,
        url: `/aas/v2/user/${userId}/auth`,
      }),
    }),
    getPartnerOrgs: builder.query({
      query: () => ({
        headers: {
          orgId: org_id,
          userId: userId,
        },
        url: `/cms/contracts/v1/admin-orgs/${org_id}/partner-orgs`,
      }),
      providesTags: ["partnerOrgs"],
    }),
    addOrganization: builder.mutation({
      query: (organization) => ({
        headers: {
          orgId: org_id,
          userId: userId,
        },
        url: `/cms/contracts/v1/admin-orgs/${org_id}/partner-orgs`,
        method: "POST",
        body: organization,
      }),
      invalidatesTags: ["partnerOrgs"],
    }),
    getPartnerOrgDetails: builder.query({
      query: (partnerOrgId) => ({
        headers: {
          orgId: org_id,
          userId: userId,
        },
        url: `/cms/contracts/v1/admin-orgs/${org_id}/partner-orgs/${partnerOrgId}`,
      }),
      providesTags: ["partnerOrgs"],
    }),
    updatePartnerOrgDetails: builder.mutation({
      query: (partnerOrg) => ({
        headers: {
          orgId: org_id,
          userId: userId,
        },
        url: `/cms/contracts/v1/admin-orgs/${org_id}/partner-orgs`,
        method: "PUT",
        body: partnerOrg,
      }),
      invalidatesTags: ["partnerOrgs"],
    }),
    deletePartnerOrg: builder.mutation({
      query: (arg) => ({
        headers: {
          orgId: org_id,
          userId: userId,
        },
        url: `/cms/contracts/v1/admin-orgs/${org_id}/partner-orgs/${arg.partnerOrgId}`,
        method: "DELETE",
      }),
      invalidatesTags: ["partnerOrgs"],
    }),
    getAllOrgContracts: builder.query({
      query: (partnerOrgId) => ({
        headers: {
          orgId: org_id,
          userId: userId,
        },
        url: `/cms/contracts/v1/admin-orgs/${org_id}/partner-orgs/${partnerOrgId}/contracts`,
      }),
      providesTags: ["contractsList"],
    }),
    getOrgNotes: builder.query({
      query: (partnerOrgId) => ({
        headers: {
          orgId: org_id,
          userId: userId,
        },
        url: `/cms/contracts/v1/admin-orgs/${org_id}/partner-orgs/${partnerOrgId}/all-notes`,
      }),
      providesTags: ["OrgNotes"],
    }),
    getOrgNote: builder.query({
      query: (arg) => ({
        headers: {
          orgId: org_id,
          userId: userId,
        },
        url: `/cms/contracts/v1/admin-orgs/${org_id}/partner-orgs/${arg.partnerOrgId}/user-notes/${arg.orgNoteId}`,
      }),
      providesTags: ["OrgNotes"],
    }),
    addOrgNotes: builder.mutation({
      query: (note) => ({
        headers: {
          orgId: org_id,
          userId: userId,
        },
        url: `/cms/contracts/v1/admin-orgs/${org_id}/partner-org-notes`,
        method: "POST",
        body: note,
      }),
      invalidatesTags: ["OrgNotes"],
    }),
    updateOrgNote: builder.mutation({
      query: (arg) => ({
        headers: {
          orgId: org_id,
          userId: userId,
        },
        url: `/cms/contracts/v1/admin-orgs/${org_id}/partner-orgs/${arg.partnerOrgId}/user-notes`,
        method: "PUT",
        body: arg.note,
      }),
      invalidatesTags: ["OrgNotes"],
    }),
    deleteOrgNote: builder.mutation({
      query: (arg) => ({
        headers: {
          orgId: org_id,
          userId: userId,
        },
        url: `/cms/contracts/v1/admin-orgs/${org_id}/partner-orgs/${arg.partnerOrgId}/user-notes/${arg.noteId}`,
        method: "DELETE",
      }),
      invalidatesTags: ["OrgNotes"],
    }),
    addContracts: builder.mutation({
      query: (contract) => ({
        headers: {
          orgId: org_id,
          userId: userId,
        },
        url: `/cms/contracts/v1/admin-orgs/${org_id}/contracts`,
        method: "POST",
        body: contract,
      }),
      invalidatesTags: ["contractsList"],
    }),
    uploadConDocuments: builder.mutation({
      query: (arg) => ({
        headers: {
          orgId: org_id,
          userId: userId,
        },
        url: `/cms/contracts/v1/admin-orgs/${org_id}/contracts/${arg?.contractId}/upload`,
        method: "POST",
        body: arg.formData,
      }),
      invalidatesTags: ["Documents"],
    }),
    addConNotes: builder.mutation({
      query: (note) => ({
        headers: {
          orgId: org_id,
          userId: userId,
        },
        url: `/cms/contracts/v1/admin-orgs/${org_id}/contract-notes`,
        method: "POST",
        body: note,
      }),
      invalidatesTags: ["contractNotes", "OrgNotes"],
    }),
    deleteContract: builder.mutation({
      query: (arg) => ({
        headers: {
          orgId: org_id,
          userId: userId,
        },
        url: `/cms/contracts/v1/admin-orgs/${org_id}/contracts/${arg.contractId}`,
        method: "DELETE",
      }),
      invalidatesTags: ["contractsList", "OrgNotes"],
    }),
    getConNotes: builder.query({
      query: (contractId) => ({
        headers: {
          orgId: org_id,
          userId: userId,
        },
        url: `/cms/contracts/v1/admin-orgs/${org_id}/contract-notes/${contractId}`,
      }),
      providesTags: ["contractNotes"],
    }),
    getConNoteDetails: builder.query({
      query: (arg) => ({
        headers: {
          orgId: org_id,
          userId: userId,
        },
        url: `/cms/contracts/v1/admin-orgs/${org_id}/contracts/${arg.contractId}/contract-notes/${arg.conNoteId}`,
      }),
      providesTags: ["contractNotes"],
    }),
    deleteConNote: builder.mutation({
      query: (arg) => ({
        headers: {
          orgId: org_id,
          userId: userId,
        },
        url: `/cms/contracts/v1/admin-orgs/${org_id}/contracts/${arg.contractId}/contract-notes/${arg.conNoteId}`,
        method: "DELETE",
      }),
      invalidatesTags: ["contractNotes"],
    }),
    updateConNote: builder.mutation({
      query: (arg) => ({
        headers: {
          orgId: org_id,
          userId: userId,
        },
        url: `/cms/contracts/v1/admin-orgs/${org_id}/contracts/${arg.contractId}/contract-notes`,
        method: "PUT",
        body: arg.note,
      }),
      invalidatesTags: ["contractNotes"],
    }),
    getConDetails: builder.query({
      query: (contractId) => ({
        headers: {
          orgId: org_id,
          userId: userId,
        },
        url: `/cms/contracts/v1/admin-orgs/${org_id}/contracts/${contractId}`,
      }),
      providesTags: ["contractsList"],
    }),
    getContracts: builder.query({
      query: () => ({
        headers: {
          orgId: org_id,
          userId: userId,
        },
        url: `/cms/contracts/v1/admin-orgs/${org_id}/contracts`,
      }),
      providesTags: ["contractsList"],
    }),

    getContractStatus: builder.query({
      query: () => ({
        headers: {
          orgId: org_id,
          userId: userId,
        },
        url: `/cms/contracts/v1/admin-orgs/${org_id}/contract-status`,
      }),
      providesTags: ["contractsList"],
    }),

    getPrimaryContracts: builder.query({
      query: (arg) => ({
        headers: {
          orgId: org_id,
          userId: userId,
        },
        url: `/cms/contracts/v1/admin-orgs/${org_id}/partner-orgs/${arg}/primary-contact`,
      }),
      providesTags: ["contractsList"],
    }),
    getContractsInsights: builder.query({
      query: () => ({
        headers: {
          orgId: org_id,
          userId: userId,
        },
        url: `/cms/contracts/v1/admin-orgs/${org_id}/contracts-insights`,
      }),
      providesTags: ["contractsList"],
    }),
    updateConDetails: builder.mutation({
      query: (args) => ({
        headers: {
          orgId: org_id,
          userId: userId,
        },
        url: `/cms/contracts/v1/admin-orgs/${org_id}/contracts/${args.contractId}`,
        method: "PUT",
        body: args.dataObj,
      }),
      invalidatesTags: ["contractsList", "Students"],
    }),
    getConDocuments: builder.query({
      query: (conId) => ({
        headers: {
          orgId: org_id,
          userId: userId,
        },
        url: `/cms/contracts/v1/admin-orgs/${org_id}/contracts/${conId}/documents`,
      }),
      providesTags: ["Documents"],
    }),

    getContractsTypes: builder.query({
      query: () => ({
        headers: {
          orgId: org_id,
          userId: userId,
        },
        url: `/cms/contracts/v1/admin-orgs/${org_id}/contracts/contract-types`,
      }),
      providesTags: ["contractsList"],
    }),
    getAllAssignees: builder.query({
      query: () => ({
        headers: {
          orgId: org_id,
          userId: userId,
        },
        url: `/cms/contracts/v1/admin-orgs/${org_id}/assignee`,
      }),
    }),
    getAllContacts: builder.query({
      query: (partnerOrgId) => ({
        headers: {
          orgId: org_id,
          userId: userId,
        },
        url: `/cms/contracts/v1/admin-orgs/${org_id}/partner-orgs/${partnerOrgId}/contacts`,
      }),
      providesTags: ["Contacts"],
    }),
    getContact: builder.query({
      query: (arg) => ({
        headers: {
          orgId: org_id,
          userId: userId,
        },
        url: `/cms/contracts/v1/admin-orgs/${org_id}/partner-orgs/${arg.partnerOrgId}/contacts/${arg.contactId}`,
      }),
      providesTags: ["Contacts"],
    }),
    addContact: builder.mutation({
      query: (arg) => ({
        headers: {
          orgId: org_id,
          userId: userId,
        },
        url: `/cms/contracts/v1/admin-orgs/${org_id}/partner-orgs/${arg.partnerOrgId}/contacts`,
        method: "POST",
        body: arg.contact,
      }),
      invalidatesTags: ["Contacts", "partnerOrgs"],
    }),
    updateContact: builder.mutation({
      query: (arg) => ({
        headers: {
          orgId: org_id,
          userId: userId,
        },
        url: `/cms/contracts/v1/admin-orgs/${org_id}/partner-orgs/${arg.partnerOrgId}/contacts`,
        method: "PUT",
        body: arg.contact,
      }),
      invalidatesTags: ["Contacts", "partnerOrgs"],
    }),
    deleteContact: builder.mutation({
      query: (arg) => ({
        headers: {
          orgId: org_id,
          userId: userId,
        },
        url: `/cms/contracts/v1/admin-orgs/${org_id}/partner-orgs/${arg.partnerOrgId}/contacts/${arg.contactId}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Contacts", "partnerOrgs"],
    }),
    getOrgDocuments: builder.query({
      query: (partnerOrgId) => ({
        headers: {
          orgId: org_id,
          userId: userId,
        },
        url: `/cms/contracts/v1/admin-orgs/${org_id}/partner-orgs/${partnerOrgId}/documents`,
      }),
      providesTags: ["Documents"],
    }),
    deleteOrgDocument: builder.mutation({
      query: (arg) => ({
        headers: {
          orgId: org_id,
          userId: userId,
        },
        url: `/cms/contracts/v1/admin-orgs/${org_id}/partner-orgs/${arg.partnerOrgId}/contract/${arg.contractId}/documents/${arg.documentId}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Documents"],
    }),
    addStudents: builder.mutation({
      query: (arg) => ({
        headers: {
          orgId: org_id,
          userId: userId,
        },
        url: `/cms/contracts/v1/admin-orgs/${org_id}/contracts/${arg?.contractId}/exchange-balance/student`,
        method: "POST",
        body: arg?.data,
      }),
      invalidatesTags: ["Students"],
    }),
    getStudents: builder.query({
      query: (contractId) => ({
        headers: {
          orgId: org_id,
          userId: userId,
        },
        url: `/cms/contracts/v1/admin-orgs/${org_id}/contracts/${contractId}/exchange-balance/student`,
      }),
      providesTags: ["Students"],
    }),
    getStudent: builder.query({
      query: (arg) => ({
        headers: {
          orgId: org_id,
          userId: userId,
        },
        url: `/cms/contracts/v1/admin-orgs/${org_id}/contracts/${arg.contractId}/exchange-balance/student/${arg.studentId}`,
      }),
      providesTags: ["Students"],
    }),
    getBalanceType: builder.query({
      query: (contractId) => ({
        headers: {
          orgId: org_id,
          userId: userId,
        },
        url: `/cms/contracts/v1/admin-orgs/${org_id}/contracts/${contractId}/exchange-balance/balance-type`,
      }),
      providesTags: ["Students"],
    }),
    getExchangeBalance: builder.query({
      query: (contractId) => ({
        headers: {
          orgId: org_id,
          userId: userId,
        },
        url: `/cms/contracts/v1/admin-orgs/${org_id}/contracts/${contractId}/exchange-balance`,
      }),
      providesTags: ["Students"],
    }),
    updateStudent: builder.mutation({
      query: (arg) => ({
        headers: {
          orgId: org_id,
          userId: userId,
        },
        url: `/cms/contracts/v1/admin-orgs/${org_id}/contracts/${arg?.contractId}/exchange-balance/student`,
        method: "PUT",
        body: arg?.data,
      }),
      invalidatesTags: ["Students"],
    }),
    deleteStudent: builder.mutation({
      query: (arg) => ({
        headers: {
          orgId: org_id,
          userId: userId,
        },
        url: `/cms/contracts/v1/admin-orgs/${org_id}/contracts/${arg.contractId}/exchange-balance/student`,
        method: "DELETE",
        body: arg.data,
      }),
      invalidatesTags: ["Students"],
    }),
    getAllTags: builder.query({
      query: () => ({
        headers: {
          orgId: org_id,
          userId: userId,
        },
        url: `/cms/contracts/v1/admin-orgs/${org_id}/tags`,
      }),
      providesTags: ["Tags"],
    }),
    getTag: builder.query({
      query: (tagId) => ({
        headers: {
          orgId: org_id,
          userId: userId,
        },
        url: `/cms//contracts/v1/admin-orgs/${org_id}/tag/${tagId}`,
      }),
      providesTags: ["Tags"],
    }),
    getTagColors: builder.query({
      query: () => ({
        headers: {
          orgId: org_id,
          userId: userId,
        },
        url: `/cms/contracts/v1/admin-orgs/tag/colors`,
      }),
      providesTags: ["Tags"],
    }),
    addTag: builder.mutation({
      query: (tag) => ({
        headers: {
          orgId: org_id,
          userId: userId,
        },
        url: `/cms/contracts/v1/admin-orgs/${org_id}/tags`,
        method: "POST",
        body: tag,
      }),
      invalidatesTags: ["Tags", "partnerOrgs"],
    }),
    updateTag: builder.mutation({
      query: (tag) => ({
        headers: {
          orgId: org_id,
          userId: userId,
        },
        url: `/cms/contracts/v1/admin-orgs/${org_id}/tags`,
        method: "PUT",
        body: tag,
      }),
      invalidatesTags: ["Tags", "partnerOrgs"],
    }),
    deleteTag: builder.mutation({
      query: (arg) => ({
        headers: {
          orgId: org_id,
          userId: userId,
        },
        url: `/cms/contracts/v1/admin-orgs/${org_id}/tags/${arg.tagId}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Tags", "partnerOrgs"],
    }),
    getExpiringContracts: builder.query({
      query: () => ({
        headers: {
          orgId: org_id,
          userId: userId,
        },
        url: `/cms/contracts/v1/admin-orgs/${org_id}/expiring-contracts?count=5`,
      }),
      providesTags: ["contractsList"],
    }),
    getBalanceTracker: builder.query({
      query: () => ({
        headers: {
          orgId: org_id,
          userId: userId,
        },
        url: `/cms/contracts/v1/admin-orgs/${org_id}/exchange-balances`,
      }),
      providesTags: ["contractsList"],
    }),
    getActiveContracts: builder.query({
      query: () => ({
        headers: {
          orgId: org_id,
          userId: userId,
        },
        url: `/cms/contracts/v1/admin-orgs/${org_id}/contract-count`,
      }),
      providesTags: ["contractsList"],
    }),
    getRecentContracts: builder.query({
      query: () => ({
        headers: {
          orgId: org_id,
          userId: userId,
        },
        url: `/cms/contracts/v1/admin-orgs/${org_id}/recently-modified-contracts?count=5`,
      }),
      providesTags: ["contractsList"],
    }),
    getRecentOrgs: builder.query({
      query: () => ({
        headers: {
          orgId: org_id,
          userId: userId,
        },
        url: `/cms/contracts/v1/admin-orgs/${org_id}/recently-added-partner-orgs?count=5`,
      }),
      providesTags: ["partnerOrgs"],
    }),
    getContractsOrgsCount: builder.query({
      query: () => ({
        headers: {
          orgId: org_id,
          userId: userId,
        },
        url: `/cms/contracts/v1/admin-orgs/${org_id}/count`,
      }),
      providesTags: ["contractsList", "partnerOrgs"],
    }),
    getOrgActivities: builder.query({
      query: () => ({
        headers: {
          orgId: org_id,
          userId: userId,
        },
        url: `/uas/activity/v1/organizations/${org_id}/activities`,
      }),
      providesTags: [
        "partnerOrgs",
        "Contacts",
        "OrgNotes",
        "Documents",
        "contractsList",
        "contractNotes",
        "Students",
        "Tags",
      ],
    }),
  }),
});

export const {
  useGetCurrentUserQuery,
  useGetPartnerOrgsQuery,
  useAddOrganizationMutation,
  useGetPartnerOrgDetailsQuery,
  useUpdatePartnerOrgDetailsMutation,
  useDeletePartnerOrgMutation,
  useGetAllOrgContractsQuery,
  useGetOrgNotesQuery,
  useGetOrgNoteQuery,
  useAddOrgNotesMutation,
  useUpdateOrgNoteMutation,
  useDeleteOrgNoteMutation,
  useAddContractsMutation,
  useDeleteContractMutation,
  useUploadConDocumentsMutation,
  useGetConDetailsQuery,
  useGetConNotesQuery,
  useDeleteConNoteMutation,
  useGetContractsQuery,
  useGetContractStatusQuery,
  useGetContractsInsightsQuery,
  useGetContractsTypesQuery,
  useAddConNotesMutation,
  useGetConDocumentsQuery,
  useGetPrimaryContractsQuery,
  useLazyGetPrimaryContractsQuery,
  useLazyGetConDocumentsQuery,
  useGetAllAssigneesQuery,
  useGetAllContactsQuery,
  useUpdateConDetailsMutation,
  useGetContactQuery,
  useAddContactMutation,
  useUpdateConNoteMutation,
  useGetConNoteDetailsQuery,
  useUpdateContactMutation,
  useDeleteContactMutation,
  useGetOrgDocumentsQuery,
  useDeleteOrgDocumentMutation,
  useAddStudentsMutation,
  useGetStudentsQuery,
  useDeleteStudentMutation,
  useGetStudentQuery,
  useUpdateStudentMutation,
  useGetBalanceTypeQuery,
  useGetExchangeBalanceQuery,
  useGetAllTagsQuery,
  useGetTagQuery,
  useGetTagColorsQuery,
  useAddTagMutation,
  useUpdateTagMutation,
  useDeleteTagMutation,
  useGetExpiringContractsQuery,
  useGetBalanceTrackerQuery,
  useGetActiveContractsQuery,
  useGetRecentContractsQuery,
  useGetRecentOrgsQuery,
  useGetContractsOrgsCountQuery,
  useGetOrgActivitiesQuery,
} = apiSlice;
