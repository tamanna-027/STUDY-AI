"use client";

import { useState } from "react";

import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    username: "",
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

    if (!formData.username || !formData.email || !formData.password) {
      setError("Please fill in all fields.");
      return;
    }

    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    console.log("Registration data:", formData);

    setSuccess("Account information is ready to be submitted.");
  }

  return (
  <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#C4E2F5] px-4">

    {/* Floating study icons */}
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

      <div className="absolute bottom-[28%] left-[24%] text-2xl opacity-40">
        ✨
      </div>

      <div className="absolute bottom-[30%] right-[24%] text-2xl opacity-40">
        📚
      </div>

    </div>

    {/* Register card */}
    <div className="relative z-10 w-full max-w-md">

      {/* Colorful outer border */}
      <div className="absolute -inset-1 rounded-[28px] bg-gradient-to-r from-[#2C5EAD] via-[#1591DC] to-[#4BB8FA]" />

      <div className="relative rounded-[26px] border-2 border-[#2C5EAD] bg-white p-8 shadow-[8px_8px_0px_#4BB8FA]">

        {/* Heading */}
        <div className="mb-8">

          <h1 className="text-3xl font-bold tracking-tight text-[#2C5EAD]">
            Create your account
          </h1>

          <p className="mt-2 text-gray-500">
            Your smarter learning journey starts here.
          </p>

        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">

          <Input
            label="Username"
            name="username"
            type="text"
            placeholder="Enter your username"
            value={formData.username}
            onChange={handleChange}
            required
          />

          <Input
            label="Email"
            name="email"
            type="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <Input
            label="Password"
            name="password"
            type="password"
            placeholder="Enter your password"
            value={formData.password}
            onChange={handleChange}
            required
          />

          {error && (
            <div className="rounded-xl border-2 border-[#2C5EAD] bg-[#C4E2F5] px-4 py-3 text-sm font-medium text-[#2C5EAD]">
              {error}
            </div>
          )}

          {success && (
            <div className="rounded-xl border-2 border-[#1591DC] bg-[#C4E2F5] px-4 py-3 text-sm font-medium text-[#2C5EAD]">
              {success}
            </div>
          )}

          <Button type="submit">
            Create Account
          </Button>

        </form>

        {/* Footer */}
        <p className="mt-7 text-center text-sm text-gray-500">
          Already have an account?{" "}
          <span className="cursor-pointer font-semibold text-[#2C5EAD] hover:text-[#1591DC]">
            Sign in
          </span>
        </p>

      </div>
    </div>

  </main>
);
}