import cookie from "@/lib/cookie";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const { token, userId } = cookie;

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
    getPartnerOrgDetails: builder.query({
      query: (partnerOrgId) =>
        `/cms/contracts/v1/admin-orgs/1/partner-orgs/${partnerOrgId}`,
      providesTags: ["partnerOrgs"],
    }),
    updatePartnerOrgDetails: builder.mutation({
      query: (partnerOrg) => ({
        url: `/cms/contracts/v1/admin-orgs/1/partner-orgs`,
        method: "PUT",
        body: partnerOrg,
      }),
      invalidatesTags: ["partnerOrgs"],
    }),
    deletePartnerOrg: builder.mutation({
      query: (arg) => ({
        url: `/cms/contracts/v1/admin-orgs/1/partner-orgs/${arg.partnerOrgId}`,
        method: "DELETE",
      }),
      invalidatesTags: ["partnerOrgs"],
    }),
    getAllOrgContracts: builder.query({
      query: (partnerOrgId) =>
        `/cms/contracts/v1/admin-orgs/1/partner-orgs/${partnerOrgId}/contracts`,
      providesTags: ["contractsList"],
    }),
    getOrgNotes: builder.query({
      query: (partnerOrgId) =>
        `/cms/contracts/v1/admin-orgs/1/partner-orgs/${partnerOrgId}/all-notes`,
      providesTags: ["OrgNotes"],
    }),
    getOrgNote: builder.query({
      query: (arg) =>
        `/cms/contracts/v1/admin-orgs/1/partner-orgs/${arg.partnerOrgId}/user-notes/${arg.orgNoteId}`,
      providesTags: ["OrgNotes"],
    }),
    addOrgNotes: builder.mutation({
      query: (note) => ({
        url: `/cms/contracts/v1/admin-orgs/1/partner-org-notes`,
        method: "POST",
        body: note,
      }),
      invalidatesTags: ["OrgNotes"],
    }),
    updateOrgNote: builder.mutation({
      query: (arg) => ({
        url: `/cms/contracts/v1/admin-orgs/1/partner-orgs/${arg.partnerOrgId}/user-notes`,
        method: "PUT",
        body: arg.note,
      }),
      invalidatesTags: ["OrgNotes"],
    }),
    deleteOrgNote: builder.mutation({
      query: (arg) => ({
        url: `/cms/contracts/v1/admin-orgs/1/partner-orgs/${arg.partnerOrgId}/user-notes/${arg.noteId}`,
        method: "DELETE",
      }),
      invalidatesTags: ["OrgNotes"],
    }),
    addContracts: builder.mutation({
      query: (contract) => ({
        url: `/cms/contracts/v1/admin-orgs/1/contracts`,
        method: "POST",
        body: contract,
      }),
      invalidatesTags: ["contractsList"],
    }),
    uploadConDocuments: builder.mutation({
      query: (arg) => ({
        url: `/cms/contracts/v1/admin-orgs/1/contracts/${arg?.contractId}/upload`,
        method: "POST",
        body: arg.formData,
      }),
      invalidatesTags: ["Documents"],
    }),
    addConNotes: builder.mutation({
      query: (note) => ({
        url: `/cms/contracts/v1/admin-orgs/1/contract-notes`,
        method: "POST",
        body: note,
      }),
      invalidatesTags: ["contractNotes", "OrgNotes"],
    }),
    deleteContract: builder.mutation({
      query: (arg) => ({
        url: `/cms/contracts/v1/admin-orgs/1/contracts/${arg.contractId}`,
        method: "DELETE",
      }),
      invalidatesTags: ["contractsList", "OrgNotes"],
    }),
    getConNotes: builder.query({
      query: (contractId) =>
        `/cms/contracts/v1/admin-orgs/1/contract-notes/${contractId}`,
      providesTags: ["contractNotes"],
    }),
    getConNoteDetails: builder.query({
      query: (arg) =>
        `/cms/contracts/v1/admin-orgs/1/contracts/${arg.contractId}/contract-notes/${arg.conNoteId}`,
      providesTags: ["contractNotes"],
    }),
    deleteConNote: builder.mutation({
      query: (arg) => ({
        url: `/cms/contracts/v1/admin-orgs/1/contracts/${arg.contractId}/contract-notes/${arg.conNoteId}`,
        method: "DELETE",
      }),
      invalidatesTags: ["contractNotes"],
    }),
    updateConNote: builder.mutation({
      query: (arg) => ({
        url: `/cms/contracts/v1/admin-orgs/1/contracts/${arg.contractId}/contract-notes`,
        method: "PUT",
        body: arg.note,
      }),
      invalidatesTags: ["contractNotes"],
    }),
    getConDetails: builder.query({
      query: (contractId) =>
        `/cms/contracts/v1/admin-orgs/1/contracts/${contractId}`,
    }),
    getContracts: builder.query({
      query: () => `/cms/contracts/v1/admin-orgs/1/contracts`,
      providesTags: ["contractsList"],
    }),

    getContractStatus: builder.query({
      query: () => `/cms/contracts/v1/admin-orgs/1/contract-status`,
      providesTags: ["contractsList"],
    }),

    getPrimaryContracts: builder.query({
      query: (arg) =>
        `/cms/contracts/v1/admin-orgs/1/partner-orgs/${arg}/primary-contact`,
      providesTags: ["contractsList"],
    }),
    getContractsInsights: builder.query({
      query: () => `/cms/contracts/v1/admin-orgs/1/contracts-insights`,
      providesTags: ["contractsList"],
    }),
    updateConDetails: builder.mutation({
      query: (contract) => ({
        url: `/cms/contracts/v1/admin-orgs/1/contracts`,
        method: "PUT",
        body: contract,
      }),
    }),
    getConDocuments: builder.query({
      query: (conId) =>
        `/cms/contracts/v1/admin-orgs/1/contracts/${conId}/documents`,
      providesTags: ["Documents"],
    }),
    // getDownloadDocument : builder.query({
    //   query: (args) =>
    //     `/cms/contracts/v1/admin-orgs/1/partner-orgs/${args.partnerOrgId}/contract/${args.contractId}/documents/${args.documentId}/download`,
    //   providesTags: ["Documents"],
    // }),
    getContractsTypes: builder.query({
      query: () => `/cms/contracts/v1/admin-orgs/1/contracts/contract-types`,
      providesTags: ["contractsList"],
    }),
    getAllAssignees: builder.query({
      query: () => `/cms/contracts/v1/admin-orgs/1/assignee`,
    }),
    getAllContacts: builder.query({
      query: (partnerOrgId) =>
        `/cms/contracts/v1/admin-orgs/1/partner-orgs/${partnerOrgId}/contacts`,
      providesTags: ["Contacts"],
    }),
    getContact: builder.query({
      query: (arg) =>
        `/cms/contracts/v1/admin-orgs/1/partner-orgs/${arg.partnerOrgId}/contacts/${arg.contactId}`,
      providesTags: ["Contacts"],
    }),
    addContact: builder.mutation({
      query: (arg) => ({
        url: `/cms/contracts/v1/admin-orgs/1/partner-orgs/${arg.partnerOrgId}/contacts`,
        method: "POST",
        body: arg.contact,
      }),
      invalidatesTags: ["Contacts", "partnerOrgs"],
    }),
    updateContact: builder.mutation({
      query: (arg) => ({
        url: `/cms/contracts/v1/admin-orgs/1/partner-orgs/${arg.partnerOrgId}/contacts`,
        method: "PUT",
        body: arg.contact,
      }),
      invalidatesTags: ["Contacts", "partnerOrgs"],
    }),
    deleteContact: builder.mutation({
      query: (arg) => ({
        url: `/cms/contracts/v1/admin-orgs/1/partner-orgs/${arg.partnerOrgId}/contacts/${arg.contactId}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Contacts", "partnerOrgs"],
    }),
    getOrgDocuments: builder.query({
      query: (partnerOrgId) =>
        `/cms/contracts/v1/admin-orgs/1/partner-orgs/${partnerOrgId}/documents`,
      providesTags: ["Documents"],
    }),
    deleteOrgDocument: builder.mutation({
      query: (arg) => ({
        url: `/cms/contracts/v1/admin-orgs/1/partner-orgs/${arg.partnerOrgId}/contract/${arg.contractId}/documents/${arg.documentId}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Documents"],
    }),
    addStudents: builder.mutation({
      query: (arg) => ({
        url: `/cms/contracts/v1/admin-orgs/1/contracts/${arg?.contractId}/exchange-balance/student`,
        method: "POST",
        body: arg?.data,
      }),
      invalidatesTags: ["Students"],
    }),
    getStudents: builder.query({
      query: (contractId) =>
        `/cms/contracts/v1/admin-orgs/1/contracts/${contractId}/exchange-balance/student`,
      providesTags: ["Students"],
    }),
    getStudent: builder.query({
      query: (arg) =>
        `/cms/contracts/v1/admin-orgs/1/contracts/${arg.contractId}/exchange-balance/student/${arg.studentId}`,
      providesTags: ["Students"],
    }),
    getBalanceType: builder.query({
      query: (contractId) =>
        `/cms/contracts/v1/admin-orgs/1/contracts/${contractId}/exchange-balance/balance-type`,
      providesTags: ["Students"],
    }),
    getExchangeBalance: builder.query({
      query: (contractId) =>
        `/cms/contracts/v1/admin-orgs/1/contracts/${contractId}/exchange-balance`,
      providesTags: ["Students"],
    }),
    updateStudent: builder.mutation({
      query: (arg) => ({
        url: `/cms/contracts/v1/admin-orgs/1/contracts/${arg?.contractId}/exchange-balance/student`,
        method: "PUT",
        body: arg?.data,
      }),
      invalidatesTags: ["Students"],
    }),
    deleteStudent: builder.mutation({
      query: (arg) => ({
        url: `/cms/contracts/v1/admin-orgs/1/contracts/${arg.contractId}/exchange-balance/student`,
        method: "DELETE",
        body: arg.data,
      }),
      invalidatesTags: ["Students"],
    }),
    getAllTags: builder.query({
      query: () => `/cms/contracts/v1/admin-orgs/1/tags`,
      providesTags: ["Tags"],
    }),
    getTag: builder.query({
      query: (tagId) => `/cms//contracts/v1/admin-orgs/1/tag/${tagId}`,
      providesTags: ["Tags"],
    }),
    getTagColors: builder.query({
      query: () => `/cms/contracts/v1/admin-orgs/tag/colors`,
      providesTags: ["Tags"],
    }),
    addTag: builder.mutation({
      query: (tag) => ({
        url: `/cms/contracts/v1/admin-orgs/1/tags`,
        method: "POST",
        body: tag,
      }),
      invalidatesTags: ["Tags"],
    }),
    updateTag: builder.mutation({
      query: (tag) => ({
        url: `/cms/contracts/v1/admin-orgs/1/tags`,
        method: "PUT",
        body: tag,
      }),
      invalidatesTags: ["Tags"],
    }),
    deleteTag: builder.mutation({
      query: (arg) => ({
        url: `/cms/contracts/v1/admin-orgs/1/tags/${arg.tagId}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Tags"],
    }),
    getExpiringContracts: builder.query({
      query: () => `/cms/contracts/v1/admin-orgs/1/expiring-contracts?count=5`,
      providesTags: ["contractsList"],
    }),
    getBalanceTracker: builder.query({
      query: () => `/cms/contracts/v1/admin-orgs/1/exchange-balances`,
      providesTags: ["contractsList"],
    }),
    getActiveContracts: builder.query({
      query: () => `/cms/contracts/v1/admin-orgs/1/contract-count`,
      providesTags: ["contractsList"],
    }),
    getRecentContracts: builder.query({
      query: () => `/cms/contracts/v1/admin-orgs/1/recently-modified-contracts?count=5`,
      providesTags: ["contractsList"],
    }),
    getRecentOrgs: builder.query({
      query: () => `/cms/contracts/v1/admin-orgs/1/recently-added-partner-orgs?count=5`,
      providesTags: ["partnerOrgs"],
    }),
    getContractsOrgsCount: builder.query({
      query: () => `/cms/contracts/v1/admin-orgs/1/count`,
      providesTags: ["contractsList", "partnerOrgs"],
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
  // useGetDownloadDocumentQuery,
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
} = apiSlice;
