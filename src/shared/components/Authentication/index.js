'use client'
import { ToastContainer } from "react-toastify";
import Login from "./Login";
import { useAuthContext } from "@/shared/handlers/AuthProvider/useAuthContext";

function Authentication({ children }) {
  const { isAuthenticated, preload } = useAuthContext();
  return (
    <>
   {!preload && <div>
      {isAuthenticated && children}
      {!isAuthenticated && <Login />}
      <ToastContainer />
    </div>}
    </>

  );
}

export default Authentication;