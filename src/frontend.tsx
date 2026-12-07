import { StrictMode, useState } from "react";
import { createRoot } from "react-dom/client";
import { Toaster } from "@/components/ui/sonner";
import { Button } from "@/components/ui/button";
// import { Dashboard } from "./Dashboard";
import Login from "./App";
import Signup from "./Signup";

function Auth() {
  const [mode, setMode] = useState<"login" | "signup">("login");

  if (mode === "signup") {
    return <Signup onSwitchToLogin={() => setMode("login")} />;
  }
  return (
    <>
      <Login />
      <p className="mt-4 text-center text-sm">
        Don't have an account?
        <Button variant="link" className="px-1" onClick={() => setMode("signup")}>
          Sign up
        </Button>
      </p>
    </>
  );
}

const elem = document.getElementById("root")!;
const app = (
  <StrictMode>
    <Auth />
    <Toaster richColors />
  </StrictMode>
);

(import.meta.hot.data.root ??= createRoot(elem)).render(app);
