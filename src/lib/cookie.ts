import {Cookies}  from 'react-cookie';
const cookies = new Cookies();
const token = cookies.get('token')
const userId = cookies.get('user_id')

const cookie = {
  token,
  userId
}

export default cookie;