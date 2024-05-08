import cookie from "@/lib/cookie";
import { apiSlice } from "../apiSlice";
const { orgId } = cookie;

export const extendedApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder: any) => ({
    getDocumentLogDetail: builder.query({
      query: (url: any) => ({
        url: url,
      }),
    }),
  }),
});

export const { useGetDocumentLogDetailQuery } =
  extendedApiSlice;
