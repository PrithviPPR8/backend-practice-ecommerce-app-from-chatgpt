"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { Mail, Lock } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    setLoading(true);
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();
    setLoading(false);

    if (res.ok) {
      login(data.user, data.token);
      router.push("/");
    } else {
      alert(data.message || "Login failed");
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-blue-100 via-indigo-100 to-purple-100">
      <div className="w-full max-w-md p-8 space-y-6 bg-white/40 backdrop-blur-md shadow-xl rounded-2xl border border-white/30">
        <h1 className="text-3xl font-extrabold text-center text-gray-800">Welcome Back</h1>
        <p className="text-center text-gray-600">Log in to access your account</p>

        <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-lg shadow-sm border focus-within:ring-2 focus-within:ring-indigo-400 transition">
          <Mail className="w-5 h-5 text-gray-400" />
          <input
            className="w-full bg-transparent focus:outline-none"
            placeholder="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-lg shadow-sm border focus-within:ring-2 focus-within:ring-indigo-400 transition">
          <Lock className="w-5 h-5 text-gray-400" />
          <input
            className="w-full bg-transparent focus:outline-none"
            placeholder="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button
          onClick={handleLogin}
          disabled={loading}
          className={`w-full py-2 rounded-lg text-white font-semibold transition ${
            loading
              ? "bg-indigo-400 cursor-not-allowed"
              : "bg-gradient-to-r from-indigo-500 to-purple-500 hover:shadow-lg hover:shadow-indigo-300/50"
          }`}
        >
          {loading ? "Logging in..." : "Login"}
        </button>

        <p className="text-center text-sm text-gray-700">
          Don’t have an account?{" "}
          <Link href="/auth/register" className="text-indigo-600 hover:underline font-medium">
            Register
          </Link>
        </p>
      </div>
    </div>
  );
}
