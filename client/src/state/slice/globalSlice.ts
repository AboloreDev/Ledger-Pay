import { createSlice } from "@reduxjs/toolkit";

export interface Global {
  showPassword: boolean;
}

export const initialState: Global = {
  showPassword: false,

};

export const globalSlice = createSlice({
  name: "global",
  initialState,
  reducers: {
    setShowPassword: (state) => {
      state.showPassword = !state.showPassword;
    },

  },
});

export const { setShowPassword } = globalSlice.actions;

export default globalSlice.reducer;