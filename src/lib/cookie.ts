import { Cookies } from "react-cookie";
const cookies = new Cookies();
const token = cookies.get("token");
const userId = cookies.get("user_id");
const orgId = cookies.get("orgId");
const jwtToken = cookies.get("jwt-token");
const subdomain = cookies.get("sub-domain");

const cookie = {
  token,
  userId,
  orgId,
  jwtToken,
  subdomain
};

export default cookie;
