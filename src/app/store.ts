import authReducer from "@/components/auth-form/model/authSlice";
import counterReducer from "@/components/Counter.slice";

import { configureStore } from "@reduxjs/toolkit";

export const store = configureStore({
  reducer: {
    // auth: authReducer,
    counter: counterReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
