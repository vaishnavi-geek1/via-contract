import { Cookies } from "react-cookie";
const cookies = new Cookies();
const token = cookies.get("token");
const userId = cookies.get("user_id");
const orgId = cookies.get("orgId");
const productId = cookies.get("productId");
const jwtToken = cookies.get("jwt-token");
const subdomain = cookies.get("sub-domain");
const dateFormat = cookies.get("dateFormat");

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
