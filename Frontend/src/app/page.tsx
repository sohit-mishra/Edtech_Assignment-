"use client";

import { useState } from "react";
import SideBar from "@/components/common/SideBar";
import { Send, FileText } from "lucide-react";
import { motion } from "framer-motion";
import { Textarea } from "@/components/ui/textarea";
import Image from "next/image";

export default function NotesAI() {
  const [input, setInput] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);

  const suggestions = [
    "Summarize my notes",
    "Explain in simple words",
    "Make quiz questions",
    "Convert to bullet points",
  ];

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    if (!selected) return;

    setFile(selected);

    if (selected.type.startsWith("image/")) {
      const url = URL.createObjectURL(selected);
      setPreview(url);
    } else {
      setPreview(null);
    }
  };

  return (
    <div className="flex h-screen w-full bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Sidebar (hidden on mobile) */}
      <div className="hidden md:block">
        <SideBar />
      </div>

      <div className="flex-1 flex flex-col items-center justify-center px-4 sm:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8 sm:mb-10"
        >
          <h1 className="text-2xl sm:text-3xl font-semibold">
            Turn your notes into insights
          </h1>
          <p className="text-gray-500 text-xs sm:text-sm mt-1">
            Upload, paste, or ask anything from your notes
          </p>
        </motion.div>

        {/* Input Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-xl sm:max-w-2xl"
        >
          <div className="border bg-white rounded-2xl px-3 sm:px-4 py-3 shadow-md space-y-3">

            {/* File Preview */}
            {file && (
              <div className="flex items-center gap-3 bg-gray-100 p-2 sm:p-3 rounded-xl">
                {preview ? (
                  <div className="relative w-10 h-10 sm:w-12 sm:h-12">
                    <Image
                      src={preview}
                      alt="preview"
                      fill
                      className="object-cover rounded-md"
                    />
                  </div>
                ) : (
                  <FileText size={18} />
                )}
                <span className="text-xs sm:text-sm truncate">
                  {file.name}
                </span>
              </div>
            )}

            {/* Input Row */}
            <div className="flex items-end gap-2 sm:gap-3">
              <label className="cursor-pointer p-2 rounded-full hover:bg-gray-100">
                <FileText size={18} />
                <input
                  type="file"
                  accept=".png,.jpg,.jpeg,.pdf,.doc,.docx"
                  className="hidden"
                  onChange={handleFileChange}
                />
              </label>

              <Textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Paste notes or ask a question..."
                className="flex-1 resize-none border-none shadow-none focus-visible:ring-0 focus:outline-none text-sm min-h-[40px] max-h-[120px]"
              />

              <button className="p-2 rounded-full hover:bg-gray-100">
                <Send size={18} />
              </button>
            </div>
          </div>

          {/* Suggestions */}
          <div className="mt-4 sm:mt-6 flex flex-wrap gap-2 justify-center">
            {suggestions.map((item, i) => (
              <button
                key={i}
                onClick={() => setInput(item)}
                className="px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm bg-white border rounded-full hover:bg-gray-100 shadow-sm"
              >
                {item}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Modes */}
        <div className="mt-6 sm:mt-8 flex flex-wrap gap-2 sm:gap-3 justify-center">
          {["Study", "Explain", "Summary"].map((mode, i) => (
            <motion.button
              key={i}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-white border shadow-sm hover:bg-gray-100 text-xs sm:text-sm"
            >
              {mode} Mode
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  );
}
