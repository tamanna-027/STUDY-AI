"use client";
import { useState } from "react";

export default function DashboardPage() {
  const [sidebarActive, setSidebarActive] = useState(false);
  return (
    <main className="min-h-screen bg-[#C4E2F5]">

      <div className="flex min-h-screen">

{/* ================= SIDEBAR ================= */}

<aside
  onMouseEnter={() => setSidebarActive(true)}
  onMouseLeave={() => setSidebarActive(false)}
  className={`
    hidden w-72 flex-col
    bg-[#2C5EAD]
    p-5
    text-white
    md:flex
    transition-transform
    duration-300
    ease-out
    ${
      sidebarActive
        ? "translate-x-1 shadow-[8px_0px_25px_rgba(44,94,173,0.25)]"
        : "translate-x-0"
    }
  `}
>

  {/* App Header */}
  <div className="mb-10 flex items-center gap-4 px-2">

  {/* Study AI Logo */}
  <div
    className="
      flex h-14 w-14 shrink-0
      items-center justify-center
      rounded-2xl
      border-2 border-[#C4E2F5]
      bg-white
      shadow-[4px_4px_0px_#4BB8FA]
    "
  >
    <svg
      width="30"
      height="30"
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Book */}
      <path
        d="M6 7.5C6 6.67 6.67 6 7.5 6H14C16.21 6 18 7.79 18 10V26C18 23.79 16.21 22 14 22H7.5C6.67 22 6 21.33 6 20.5V7.5Z"
        fill="#C4E2F5"
        stroke="#2C5EAD"
        strokeWidth="2"
      />

      <path
        d="M26 7.5C26 6.67 25.33 6 24.5 6H18C15.79 6 14 7.79 14 10V26C14 23.79 15.79 22 18 22H24.5C25.33 22 26 21.33 26 20.5V7.5Z"
        fill="#4BB8FA"
        stroke="#2C5EAD"
        strokeWidth="2"
      />

      {/* AI sparkle */}
      <path
        d="M24 2L24.8 4.2L27 5L24.8 5.8L24 8L23.2 5.8L21 5L23.2 4.2L24 2Z"
        fill="#1591DC"
      />
    </svg>
  </div>

  {/* Brand */}
  <div>
    <h1 className="text-2xl font-bold tracking-tight">
      Study AI
    </h1>

    <p className="mt-1 text-sm text-blue-100">
      Learn smarter
    </p>
  </div>

</div>

  {/* Main Navigation */}
  <nav className="space-y-4">

    {/* Dashboard */}
    <button
      className="
        group flex w-full items-center
        rounded-2xl
        border-2 border-[#C4E2F5]
        bg-white
        px-6 py-4
        text-left
        font-bold
        text-[#2C5EAD]
        shadow-[5px_5px_0px_#4BB8FA]
        transition-all duration-200
        hover:-translate-y-1
        hover:translate-x-1
        hover:shadow-[7px_7px_0px_#1591DC]
      "
    >
      Dashboard
    </button>

    {/* My Notes */}
    <button
      className="
        group flex w-full items-center
        rounded-2xl
        border-2 border-[#C4E2F5]
        bg-white
        px-6 py-4
        text-left
        font-bold
        text-[#2C5EAD]
        shadow-[5px_5px_0px_#4BB8FA]
        transition-all duration-200
        hover:-translate-y-1
        hover:translate-x-1
        hover:shadow-[7px_7px_0px_#1591DC]
      "
    >
      My Notes
    </button>

    {/* Documents */}
    <button
      className="
        group flex w-full items-center
        rounded-2xl
        border-2 border-[#C4E2F5]
        bg-white
        px-6 py-4
        text-left
        font-bold
        text-[#2C5EAD]
        shadow-[5px_5px_0px_#4BB8FA]
        transition-all duration-200
        hover:-translate-y-1
        hover:translate-x-1
        hover:shadow-[7px_7px_0px_#1591DC]
      "
    >
      Documents
    </button>

  </nav>

  {/* Bottom Navigation */}
  <div className="mt-auto space-y-4 pt-10">

    {/* Settings */}
    <button
      className="
        group flex w-full items-center
        rounded-2xl
        border-2 border-[#C4E2F5]
        bg-white
        px-6 py-4
        text-left
        font-bold
        text-[#2C5EAD]
        shadow-[5px_5px_0px_#4BB8FA]
        transition-all duration-200
        hover:-translate-y-1
        hover:translate-x-1
        hover:shadow-[7px_7px_0px_#1591DC]
      "
    >
      Settings
    </button>

    {/* Logout */}
    <button
      className="
        group flex w-full items-center
        rounded-2xl
        border-2 border-[#C4E2F5]
        bg-white
        px-6 py-4
        text-left
        font-bold
        text-[#2C5EAD]
        shadow-[5px_5px_0px_#4BB8FA]
        transition-all duration-200
        hover:-translate-y-1
        hover:translate-x-1
        hover:shadow-[7px_7px_0px_#1591DC]
      "
    >
      Logout
    </button>

  </div>

</aside>

        {/* ================= MAIN CONTENT ================= */}

        <section className="flex-1 overflow-y-auto">

          {/* Header */}
          <header className="flex items-center justify-between bg-white px-6 py-5 shadow-sm md:px-10">

            <div>
              <p className="text-sm font-medium text-[#1591DC]">
                Friday, August 21
              </p>

              <h2 className="mt-1 text-2xl font-bold text-[#2C5EAD]">
                Welcome back 
              </h2>
            </div>

            {/* Profile */}
            <div className="flex items-center gap-3">

              <div className="hidden text-right sm:block">
                <p className="text-sm font-semibold text-gray-800">
                  Tamanna
                </p>

                <p className="text-xs text-gray-500">
                  Student
                </p>
              </div>

              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#4BB8FA] font-bold text-[#2C5EAD]">
                T
              </div>

            </div>

          </header>

          {/* Dashboard body */}
          <div className="p-6 md:p-10">

            {/* ================= HERO ================= */}

            <div className="relative mb-8 overflow-hidden rounded-3xl bg-[#2C5EAD] p-8 text-white shadow-lg">

              {/* Decorative circles */}
              <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#1591DC] opacity-60" />

              <div className="absolute -bottom-20 right-24 h-40 w-40 rounded-full bg-[#4BB8FA] opacity-30" />

              <div className="relative z-10 max-w-2xl">

                <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-[#4BB8FA]">
                  Your learning space
                </p>

                <h3 className="text-3xl font-bold">
                  What would you like to learn today?
                </h3>

                <p className="mt-3 max-w-xl text-blue-100">
                  Ask Study AI questions, review your notes, or continue
                  learning from your documents.
                </p>

                <button className="mt-6 rounded-xl bg-[#4BB8FA] px-6 py-3 font-bold text-[#2C5EAD] shadow-[4px_4px_0px_#1591DC] transition hover:-translate-y-0.5 hover:bg-white">
                  Start Studying →
                </button>

              </div>

            </div>

            {/* ================= QUICK ACTIONS ================= */}

<div className="mb-8">

  <div className="mb-5">
    <h3 className="text-xl font-bold text-[#2C5EAD]">
      Start Learning
    </h3>

    <p className="mt-1 text-sm text-gray-500">
      Upload your study material or ask Study AI anything.
    </p>
  </div>

  <div className="space-y-5">

    {/* ================= UPLOAD DOCUMENT ================= */}

    <div className="group cursor-pointer rounded-2xl border-2 border-dashed border-[#66A3BF] bg-white p-6 transition-all hover:border-[#1591DC] hover:bg-[#C4E2F5]/30">

      <div className="flex items-center gap-5">

        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#C4E2F5] text-3xl">
          📄
        </div>

        <div className="flex-1">

          <h4 className="text-lg font-bold text-[#2C5EAD]">
            Upload your document
          </h4>

          <p className="mt-1 text-sm text-gray-500">
            Upload notes, PDFs, or study material and let Study AI
            help you understand them.
          </p>

        </div>

        <div className="hidden rounded-xl bg-[#2C5EAD] px-5 py-3 font-semibold text-white transition hover:bg-[#1591DC] sm:block">
          Upload →
        </div>

      </div>

    </div>

    {/* ================= ASK DOUBTS ================= */}

    <div className="rounded-2xl border-2 border-[#C4E2F5] bg-white p-6 shadow-sm">

      <div className="mb-4 flex items-center gap-4">

        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#C4E2F5] text-2xl">
          💬
        </div>

        <div>
          <h4 className="text-lg font-bold text-[#2C5EAD]">
            Ask your doubts
          </h4>

          <p className="text-sm text-gray-500">
            Ask Study AI anything you're stuck on.
          </p>
        </div>

      </div>

      {/* Chat input */}
      <div className="rounded-2xl border-2 border-[#C4E2F5] bg-[#F8FCFF] p-3 transition focus-within:border-[#1591DC] focus-within:ring-4 focus-within:ring-[#4BB8FA]/20">

        <textarea
          placeholder="What are you confused about?"
          rows={3}
          className="w-full resize-none bg-transparent px-2 py-1 text-sm text-gray-800 outline-none placeholder:text-gray-400"
        />

        <div className="mt-2 flex items-center justify-between border-t border-[#C4E2F5] pt-3">

          <span className="text-xs text-gray-400">
            Press Enter to ask Study AI
          </span>

          <button
            type="button"
            className="rounded-xl bg-[#2C5EAD] px-5 py-2.5 text-sm font-semibold text-white shadow-[3px_3px_0px_#4BB8FA] transition hover:bg-[#1591DC] hover:shadow-[4px_4px_0px_#2C5EAD]"
          >
            Ask AI →
          </button>

        </div>

      </div>

    </div>

  </div>

</div>
            {/* ================= STATISTICS ================= */}

            <div className="mb-8">

              <h3 className="mb-4 text-xl font-bold text-[#2C5EAD]">
                Your Progress
              </h3>

              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

                <div className="rounded-2xl border-2 border-[#C4E2F5] bg-white p-5">
                  <p className="text-sm text-gray-500">
                    Study Sessions
                  </p>

                  <p className="mt-2 text-3xl font-bold text-[#2C5EAD]">
                    24
                  </p>

                  <p className="mt-1 text-xs text-[#1591DC]">
                    +12% this week
                  </p>
                </div>

                <div className="rounded-2xl border-2 border-[#C4E2F5] bg-white p-5">
                  <p className="text-sm text-gray-500">
                    Questions Asked
                  </p>

                  <p className="mt-2 text-3xl font-bold text-[#2C5EAD]">
                    128
                  </p>

                  <p className="mt-1 text-xs text-[#1591DC]">
                    Keep going!
                  </p>
                </div>

                <div className="rounded-2xl border-2 border-[#C4E2F5] bg-white p-5">
                  <p className="text-sm text-gray-500">
                    Documents
                  </p>

                  <p className="mt-2 text-3xl font-bold text-[#2C5EAD]">
                    12
                  </p>

                  <p className="mt-1 text-xs text-gray-500">
                    Study materials
                  </p>
                </div>

                <div className="rounded-2xl border-2 border-[#C4E2F5] bg-white p-5">
                  <p className="text-sm text-gray-500">
                    Study Streak
                  </p>

                  <p className="mt-2 text-3xl font-bold text-[#2C5EAD]">
                    7 🔥
                  </p>

                  <p className="mt-1 text-xs text-[#1591DC]">
                    days
                  </p>
                </div>

              </div>

            </div>

            </div>

        </section>

      </div>

    </main>
  );
}