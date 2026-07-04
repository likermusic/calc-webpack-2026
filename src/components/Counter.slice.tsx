import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  stateA: 0,
  stateB: 0,
  stateC: 0,
};

export const counterSlice = createSlice({
  name: "counter",
  initialState,
  reducers: {
    setStateA(state) {
      state.stateA += 1;
    },
    setStateB(state) {
      state.stateB += 1;
    },
    setStateC(state) {
      state.stateC += 1;
    },
  },
});

export const { setStateA, setStateB, setStateC } = counterSlice.actions;
export default counterSlice.reducer;
