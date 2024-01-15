
import { createSlice } from '@reduxjs/toolkit';

const userAuth:any = createSlice({
  name: 'userAuth',
  initialState: {
    userDetailAuth: [],
  },
  reducers: {
    userDetailAuth: (state, action) => {
      state.userDetailAuth = action.payload;
    },
  },
});

export const { userDetailAuth } = userAuth.actions;
export default userAuth.reducer;
