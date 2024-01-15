
import { createSlice } from '@reduxjs/toolkit';

const viaAuthDetail = createSlice({
  name: 'viaAuthDetail',
  initialState: {
    viaAuthResponse: {},
  },
  reducers: {
    viaAuthResponse: (state, action) => {
      state.viaAuthResponse = action.payload;
    },
  },
});

export const { viaAuthResponse } = viaAuthDetail.actions;
export default viaAuthDetail.reducer;
