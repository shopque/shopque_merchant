'use client'
import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import styles from "./style.module.scss";
import Image from "next/image";
import { otpSend } from "@/app/api/routeServer";
import Register from "../Register";
import Verification from "../Verification";
import ResetPassword from "../Reset";
import Toaster from "@/shared/handlers/Custom/Toaster";
import Input from "@/shared/handlers/Custom/Input";
import FormProvider from "@/shared/handlers/Custom/FormProvider";
import { useAuthContext } from "@/shared/handlers/AuthProvider/useAuthContext";

export default function Login() {
  const { isAuthenticated, dispatch, login } = useAuthContext()
  const [page, setPage] = useState({ login: true, register: false });
  const [pageRight, setPageRight] = useState({ verification: true, resetPassword: false });
  const [pageBox, setPageBox] = useState({ left: true, right: false });
  const [imageSrc, setImageSrc] = useState("/assets/Images/login-right.png");

  const handleLogin = async () => {
    dispatch({
      type: "SHOW_LOGIN_PAGE",
      payload: {
        loginPage: false,
      },
    });
    const timeoutId = setTimeout(() => {
      if (!isAuthenticated) {
        dispatch({
          type: "SHOW_LOGIN_PAGE",
          payload: {
            loginPage: true,
          },
        });
      }
    }, 300000);
    setPageBox({ left: true, right: false })
    setPageRight({ verification: true, resetPassword: false })
    return () => clearTimeout(timeoutId);
  };

  const phoneSchema = Yup.string()
    .typeError("Phone number must be a string")
    .matches(/^[0-9]{10}$/, "Phone number must be 10 digits")
    .required("Phone number is required");

  // Yup schema
  const LoginDetailsSchema = Yup.object().shape({
    phone: Yup.string()
      .required("Phone number is required")
      .matches(/^[0-9]{10}$/, "Phone number must be 10 digits"),
    password: Yup.string()
      .required("Password is required")
      .matches(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#_])[A-Za-z\d@$!%*?&#_.]{6,16}$/,
        "Password must contain uppercase, lowercase, number, special character, and be 6–16 characters long"
      )
  });

  const loginMethod = useForm({
    resolver: yupResolver(LoginDetailsSchema),
    defaultValues: { phone: "", password: "" },
  });

  const { handleSubmit, reset, watch, setError, setValue } = loginMethod;

  const phoneValue = watch("phone");

  const goToOTP = async () => {
    try {
      await phoneSchema.validate(phoneValue);
      const response = await otpSend(phoneValue);
      if (response.status === "success") {
        setPageBox({ left: false, right: true });
        setPageRight({ verification: true, resetPassword: false });
        Toaster({ type: "success", text: "Otp sent to your Registered Email!" });
        // setImageSrc("/assets/Images/verification-right.png");
      } else {
        Toaster({ type: "error", text: response.message });
      }
    } catch (error) {
      setError("phone", {
        message: error.message || "Enter valid phone number",
      });
    }
  };

  const onSubmit = async (data) => {
    try {
      const response = await login(data);
      if (response) handleLogin();
    } catch (err) {
      console.error(err);
    }
  };
  return (
    <div className={`${styles.wrapper}`}>
      <div className={styles.container}>
        <div className={styles.formConatiner}>
          {/* LEFT PANEL */}
          <div className={`${styles.leftPanel} ${pageBox.left ? styles.active : ""}`}>
            {/* LOGIN FORM */}
            <div className={`${styles.formBox} ${page.login ? styles.active : ""}`}>
              <div className={styles.loginWrapper}>
                <div className={styles.logoBox}>
                  <Image src="/assets/logos/logo.png" alt="Logo" width={100} height={100} />
                </div>
                <h2 className={styles.title}>Sign in</h2>
                <FormProvider methods={loginMethod} onSubmit={handleSubmit(onSubmit)}>
                  <Input name="phone" type="tel" placeholder="Mobile Number" />
                  <Input name="password" type="password" placeholder="Password" />

                  <div className={styles.options}>
                    <label>
                      <input type="checkbox" /> Remember me
                    </label>
                    <span className={styles.link} onClick={goToOTP}>
                      Forgot Password?
                    </span>
                  </div>

                  <button type="submit" className={styles.primaryBtn}>
                    Sign in
                  </button>
                </FormProvider>

                <div className={styles.divider}>OR</div>

                <button className={styles.googleBtn}>
                  <Image src="/assets/logos/Logo-google.png" alt="Google" width={20} height={20} />
                  Continue with Google
                </button>

                <p className={styles.switchText}>
                  Don’t have an account?{" "}
                  <span className={styles.link} onClick={() => setPage({ login: false, register: true })}>
                    Sign up
                  </span>
                </p>
              </div>
            </div>

            {/* REGISTER FORM */}
            <div className={`${styles.formBox} ${page.register ? styles.active : ""}`}>
              <Register setPage={setPage} setPageBox={setPageBox} setPhoneValue={setValue} />
            </div>
          </div>

          {/* RIGHT PANEL */}
          <div className={`${styles.rightPanel} ${pageBox.right ? styles.active : ""}`}>
            <div className={`${styles.formBox} ${pageRight.verification ? styles.active : ""}`}>
              <Verification setPageRight={setPageRight} phoneValue={phoneValue} />
            </div>
            <div className={`${styles.formBox} ${pageRight.resetPassword ? styles.active : ""}`}>
              <ResetPassword setPage={setPage} setPageBox={setPageBox} setPageRight={setPageRight} phoneValue={phoneValue} setPasswordValue={setValue} />
            </div>
          </div>
        </div>

        {/* IMAGE PANEL */}
        <div className={styles.imagePanel}>
          <img src={imageSrc} alt="Illustration" />
        </div>
        <button className={styles.closeBtn} onClick={handleLogin}>✕</button>
      </div>
    </div>
  );
}
