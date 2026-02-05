'use client'
import { useAuthContext } from "@/shared/handlers/AuthProvider/useAuthContext";
import { redirect } from "next/navigation";

export default function Login() {
    const { isAuthenticated } = useAuthContext()
    if (isAuthenticated) {
        redirect("/merchant/products")
    }
}
