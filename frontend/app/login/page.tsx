"use client";

import { useState } from "react";

import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";

export default function LoginPage() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!formData.email || !formData.password) {
      setError("Please enter your email and password.");
      return;
    }

    console.log("Login data:", formData);

    setSuccess("Login information is ready to be submitted.");
  }

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#C4E2F5] px-4">

      {/* Floating background icons */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">

        <div className="absolute left-[8%] top-[12%] rotate-[-15deg] text-5xl opacity-60">
          📚
        </div>

        <div className="absolute left-[42%] top-[7%] rotate-[12deg] text-3xl opacity-50">
          ⭐
        </div>

        <div className="absolute right-[10%] top-[15%] rotate-[15deg] text-5xl opacity-60">
          ✏️
        </div>

        <div className="absolute left-[5%] top-[42%] rotate-[10deg] text-4xl opacity-50">
          🎓
        </div>

        <div className="absolute right-[7%] top-[40%] rotate-[-12deg] text-4xl opacity-60">
          ▶️
        </div>

        <div className="absolute bottom-[15%] left-[10%] rotate-[12deg] text-5xl opacity-60">
          📖
        </div>

        <div className="absolute bottom-[8%] left-[44%] rotate-[-10deg] text-3xl opacity-50">
          💡
        </div>

        <div className="absolute bottom-[13%] right-[10%] rotate-[15deg] text-5xl opacity-60">
          📓
        </div>

        <div className="absolute left-[22%] top-[25%] text-2xl opacity-40">
          ✨
        </div>

        <div className="absolute right-[22%] top-[25%] text-2xl opacity-40">
          ⭐
        </div>

      </div>

      {/* Login card */}
      <div className="relative z-10 w-full max-w-md">

        {/* Gradient border */}
        <div className="absolute -inset-1 rounded-[28px] bg-gradient-to-r from-[#2C5EAD] via-[#1591DC] to-[#4BB8FA]" />

        <div className="relative rounded-[26px] border-2 border-[#2C5EAD] bg-white p-8 shadow-[8px_8px_0px_#4BB8FA]">

          {/* Header */}
          <div className="mb-8">

            <h1 className="text-3xl font-bold tracking-tight text-[#2C5EAD]">
              Welcome back
            </h1>

            <p className="mt-2 text-gray-500">
              Continue your smarter learning journey.
            </p>

          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">

            <Input
              label="Email"
              name="email"
              type="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <div>
              <Input
                label="Password"
                name="password"
                type="password"
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleChange}
                required
              />

              <div className="mt-2 text-right">
                <button
                  type="button"
                  className="text-sm font-semibold text-[#2C5EAD] transition hover:text-[#1591DC]"
                >
                  Forgot password?
                </button>
              </div>
            </div>

            {/* Error */}
            {error && (
              <div className="rounded-xl border-2 border-[#2C5EAD] bg-[#C4E2F5] px-4 py-3 text-sm font-medium text-[#2C5EAD]">
                {error}
              </div>
            )}

            {/* Success */}
            {success && (
              <div className="rounded-xl border-2 border-[#1591DC] bg-[#C4E2F5] px-4 py-3 text-sm font-medium text-[#2C5EAD]">
                {success}
              </div>
            )}

            <Button type="submit">
              Sign In
            </Button>

          </form>

          {/* Register link */}
          <p className="mt-7 text-center text-sm text-gray-500">
            Don't have an account?{" "}
            <span className="cursor-pointer font-semibold text-[#2C5EAD] hover:text-[#1591DC]">
              Create account
            </span>
          </p>

        </div>
      </div>

    </main>
  );
}