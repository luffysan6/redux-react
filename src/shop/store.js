import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "../Slice/Counterslice";
import Todo from "../Todo";
import todoReducer from "../Slice/TodoSlice";
import cartReducer from "../Slice/CartSlice";
export default configureStore({
  reducer: {
    counter: counterReducer,
    todo: todoReducer,
    cart: cartReducer,
  },
});
