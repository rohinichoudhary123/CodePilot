import { createSlice } from "@reduxjs/toolkit";

const UserSlice = createSlice({
  name: "user",
  initialState: {
    Userdata: null,
  },
  reducers: {
    setUserData: (state, action) => {
      state.Userdata = action.payload;
    },
  },
});

export const { setUserData } = UserSlice.actions;

export default UserSlice.reducer;
