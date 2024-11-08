import cookie from "@/lib/cookie";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const { jwtToken, orgId, productId, token, userId } = cookie;
  console.log(jwtToken,'jwtToken',token,'roken',userId)
export const apiSlice = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({
    baseUrl: process.env.NEXT_PUBLIC_API_BASEURL,
    headers: { Authorization: `Bearer ${jwtToken}` },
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
    getOrgDetails: builder.query({
      query: () => ({
        url: `/orgs/settings/v1/orgs/org-details`,
      }),
    }),
    getUserDetails: builder.query({
      query: () => ({
        url: `orgs/settings/v1/orgs/user-details`,
      }),
    }),
    getProductFeatures: builder.query({
      query: () => ({
        url: `/orgs/settings/v1/orgs/${orgId}/organization-products/${productId}/features`,
      }),
    }),
    getPartnerOrgs: builder.query({
      query: () => ({
        url: `/cms/contracts/v1/admin-orgs/${orgId}/partner-orgs`,
      }),
      providesTags: ["partnerOrgs"],
    }),
    addOrganization: builder.mutation({
      query: (organization) => ({
        url: `/cms/contracts/v1/admin-orgs/${orgId}/partner-orgs`,
        method: "POST",
        body: organization,
      }),
      invalidatesTags: ["partnerOrgs"],
    }),
    getPartnerOrgDetails: builder.query({
      query: (partnerOrgId) => ({
        url: `/cms/contracts/v1/admin-orgs/${orgId}/partner-orgs/${partnerOrgId}`,
      }),
      providesTags: ["partnerOrgs"],
    }),
    updatePartnerOrgDetails: builder.mutation({
      query: (partnerOrg) => ({
        url: `/cms/contracts/v1/admin-orgs/${orgId}/partner-orgs`,
        method: "PUT",
        body: partnerOrg,
      }),
      invalidatesTags: ["partnerOrgs"],
    }),
    deletePartnerOrg: builder.mutation({
      query: (arg) => ({
        url: `/cms/contracts/v1/admin-orgs/${orgId}/partner-orgs/${arg.partnerOrgId}`,
        method: "DELETE",
      }),
      invalidatesTags: ["partnerOrgs"],
    }),
    getAllOrgContracts: builder.query({
      query: (partnerOrgId) => ({
        url: `/cms/contracts/v1/admin-orgs/${orgId}/partner-orgs/${partnerOrgId}/contracts`,
      }),
      providesTags: ["contractsList"],
    }),
    getOrgNotes: builder.query({
      query: (partnerOrgId) => ({
        url: `/cms/contracts/v1/admin-orgs/${orgId}/partner-orgs/${partnerOrgId}/all-notes`,
      }),
      providesTags: ["OrgNotes"],
    }),
    getOrgNote: builder.query({
      query: (arg) => ({
        url: `/cms/contracts/v1/admin-orgs/${orgId}/partner-orgs/${arg.partnerOrgId}/user-notes/${arg.orgNoteId}`,
      }),
      providesTags: ["OrgNotes"],
    }),
    addOrgNotes: builder.mutation({
      query: (note) => ({
        url: `/cms/contracts/v1/admin-orgs/${orgId}/partner-org-notes`,
        method: "POST",
        body: note,
      }),
      invalidatesTags: ["OrgNotes"],
    }),
    updateOrgNote: builder.mutation({
      query: (arg) => ({
        url: `/cms/contracts/v1/admin-orgs/${orgId}/partner-orgs/${arg.partnerOrgId}/user-notes`,
        method: "PUT",
        body: arg.note,
      }),
      invalidatesTags: ["OrgNotes"],
    }),
    deleteOrgNote: builder.mutation({
      query: (arg) => ({
        url: `/cms/contracts/v1/admin-orgs/${orgId}/partner-orgs/${arg.partnerOrgId}/user-notes/${arg.noteId}`,
        method: "DELETE",
      }),
      invalidatesTags: ["OrgNotes"],
    }),
    addContracts: builder.mutation({
      query: (contract) => ({
        url: `/cms/contracts/v1/admin-orgs/${orgId}/contracts`,
        method: "POST",
        body: contract,
      }),
      invalidatesTags: ["contractsList"],
    }),
    uploadConDocuments: builder.mutation({
      query: (arg) => ({
        url: `/cms/contracts/v1/admin-orgs/${orgId}/contracts/${arg?.contractId}/upload`,
        method: "POST",
        body: arg.formData,
      }),
      invalidatesTags: ["Documents"],
    }),
    addConNotes: builder.mutation({
      query: (note) => ({
        url: `/cms/contracts/v1/admin-orgs/${orgId}/contract-notes`,
        method: "POST",
        body: note,
      }),
      invalidatesTags: ["contractNotes", "OrgNotes"],
    }),
    deleteContract: builder.mutation({
      query: (arg) => ({
        url: `/cms/contracts/v1/admin-orgs/${orgId}/contracts/${arg.contractId}`,
        method: "DELETE",
      }),
      invalidatesTags: ["contractsList", "OrgNotes"],
    }),
    getConNotes: builder.query({
      query: (contractId) => ({
        url: `/cms/contracts/v1/admin-orgs/${orgId}/contract-notes/${contractId}`,
      }),
      providesTags: ["contractNotes"],
    }),
    getConNoteDetails: builder.query({
      query: (arg) => ({
        url: `/cms/contracts/v1/admin-orgs/${orgId}/contracts/${arg.contractId}/contract-notes/${arg.conNoteId}`,
      }),
      providesTags: ["contractNotes"],
    }),
    deleteConNote: builder.mutation({
      query: (arg) => ({
        url: `/cms/contracts/v1/admin-orgs/${orgId}/contracts/${arg.contractId}/contract-notes/${arg.conNoteId}`,
        method: "DELETE",
      }),
      invalidatesTags: ["contractNotes"],
    }),
    updateConNote: builder.mutation({
      query: (arg) => ({
        url: `/cms/contracts/v1/admin-orgs/${orgId}/contracts/${arg.contractId}/contract-notes`,
        method: "PUT",
        body: arg.note,
      }),
      invalidatesTags: ["contractNotes"],
    }),
    getConDetails: builder.query({
      query: (contractId) => ({
        url: `/cms/contracts/v1/admin-orgs/${orgId}/contracts/${contractId}`,
      }),
      providesTags: ["contractsList"],
    }),
    getContracts: builder.query({
      query: () => ({
        url: `/cms/contracts/v1/admin-orgs/${orgId}/contracts`,
      }),
      providesTags: ["contractsList"],
    }),

    getContractStatus: builder.query({
      query: () => ({
        url: `/cms/contracts/v1/admin-orgs/${orgId}/contract-status`,
      }),
      providesTags: ["contractsList"],
    }),

    getPrimaryContracts: builder.query({
      query: (arg) => ({
        url: `/cms/contracts/v1/admin-orgs/${orgId}/partner-orgs/${arg}/primary-contact`,
      }),
      providesTags: ["contractsList"],
    }),
    getContractsInsights: builder.query({
      query: () => ({
        url: `/cms/contracts/v1/admin-orgs/${orgId}/contracts-insights`,
      }),
      providesTags: ["contractsList"],
    }),
    updateConDetails: builder.mutation({
      query: (args) => ({
        url: `/cms/contracts/v1/admin-orgs/${orgId}/contracts/${args.contractId}`,
        method: "PUT",
        body: args.dataObj,
      }),
      invalidatesTags: ["contractsList", "Students"],
    }),
    getConDocuments: builder.query({
      query: (conId) => ({
        url: `/cms/contracts/v1/admin-orgs/${orgId}/contracts/${conId}/documents`,
      }),
      providesTags: ["Documents"],
    }),

    getContractsTypes: builder.query({
      query: () => ({
        url: `/cms/contracts/v1/admin-orgs/${orgId}/contracts/contract-types`,
      }),
      providesTags: ["contractsList"],
    }),
    getAllAssignees: builder.query({
      query: () => ({
        url: `/cms/contracts/v1/admin-orgs/${orgId}/assignee`,
      }),
    }),
    getConActivities: builder.query({
      query: (conId) => ({
        url: `/cms/contracts/v1/admin-orgs/${orgId}/contract/${conId}/activity`,
      }),
      providesTags: [
        "contractsList",
        "Contacts",
        "OrgNotes",
        "Documents",
        "contractsList",
        "contractNotes",
        "Students",
        "Tags",
      ],
    }),
    getAllContacts: builder.query({
      query: (partnerOrgId) => ({
        url: `/cms/contracts/v1/admin-orgs/${orgId}/partner-orgs/${partnerOrgId}/contacts`,
      }),
      providesTags: ["Contacts"],
    }),
    getContact: builder.query({
      query: (arg) => ({
        url: `/cms/contracts/v1/admin-orgs/${orgId}/partner-orgs/${arg.partnerOrgId}/contacts/${arg.contactId}`,
      }),
      providesTags: ["Contacts"],
    }),
    addContact: builder.mutation({
      query: (arg) => ({
        url: `/cms/contracts/v1/admin-orgs/${orgId}/partner-orgs/${arg.partnerOrgId}/contacts`,
        method: "POST",
        body: arg.contact,
      }),
      invalidatesTags: ["Contacts", "partnerOrgs"],
    }),
    updateContact: builder.mutation({
      query: (arg) => ({
        url: `/cms/contracts/v1/admin-orgs/${orgId}/partner-orgs/${arg.partnerOrgId}/contacts`,
        method: "PUT",
        body: arg.contact,
      }),
      invalidatesTags: ["Contacts", "partnerOrgs"],
    }),
    deleteContact: builder.mutation({
      query: (arg) => ({
        url: `/cms/contracts/v1/admin-orgs/${orgId}/partner-orgs/${arg.partnerOrgId}/contacts/${arg.contactId}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Contacts", "partnerOrgs"],
    }),
    addConBulkFiles: builder.mutation({
      query: (data) => ({
        url: `/cms/contracts/v1/admin-orgs/${orgId}/upload-contracts`,
        method: "POST",
        body: data?.formData,
      }),
      invalidatesTags: ["contractsList"],
    }),
    addStudentsBulkFiles: builder.mutation({
      query: (data) => ({
        url: `/cms/contracts/v1/admin-orgs/${orgId}/upload-students`,
        method: "POST",
        body: data?.formData,
      }),
      invalidatesTags: ["Students"],
    }),
    getOrgDocuments: builder.query({
      query: (partnerOrgId) => ({
        url: `/cms/contracts/v1/admin-orgs/${orgId}/partner-orgs/${partnerOrgId}/documents`,
      }),
      providesTags: ["Documents"],
    }),
    deleteOrgDocument: builder.mutation({
      query: (arg) => ({
        url: `/cms/contracts/v1/admin-orgs/${orgId}/partner-orgs/${arg.partnerOrgId}/contract/${arg.contractId}/documents/${arg.documentId}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Documents"],
    }),
    deleteConDocument: builder.mutation({
      query: (arg) => ({
        url: `/cms/contracts/v1/admin-orgs/${orgId}/partner-orgs/${arg.partnerOrgId}/contract/${arg.contractId}/contract-documents/${arg.documentId}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Documents"],
    }),
    addStudents: builder.mutation({
      query: (arg) => ({
        url: `/cms/contracts/v1/admin-orgs/${orgId}/contracts/${arg?.contractId}/exchange-balance/student`,
        method: "POST",
        body: arg?.data,
      }),
      invalidatesTags: ["Students"],
    }),
    getStudents: builder.query({
      query: (contractId) => ({
        url: `/cms/contracts/v1/admin-orgs/${orgId}/contracts/${contractId}/exchange-balance/student`,
      }),
      providesTags: ["Students"],
    }),
    getStudent: builder.query({
      query: (arg) => ({
        url: `/cms/contracts/v1/admin-orgs/${orgId}/contracts/${arg.contractId}/exchange-balance/student/${arg.studentId}`,
      }),
      providesTags: ["Students"],
    }),
    getBalanceType: builder.query({
      query: (contractId) => ({
        url: `/cms/contracts/v1/admin-orgs/${orgId}/contracts/${contractId}/exchange-balance/balance-type`,
      }),
      providesTags: ["Students"],
    }),
    getBalanceValue: builder.query({
      query: (contractId) => ({
        url: `/cms/contracts/v1/admin-orgs/${orgId}/contracts/${contractId}/exchange-balance/balance-value`,
      }),
      providesTags: ["Students"],
    }),
    getExchangeBalance: builder.query({
      query: (contractId) => ({
        url: `/cms/contracts/v1/admin-orgs/${orgId}/contracts/${contractId}/exchange-balance`,
      }),
      providesTags: ["Students"],
    }),
    updateStudent: builder.mutation({
      query: (arg) => ({
        url: `/cms/contracts/v1/admin-orgs/${orgId}/contracts/${arg?.contractId}/exchange-balance/student`,
        method: "PUT",
        body: arg?.data,
      }),
      invalidatesTags: ["Students"],
    }),
    deleteStudent: builder.mutation({
      query: (arg) => ({
        url: `/cms/contracts/v1/admin-orgs/${orgId}/contracts/${arg.contractId}/exchange-balance/student`,
        method: "DELETE",
        body: arg.data,
      }),
      invalidatesTags: ["Students"],
    }),
    getAllTags: builder.query({
      query: () => ({
        url: `/cms/contracts/v1/admin-orgs/${orgId}/tags`,
      }),
      providesTags: ["Tags"],
    }),
    getTag: builder.query({
      query: (tagId) => ({
        url: `/cms//contracts/v1/admin-orgs/${orgId}/tag/${tagId}`,
      }),
      providesTags: ["Tags"],
    }),
    getTagColors: builder.query({
      query: () => ({
        url: `/cms/contracts/v1/admin-orgs/tag/colors`,
      }),
      providesTags: ["Tags"],
    }),
    addTag: builder.mutation({
      query: (tag) => ({
        url: `/cms/contracts/v1/admin-orgs/${orgId}/tags`,
        method: "POST",
        body: tag,
      }),
      invalidatesTags: ["Tags", "partnerOrgs"],
    }),
    updateTag: builder.mutation({
      query: (tag) => ({
        url: `/cms/contracts/v1/admin-orgs/${orgId}/tags`,
        method: "PUT",
        body: tag,
      }),
      invalidatesTags: ["Tags", "partnerOrgs"],
    }),
    deleteTag: builder.mutation({
      query: (arg) => ({
        url: `/cms/contracts/v1/admin-orgs/${orgId}/tags/${arg.tagId}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Tags", "partnerOrgs"],
    }),
    getExpiringContracts: builder.query({
      query: () => ({
        url: `/cms/contracts/v1/admin-orgs/${orgId}/expiring-contracts`,
      }),
      providesTags: ["contractsList"],
    }),
    getBalanceTracker: builder.query({
      query: () => ({
        url: `/cms/contracts/v1/admin-orgs/${orgId}/exchange-balances`,
      }),
      providesTags: ["contractsList"],
    }),
    getActiveContracts: builder.query({
      query: () => ({
        url: `/cms/contracts/v1/admin-orgs/${orgId}/contract-count`,
      }),
      providesTags: ["contractsList"],
    }),
    getRecentContracts: builder.query({
      query: () => ({
        url: `/cms/contracts/v1/admin-orgs/${orgId}/recently-modified-contracts?count=5`,
      }),
      providesTags: ["contractsList"],
    }),
    getRecentOrgs: builder.query({
      query: () => ({
        url: `/cms/contracts/v1/admin-orgs/${orgId}/recently-added-partner-orgs`,
      }),
      providesTags: ["partnerOrgs"],
    }),
    getContractsOrgsCount: builder.query({
      query: () => ({
        url: `/cms/contracts/v1/admin-orgs/${orgId}/count`,
      }),
      providesTags: ["contractsList", "partnerOrgs"],
    }),
    getOrgActivities: builder.query({
      query: (partnerOrgId) => ({
        url: `/cms/contracts/v1/admin-orgs/${orgId}/partner-org/${partnerOrgId}/activity`,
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
    addOrgBulkFiles: builder.mutation({
      query: (data) => ({
        url: `/cms/contracts/v1/admin-orgs/${orgId}/upload-partner-orgs`,
        method: "POST",
        body: data?.formData,
      }),
      invalidatesTags: ["partnerOrgs"],
    }),
    getLastVisitProduct: builder.mutation({
      query: (dataObj) => ({
        url: `https://api.via-trm-staging.com/api/client/users/62506/update_last_visited_product`,
        method: "PATCH",
        body: {
          user: {
            last_visited_product: dataObj.lastVisitedProduct,
          },
        },
        headers: {
          "X-User-Email": "akshaykumar+power@via-trm.com",
          "X-User-Token": "EmmsRzFdGWy68aCw4EJ8"
        },
      }),
    }),
  }),
});

export const {
  useGetOrgDetailsQuery,
  useLazyGetOrgDetailsQuery,
  useGetProductFeaturesQuery,
  useGetUserDetailsQuery,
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
  useAddConBulkFilesMutation,
  useAddStudentsBulkFilesMutation,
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
  useDeleteConDocumentMutation,
  useAddStudentsMutation,
  useGetStudentsQuery,
  useDeleteStudentMutation,
  useGetStudentQuery,
  useLazyGetStudentQuery,
  useUpdateStudentMutation,
  useGetBalanceTypeQuery,
  useLazyGetBalanceTypeQuery,
  useGetBalanceValueQuery,
  useLazyGetBalanceValueQuery,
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
  useAddOrgBulkFilesMutation,
  useGetConActivitiesQuery,
  useGetLastVisitProductMutation
} = apiSlice;
