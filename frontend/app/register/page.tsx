
"use client";

import { useState } from "react";
import Link from "next/link";

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [showPassword, setShowPassword] = useState(false);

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
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#EAF5F5] px-4 py-8 sm:px-6">

      {/* BACKGROUND DECORATION - SAME AS LOGIN */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-28 -top-28 h-80 w-80 rounded-full bg-[#BCE6E5]/50 blur-3xl" />
        <div className="absolute -bottom-32 -right-20 h-96 w-96 rounded-full bg-[#CDEBED]/70 blur-3xl" />

        <span className="absolute left-[12%] top-[16%] text-3xl text-[#70C5C7]/50">
          ✦
        </span>
        <span className="absolute right-[13%] top-[19%] text-2xl text-[#70C5C7]/50">
          ✧
        </span>
        <span className="absolute bottom-[17%] left-[18%] text-2xl text-[#70C5C7]/50">
          ✨
        </span>
        <span className="absolute bottom-[20%] right-[16%] text-3xl text-[#70C5C7]/50">
          ✦
        </span>
      </div>

      {/* MAIN REGISTER CARD */}
      <div className="relative z-10 grid w-full max-w-[1000px] overflow-hidden rounded-[30px] border border-white bg-white shadow-[0_20px_65px_rgba(44,94,110,0.13)] lg:grid-cols-2">

        {/* LEFT BRANDING PANEL - EXACT SAME AS LOGIN */}
        <section className="relative flex min-h-[300px] flex-col justify-between overflow-hidden bg-gradient-to-br from-[#70C5C7] via-[#5EB9BE] to-[#39999D] p-8 text-white sm:p-10 lg:min-h-[650px] lg:p-12">

          {/* Decorative circles */}
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full border border-white/15" />
          <div className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full border border-white/15" />
          <div className="pointer-events-none absolute -bottom-28 -left-20 h-72 w-72 rounded-full bg-white/10" />

          {/* Logo */}
          <div className="relative z-10 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/20 shadow-sm backdrop-blur-sm">
              <svg
                viewBox="0 0 100 105"
                className="h-9 w-9"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M50 3L55 15L67 20L55 25L50 37L45 25L33 20L45 15Z"
                  fill="white"
                />
                <path
                  d="M75 12L78 18L84 21L78 24L75 30L72 24L66 21L72 18Z"
                  fill="white"
                />
                <path
                  d="M13 43C25 38 39 40 50 49V88C39 78 25 76 13 81V43Z"
                  stroke="white"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M87 43C75 38 61 40 50 49V88C61 78 75 76 87 81V43Z"
                  stroke="white"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M50 49V88"
                  stroke="white"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            <span className="text-xl font-bold tracking-tight">
              Study AI
            </span>
          </div>

          {/* Welcome text */}
          <div className="relative z-10 mt-10 max-w-[390px] lg:mt-0">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/75">
              Your personal learning companion
            </p>

            <h1 className="mt-5 text-4xl font-bold leading-[1.15] tracking-tight sm:text-5xl">
              Learn smarter.
              <br />
              Grow faster.
            </h1>

            <p className="mt-5 max-w-[340px] text-sm leading-7 text-white/85 sm:text-base">
              Turn your lectures into notes, understand difficult
              concepts, and make every study session count.
            </p>
          </div>

          {/* Study illustration - EXACT SAME AS LOGIN */}
          <div className="relative z-10 mt-8 flex items-center justify-center lg:mt-0">
            <div className="relative flex h-[170px] w-full max-w-[310px] items-center justify-center sm:h-[210px]">
              <div className="absolute h-40 w-40 rounded-full bg-white/15 blur-2xl sm:h-52 sm:w-52" />

              <svg
                viewBox="0 0 320 220"
                className="relative w-full max-w-[290px]"
                fill="none"
                aria-label="Open book with study sparkles"
                role="img"
              >
                {/* Book pages */}
                <path
                  d="M42 91C78 76 116 82 160 108V183C116 157 78 151 42 166V91Z"
                  fill="#FFFFFF"
                  fillOpacity="0.96"
                />
                <path
                  d="M278 91C242 76 204 82 160 108V183C204 157 242 151 278 166V91Z"
                  fill="#E7F7F5"
                />
                <path
                  d="M160 108V183"
                  stroke="#39999D"
                  strokeOpacity="0.5"
                  strokeWidth="3"
                />

                {/* Book lines */}
                <path
                  d="M66 112C91 104 118 109 139 120M66 132C91 124 118 129 139 140"
                  stroke="#9ACFD0"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
                <path
                  d="M254 112C229 104 202 109 181 120M254 132C229 124 202 129 181 140"
                  stroke="#9ACFD0"
                  strokeWidth="4"
                  strokeLinecap="round"
                />

                {/* Book cover */}
                <path
                  d="M35 89C79 72 120 81 160 105C200 81 241 72 285 89V177C240 160 200 168 160 193C120 168 80 160 35 177V89Z"
                  stroke="white"
                  strokeWidth="5"
                  strokeLinejoin="round"
                />

                {/* Stars */}
                <path
                  d="M160 17L168 37L188 45L168 53L160 73L152 53L132 45L152 37L160 17Z"
                  fill="#FFF3C4"
                />
                <path
                  d="M82 36L87 48L99 53L87 58L82 70L77 58L65 53L77 48L82 36Z"
                  fill="white"
                />
                <path
                  d="M244 43L249 55L261 60L249 65L244 77L239 65L227 60L239 55L244 43Z"
                  fill="#FFF3C4"
                />
                <circle cx="112" cy="24" r="4" fill="white" />
                <circle cx="213" cy="25" r="4" fill="white" />
              </svg>
            </div>
          </div>

          <p className="relative z-10 mt-5 text-xs font-medium text-white/70">
            Your journey to smarter learning starts here.
          </p>
        </section>

        {/* RIGHT REGISTER PANEL */}
        <section className="flex flex-col justify-center bg-white px-7 py-10 sm:px-12 lg:px-14">

          <div className="mx-auto w-full max-w-[390px]">

            {/* Form heading */}
            <div className="mb-8">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E6F4F4] text-xl text-[#39999D]">
                ✦
              </div>

              <h2 className="text-3xl font-bold tracking-tight text-[#203653]">
                Create your account
              </h2>

              <p className="mt-2 text-sm leading-6 text-[#8195A6]">
                Join Study AI and make every study session count.
              </p>
            </div>

            {/* REGISTER FORM */}
            <form onSubmit={handleSubmit} className="space-y-5">

              {/* Username */}
              <div>
                <label
                  htmlFor="username"
                  className="mb-2 block text-sm font-semibold text-[#36536A]"
                >
                  Username
                </label>

                <div className="flex items-center rounded-xl border border-[#E5ECEE] bg-[#FAFCFC] px-4 transition-all focus-within:border-[#70C5C7] focus-within:ring-4 focus-within:ring-[#70C5C7]/10">
                  <svg
                    width="19"
                    height="19"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#91A2AE"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="8" r="4" />
                    <path d="M5 21C5 16.5 8 14 12 14C16 14 19 16.5 19 21" />
                  </svg>

                  <input
                    id="username"
                    name="username"
                    type="text"
                    placeholder="Enter your username"
                    value={formData.username}
                    onChange={handleChange}
                    autoComplete="username"
                    required
                    className="h-[50px] min-w-0 flex-1 bg-transparent px-3 text-sm text-[#36536A] outline-none placeholder:text-[#A4B3BB]"
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-semibold text-[#36536A]"
                >
                  Email address
                </label>

                <div className="flex items-center rounded-xl border border-[#E5ECEE] bg-[#FAFCFC] px-4 transition-all focus-within:border-[#70C5C7] focus-within:ring-4 focus-within:ring-[#70C5C7]/10">
                  <svg
                    width="19"
                    height="19"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#91A2AE"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <path d="m3 7 9 6 9-6" />
                  </svg>

                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    autoComplete="email"
                    required
                    className="h-[50px] min-w-0 flex-1 bg-transparent px-3 text-sm text-[#36536A] outline-none placeholder:text-[#A4B3BB]"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label
                  htmlFor="password"
                  className="mb-2 block text-sm font-semibold text-[#36536A]"
                >
                  Password
                </label>

                <div className="flex items-center rounded-xl border border-[#E5ECEE] bg-[#FAFCFC] px-4 transition-all focus-within:border-[#70C5C7] focus-within:ring-4 focus-within:ring-[#70C5C7]/10">
                  <svg
                    width="19"
                    height="19"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#91A2AE"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect x="4" y="10" width="16" height="11" rx="2" />
                    <path d="M8 10V7a4 4 0 0 1 8 0v3" />
                  </svg>

                  <input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Create a password"
                    value={formData.password}
                    onChange={handleChange}
                    autoComplete="new-password"
                    required
                    className="h-[50px] min-w-0 flex-1 bg-transparent px-3 text-sm text-[#36536A] outline-none placeholder:text-[#A4B3BB]"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="ml-2 text-xs font-semibold text-[#70AEB0] transition hover:text-[#398F99]"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>

                <p className="mt-2 text-xs text-[#91A2AE]">
                  Use at least 6 characters.
                </p>
              </div>

              {/* Error */}
              {error && (
                <div
                  role="alert"
                  className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm leading-5 text-red-600"
                >
                  {error}
                </div>
              )}

              {/* Success */}
              {success && (
                <div
                  role="status"
                  className="rounded-xl border border-[#BCE3D8] bg-[#EFFAF5] px-4 py-3 text-sm text-[#398F79]"
                >
                  {success}
                </div>
              )}

              {/* Submit */}
              <button
                type="submit"
                className="group flex w-full items-center justify-center gap-3 rounded-xl bg-[#39999D] py-3.5 text-sm font-bold text-white shadow-[0_5px_13px_rgba(57,153,157,0.20)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#31898B] hover:shadow-[0_9px_20px_rgba(57,153,157,0.25)] active:translate-y-0"
              >
                Create Account
                <span className="transition-transform group-hover:translate-x-1">
                  →
                </span>
              </button>
            </form>

            {/* Login link */}
            <div className="mt-8 border-t border-[#EDF1F2] pt-6 text-center">
              <p className="text-sm text-[#8195A6]">
                Already have an account?{" "}
                <Link
                  href="/login"
                  className="font-bold text-[#39999D] transition hover:text-[#286F78]"
                >
                  Sign in
                </Link>
              </p>
            </div>

            <p className="mt-8 text-center text-[11px] text-[#A4B3BB]">
              Made for curious minds. Powered by Study AI.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
