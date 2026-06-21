'use client'
import { useEffect } from "react";
import { useAuthContext } from "@/shared/handlers/AuthProvider/useAuthContext";
import { useRouter } from "next/navigation";

export default function Login() {
    const { isAuthenticated } = useAuthContext();
    const router = useRouter();

    useEffect(() => {
      if (isAuthenticated) {
        router.push('/merchant/products');
      }
    }, [isAuthenticated, router]);

    return null;
}
