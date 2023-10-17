import Cookies from 'js-cookie';
var token= Cookies.get("token");
var user_id=Cookies.get("user_id")
export  {token,user_id};