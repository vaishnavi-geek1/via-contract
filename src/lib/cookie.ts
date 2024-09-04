import { Cookies } from "react-cookie";
// const cookies = new Cookies();
// const token = cookies.get("token");
// const userId = cookies.get("user_id");
// const orgId = cookies.get("orgId");
// const productId = cookies.get("productId");
// const jwtToken = cookies.get("jwt-token");
// const subdomain = cookies.get("sub-domain");
// const dateFormat = cookies.get("dateFormat");

const cookies = new Cookies();
const token =
  "%7B%22X-User-Email%22%3A%22akshaykumar%2Bpower%40via-trm.com%22%2C%22X-User-Token%22%3A%22EmmsRzFdGWy68aCw4EJ8%22%2C%22Content-Type%22%3A%22application%2Fjson%22%2C%22Accept%22%3A%22application%2Fjson%22%7D";
const userId = "62506";
const orgId = "ORG89e3744ba";
const productId = "VPRd78b30995";
const jwtToken =
  "eyJhbGciOiJIUzI1NiJ9.eyJsYXN0TmFtZSI6InN1ciIsInN1YiI6ImFrc2hheWt1bWFyK3Bvd2VyQHZpYS10cm0uY29tIiwib3JnR3VpZCI6Ik9SRzg5ZTM3NDRiYSIsImRhdGVGb3JtYXQiOnsiZGF0ZUZvcm1hdExhYmVsIjoiWVlZWS9NTS9ERCAoZS5nLiwgMjAyMy8xMi8zMSkiLCJkYXRlRm9ybWF0TmFtZSI6IkZPUk1BVDQiLCJkZXNjcmlwdGlvbiI6IiIsImRhdGVGb3JtYXRWYWx1ZSI6IllZWVkvTU0vREQifSwic3ViRG9tYWluIjpudWxsLCJ2aWFVc2VySWQiOiI2MjUwNiIsInhVc2VyVG9rZW4iOiJFbW1zUnpGZEdXeTY4YUN3NEVKOCIsInRpbWVab25lIjp7InRpbWVab25lTmFtZSI6IlVTL0Vhc3Rlcm4iLCJ0aW1lWm9uZUxhYmVsIjoiVVMvRWFzdGVybiAoVVRDLTUpIiwiZGVzY3JpcHRpb24iOiIifSwiZmlyc3ROYW1lIjoicyIsInhVc2VyRW1haWwiOiJha3NoYXlrdW1hcitwb3dlckB2aWEtdHJtLmNvbSIsInBlcm1pc3Npb25Hcm91cCI6eyJndWlkIjoiUEdSLVNVUEVSLUFETUlOIiwibmFtZSI6IlN1cGVyIEFkbWluIiwibGFiZWwiOiJTdXBlciBBZG1pbiBVc2VyIn0sImd1aWQiOiJQUk8wNjhiZGQ2OTUiLCJ1c2VyUm9sZSI6eyJpZCI6MSwibmFtZSI6IkFETUlOIiwiZGVzY3JpcHRpb24iOiJBZG1pbiBSb2xlLiJ9LCJleHAiOjE3MjU0ODM0NTMsImlhdCI6MTcyNTQ0NzQ1MywiZW1haWwiOiJha3NoYXlrdW1hcitwb3dlckB2aWEtdHJtLmNvbSJ9.AVB1MKrT0rs4_9Dw5PMM1nN1fjoMsJ9LOJcXapqoU_o";
const subdomain = "via-qa";
const dateFormat = "YYYY%2FMM%2FDD";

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
