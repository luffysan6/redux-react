import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "../Slice/Counterslice";
export default configureStore({
  reducer: {
    counter: counterReducer,
  },
});
