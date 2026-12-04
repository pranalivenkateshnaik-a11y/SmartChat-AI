
"use client";

import { useState, useRef, useEffect } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

export default function Home() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, loading]);

  async function sendMessage(e) {
    e.preventDefault();

    if (!input.trim() || loading) return;

    const userMessage = {
      role: "user",
      content: input.trim(),
    };

    const updatedMessages = [...messages, userMessage];

    setMessages(updatedMessages);
    setInput("");
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messages: updatedMessages,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to get response");
      }

      const aiMessage = {
        role: "model",
        content: data.reply,
      };

      setMessages([...updatedMessages, aiMessage]);

    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  function clearChat() {
    setMessages([]);
    setError("");
  }

  return (
    <main className="min-h-screen bg-slate-950 text-white flex justify-center p-3 sm:p-6">

      <div className="w-full max-w-4xl flex flex-col h-[95vh] bg-slate-900 rounded-2xl border border-slate-800 shadow-2xl overflow-hidden">

        {/* Header */}
        <header className="flex items-center justify-between p-4 border-b border-slate-800">

          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-blue-600 flex items-center justify-center text-xl">
              ✨
            </div>

            <div>
              <h1 className="font-bold text-xl">
                SmartChat AI
              </h1>
              <p className="text-xs text-slate-400">
                Your intelligent AI assistant
              </p>
            </div>
          </div>

          <button
            onClick={clearChat}
            className="text-sm px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700"
          >
            New Chat
          </button>

        </header>

        {/* Chat Messages */}
        <section className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5">

          {messages.length === 0 && (
            <div className="h-full flex flex-col items-center justify-center text-center">

              <div className="text-5xl mb-4">🤖</div>

              <h2 className="text-2xl font-bold mb-2">
                Welcome to SmartChat AI!
              </h2>

              <p className="text-slate-400 max-w-md">
                Ask me anything. I can help with programming,
                education, science, technology and more.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-8 w-full max-w-lg">

                {[
                  "Explain artificial intelligence",
                  "Teach me Python basics",
                  "What is machine learning?",
                  "Give me project ideas",
                ].map((question) => (
                  <button
                    key={question}
                    onClick={() => setInput(question)}
                    className="text-left p-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-sm border border-slate-700"
                  >
                    {question}
                  </button>
                ))}

              </div>
            </div>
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
                className={`max-w-[90%] sm:max-w-[80%] rounded-2xl p-4 ${
                  message.role === "user"
                    ? "bg-blue-600 text-white"
                    : "bg-slate-800 text-slate-100"
                }`}
              >

                <p className="text-xs font-semibold mb-2 opacity-70">
                  {message.role === "user" ? "You" : "SmartChat AI"}
                </p>

                {message.role === "model" ? (
                  <div className="markdown-content text-sm leading-7 break-words">
                    <ReactMarkdown remarkPlugins={[remarkGfm]}>
                      {message.content}
                    </ReactMarkdown>
                  </div>
                ) : (
                  <p className="text-sm whitespace-pre-wrap break-words">
                    {message.content}
                  </p>
                )}

              </div>
            </div>
          ))}

          {loading && (
            <div className="flex justify-start">
              <div className="bg-slate-800 rounded-xl p-4 text-sm text-slate-300">
                <span className="animate-pulse">
                  SmartChat AI is thinking...
                </span>
              </div>
            </div>
          )}

          {error && (
            <div className="bg-red-950 border border-red-800 text-red-300 rounded-xl p-3 text-sm">
              {error}
              <button
                onClick={() => setError("")}
                className="ml-3 underline"
              >
                Dismiss
              </button>
            </div>
          )}

          <div ref={bottomRef} />

        </section>

        {/* Message Input */}
        <form
          onSubmit={sendMessage}
          className="p-4 border-t border-slate-800"
        >

          <div className="flex items-center gap-2 bg-slate-800 rounded-xl p-2 border border-slate-700">

            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask SmartChat anything..."
              className="flex-1 bg-transparent outline-none px-3 py-2 text-sm min-w-0"
              disabled={loading}
            />

            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="bg-blue-600 hover:bg-blue-500 disabled:opacity-40 disabled:cursor-not-allowed px-5 py-2 rounded-lg font-medium"
            >
              {loading ? "..." : "Send"}
            </button>

          </div>

          <p className="text-center text-xs text-slate-500 mt-3">
            SmartChat AI can make mistakes. Verify important information.
          </p>

        </form>

      </div>
    </main>
  );
}
