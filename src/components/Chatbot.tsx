
"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import api from "@/lib/api";

interface Message {
    role: "user" | "bot";
    text: string;
}

export default function Chatbot() {
    const [isOpen, setIsOpen] = useState(false);
    const [input, setInput] = useState("");
    const [sending, setSending] = useState(false);

    const [messages, setMessages] = useState<Message[]>([
        {
            role: "bot",
            text: "Hello! Welcome to RedBridge. I'm your blood donation assistant. How can I help you today?",
        },
    ]);

    const messagesEndRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({
            behavior: "smooth",
        });
    }, [messages, sending]);

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        const userMessage = input.trim();

        if (!userMessage || sending) return;

        setMessages((previous) => [
            ...previous,
            { role: "user", text: userMessage },
        ]);

        setInput("");
        setSending(true);

        try {
            const response = await api.post("/chatbot", {
                message: userMessage,
            });

            setMessages((previous) => [
                ...previous,
                {
                    role: "bot",
                    text: response.data.reply || "Sorry, I couldn't generate a response.",
                },
            ]);
        } catch {
            setMessages((previous) => [
                ...previous,
                {
                    role: "bot",
                    text: "Sorry, I'm temporarily unavailable. Please try again.",
                },
            ]);
        } finally {
            setSending(false);
        }
    };

    return (
        <div className="fixed bottom-5 right-5 z-50">
            {isOpen && (
                <div className="mb-4 flex h-[480px] w-[340px] max-w-[calc(100vw-40px)] flex-col overflow-hidden rounded-2xl border bg-white shadow-2xl sm:w-[380px]">
                    <div className="flex items-center justify-between bg-red-600 px-5 py-4 text-white">
                        <div>
                            <h2 className="font-bold">RedBridge Assistant</h2>
                            <p className="text-xs text-red-100">
                                Blood donation support
                            </p>
                        </div>

                        <button
                            type="button"
                            onClick={() => setIsOpen(false)}
                            aria-label="Close chatbot"
                            className="text-2xl hover:text-red-200"
                        >
                            ×
                        </button>
                    </div>

                    <div className="flex-1 space-y-4 overflow-y-auto bg-gray-50 p-4">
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
                                    className={`max-w-[85%] whitespace-pre-wrap rounded-xl px-4 py-3 text-sm ${
                                        message.role === "user"
                                            ? "bg-red-600 text-white"
                                            : "border bg-white text-gray-800"
                                    }`}
                                >
                                    {message.text}
                                </div>
                            </div>
                        ))}

                        {sending && (
                            <div className="w-fit rounded-xl border bg-white px-4 py-3 text-sm text-gray-500">
                                Thinking...
                            </div>
                        )}

                        <div ref={messagesEndRef} />
                    </div>

                    <form
                        onSubmit={handleSubmit}
                        className="flex gap-2 border-t bg-white p-3"
                    >
                        <input
                            type="text"
                            value={input}
                            onChange={(event) => setInput(event.target.value)}
                            placeholder="Ask about blood donation..."
                            disabled={sending}
                            className="min-w-0 flex-1 rounded-lg border px-3 py-2 text-sm outline-none focus:border-red-500"
                        />

                        <button
                            type="submit"
                            disabled={sending || !input.trim()}
                            className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-50"
                        >
                            Send
                        </button>
                    </form>

                    <p className="bg-white px-3 pb-2 text-center text-xs text-gray-400">
                        For personal medical advice, consult a healthcare professional.
                    </p>
                </div>
            )}

            <button
                type="button"
                onClick={() => setIsOpen((previous) => !previous)}
                aria-label={isOpen ? "Close chatbot" : "Open chatbot"}
                className="ml-auto flex h-14 w-14 items-center justify-center rounded-full bg-red-600 text-2xl text-white shadow-lg transition hover:scale-105 hover:bg-red-700"
            >
                {isOpen ? "×" : "💬"}
            </button>
        </div>
    );
}
