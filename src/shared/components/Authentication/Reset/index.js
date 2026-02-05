"use client";

import * as Yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";
import Image from "next/image";
import { forgotPassword } from "@/app/api/routeServer";
import CryptoJS from "crypto-js";
import Toaster from "@/shared/handlers/Custom/Toaster";
import Input from "@/shared/handlers/Custom/Input";
import { Button } from "../../Reusable/button";
import FormProvider from "@/shared/handlers/Custom/FormProvider";
import styles from './style.module.scss'

export default function ResetPassword({
  setPage,
  setPageBox,
  setPageRight,
  phoneValue,
  setPasswordValue
}) {

  const PasswordSchema = Yup.object().shape({
    password: Yup.string()
      .matches(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#_])[A-Za-z\d@$!%*?&#_.]{6,16}$/,
        "Password must contain uppercase, lowercase, number, special character, and be 6–16 characters long"
      )
      .required("Password is required"),
    confirmPassword: Yup.string()
      .oneOf([Yup.ref("password"), null], "Passwords must match")
      .required("Confirm Password is required"),
  });

  const defaultValuesPassword = {
    password: "",
    confirmPassword: "",
  };

  const passwordMethods = useForm({
    resolver: yupResolver(PasswordSchema),
    defaultValues: defaultValuesPassword,
  });

  const { handleSubmit: handleSubmitPassword, reset, register, formState } =
    passwordMethods;
  const { errors } = formState;

  const onSubmitPassword = handleSubmitPassword(async (data) => {
    try {
      if (forgotPassword) {
        const encryptedPassword = CryptoJS.AES.encrypt(
          data.password,
          process.env.NEXT_PUBLIC_COOKIE_STRING
        ).toString();

        const response = await forgotPassword(
          phoneValue,
          encryptedPassword
        );

        if (response.status === "success") {
          Toaster({ type: "success", text: "Password Updated Successfully!" });
          setPasswordValue("password", data.password);
          setPageBox({ left: true, right: false });
          setTimeout(() => {
            setPage({ login: true, register: false })
            setPageRight({ verification: true, resetPassword: false });
            reset(defaultValuesPassword);
          }, 1000);
        } else {
          Toaster({ type: "error", text: response.message });
        }
      }
    } catch (error) {
      console.error(error);
    }
  });

  return (
    <div className={styles.resetWrapper}>
      {/* Logo */}
      <div className={styles.logoBox}>
        <Image
          src="/assets/logos/logo.png"
          alt="Logo"
          width={100}
          height={100}
          className="object-contain"
        />
      </div>

      {/* Title */}
      <h1 className={styles.title}>Reset Password</h1>

      {/* Form */}
      <FormProvider methods={passwordMethods} onSubmit={onSubmitPassword}>
        <div className="space-y-4 w-full !mt-16">
          {/* Password */}
          <Input
            name="password"
            type="password"
            placeholder="New Password"
            className="w-full"
          />

          {/* Confirm Password */}
          <Input
            name="confirmPassword"
            type="password"
            placeholder="Confirm New Password"
            className="w-full"
          />

          {/* Submit */}
          <Button type="submit" className={styles.primaryBtn}>
            CONTINUE
          </Button>
        </div>
      </FormProvider>
    </div>
  );
}
