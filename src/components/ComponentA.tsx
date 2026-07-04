import { AppContext } from "@/app/App1";
import { setStateA } from "@/components/Counter.slice";
import React, { useContext } from "react";
import { useDispatch, useSelector } from "react-redux";

export default function ComponentA() {
  // const { stateA, setStateA } = useContext(AppContext);
  const stateA = useSelector((state) => state.counter.stateA);
  const dispatch = useDispatch();
  console.log("ComponentA rerendered");

  return (
    <>
      <div>ComponentA</div>
      <b>{stateA}</b>
      <button onClick={() => dispatch(setStateA())}>+1</button>
    </>
  );
}
