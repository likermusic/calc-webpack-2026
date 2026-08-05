import { createRoot } from "react-dom/client";
import "@/app/style.css";
import { store } from "@/app/store";
import App2 from "@/app/App2";
import { AppRouter } from "@/app/AppRouter";
import { Provider } from "react-redux";

const root = document.getElementById("root")!;
createRoot(root).render(
  <Provider store={store}>
    <AppRouter />
  </Provider>,
);
