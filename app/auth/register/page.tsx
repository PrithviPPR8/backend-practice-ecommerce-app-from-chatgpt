"use client";

import { useRouter } from "next/navigation";
import AuthForm from "@/components/AuthForm";

export default function RegisterPage() {
  const router = useRouter();

  const handleRegister = async ({ email, password }: { email: string; password: string }) => {
    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();

    if (res.ok) {
      alert("Registration successful! Please login.");
      router.push("/auth/login");
    } else {
      alert(data.message || "Registration failed");
    }
  };

  return <AuthForm type="register" onSubmit={handleRegister} />;
}
