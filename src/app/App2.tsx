import { store } from "@/app/store";
import ComponentA from "@/components/ComponentA";
import ComponentB from "@/components/ComponentB";
import ComponentC from "@/components/ComponentC";
import { Provider } from "react-redux";

export default function App2() {
  return (
    <>
      <ComponentA />
      <ComponentB />
      <ComponentC />
    </>
  );
}
