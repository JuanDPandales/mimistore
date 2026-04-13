import { Toaster } from "sonner";
import { Home } from "@/pages/home";

export function App() {
  return (
    <>
      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: "white",
            border: "1px solid rgb(219,219,219)",
            color: "rgb(112,109,84)",
            fontFamily: "Poppins, sans-serif",
            fontSize: "13px",
          },
        }}
      />
      <Home />
    </>
  );
}
