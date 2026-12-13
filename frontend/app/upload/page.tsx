
"use client";

import { useState } from "react";
import Link from "next/link";
import { uploadVideo, askQuestion } from "@/lib/api";

type Message = {
  role: "user" | "assistant";
  content: string;
};

export default function UploadPage() {
  const [file, setFile] = useState<File | null>(null);
  const [dragging, setDragging] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [videoId, setVideoId] = useState("");
  const [chunksCreated, setChunksCreated] = useState<number | null>(null);

  const [question, setQuestion] = useState("");
  const [asking, setAsking] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);

  function selectFile(selectedFile?: File) {
    if (!selectedFile) return;

    if (!selectedFile.type.startsWith("video/")) {
      setError("Please select a valid video file.");
      return;
    }

    setError("");
    setFile(selectedFile);
    setVideoId("");
    setChunksCreated(null);
    setMessages([]);
  }

  async function handleUpload() {
    if (!file) {
      setError("Please choose a video first.");
      return;
    }

    setError("");

    try {
      setUploading(true);

      const result = await uploadVideo(file);

      setVideoId(result.video_id);
      setChunksCreated(result.chunks_created);

      sessionStorage.setItem(
        "study_ai_active_video_id",
        result.video_id
      );
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to upload video."
      );
    } finally {
      setUploading(false);
    }
  }

  async function handleAsk(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!question.trim() || !videoId) return;

    const currentQuestion = question.trim();

    setMessages((previous) => [
      ...previous,
      { role: "user", content: currentQuestion },
    ]);

    setQuestion("");

    try {
      setAsking(true);

      const result = await askQuestion(videoId, currentQuestion);

      setMessages((previous) => [
        ...previous,
        {
          role: "assistant",
          content: result.answer,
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
    <main className="min-h-screen bg-[#EAF5F5] p-4 sm:p-8">
      <div className="mx-auto max-w-5xl">

        <Link
          href="/dashboard"
          className="text-sm font-semibold text-[#398F99] transition hover:text-[#286B99]"
        >
          ← Dashboard
        </Link>

        <header className="mb-8 mt-6">
          <p className="text-sm font-medium text-[#70AEB3]">
            Study AI
          </p>
          <h1 className="mt-2 text-3xl font-bold text-[#203653]">
            Upload Lecture
          </h1>
          <p className="mt-2 text-sm text-[#8195A6]">
            Upload a lecture recording to start learning.
          </p>
        </header>

        <section className="rounded-3xl border border-white bg-white p-6 shadow-[0_8px_25px_rgba(40,80,90,0.06)] sm:p-8">

          <h2 className="mb-2 text-lg font-bold text-[#203653]">
            Choose your video
          </h2>

          <p className="mb-6 text-sm text-[#91A2AE]">
            Select a video from your device.
          </p>

          <label
            onDragOver={(e) => {
              e.preventDefault();
              setDragging(true);
            }}
            onDragLeave={() => setDragging(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDragging(false);
              selectFile(e.dataTransfer.files?.[0]);
            }}
            className={`flex min-h-64 cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed p-8 text-center transition ${
              dragging
                ? "border-[#367EAD] bg-[#EAF5F9]"
                : "border-[#CDE2E4] bg-[#F8FCFC] hover:border-[#70BFC3] hover:bg-[#F2FAFA]"
            }`}
          >
            <input
              type="file"
              accept="video/*"
              className="hidden"
              onChange={(e) => selectFile(e.target.files?.[0])}
            />

            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#E4F4F4]">
              <svg
                width="30"
                height="30"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#398F99"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 16V4" />
                <path d="m7 9 5-5 5 5" />
                <path d="M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3" />
              </svg>
            </div>

            <p className="font-semibold text-[#344F65]">
              {file ? file.name : "Drop your video here"}
            </p>

            <p className="mt-2 text-sm text-[#91A2AE]">
              or click to browse files
            </p>

            <p className="mt-4 text-xs text-[#A0AFB9]">
              Video files supported by your browser and backend
            </p>
          </label>

          {file && (
            <div className="mt-4 flex items-center justify-between rounded-xl bg-[#F1F8F8] p-4">
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-[#344F65]">
                  {file.name}
                </p>
                <p className="mt-1 text-xs text-[#91A2AE]">
                  {(file.size / (1024 * 1024)).toFixed(2)} MB
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  setFile(null);
                  setError("");
                }}
                className="ml-3 text-sm font-semibold text-[#C66B6B] hover:text-red-700"
              >
                Remove
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={handleUpload}
            disabled={!file || uploading}
            className="mt-6 rounded-xl bg-[#367EAD] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_5px_12px_rgba(54,126,173,0.20)] transition-all hover:-translate-y-1 hover:bg-[#286B99] hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-50"
          >
            {uploading ? "Processing video..." : "Upload and Process"}
          </button>

          {error && (
            <p
              role="alert"
              className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600"
            >
              {error}
            </p>
          )}

          {chunksCreated !== null && (
            <div className="mt-5 rounded-2xl border border-[#BDE3D6] bg-[#F0FAF5] p-4">
              <p className="font-semibold text-[#347F69]">
                Video processed successfully.
              </p>
              <p className="mt-1 text-sm text-[#668F80]">
                {chunksCreated} transcript chunks created.
              </p>
            </div>
          )}
        </section>

        {videoId && (
          <section className="mt-7 overflow-hidden rounded-3xl border border-white bg-white shadow-[0_8px_25px_rgba(40,80,90,0.06)]">

            <div className="border-b border-[#EDF1F2] px-6 py-5">
              <h2 className="font-bold text-[#203653]">
                Ask about your lecture
              </h2>
              <p className="mt-1 text-sm text-[#91A2AE]">
                Ask questions using your uploaded lecture.
              </p>
            </div>

            <div className="max-h-[420px] space-y-4 overflow-y-auto p-6">
              {messages.length === 0 && (
                <p className="py-10 text-center text-sm text-[#91A2AE]">
                  Your lecture is ready. Ask your first question.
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
                    className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-4 py-3 text-sm leading-6 ${
                      message.role === "user"
                        ? "bg-[#367EAD] text-white"
                        : "bg-[#EDF7F7] text-[#344F65]"
                    }`}
                  >
                    {message.content}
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
              onSubmit={handleAsk}
              className="border-t border-[#EDF1F2] p-4 sm:p-5"
            >
              <div className="flex gap-3">
                <input
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                  placeholder="Ask something about this lecture..."
                  className="min-w-0 flex-1 rounded-xl border border-[#DCE9EA] bg-[#F8FCFC] px-4 py-3 text-sm text-[#203653] outline-none focus:border-[#70C5C7]"
                />

                <button
                  type="submit"
                  disabled={asking || !question.trim()}
                  className="rounded-xl bg-[#367EAD] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#286B99] disabled:opacity-50"
                >
                  {asking ? "..." : "Ask"}
                </button>
              </div>
            </form>
          </section>
        )}
      </div>
    </main>
  );
}
