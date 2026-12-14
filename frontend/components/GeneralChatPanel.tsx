
"use client";

import { useEffect, useRef, useState } from "react";
import { sendGeneralMessage } from "@/lib/api";

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

type Conversation = {
  id: string;
  title: string;
  messages: ChatMessage[];
};

const STORAGE_KEY = "study-ai-conversations";

const suggestions = [
  {
    title: "Explain a concept",
    prompt: "Explain a difficult concept in simple terms with an example.",
    icon: "✦",
  },
  {
    title: "Help with coding",
    prompt: "Help me understand a programming problem step by step.",
    icon: "⌘",
  },
  {
    title: "Prepare for exams",
    prompt: "Help me create a focused study plan for my upcoming exams.",
    icon: "▤",
  },
  {
    title: "Explore something new",
    prompt: "Teach me something interesting that I probably don't know.",
    icon: "✧",
  },
];

export default function GeneralChatPanel() {
  const bottomRef = useRef<HTMLDivElement>(null);

  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [historyLoaded, setHistoryLoaded] = useState(false);

  // LOAD SAVED CONVERSATIONS
  useEffect(() => {
    try {
      const savedConversations = localStorage.getItem(STORAGE_KEY);

      if (savedConversations) {
        const parsed = JSON.parse(savedConversations);

        if (Array.isArray(parsed)) {
          setConversations(parsed);
        }
      }
    } catch (error) {
      console.error("Could not load conversations:", error);
    } finally {
      setHistoryLoaded(true);
    }
  }, []);

  // SAVE CONVERSATIONS WHENEVER THEY CHANGE
  useEffect(() => {
    if (!historyLoaded) return;

    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(conversations)
      );
    } catch (error) {
      console.error("Could not save conversations:", error);
    }
  }, [conversations, historyLoaded]);

  // AUTO-SCROLL TO LATEST MESSAGE
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  // START A NEW CHAT
  function startNewChat() {
    setMessages([]);
    setActiveId(null);
    setInput("");
    setError("");
  }

  // OPEN AN EXISTING CONVERSATION
  function openConversation(conversation: Conversation) {
    setActiveId(conversation.id);
    setMessages(conversation.messages);
    setInput("");
    setError("");
  }

  // SEND MESSAGE
  async function handleSend(customPrompt?: string) {
    const question = (customPrompt ?? input).trim();

    if (!question || loading) return;

    const previousMessages = [...messages];

    const userMessage: ChatMessage = {
      role: "user",
      content: question,
    };

    const updatedMessages = [
      ...previousMessages,
      userMessage,
    ];

    setMessages(updatedMessages);
    setInput("");
    setLoading(true);
    setError("");

    try {
      const response = await sendGeneralMessage(
        question,
        previousMessages
      );

      const assistantMessage: ChatMessage = {
        role: "assistant",
        content: response.answer,
      };

      const finalMessages = [
        ...updatedMessages,
        assistantMessage,
      ];

      setMessages(finalMessages);

      if (activeId) {
        setConversations((previous) =>
          previous.map((conversation) =>
            conversation.id === activeId
              ? {
                  ...conversation,
                  messages: finalMessages,
                }
              : conversation
          )
        );
      } else {
        const newId = Date.now().toString();

        const newConversation: Conversation = {
          id: newId,
          title:
            question.length > 28
              ? question.slice(0, 28) + "..."
              : question,
          messages: finalMessages,
        };

        setConversations((previous) => [
          newConversation,
          ...previous,
        ]);

        setActiveId(newId);
      }
    } catch (err) {
      console.error("Chat error:", err);

      setError(
        "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  // ENTER TO SEND, SHIFT + ENTER FOR NEW LINE
  function handleKeyDown(
    event: React.KeyboardEvent<HTMLTextAreaElement>
  ) {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      handleSend();
    }
  }

  return (
    <section className="flex h-[calc(100vh-110px)] min-h-[560px] w-full flex-col overflow-hidden rounded-[24px] border border-[#EDF1F2] bg-white text-[#263B50] shadow-[0_5px_18px_rgba(40,80,90,0.05)]">

      {/* CHAT HEADER */}
      <header className="flex shrink-0 items-center justify-between gap-3 border-b border-[#EDF1F2] px-5 py-4 sm:px-6">
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#E6F4F4] text-[#39999D]">
            ✦
          </div>

          <div>
            <h1 className="text-base font-bold text-[#203653] sm:text-lg">
              AI Learning Assistant
            </h1>

            <p className="text-xs text-[#91A2AE]">
              Your personal study companion
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={startNewChat}
          className="shrink-0 rounded-full bg-[#70C5C7] px-4 py-2.5 text-xs font-semibold text-white transition-all hover:bg-[#55AEB5] hover:shadow-md"
        >
          + New chat
        </button>
      </header>

      {/* CHAT BODY AND HISTORY */}
      <div className="flex min-h-0 flex-1 flex-col lg:flex-row">

        {/* CHAT HISTORY */}
        <aside className="hidden w-[220px] shrink-0 flex-col border-r border-[#EDF1F2] bg-[#FAFCFC] p-4 lg:flex">

          {/* RECENT CHATS HEADER */}
          <div className="mb-4 flex items-center justify-between">
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#9AAAB3]">
              Recent chats
            </p>

            <button
              type="button"
              onClick={startNewChat}
              title="Start a new chat"
              aria-label="Start a new chat"
              className="flex h-7 w-7 items-center justify-center rounded-lg text-[#39999D] transition hover:bg-[#E6F4F4]"
            >
              <span className="text-xl leading-none">+</span>
            </button>
          </div>

          {/* CONVERSATION LIST */}
          <div className="min-h-0 flex-1 space-y-2 overflow-y-auto">

            {!historyLoaded ? (
              <p className="py-4 text-xs text-[#A0AFB7]">
                Loading conversations...
              </p>
            ) : conversations.length === 0 ? (
              <p className="py-4 text-xs leading-5 text-[#A0AFB7]">
                Your conversations will appear here.
              </p>
            ) : (
              conversations.map((conversation) => (
                <button
                  key={conversation.id}
                  type="button"
                  onClick={() => openConversation(conversation)}
                  className={`w-full rounded-xl px-3 py-3 text-left text-xs transition-all ${
                    activeId === conversation.id
                      ? "bg-[#E5F3F3] font-semibold text-[#398F99]"
                      : "text-[#718795] hover:bg-[#F0F7F7]"
                  }`}
                >
                  <span className="block truncate">
                    {conversation.title}
                  </span>
                </button>
              ))
            )}

          </div>
        </aside>

        {/* CHAT MESSAGES */}
        <section className="flex min-h-0 min-w-0 flex-1 flex-col">

          {/* MESSAGE AREA */}
          <div className="min-h-0 flex-1 overflow-y-auto px-4 py-5 sm:px-6 lg:px-8">

            {messages.length === 0 ? (
             <div className="mx-auto flex min-h-full max-w-[650px] translate-y-4 flex-col justify-center">

                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E6F4F4] text-3xl text-[#39999D]">
                  ✦
                </div>

                <p className="text-sm font-semibold text-[#70AEB0]">
                  YOUR AI STUDY COMPANION
                </p>

                <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#203653] sm:text-3xl">
                  What would you like to learn today?
                </h2>

                <p className="mt-3 max-w-[480px] text-sm leading-6 text-[#8195A6]">
                  Ask questions, understand difficult concepts,
                  get coding help, or prepare for your exams.
                  I'm here to help you learn.
                </p>

                {/* SUGGESTIONS */}
                <div className="mt-8 grid gap-3 sm:grid-cols-2">
                  {suggestions.map((suggestion) => (
                    <button
                      key={suggestion.title}
                      type="button"
                      onClick={() =>
                        handleSend(suggestion.prompt)
                      }
                      disabled={loading}
                      className="group rounded-2xl border border-[#EAF0F1] bg-white p-4 text-left transition-all duration-200 hover:-translate-y-1 hover:border-[#B8DDDD] hover:bg-[#F8FCFC] hover:shadow-md disabled:opacity-50"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-lg text-[#55AEB5]">
                          {suggestion.icon}
                        </span>

                        <span className="text-sm text-[#A5B6BE] transition-transform group-hover:translate-x-1">
                          →
                        </span>
                      </div>

                      <h3 className="mt-3 text-sm font-semibold text-[#36536A]">
                        {suggestion.title}
                      </h3>

                      <p className="mt-1 text-xs leading-5 text-[#91A2AE]">
                        {suggestion.prompt}
                      </p>
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="mx-auto max-w-[720px] space-y-6">

                {messages.map((message, index) => (
                  <div
                    key={index}
                    className={`flex gap-3 ${
                      message.role === "user"
                        ? "justify-end"
                        : "justify-start"
                    }`}
                  >
                    {message.role === "assistant" && (
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#E6F4F4] text-[#39999D]">
                        ✦
                      </div>
                    )}

                    <div
                      className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-4 py-3 text-sm leading-6 ${
                        message.role === "user"
                          ? "rounded-br-md bg-[#367EAD] text-white"
                          : "rounded-bl-md border border-[#EDF1F2] bg-[#F8FBFB] text-[#405B70]"
                      }`}
                    >
                      {message.content}
                    </div>
                  </div>
                ))}

                {loading && (
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#E6F4F4] text-[#39999D]">
                      ✦
                    </div>

                    <div className="rounded-2xl bg-[#F5F9F9] px-4 py-3 text-sm text-[#91A2AE]">
                      Thinking...
                    </div>
                  </div>
                )}

                <div ref={bottomRef} />
              </div>
            )}

            {error && (
              <p className="mx-auto mt-4 max-w-[720px] rounded-xl bg-red-50 px-4 py-3 text-sm text-red-500">
                {error}
              </p>
            )}
          </div>

          {/* MESSAGE INPUT */}
          <div className="shrink-0 border-t border-[#EDF1F2] bg-white px-4 py-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-[720px]">

              <div className="flex items-end gap-3 rounded-2xl border border-[#E5ECEE] bg-[#FAFCFC] p-2 transition-all focus-within:border-[#91CACA] focus-within:shadow-[0_0_0_3px_rgba(112,197,199,0.12)]">

                <textarea
                  value={input}
                  onChange={(event) =>
                    setInput(event.target.value)
                  }
                  onKeyDown={handleKeyDown}
                  placeholder="Ask me anything..."
                  rows={1}
                  className="max-h-32 min-h-[42px] flex-1 resize-none bg-transparent px-3 py-3 text-sm text-[#36536A] outline-none placeholder:text-[#A4B3BB]"
                />

                <button
                  type="button"
                  onClick={() => handleSend()}
                  disabled={!input.trim() || loading}
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#70C5C7] text-lg text-white transition-all hover:bg-[#55AEB5] disabled:cursor-not-allowed disabled:opacity-40"
                  aria-label="Send message"
                >
                  ↑
                </button>
              </div>

              <p className="mt-2 text-center text-[10px] text-[#A4B3BB]">
                Study AI can make mistakes. Verify important information.
              </p>
            </div>
          </div>
        </section>
      </div>
    </section>
  );
}
