import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { RouterProvider } from "react-router";
import router from "./Router/Router.jsx";
import FirebaseAuthProvidar from "./firebase/FirebaseAuthProvidar.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <div className="max-w-6xl mx-auto">
      {" "}
      <FirebaseAuthProvidar>
        <RouterProvider router={router}></RouterProvider>
      </FirebaseAuthProvidar>
    </div>
  </StrictMode>
);
