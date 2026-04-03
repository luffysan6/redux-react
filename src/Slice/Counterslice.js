import { createSlice } from "@reduxjs/toolkit";

export const counterSlice = createSlice({
  name: "counter",
  initialState: {
    value: 0,
  },
  reducers: {
    increment: (state) => {
      state.value += 1; // Logic for +1
    },
    decrement: (state) => {
      state.value -= 1; // Logic for -1
    },
    addbyvalue: (state, action) => {
      console.log(action);
      state.value += action.payload.value; // Logic for +value
    },
  },
});

export const { increment, decrement, addbyvalue } = counterSlice.actions;

export default counterSlice.reducer;
