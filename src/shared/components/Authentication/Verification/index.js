"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Image from "next/image";
import { otpSend, otpVerify } from "@/app/api/routeServer";
import Toaster from "@/shared/handlers/Custom/Toaster";
import { Button } from "../../Reusable/button";
import styles from './style.module.scss'
export default function Verification({
  setPage,
  setPageRight,
  phoneValue,
}) {
  const [timer, setTimer] = useState(60);
  const [isTimerActive, setIsTimerActive] = useState(true);
  const [error, setError] = useState("");
  const [otp, setOtp] = useState(new Array(6).fill(""));
  const [debounceOtp, setDebounceOtp] = useState(true);
  const inputRefs = [];

  const router = useRouter();

  const handleSubmit = async (event) => {
    event.preventDefault();
    const otpString = otp.join("");
    if (otpString.length === 6) {
      setError("");
      const response = await otpVerify(phoneValue, otpString);
      if (response.status === "success") {
        Toaster({ type: "success", text: "OTP verified successfully" });
        setPageRight({ verification: false, resetPassword: true });
        setTimeout(() => setOtp(new Array(6).fill("")), 1000);
      } else {
        Toaster({ type: "error", text: response.message });
      }
    } else {
      setError("Fill all the fields");
    }
  };

  const resendOtp = async () => {
    try {
      if(!isTimerActive && debounceOtp){
        setDebounceOtp(false)
      const response = await otpSend(phoneValue);
      if (response.status === "success") {
        setTimer(60);
        setIsTimerActive(true);
        Toaster({ type: "info", text: "Resending OTP..." });
      } else {
        Toaster({ type: "error", text: response.message });
      }
      setDebounceOtp(true)
    }
    } catch (error) {
      setDebounceOtp(true)
      console.log('Error: ', error.message)
      Toaster({ type: "error", text: error.message });
    }
  }

  const handleChange = (index, value) => {
    setError("");
    if (/^\d?$/.test(value)) {
      const newOtp = [...otp];
      newOtp[index] = value;
      setOtp(newOtp);

      if (value && index < 5) {
        const nextField = inputRefs[index + 1];
        if (nextField) nextField.focus();
      }
    }
  };

  useEffect(() => {
    if (isTimerActive) {
      const interval = setInterval(() => {
        setTimer((prev) => {
          if (prev <= 1) {
            clearInterval(interval);
            setIsTimerActive(false);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [isTimerActive]);

  return (
    <div className={styles.verificationWrapper}>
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
      <h1 className={styles.title}>Verification Code</h1>

      {/* OTP Form */}
      <form onSubmit={handleSubmit} className="w-full !mt-20">
        <div className="flex justify-between mb-3 !mx-3">
          {otp.map((digit, index) => (
            <OTPInputField
              key={index}
              value={digit}
              index={index}
              onChange={handleChange}
              refs={inputRefs}
            />
          ))}
        </div>

        {error && <p className="text-red-500 text-center text-sm">{error}</p>}

        {/* Resend Link */}
        <div className="text-center !mt-6">
          <button
            type="button"
            className="text-sm text-blue-600 hover:underline"
            disabled={isTimerActive}
            onClick={() => {
              resendOtp()
            }}
          >
            {isTimerActive
              ? `Resend in ${timer}s`
              : "Didn’t receive code? Resend"}
          </button>
        </div>

        {/* Submit Button */}
        <Button
          type="submit"
          className={styles.primaryBtn}
        >
          Submit OTP
        </Button>
      </form>
    </div>
  );
}

const OTPInputField = ({ value, index, onChange, refs }) => {
  return (
    <input
      type="text"
      maxLength={1}
      placeholder="0"
      value={value}
      onChange={(e) => onChange(index, e.target.value)}
      onKeyDown={(e) => {
        if (e.key === "Backspace" && value === "") {
          const prevField = refs[index - 1];
          if (prevField) prevField.focus();
        }
      }}
      ref={(input) => {
        refs[index] = input;
      }}
      className="w-10 h-10 text-center text-lg font-medium border-2 border-[#162D3A] rounded-sm"
    />
  );
};
