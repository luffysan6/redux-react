import { createSlice } from "@reduxjs/toolkit";

export const cartSlice = createSlice({
  name: "cart",
  initialState: {
    value: [],
  },
  reducers: {
    addtocart: (state, action) => {
      const item = action.payload;

      //   console.log(state.value);
      let existing = state.value.find((i) => i.id == item.id);

      if (existing) {
        existing.qty += 1;

        state.value.push([...state.value, { existing }]);
      } else {
        state.value.push([...state.value, { item }]);
      }

      console.log(state.value);
    },
  },
});

export const { addtocart } = cartSlice.actions;

export default cartSlice.reducer;
