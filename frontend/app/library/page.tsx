
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getVideos, deleteVideo } from "@/lib/api";

type Video = {
  id: string;
  video_id: string;
  title: string;
  source_type: string;
  source_url?: string | null;
  original_filename?: string | null;
  status: string;
  chunks_created: number;
  created_at: string;
};

export default function LibraryPage() {
  const [videos, setVideos] = useState<Video[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [search, setSearch] = useState("");

  async function loadVideos() {
    try {
      setLoading(true);
      setError("");

      const result = await getVideos();

      const videoList = Array.isArray(result)
        ? result
        : result.videos ?? [];

      setVideos(videoList);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to load your library."
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadVideos();
  }, []);

  async function handleDelete(videoId: string) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this lecture? This action cannot be undone."
    );

    if (!confirmed) return;

    try {
      setDeletingId(videoId);
      setError("");

      await deleteVideo(videoId);

      setVideos((previous) =>
        previous.filter((video) => video.id !== videoId)
      );
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to delete this lecture."
      );
    } finally {
      setDeletingId(null);
    }
  }

  const filteredVideos = videos.filter((video) => {
    const title = (
      video.title ||
      video.original_filename ||
      ""
    ).toLowerCase();

    return title.includes(search.toLowerCase());
  });

  function getStatusStyle(status: string) {
    switch (status.toLowerCase()) {
      case "completed":
        return "bg-[#E8F7EF] text-[#39866A]";

      case "processing":
        return "bg-[#FFF6E5] text-[#B18438]";

      case "failed":
        return "bg-[#FDECEC] text-[#C65D5D]";

      default:
        return "bg-[#EEF2F5] text-[#718496]";
    }
  }

  function formatDate(date: string) {
    if (!date) return "Date unavailable";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  }

  return (
    <main className="min-h-screen bg-[#EAF5F5] px-4 py-6 sm:px-8 sm:py-9">
      <div className="mx-auto max-w-6xl">

        {/* NAVIGATION */}
        <Link
          href="/dashboard"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#398F99] transition hover:text-[#286B99]"
        >
          <span>←</span>
          Dashboard
        </Link>

        {/* HEADER */}
        <header className="mb-8 mt-7 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-medium text-[#70AEB3]">
              Study AI
            </p>

            <h1 className="mt-2 text-3xl font-bold text-[#203653]">
              My Library
            </h1>

            <p className="mt-2 text-sm text-[#8195A6]">
              All your uploaded videos and processed lectures in one place.
            </p>
          </div>

          <Link
            href="/upload"
            className="inline-flex items-center justify-center rounded-xl bg-[#367EAD] px-5 py-3 text-sm font-semibold text-white shadow-[0_5px_12px_rgba(54,126,173,0.20)] transition hover:-translate-y-0.5 hover:bg-[#286B99]"
          >
            + Add a lecture
          </Link>
        </header>

        {/* STATS */}
        <section className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-white bg-white p-5 shadow-[0_5px_20px_rgba(40,80,90,0.04)]">
            <p className="text-sm text-[#91A2AE]">
              Total lectures
            </p>
            <p className="mt-2 text-2xl font-bold text-[#203653]">
              {videos.length}
            </p>
          </div>

          <div className="rounded-2xl border border-white bg-white p-5 shadow-[0_5px_20px_rgba(40,80,90,0.04)]">
            <p className="text-sm text-[#91A2AE]">
              Completed
            </p>
            <p className="mt-2 text-2xl font-bold text-[#39866A]">
              {videos.filter(
                (video) => video.status.toLowerCase() === "completed"
              ).length}
            </p>
          </div>

          <div className="rounded-2xl border border-white bg-white p-5 shadow-[0_5px_20px_rgba(40,80,90,0.04)]">
            <p className="text-sm text-[#91A2AE]">
              Processing
            </p>
            <p className="mt-2 text-2xl font-bold text-[#B18438]">
              {videos.filter(
                (video) => video.status.toLowerCase() === "processing"
              ).length}
            </p>
          </div>
        </section>

        {/* SEARCH */}
        <section className="mb-5 rounded-2xl border border-white bg-white p-4 shadow-[0_5px_20px_rgba(40,80,90,0.04)]">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search your lectures..."
            className="w-full rounded-xl border border-[#DCE9EA] bg-[#F8FCFC] px-4 py-3 text-sm text-[#203653] outline-none transition focus:border-[#70C5C7] focus:ring-4 focus:ring-[#70C5C7]/15"
          />
        </section>

        {/* ERROR */}
        {error && (
          <div
            role="alert"
            className="mb-5 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600"
          >
            {error}
          </div>
        )}

        {/* LOADING */}
        {loading ? (
          <div className="rounded-3xl border border-white bg-white px-6 py-20 text-center shadow-sm">
            <p className="text-sm text-[#8195A6]">
              Loading your library...
            </p>
          </div>
        ) : filteredVideos.length === 0 ? (

          /* EMPTY STATE */
          <div className="rounded-3xl border border-white bg-white px-6 py-20 text-center shadow-[0_8px_25px_rgba(40,80,90,0.05)]">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#EAF5F5]">
              <svg
                width="30"
                height="30"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#559BA4"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5z" />
                <path d="M4 5.5v16" />
                <path d="M8 7h8M8 11h8" />
              </svg>
            </div>

            <h2 className="mt-5 text-xl font-bold text-[#203653]">
              {search ? "No matching lectures" : "Your library is empty"}
            </h2>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[#91A2AE]">
              {search
                ? "Try searching with a different title."
                : "Upload a lecture or process a YouTube video to start building your personal learning library."}
            </p>

            {!search && (
              <Link
                href="/upload"
                className="mt-6 inline-flex rounded-xl bg-[#367EAD] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#286B99]"
              >
                Add your first lecture
              </Link>
            )}
          </div>

        ) : (

          /* VIDEO LIST */
          <section className="space-y-4">
            {filteredVideos.map((video) => (
              <article
                key={video.id}
                className="rounded-2xl border border-white bg-white p-5 shadow-[0_5px_20px_rgba(40,80,90,0.04)] transition hover:shadow-[0_8px_25px_rgba(40,80,90,0.08)] sm:p-6"
              >
                <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">

                  <div className="flex min-w-0 items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#EAF5F5]">
                      {video.source_type === "youtube" ? (
                        <svg
                          width="23"
                          height="23"
                          viewBox="0 0 24 24"
                          fill="#E46C6C"
                        >
                          <path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8ZM9.5 15.5v-7l6 3.5-6 3.5Z" />
                        </svg>
                      ) : (
                        <svg
                          width="23"
                          height="23"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="#559BA4"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <rect x="3" y="4" width="18" height="16" rx="2" />
                          <path d="m10 9 5 3-5 3z" />
                        </svg>
                      )}
                    </div>

                    <div className="min-w-0">
                      <h3 className="break-words font-bold text-[#203653]">
                        {video.title ||
                          video.original_filename ||
                          "Untitled lecture"}
                      </h3>

                      <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-[#91A2AE]">
                        <span>
                          {video.source_type === "youtube"
                            ? "YouTube"
                            : "Uploaded video"}
                        </span>

                        <span>•</span>

                        <span>{formatDate(video.created_at)}</span>

                        <span>•</span>

                        <span>
                          {video.chunks_created ?? 0} transcript chunks
                        </span>
                      </div>

                      <span
                        className={`mt-3 inline-flex rounded-full px-3 py-1 text-xs font-semibold capitalize ${getStatusStyle(
                          video.status
                        )}`}
                      >
                        {video.status}
                      </span>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-3">
                    {video.status.toLowerCase() === "completed" && (
                      <Link
                        href={`/videos?video_id=${encodeURIComponent(video.id)}`}
                        className="rounded-xl bg-[#367EAD] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#286B99]"
                      >
                        Open lecture
                      </Link>
                    )}

                    <button
                      type="button"
                      onClick={() => handleDelete(video.id)}
                      disabled={deletingId === video.id}
                      className="rounded-xl border border-[#F0DADA] px-4 py-2.5 text-sm font-semibold text-[#C56B6B] transition hover:bg-[#FFF4F4] disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      {deletingId === video.id ? "Deleting..." : "Delete"}
                    </button>
                  </div>

                </div>
              </article>
            ))}
          </section>
        )}

        {/* REFRESH */}
        {!loading && videos.length > 0 && (
          <div className="mt-6 flex justify-center">
            <button
              type="button"
              onClick={loadVideos}
              className="text-sm font-semibold text-[#398F99] transition hover:text-[#286B99]"
            >
              Refresh library
            </button>
          </div>
        )}

      </div>
    </main>
  );
}
