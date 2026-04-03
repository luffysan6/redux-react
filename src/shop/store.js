import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "../Slice/Counterslice";
import Todo from "../Todo";
import todoReducer from "../Slice/TodoSlice";
export default configureStore({
  reducer: {
    counter: counterReducer,
    todo: todoReducer,
  },
});
