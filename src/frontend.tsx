import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Login } from "./App";

const elem = document.getElementById("root")!;
const app = (
  <StrictMode>
    <Login />
  </StrictMode>
);

(import.meta.hot.data.root ??= createRoot(elem)).render(app);
