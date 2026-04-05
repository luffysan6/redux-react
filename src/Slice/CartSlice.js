import { createSlice, current } from "@reduxjs/toolkit";

export const cartSlice = createSlice({
  name: "cart",
  initialState: {
    value: [],
  },
  reducers: {
    addtocart: (state, action) => {
      const item = action.payload;
      var existing = state.value.find((x) => x.id === item.id);
      if (existing) {
        existing.qty += 1;
      } else {
        state.value.push({ ...item });
      }
    },
    removefromcart: (state, action) => {
      const item = action.payload;

      state.value = state.value.filter((cartItem) => cartItem.id != item.id);
    },
    decreaseqty: (state, action) => {
      const item = action.payload;
      var existing = state.value.find((x) => x.id === item.id);
      existing.qty -= 1;

      if (existing.qty <= 0) {
        state.value = state.value.filter((cartItem) => cartItem.id != item.id);
      }
    },
  },
});

export const { addtocart, removefromcart, decreaseqty } = cartSlice.actions;

export default cartSlice.reducer;
