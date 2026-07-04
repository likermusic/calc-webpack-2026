import ComponentA from "@/components/ComponentA";
import ComponentB from "@/components/ComponentB";
import ComponentC from "@/components/ComponentC";
import React, { createContext, useContext, useState } from "react";

export const AppContext = createContext(Object as {});
export default function App1() {
  const [stateA, setStateA] = useState(0);
  const [stateB, setStateB] = useState(0);
  const [stateC, setStateC] = useState(0);

  return (
    <AppContext.Provider
      value={{ stateA, setStateA, stateB, setStateB, stateC, setStateC }}
    >
      <ComponentA />
      <ComponentB />
      <ComponentC />
    </AppContext.Provider>
  );
}
