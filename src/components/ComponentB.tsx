import { AppContext } from "@/app/App1";
import { setStateA, setStateB } from "@/components/Counter.slice";
import React, { useContext } from "react";
import { useDispatch, useSelector } from "react-redux";

export default function ComponentB() {
  // const { stateB, setStateB } = useContext(AppContext);
  const stateB = useSelector((state) => state.counter.stateB);
  const dispatch = useDispatch();
  console.log("ComponentB rerendered");

  return (
    <>
      <div>ComponentB</div>
      <b>{stateB}</b>
      <button onClick={() => dispatch(setStateB())}>+1</button>
    </>
  );
}
