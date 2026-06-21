"use client";
import * as Yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";
import styles from "./style.module.scss";
import Image from "next/image";
import { otpSend } from "@/app/api/routeServer";
import { API_ROUTE } from "@/shared/constants";
import Toaster from "@/shared/handlers/Custom/Toaster";
import Input from "@/shared/handlers/Custom/Input";
import FormProvider from "@/shared/handlers/Custom/FormProvider";

export default function Register({ setPage, setPageBox, setPhoneValue }) {
  const phoneSchema = Yup.string()
    .typeError("Phone number must be a string")
    .matches(/^[0-9]{10}$/, "Phone number must be 10 digits")
    .required("Phone number is required");

  // ✅ Validation schema
  const SignUpDetailsSchema = Yup.object().shape({
    email: Yup.string().email("Invalid email").required("Email is required"),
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

  const defaultValues = { email: "", phone: "", password: "" };

  const registerMethod = useForm({
    resolver: yupResolver(SignUpDetailsSchema),
    defaultValues,
  });

  const { handleSubmit, watch, reset, setError } = registerMethod;

  const phoneValue = watch("phone");

  // ✅ Send OTP
  const goToOTP = async () => {
    try {
      await phoneSchema.validate(phoneValue);
      const response = await otpSend(phoneValue);
      if (response.status === "success") {
        setPhoneValue("phone", phoneValue);
        Toaster({ type: "success", text: "Otp sent to your Registered Email!" });
        setPageBox({ left: false, right: true });
        reset(defaultValues);
      } else {
        Toaster({ type: "error", text: response.message });
      }
    } catch (error) {
      setError("phone", {
        message: error.message || "Enter valid phone number",
      });
    }
  };

  // ✅ Handle submit
  const onSubmit = async (data) => {
    try {
      const response = await fetch(API_ROUTE("/api/auth/signup"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const responsedata = await response.json();

      if (responsedata.status === "success") {
        Toaster({ type: "success", text: "User created successfully" });
        setPage({ login: true, register: false, verification: false });

      } else {
        Toaster({ type: "error", text: `${responsedata.message}` });
      }
    } catch (err) {
      Toaster({ type: "error", text: `${err.message}` });
      console.error(err);
    }
  };

  return (
    <div className={styles.registerWrapper}>
      {/* Logo */}
      <div className={styles.logoBox}>
        <Image src="/assets/logos/logo.png" alt="Logo" width={100} height={100} />
      </div>

      {/* Heading */}
      <h2 className={styles.title}>Sign up</h2>

      {/* Form */}
      <FormProvider methods={registerMethod} onSubmit={handleSubmit(onSubmit)}>

        <Input
          name="email"
          type="email"
          placeholder="example@gmail.com"
        />

        <Input
          name="phone"
          type="tel"
          placeholder="123-456-7890"
          className={styles.input}
        />

        <Input
          name="password"
          type="password"
          placeholder="@#*%"
          className={styles.input}
        />

        <div className={styles.options}>
          <label>
            <input type="checkbox" /> Remember me
          </label>
          <span className={styles.link} onClick={goToOTP}>
            Forgot Password?
          </span>
        </div>

        <button type="submit" className={styles.primaryBtn}>
          Sign up
        </button>
      </FormProvider>

      {/* Divider */}
      <div className={styles.divider}>OR</div>

      {/* Google Button */}
      <button className={styles.googleBtn}>
        <Image src="/assets/logos/Logo-google.png" alt="Google Logo" width={20} height={20} />
        Continue with Google
      </button>

      {/* Switch to Login */}
      <p className={styles.switchText}>
        Already have an account?{" "}
        <span className={styles.link} onClick={() => setPage({ login: true, register: false })}>
          Sign in
        </span>
      </p>
    </div>
  );
}
