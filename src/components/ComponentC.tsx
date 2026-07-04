import { AppContext } from "@/app/App1";
import { setStateA, setStateC } from "@/components/Counter.slice";
import React, { useContext } from "react";
import { useDispatch, useSelector } from "react-redux";

export default function ComponentC() {
  // const { stateC, setStateC } = useContext(AppContext);
  const stateC = useSelector((state) => state.counter.stateC);
  const dispatch = useDispatch();
  console.log("ComponentC rerendered");

  return (
    <>
      <div>ComponentC</div>
      <b>{stateC}</b>
      <button onClick={() => dispatch(setStateC())}>+1</button>
    </>
  );
}
