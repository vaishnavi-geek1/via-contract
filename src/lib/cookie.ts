import { Cookies } from "react-cookie";
const cookies = new Cookies();
const token = cookies.get("token");
const userId = cookies.get("user_id");
const orgId = cookies.get("orgId");
const jwtToken = cookies.get("Authorization");

const cookie = {
  token,
  userId,
  orgId,
  jwtToken,
};

export default cookie;
