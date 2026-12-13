
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { processVideo, askQuestion, getVideos } from "@/lib/api";

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
  source?: string;
};

type LibraryVideo = {
  id?: string;
  video_id?: string;
  title?: string;
  source_type?: string;
  status?: string;
  chunks_created?: number;
  original_filename?: string | null;
  filename?: string | null;
};

function extractYouTubeId(url: string): string | null {
  try {
    const parsed = new URL(url);
    let id: string | null = null;

    if (parsed.hostname.includes("youtu.be")) {
      id = parsed.pathname.slice(1);
    } else if (parsed.hostname.includes("youtube.com")) {
      id =
        parsed.searchParams.get("v") ||
        parsed.pathname.match(/\/(?:embed|shorts|live)\/([^/?]+)/)?.[1] ||
        null;
    }

    return id && /^[a-zA-Z0-9_-]{11}$/.test(id) ? id : null;
  } catch {
    return null;
  }
}

export default function VideosPage() {
  const [youtubeUrl, setYoutubeUrl] = useState("");
  const [videoId, setVideoId] = useState("");
  const [lectureTitle, setLectureTitle] = useState("YouTube Lecture");
  const [sourceType, setSourceType] = useState("youtube");
  const [lectureStatus, setLectureStatus] = useState("");
  const [chunksCreated, setChunksCreated] = useState<number | null>(null);

  const [isLibraryLecture, setIsLibraryLecture] = useState(false);
  const [loadingLecture, setLoadingLecture] = useState(false);

  const [processing, setProcessing] = useState(false);
  const [question, setQuestion] = useState("");
  const [asking, setAsking] = useState(false);

  const [error, setError] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);

  // Load an existing lecture when opened from My Library
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const savedVideoId = params.get("video_id");

    if (!savedVideoId) return;

    let cancelled = false;

    async function loadLecture() {
      setVideoId(savedVideoId!);
      setIsLibraryLecture(true);
      setLoadingLecture(true);

      sessionStorage.setItem(
        "study_ai_active_video_id",
        savedVideoId!
      );

      try {
        const result = await getVideos();

        const videos: LibraryVideo[] = Array.isArray(result)
          ? result
          : Array.isArray(result.videos)
            ? result.videos
            : [];

        const selectedVideo = videos.find(
          (video) =>
            video.id === savedVideoId ||
            video.video_id === savedVideoId
        );

        if (cancelled) return;

        if (!selectedVideo) {
          setError("Could not find this lecture in your library.");
          return;
        }

        setLectureTitle(
          selectedVideo.title ||
          selectedVideo.original_filename ||
          selectedVideo.filename ||
          "Untitled Lecture"
        );

        setSourceType(selectedVideo.source_type || "youtube");
        setLectureStatus(selectedVideo.status || "");
        setChunksCreated(selectedVideo.chunks_created ?? 0);
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : "Unable to load lecture details."
          );
        }
      } finally {
        if (!cancelled) {
          setLoadingLecture(false);
        }
      }
    }

    loadLecture();

    return () => {
      cancelled = true;
    };
  }, []);

  async function handleProcessVideo(
    e: React.FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();

    setError("");
    setChunksCreated(null);
    setMessages([]);

    const id = extractYouTubeId(youtubeUrl.trim());

    if (!id) {
      setError("Please enter a valid YouTube video URL.");
      return;
    }

    try {
      setProcessing(true);

      const result = await processVideo(id);

      setVideoId(result.video_id);
      setLectureTitle("YouTube Lecture");
      setSourceType("youtube");
      setLectureStatus("completed");
      setIsLibraryLecture(false);
      setChunksCreated(result.chunks_created ?? 0);

      sessionStorage.setItem(
        "study_ai_active_video_id",
        result.video_id
      );
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to process this video."
      );
    } finally {
      setProcessing(false);
    }
  }

  async function handleAskQuestion(
    e: React.FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();

    if (!question.trim() || !videoId) return;

    const currentQuestion = question.trim();

    setMessages((previous) => [
      ...previous,
      { role: "user", content: currentQuestion },
    ]);

    setQuestion("");
    setError("");

    try {
      setAsking(true);

      const result = await askQuestion(videoId, currentQuestion);

      setMessages((previous) => [
        ...previous,
        {
          role: "assistant",
          content: result.answer,
          source: result.source,
        },
      ]);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to get an answer."
      );
    } finally {
      setAsking(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#EAF5F5] p-4 sm:p-7">
      <div className="mx-auto max-w-5xl">

        <Link
          href="/dashboard"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#398F99] transition hover:text-[#286B99]"
        >
          ← Dashboard
        </Link>

        <header className="mb-8 mt-6">
          <p className="text-sm font-medium text-[#70AEB3]">
            Study AI
          </p>

          <h1 className="mt-2 text-3xl font-bold text-[#203653]">
            {lectureTitle}
          </h1>

          <p className="mt-2 text-sm text-[#8195A6]">
            {isLibraryLecture
              ? "Review your processed lecture and ask questions about its content."
              : "Process a lecture and ask questions about its content."}
          </p>

          {isLibraryLecture && (
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-[#D9EEEE] px-3 py-1 text-xs font-semibold capitalize text-[#398F99]">
                {sourceType === "upload" ? "Uploaded lecture" : "YouTube lecture"}
              </span>

              {lectureStatus && (
                <span className="rounded-full bg-[#F0FAF5] px-3 py-1 text-xs font-semibold capitalize text-[#347F69]">
                  {lectureStatus}
                </span>
              )}
            </div>
          )}
        </header>

        {/* EXISTING LECTURE DETAILS */}
        {isLibraryLecture && (
          <section className="mb-7 rounded-3xl border border-white bg-white p-6 shadow-[0_8px_25px_rgba(40,80,90,0.06)]">
            {loadingLecture ? (
              <p className="text-sm text-[#8195A6]">
                Loading lecture details...
              </p>
            ) : (
              <>
                <h2 className="font-bold text-[#203653]">
                  Lecture information
                </h2>

                <p className="mt-2 text-sm text-[#8195A6]">
                  {chunksCreated ?? 0} transcript chunks stored
                </p>
              </>
            )}
          </section>
        )}

        {/* YOUTUBE INPUT - only for new lectures */}
        {!isLibraryLecture && (
          <section className="rounded-3xl border border-white bg-white p-6 shadow-[0_8px_25px_rgba(40,80,90,0.06)] sm:p-8">
            <div className="mb-5 flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FDE9E9]">
                <svg
                  width="25"
                  height="25"
                  viewBox="0 0 24 24"
                  fill="#E46C6C"
                  aria-hidden="true"
                >
                  <path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8ZM9.5 15.5v-7l6 3.5-6 3.5Z" />
                </svg>
              </div>

              <div>
                <h2 className="font-bold text-[#203653]">
                  Add a YouTube lecture
                </h2>
                <p className="text-sm text-[#91A2AE]">
                  Paste the video link below.
                </p>
              </div>
            </div>

            <form onSubmit={handleProcessVideo}>
              <label
                htmlFor="youtube-url"
                className="mb-2 block text-sm font-semibold text-[#526E80]"
              >
                YouTube URL
              </label>

              <input
                id="youtube-url"
                type="url"
                value={youtubeUrl}
                onChange={(e) => setYoutubeUrl(e.target.value)}
                placeholder="https://www.youtube.com/watch?v=..."
                className="w-full rounded-xl border border-[#DCE9EA] bg-[#F8FCFC] px-4 py-4 text-sm text-[#203653] outline-none transition focus:border-[#70C5C7] focus:ring-4 focus:ring-[#70C5C7]/15"
                required
              />

              <button
                type="submit"
                disabled={processing}
                className="mt-4 rounded-xl bg-[#367EAD] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_5px_12px_rgba(54,126,173,0.20)] transition-all hover:-translate-y-1 hover:bg-[#286B99] hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-60"
              >
                {processing ? "Processing lecture..." : "Process Lecture"}
              </button>
            </form>

            {chunksCreated !== null && (
              <div className="mt-5 rounded-2xl border border-[#BDE3D6] bg-[#F0FAF5] p-4">
                <p className="font-semibold text-[#347F69]">
                  Lecture processed successfully.
                </p>
                <p className="mt-1 text-sm text-[#668F80]">
                  {chunksCreated} transcript chunks were created and stored.
                </p>
              </div>
            )}
          </section>
        )}

        {/* ERROR MESSAGE */}
        {error && (
          <p
            role="alert"
            className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600"
          >
            {error}
          </p>
        )}

        {/* CHAT */}
        {videoId && (
          <section className="mt-7 overflow-hidden rounded-3xl border border-white bg-white shadow-[0_8px_25px_rgba(40,80,90,0.06)]">
            <div className="border-b border-[#EDF1F2] px-6 py-5">
              <h2 className="font-bold text-[#203653]">
                Ask about this lecture
              </h2>
              <p className="mt-1 text-sm text-[#91A2AE]">
                Your questions will use the processed lecture as context.
              </p>
            </div>

            <div className="max-h-[420px] space-y-4 overflow-y-auto p-6">
              {messages.length === 0 && (
                <p className="py-10 text-center text-sm text-[#91A2AE]">
                  Ask your first question about this lecture.
                </p>
              )}

              {messages.map((message, index) => (
                <div
                  key={index}
                  className={`flex ${
                    message.role === "user"
                      ? "justify-end"
                      : "justify-start"
                  }`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-6 ${
                      message.role === "user"
                        ? "bg-[#367EAD] text-white"
                        : "bg-[#EDF7F7] text-[#344F65]"
                    }`}
                  >
                    <p className="whitespace-pre-wrap">
                      {message.content}
                    </p>

                    {message.source && (
                      <p className="mt-2 border-t border-[#D7E9E9] pt-2 text-xs text-[#648C91]">
                        Source: {message.source.replaceAll("_", " ")}
                      </p>
                    )}
                  </div>
                </div>
              ))}

              {asking && (
                <p className="text-sm text-[#8195A6]">
                  Study AI is thinking...
                </p>
              )}
            </div>

            <form
              onSubmit={handleAskQuestion}
              className="border-t border-[#EDF1F2] p-4 sm:p-5"
            >
              <div className="flex gap-3">
                <input
                  type="text"
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                  placeholder="Ask something about this lecture..."
                  className="min-w-0 flex-1 rounded-xl border border-[#DCE9EA] bg-[#F8FCFC] px-4 py-3 text-sm text-[#203653] outline-none focus:border-[#70C5C7]"
                />

                <button
                  type="submit"
                  disabled={asking || !question.trim() || loadingLecture}
                  className="rounded-xl bg-[#367EAD] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#286B99] disabled:opacity-50"
                >
                  {asking ? "..." : "Ask"}
                </button>
              </div>
            </form>
          </section>
        )}

        <div className="mt-6">
          <Link
            href="/library"
            className="text-sm font-semibold text-[#398F99] hover:text-[#286B99]"
          >
            ← Back to My Library
          </Link>
        </div>
      </div>
    </main>
  );
}
