import { Cookies } from "react-cookie";
const cookies = new Cookies();
// const token = cookies.get("token");
// const userId = cookies.get("user_id");
// const orgId = cookies.get("orgId");
// const productId = cookies.get("productId");
// const jwtToken = cookies.get("jwt-token");
// const subdomain = cookies.get("sub-domain");
// const dateFormat = cookies.get("dateFormat");

const token =
  "%7B%22X-User-Email%22%3A%22akshaykumar%2Bpower%40via-trm.com%22%2C%22X-User-Token%22%3A%22EmmsRzFdGWy68aCw4EJ8%22%2C%22Content-Type%22%3A%22application%2Fjson%22%2C%22Accept%22%3A%22application%2Fjson%22%7D";
const userId = "62506";
const orgId = "ORG89e3744ba";
const productId = "VPRd78b30995";
const jwtToken =
  "eyJhbGciOiJIUzI1NiJ9.eyJsYXN0TmFtZSI6InN1ciIsInN1YiI6ImFrc2hheWt1bWFyK3Bvd2VyQHZpYS10cm0uY29tIiwib3JnR3VpZCI6Ik9SRzg5ZTM3NDRiYSIsImRhdGVGb3JtYXQiOnsiZGF0ZUZvcm1hdExhYmVsIjoiTW9uIERELCBZWVlZIChlLmcuLCBEZWMgMzEsIDIwMjMpIiwiZGF0ZUZvcm1hdE5hbWUiOiJGT1JNQVQxIiwiZGVzY3JpcHRpb24iOiIiLCJkYXRlRm9ybWF0VmFsdWUiOiJNTU1NIERELCBZWVlZIn0sInN1YkRvbWFpbiI6bnVsbCwidmlhVXNlcklkIjoiNjI1MDYiLCJ4VXNlclRva2VuIjoiRW1tc1J6RmRHV3k2OGFDdzRFSjgiLCJ0aW1lWm9uZSI6eyJ0aW1lWm9uZU5hbWUiOiJVUy9FYXN0ZXJuIiwidGltZVpvbmVMYWJlbCI6IlVTL0Vhc3Rlcm4gKFVUQy01KSIsImRlc2NyaXB0aW9uIjoiIn0sImZpcnN0TmFtZSI6InMiLCJ4VXNlckVtYWlsIjoiYWtzaGF5a3VtYXIrcG93ZXJAdmlhLXRybS5jb20iLCJwZXJtaXNzaW9uR3JvdXAiOnsiZ3VpZCI6IlBHUi1TVVBFUi1BRE1JTiIsIm5hbWUiOiJTdXBlciBBZG1pbiIsImxhYmVsIjoiU3VwZXIgQWRtaW4gVXNlciJ9LCJndWlkIjoiUFJPMDY4YmRkNjk1IiwidXNlclJvbGUiOnsiaWQiOjEsIm5hbWUiOiJBRE1JTiIsImRlc2NyaXB0aW9uIjoiQWRtaW4gUm9sZS4ifSwiZXhwIjoxNzI1OTA0NjY4LCJpYXQiOjE3MjU4Njg2NjgsImVtYWlsIjoiYWtzaGF5a3VtYXIrcG93ZXJAdmlhLXRybS5jb20ifQ.xyL_l7OkRij_m7pHJ9JEHZVhffrp3Z4nLdvfRZ0rD3A";
const subdomain = "via-qa";
const dateFormat = "MMMM%20DD%2C%20YYYY";

const cookie = {
  token,
  userId,
  orgId,
  productId,
  jwtToken,
  subdomain,
  dateFormat,
};

export default cookie;
