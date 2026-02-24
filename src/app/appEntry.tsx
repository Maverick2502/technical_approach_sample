import { registerLocale } from "react-datepicker";
import { createRoot } from "react-dom/client";
import { Provider as ReduxProvider } from "react-redux";
import { RouterProvider } from "react-router";

import "@shared/styles/index.css";
import "react-datepicker/dist/react-datepicker.css";

import { appRouter } from "@app/router/appRouter";
import { store } from "@app/store/appStore";
import { Toaster } from "@shared/ui/sonner";
import { ru } from "date-fns/locale/ru";

registerLocale("ru", ru);

const container = document.getElementById("maverick")!;
const root = createRoot(container);

root.render(
  <ReduxProvider store={store}>
    <RouterProvider router={appRouter} />
    <Toaster />
  </ReduxProvider>,
);
