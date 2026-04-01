"use client";

import { useState, useRef, useEffect } from "react";
import { useParams } from "next/navigation";
import SideBar from "@/components/common/SideBar";
import { Send } from "lucide-react";
import { motion } from "framer-motion";
import { Textarea } from "@/components/ui/textarea";

type Message = {
  role: "user" | "ai";
  content: string;
};

export default function ChatPage() {
  const params = useParams();
  const chatId = params.chatId as string;

  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "ai",
      content: `Chat ${chatId} ready 🚀 Paste notes & ask anything.`,
    },
  ]);

  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const streamResponse = async (text: string) => {
    let current = "";

    for (let i = 0; i < text.length; i++) {
      current += text[i];

      setMessages((prev) => {
        const updated = [...prev];
        updated[updated.length - 1] = {
          role: "ai",
          content: current,
        };
        return updated;
      });

      await new Promise((res) => setTimeout(res, 20));
    }
  };

  const generateAIResponse = (text: string) => {
    if (!text) return "Please add notes first 📄";

    if (text.toLowerCase().includes("summary")) {
      return "Summary:\n" + text.slice(0, 150) + "...";
    }

    if (text.toLowerCase().includes("explain")) {
      return "Simple Explanation:\n" + text;
    }

    if (text.toLowerCase().includes("quiz")) {
      return "Q1: What is the main idea?\nQ2: Explain key concept.";
    }

    return "Based on your notes:\n" + text.slice(0, 120);
  };

  const handleSend = async () => {
    if (!input.trim()) return;

    const userInput = input;
    const aiReply = generateAIResponse(userInput);

    setMessages((prev) => [
      ...prev,
      { role: "user", content: userInput },
      { role: "ai", content: "" },
    ]);

    setInput("");

    await streamResponse(aiReply);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex h-screen w-full bg-gradient-to-br from-gray-50 to-gray-100">
      
      <div className="hidden md:block">
        <SideBar />
      </div>

      <div className="flex-1 flex flex-col">

        <div className="flex items-center gap-2 px-4 sm:px-6 py-4 border-b bg-white">
          <h2 className="font-semibold text-base sm:text-lg">
            Notes AI • Chat {chatId}
          </h2>
        </div>

       
        <div className="flex-1 overflow-y-auto px-3 sm:px-6 py-4 space-y-4">
          {messages.map((msg, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex ${
                msg.role === "user" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`max-w-[90%] sm:max-w-xl px-4 py-3 rounded-2xl text-sm whitespace-pre-line ${
                  msg.role === "user"
                    ? "bg-[#efecec] text-black rounded-br-none"
                    : "bg-white "
                }`}
              >
                {msg.content || "Typing..."}
              </div>
            </motion.div>
          ))}

          <div ref={bottomRef} />
        </div>

      
        <div className="p-3 sm:p-4 border-t bg-white sticky bottom-0">
          <div className="flex items-end gap-2 border rounded-2xl px-3 py-2 shadow-sm">
            <Textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask anything about your notes..."
              className="border-none focus-visible:ring-0 resize-none text-sm min-h-[40px] max-h-[120px]"
            />

            <button
              onClick={handleSend}
              className="p-2 rounded-full hover:bg-gray-100 transition"
            >
              <Send size={18} />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}