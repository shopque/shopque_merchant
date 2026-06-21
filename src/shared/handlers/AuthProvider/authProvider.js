"use client"; // Ensure this is at the top

import {
  useReducer,
  useMemo,
  useCallback,
  useEffect,
  createContext,
} from "react";
import { deleteCookie, getCookie } from "../helperFunctions";
import { useRouter, usePathname } from "next/navigation";
import Toaster from "../Custom/Toaster";
import axiosInstance from "@/shared/libs/axiosInstance";
import { API_ROUTE } from "@/shared/constants";

const AuthContext = createContext();

const initialState = {
  user: null, //initial null
  loginPage: true, // initial false
  loader: true, // initial true
  preload: true,
};

const reducer = (state, action) => {
  switch (action.type) {
    case "LOGIN_LOGIN_PAGE":
      return { ...state, user: action.payload.user, loginPage: action.payload.loginPage };
    case "LOGIN":
      return { ...state, user: action.payload.user };
    case "LOGOUT":
      return { ...state, user: null, loginPage: true };
    case "SHOW_LOGIN_PAGE":
      return { ...state, loginPage: action.payload.loginPage };
    case "SET_LOADER":
      return { ...state, loader: action.payload.loader };
    case "SET_PRELOAD":
      return { ...state, preload: action.payload.preload };
    default:
      return { ...state };
  }
};

export function AuthProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  const router = useRouter();
  const pathname = usePathname();

  const initial = useCallback(async () => {
    try {
      setLoader(true, 0);
      const token = getCookie("token");
      if (token != "No token found") {
        const response = await fetch(API_ROUTE("/api/auth/profile"), {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        });
        const data = await response.json();

        if (data && data?.status == "success" && data?.data?.Access == "Merchant") {

          dispatch({
            type: "LOGIN_LOGIN_PAGE",
            payload: {
              user: data.data,
              loginPage: false,
            },
          });
          dispatch({
            type: "SET_PRELOAD",
            payload: {
              preload: false,
            },
          });
        }
        else if (!pathname?.includes('/merchant/login')) {
          router.push("/merchant/login");
        }
      } else {
        dispatch({
          type: "LOGIN_LOGIN_PAGE",
          payload: {
            user: null,
            loginPage: true,
          },
        });
        dispatch({
          type: "SET_PRELOAD",
          payload: {
            preload: false,
          },
        });
        if (!pathname?.includes('/merchant/login')) {
          router.push("/merchant/login");
        }
      }
    } catch (error) {
      console.error("Failed to fetch user data", error);
      Toaster({
        type: "error",
        text: "error while login",
      });
      if (!pathname?.includes('/merchant/login')) {
        router.push("/merchant/login");
      }
    } finally {
      setLoader(false, 0);
      dispatch({
        type: "SET_PRELOAD",
        payload: {
          preload: false,
        },
      });
    }
  }, []);

  useEffect(() => {
    initial();
  }, [initial]);

  const login = useCallback(async (data) => {
    try {
      setLoader(true, 0);
      const response = await fetch(API_ROUTE("/api/auth/login"), {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const responsedata = await response.json();
      if (responsedata.status == "success" && responsedata?.data?.Access == "Merchant") {
        dispatch({
          type: "LOGIN_LOGIN_PAGE",
          payload: {
            user: responsedata.data,
            loginPage: false,
          },
        });
        Toaster({
          type: "success",
          text: "Login Successfully",
        });
        dispatch({
          type: "SET_PRELOAD",
          payload: {
            preload: false,
          },
        });
      } else if (responsedata.status == "success" && responsedata?.data?.Access !== "Merchant") {
        Toaster({
          type: "error",
          text: "Permission is Unautherized",
        });
      } else {
        Toaster({
          type: "error",
          text: responsedata.message,
        });
        console.error("Login failed:");
        return false;
      }
    } catch (error) {
      console.error("Failed to fetch user data", error);
    } finally {
      setLoader(false, 0);
    }
  }, []);

  const logout = useCallback(async (message, redirection) => {
    try {
      dispatch({
        type: "LOGOUT",
      });
      deleteCookie("token");
      Toaster({
        type: "success",
        text: { message } || "Logged out Successfully",
      });
      { redirection && router.push(redirection) }
    } catch (error) {
      console.error("Failed to fetch user data", error);
    }
  }, []);

  const setLoader = useCallback(async (val, Time) => {
    try {
      if (val) {
        dispatch({
          type: "SET_LOADER",
          payload: { loader: true },
        });
      } else {
        setTimeout(() => {
          dispatch({
            type: "SET_LOADER",
            payload: { loader: false },
          });
        }, Time || 2000);
      }
    } catch (error) {
      console.error("Failed to fetch user data", error);
    }
  }, []);

  const routeTo = useCallback(async (navigateTo) => {
    setLoader(true);
    router.push(`${navigateTo}`);
    setLoader(false);
  }, []);

  const isAuthenticated = state.user ? true : false;

  const memoizedValue = useMemo(
    () => ({
      userdata: state.user,
      loginPage: state.loginPage,
      loader: state.loader,
      preload: state.preload,
      userPermissions: state.userPermissions,
      isAuthenticated,
      logout,
      login,
      dispatch,
      setLoader,
      routeTo
    }),
    [
      state.user,
      state.loginPage,
      state.loader,
      state.preload,
      state.userPermissions,
      isAuthenticated,
      logout,
      login,
      setLoader,
      routeTo
    ]
  );
  return <AuthContext.Provider value={memoizedValue}>{children}</AuthContext.Provider>;
}

export { AuthContext };
