
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getCurrentUser } from "@/lib/api";
import GeneralChatPanel from "@/components/GeneralChatPanel";
import PomodoroTimer from "@/components/PomodoroTimer";

type IconName =
  | "dashboard"
  | "video"
  | "notes"
  | "quiz"
  | "chat"
  | "settings"
  | "logout"
  | "book"
  | "arrow"
  | "clock"
  | "search";

function Icon({
  name,
  size = 21,
}: {
  name: IconName;
  size?: number;
}) {
  const paths: Record<IconName, React.ReactNode> = {
    dashboard: (
      <>
        <rect x="3" y="3" width="7" height="7" rx="1.5" />
        <rect x="14" y="3" width="7" height="7" rx="1.5" />
        <rect x="3" y="14" width="7" height="7" rx="1.5" />
        <rect x="14" y="14" width="7" height="7" rx="1.5" />
      </>
    ),
    video: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m10 9 5 3-5 3V9Z" />
      </>
    ),
    notes: (
      <>
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" />
        <path d="M14 2v6h6M8 13h8M8 17h8" />
      </>
    ),
    quiz: (
      <>
        <rect x="4" y="3" width="16" height="18" rx="2" />
        <path d="m8 9 1.5 1.5L12 8M14 9h2M8 15l1.5 1.5L12 14M14 15h2" />
      </>
    ),
    chat: (
      <path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5Z" />
    ),
    settings: (
      <>
        <circle cx="12" cy="12" r="3" />
        <path d="m19.4 15 .1.1 1.4 1.1-1.4 2.4-1.7-.6a8 8 0 0 1-1.7 1l-.3 1.8h-2.8l-.3-1.8a8 8 0 0 1-1.7-1l-1.7.6-1.4-2.4L5.3 15a8 8 0 0 1 0-2l-1.4-1.1 1.4-2.4 1.7.6a8 8 0 0 1 1.7-1L9 7.3h2.8l.3 1.8a8 8 0 0 1 1.7 1l1.7-.6 1.4 2.4-1.4 1.1a8 8 0 0 1-.1 2Z" />
      </>
    ),
    logout: (
      <>
        <path d="M10 17l5-5-5-5M15 12H3" />
        <path d="M12 3h6a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-6" />
      </>
    ),
    book: (
      <>
        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
        <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z" />
      </>
    ),
    arrow: (
      <path d="M5 12h14M12 5l7 7-7 7" />
    ),
    clock: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </>
    ),
    search: (
      <>
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-4-4" />
      </>
    ),
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}

function StudyLogo() {
  return (
    <div className="flex flex-col items-center gap-1">
      <svg
        viewBox="0 0 100 105"
        className="h-[76px] w-[76px]"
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

      <span className="text-[22px] font-bold tracking-tight text-white">
        Study AI
      </span>
    </div>
  );
}

function LeafDecoration({
  className = "",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 150 150"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M18 145C40 105 66 63 113 13"
        stroke="#78B99A"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M39 108C13 108 3 88 8 70C31 72 47 88 39 108Z"
        fill="#A4D5BD"
      />
      <path
        d="M56 83C39 58 50 35 69 27C84 49 77 72 56 83Z"
        fill="#83C5A3"
      />
      <path
        d="M77 59C72 34 88 17 108 15C116 37 101 56 77 59Z"
        fill="#B2DCC6"
      />
      <path
        d="M24 133C5 127 1 109 8 96C27 102 36 117 24 133Z"
        fill="#C0E2D0"
      />
    </svg>
  );
}

const navigation: {
  label: string;
  icon: IconName;
  target: string;
}[] = [
  { label: "Dashboard", icon: "dashboard", target: "top" },
  { label: "My Videos", icon: "video", target: "workspace" },
  { label: "My Notes", icon: "notes", target: "workspace" },
  { label: "Quizzes", icon: "quiz", target: "workspace" },
  { label: "AI Chat", icon: "chat", target: "workspace" },
];

export default function DashboardPage() {
  const router = useRouter();

  const [isCheckingAuth, setIsCheckingAuth] = useState(true);
  const [userName, setUserName] = useState("Student");
  const [userEmail, setUserEmail] = useState("");

  const [activeView, setActiveView] = useState<
    "dashboard" | "chat"
  >("dashboard");

  useEffect(() => {
    let isMounted = true;

    async function verifyUser() {
      const token = sessionStorage.getItem("access_token");

      if (!token) {
        router.replace("/login");
        return;
      }

      try {
        const user = await getCurrentUser(token);

        if (isMounted) {
          setUserName(user.username || "Student");
          setUserEmail(user.email || "");
          setIsCheckingAuth(false);
        }
      } catch {
        sessionStorage.removeItem("access_token");
        router.replace("/login");
      }
    }

    verifyUser();

    return () => {
      isMounted = false;
    };
  }, [router]);

  function handleLogout() {
    sessionStorage.removeItem("access_token");
    router.replace("/login");
  }

  function scrollToSection(target: string) {
    document.getElementById(target)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }

  function handleNavigation(label: string, target: string) {
    if (label === "AI Chat") {
      setActiveView("chat");
      return;
    }

    if (label === "Dashboard") {
      setActiveView("dashboard");
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    setActiveView("dashboard");

    setTimeout(() => {
      scrollToSection(target);
    }, 50);
  }

  if (isCheckingAuth) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#EAF5F5]">
        <p className="text-sm font-medium text-[#397F86]">
          Loading...
        </p>
      </main>
    );
  }

  return (
    <main
      id="top"
      className="min-h-screen bg-[#EAF5F5] p-2 sm:p-4 lg:p-5"
    >
      <div className="relative mx-auto flex min-h-[calc(100vh-40px)] max-w-[1700px] overflow-hidden rounded-[28px] border border-white/80 bg-[#F8FCFC] shadow-[0_12px_45px_rgba(44,94,110,0.10)]">

        {/* SIDEBAR */}
        <aside className="relative hidden w-[215px] shrink-0 flex-col overflow-hidden bg-[#70C5C7] px-4 py-7 text-white md:flex lg:w-[225px]">

          <div className="relative z-10 mb-8 border-b border-white/30 pb-6">
            <StudyLogo />
          </div>

          <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[0.18em] text-white/75">
            Workspace
          </p>

          {/* Navigation */}
          <nav className="relative z-10 space-y-2">
            {navigation.map((item) => {
              const isActive =
                (activeView === "dashboard" &&
                  item.label === "Dashboard") ||
                (activeView === "chat" &&
                  item.label === "AI Chat");

              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() =>
                    handleNavigation(item.label, item.target)
                  }
                  className={`group flex w-full items-center gap-3 rounded-2xl px-4 py-3.5 text-left text-sm font-semibold transition-all duration-200 ease-out hover:translate-x-1 hover:-translate-y-0.5 hover:shadow-[0_7px_15px_rgba(38,105,110,0.16)] active:translate-y-0 ${
                    isActive
                      ? "bg-white text-[#398F99] shadow-[0_4px_12px_rgba(38,105,110,0.12)]"
                      : "text-white hover:bg-white/20 hover:text-white"
                  }`}
                >
                  <span
                    className={`transition-transform duration-200 group-hover:scale-110 ${
                      isActive
                        ? "text-[#398F99]"
                        : "text-white"
                    }`}
                  >
                    <Icon name={item.icon} size={20} />
                  </span>

                  {item.label}

                  {isActive && (
                    <span className="ml-auto h-1.5 w-1.5 rounded-full bg-[#70C5C7]" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Bottom sidebar */}
          <div className="relative z-10 mt-auto border-t border-white/30 pt-5">
            <button
              type="button"
              className="group flex w-full items-center gap-3 rounded-2xl px-4 py-3.5 text-left text-sm font-medium text-white transition-all duration-200 hover:translate-x-1 hover:-translate-y-0.5 hover:bg-white/20 hover:shadow-md active:translate-y-0"
              title="Settings coming soon"
            >
              <span className="transition-transform duration-200 group-hover:rotate-45">
                <Icon name="settings" size={20} />
              </span>
              Settings
            </button>

            <button
              type="button"
              onClick={handleLogout}
              className="group mt-2 flex w-full items-center gap-3 rounded-2xl px-4 py-3.5 text-left text-sm font-semibold text-white transition-all duration-200 hover:translate-x-1 hover:-translate-y-0.5 hover:bg-white/20 hover:shadow-md active:translate-y-0"
            >
              <span className="transition-transform duration-200 group-hover:-translate-x-0.5">
                <Icon name="logout" size={20} />
              </span>
              Logout
            </button>
          </div>

          <LeafDecoration className="pointer-events-none absolute -bottom-8 -left-9 h-44 w-44 opacity-35" />
        </aside>

        {/* MAIN CONTENT */}
        <section className="relative flex min-w-0 flex-1 flex-col overflow-hidden">

          {/* Dashboard Header */}
          {activeView === "dashboard" && (
            <header className="relative z-10 flex flex-wrap items-center justify-between gap-4 px-5 py-6 sm:px-7 lg:px-9">
              <div>
                <p className="text-sm font-medium text-[#8B9DA9]">
                  Your learning space
                </p>
                <h1 className="mt-1 text-2xl font-bold tracking-tight text-[#203653] sm:text-3xl">
                  Hello, {userName}!
                </h1>
                <p className="mt-1 text-sm text-[#8195A6]">
                  Ready to learn something new today?
                </p>
              </div>

              <div className="flex items-center gap-3">
                <div className="hidden items-center gap-3 rounded-full border border-[#EAF0F1] bg-white px-5 py-3 text-sm text-[#91A2AE] shadow-[0_4px_14px_rgba(40,80,90,0.05)] sm:flex sm:w-[240px] lg:w-[310px]">
                  <Icon name="search" size={19} />
                  <span>Search your notes, videos...</span>
                </div>

                <div className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-white bg-[#DDF0F0] text-sm font-bold text-[#398F99] shadow-sm">
                  {userName.charAt(0).toUpperCase()}
                </div>

                <button
                  type="button"
                  onClick={handleLogout}
                  className="rounded-full bg-[#70C5C7] px-4 py-2.5 text-xs font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#55AEB5] hover:shadow-md md:hidden"
                >
                  Logout
                </button>
              </div>
            </header>
          )}

          {/* Existing Dashboard Content */}
          <div
            className={`relative z-10 space-y-5 px-5 pb-10 sm:px-7 lg:px-9 ${
              activeView === "chat" ? "hidden" : ""
            }`}
          >

            {/* HERO CARD */}
            <section className="relative min-h-[260px] overflow-hidden rounded-[25px] bg-[#CDEBED] shadow-[0_5px_18px_rgba(40,100,110,0.04)] sm:min-h-[285px]">
              <div className="pointer-events-none absolute right-[44%] top-12 h-3 w-3 rotate-45 rounded-sm bg-[#69AFC0]/80" />
              <div className="pointer-events-none absolute right-[41%] top-20 h-2 w-2 rotate-45 rounded-sm bg-[#69AFC0]/60" />

              <div className="relative z-10 flex min-h-[260px] items-center p-6 sm:min-h-[285px] sm:p-9">
                <div className="max-w-[54%]">
                  <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#438E96] sm:text-xs">
                    Your personal AI study assistant
                  </p>

                  <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-[#203653] sm:text-4xl">
                    Welcome back!
                  </h2>

                  <p className="mt-3 text-base font-medium text-[#426B83] sm:text-lg">
                    Let’s make learning easier.
                  </p>

                  <button
                    type="button"
                    onClick={() => scrollToSection("workspace")}
                    className="group mt-6 inline-flex items-center gap-3 rounded-full bg-[#367EAD] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_5px_12px_rgba(54,126,173,0.20)] transition-all duration-300 ease-out hover:-translate-y-1 hover:bg-[#286B99] hover:shadow-[0_12px_22px_rgba(54,126,173,0.30)] active:translate-y-0 active:shadow-sm"
                  >
                    Start learning
                    <span className="transition-transform duration-200 group-hover:translate-x-1">
                      <Icon name="arrow" size={18} />
                    </span>
                  </button>
                </div>

                <div className="absolute inset-y-0 right-0 flex w-[53%] items-end justify-end">
                  <img
                    src="/study-illustration.png"
                    alt="Student reading and studying"
                    className="h-full w-full object-contain object-right-bottom"
                  />
                </div>
              </div>
            </section>

            {/* LEARNING PROGRESS */}
            <section className="relative overflow-hidden rounded-[24px] bg-[#DDEFFC] px-6 py-5 sm:px-8">
              <LeafDecoration className="pointer-events-none absolute -bottom-14 -right-5 h-36 w-36 opacity-45" />

              <div className="relative z-10 flex flex-wrap items-center justify-between gap-5">
                <div>
                  <div className="flex items-center gap-3 text-[#3475A4]">
                    <svg
                      width="23"
                      height="23"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <rect x="3" y="12" width="5" height="9" rx="1" />
                      <rect x="10" y="7" width="5" height="14" rx="1" />
                      <rect x="17" y="3" width="5" height="18" rx="1" />
                    </svg>
                    <h2 className="font-bold">
                      Your Learning Progress
                    </h2>
                  </div>

                  <p className="mt-3 text-xl font-bold text-[#203653]">
                    Keep learning.
                  </p>
                  <p className="mt-1 text-sm text-[#587D9B]">
                    Your progress will appear here as you study.
                  </p>
                </div>

                <div className="w-full max-w-[340px]">
                  <p className="text-sm font-semibold text-[#3475A4]">
                    Learning activity
                  </p>
                  <div className="mt-3 h-3 overflow-hidden rounded-full bg-white/90">
                    <div className="h-full w-0 rounded-full bg-[#65BFC1]" />
                  </div>
                </div>
              </div>
            </section>

            {/* QUICK ACTIONS */}
            <section id="workspace" className="scroll-mt-6">
              <div className="mb-4 flex items-center gap-3">
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="#367EAD"
                  aria-hidden="true"
                >
                  <path d="M13.2 2 4 13h6l-.8 9L20 10h-6l-.8-8Z" />
                </svg>
                <h2 className="text-xl font-bold text-[#203653]">
                  Quick Actions
                </h2>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">

                {/* YouTube */}
                <button
                  type="button"
                  className="group rounded-[23px] border border-[#EDF1F2] bg-white p-5 text-left shadow-[0_4px_13px_rgba(40,80,90,0.05)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:shadow-[0_13px_25px_rgba(44,94,110,0.13)] active:translate-y-0"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex h-[68px] w-[68px] items-center justify-center rounded-[20px] bg-[#FDE9E9] text-[#E46C6C] transition-transform duration-300 group-hover:scale-105">
                      <svg width="35" height="35" viewBox="0 0 36 36" fill="none">
                        <rect x="2" y="5" width="32" height="26" rx="8" fill="#F17B78" />
                        <path d="M15 12L25 18L15 24V12Z" fill="white" />
                      </svg>
                    </div>
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#E8F3FA] text-[#367EAD] transition-all duration-300 group-hover:translate-x-1 group-hover:bg-[#367EAD] group-hover:text-white">
                      <Icon name="arrow" size={18} />
                    </span>
                  </div>

                  <h3 className="mt-4 font-bold text-[#203653]">
                    YouTube Lecture
                  </h3>
                  <p className="mt-1 text-sm text-[#8195A6]">
                    Turn videos into notes
                  </p>
                </button>

                {/* Notes */}
                <button
                  type="button"
                  className="group rounded-[23px] border border-[#EDF1F2] bg-white p-5 text-left shadow-[0_4px_13px_rgba(40,80,90,0.05)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:shadow-[0_13px_25px_rgba(44,94,110,0.13)] active:translate-y-0"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex h-[68px] w-[68px] items-center justify-center rounded-[20px] bg-[#E5F1FC] text-[#4D8DBE] transition-transform duration-300 group-hover:scale-105">
                      <svg width="35" height="35" viewBox="0 0 36 36" fill="none">
                        <rect x="7" y="4" width="24" height="29" rx="4" fill="#5B9BCB" />
                        <path d="M13 12H25M13 18H25M13 24H22" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
                        <path d="M7 10H4V15H7M7 22H4V27H7" stroke="#367EAD" strokeWidth="2" />
                      </svg>
                    </div>
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#E8F3FA] text-[#367EAD] transition-all duration-300 group-hover:translate-x-1 group-hover:bg-[#367EAD] group-hover:text-white">
                      <Icon name="arrow" size={18} />
                    </span>
                  </div>

                  <h3 className="mt-4 font-bold text-[#203653]">
                    My Notes
                  </h3>
                  <p className="mt-1 text-sm text-[#8195A6]">
                    Review your notes
                  </p>
                </button>

                {/* Quiz */}
                <button
                  type="button"
                  className="group rounded-[23px] border border-[#EDF1F2] bg-white p-5 text-left shadow-[0_4px_13px_rgba(40,80,90,0.05)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:shadow-[0_13px_25px_rgba(44,94,110,0.13)] active:translate-y-0"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex h-[68px] w-[68px] items-center justify-center rounded-[20px] bg-[#FFF1D9] text-[#C18B43] transition-transform duration-300 group-hover:scale-105">
                      <svg width="35" height="35" viewBox="0 0 36 36" fill="none">
                        <rect x="7" y="4" width="23" height="29" rx="4" fill="#E8C08A" />
                        <path d="m12 13 2 2 4-4M21 14H25M12 22l2 2 4-4M21 23H25" stroke="#805E38" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#E8F3FA] text-[#367EAD] transition-all duration-300 group-hover:translate-x-1 group-hover:bg-[#367EAD] group-hover:text-white">
                      <Icon name="arrow" size={18} />
                    </span>
                  </div>

                  <h3 className="mt-4 font-bold text-[#203653]">
                    Practice Quiz
                  </h3>
                  <p className="mt-1 text-sm text-[#8195A6]">
                    Test your knowledge
                  </p>
                </button>
              </div>
            </section>

            {/* RECENT LEARNING */}
            <section
              id="recent-learning"
              className="scroll-mt-6 rounded-[23px] border border-[#EDF1F2] bg-white p-5 shadow-[0_4px_13px_rgba(40,80,90,0.05)] sm:p-6"
            >
              <div className="flex items-center justify-between border-b border-[#EDF1F2] pb-4">
                <div className="flex items-center gap-3">
                  <span className="text-[#367EAD]">
                    <Icon name="clock" size={23} />
                  </span>
                  <h2 className="text-lg font-bold text-[#203653]">
                    Recent Learning
                  </h2>
                </div>
              </div>

              <div className="flex min-h-[120px] flex-col items-center justify-center py-8 text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#EAF5F5] text-[#65AEB2]">
                  <Icon name="book" size={23} />
                </div>
                <p className="mt-3 text-sm font-semibold text-[#657E8B]">
                  No lectures yet
                </p>
                <p className="mt-1 text-xs text-[#9AAAB3]">
                  Your processed lectures will appear here.
                </p>
              </div>
            </section>
          </div>

          {/* AI CHAT PANEL */}
          {activeView === "chat" && (
            <div className="relative z-10 min-h-0 flex-1 px-4 pb-4 sm:px-6 lg:px-7">
              <GeneralChatPanel />
            </div>
          )}

          <LeafDecoration className="pointer-events-none absolute -bottom-16 -right-12 h-48 w-48 opacity-30" />
        </section>

        {/* RIGHT PROFILE PANEL */}
        <aside className="hidden w-[265px] shrink-0 flex-col gap-5 px-5 py-7 lg:flex">

          {/* Profile */}
          <section className="rounded-[25px] border border-[#EDF1F2] bg-white p-6 text-center shadow-[0_5px_18px_rgba(40,80,90,0.06)]">
            <div className="mx-auto flex h-[105px] w-[105px] items-center justify-center overflow-hidden rounded-full bg-[#DDF0F0] text-3xl font-bold text-[#398F99]">
              {userName.charAt(0).toUpperCase()}
            </div>

            <h2 className="mt-4 text-lg font-bold text-[#203653]">
              {userName}
            </h2>

            <p className="mt-1 break-all text-xs text-[#8195A6]">
              {userEmail || "Study AI learner"}
            </p>

            <div className="mt-5 border-t border-[#E8EEEE] pt-4">
              <p className="text-xs text-[#91A2AE]">
                Account
              </p>
              <p className="mt-1 text-sm font-medium text-[#526E80]">
                Study AI
              </p>
            </div>
          </section>

          {/* AI Mascot Card */}
          <section className="group relative flex min-h-[560px] flex-1 flex-col overflow-hidden rounded-[28px] border border-white/80 bg-gradient-to-b from-[#F5FCFC] via-[#EAF7F5] to-[#E0F2EF] p-5 shadow-[0_6px_22px_rgba(40,100,110,0.08)]">

            <div className="relative z-10 flex items-center gap-2 text-[#299FA2]">
              <Icon name="book" size={21} />
              <h3 className="font-bold">Study AI</h3>
            </div>

            <span className="absolute right-6 top-[35%] text-xl text-[#F6C85F]">
              ✦
            </span>

            <div className="pointer-events-none absolute bottom-12 left-1/2 h-48 w-48 -translate-x-1/2 rounded-full bg-[#C8EAE1]/50 blur-3xl" />

<PomodoroTimer />


            <div className="relative z-10 mt-auto flex flex-1 items-end justify-center pb-2">
              <img
                src="/study-mascot.png"
                alt="Study AI cat mascot sitting on books"
                className="w-full max-w-[230px] object-contain transition-transform duration-500 group-hover:scale-105"
              />
            </div>

            <LeafDecoration className="pointer-events-none absolute -bottom-7 -right-8 h-36 w-36 opacity-40" />
            <LeafDecoration className="pointer-events-none absolute bottom-0 -left-12 h-28 w-28 rotate-[-35deg] opacity-25" />
          </section>
        </aside>
      </div>
    </main>
  );
}
