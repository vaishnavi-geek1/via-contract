import {Cookies}  from 'react-cookie';
const cookies = new Cookies();
const token = cookies.get('token')
const userId = cookies.get('user_id')
const org_id = cookies.get("orgId");

const cookie = {
  token,
  userId,
  org_id,
}

export default cookie;