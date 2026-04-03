import { createSlice } from "@reduxjs/toolkit";

export const todoSlice = createSlice({
  name: "todo",
  initialState: {
    value: [],
  },
  reducers: {
    adddata: (state, action) => {
      console.log(action);
      state.value = action.payload.value; // Logic for +value
    },
  },
});

export const { adddata } = todoSlice.actions;

export default todoSlice.reducer;
