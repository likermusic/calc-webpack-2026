import { createRoot } from "react-dom/client";
import "@/app/style.css";
import { App } from "@/app/App";
import { Provider } from "react-redux";
import { store } from "@/app/store";
import App2 from "@/app/App2";

const root = document.getElementById("root")!;
createRoot(root).render(
  <Provider store={store}>
    <App />
    {/* <App2 /> */}
  </Provider>,
);
