"use client";

import { useState } from "react";
import SideBar from "@/components/common/SideBar";
import { Send, FileText } from "lucide-react";
import { motion } from "framer-motion";
import { Textarea } from "@/components/ui/textarea";
import Image from "next/image";
import { useMutation } from "@tanstack/react-query";
import { createChat, uploadFile } from "@/services/auth.service";
import { UploadResponse} from "@/types/auth.types"

export default function NotesAI() {
  const [input, setInput] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [uploadedFileUrl, setUploadedFileUrl] = useState<string | null>(null);

  const suggestions = [
    "Summarize my notes",
    "Explain in simple words",
    "Make quiz questions",
    "Convert to bullet points",
  ];

  const uploadMutation = useMutation<UploadResponse, Error, FormData>({
    mutationFn: uploadFile,
    onSuccess: (data) => {
      const url = data?.fileUrl || data?.url || "";
      setUploadedFileUrl(url);
    },
  });

  const chatMutation = useMutation<ChatResponse, Error, FormData>({
    mutationFn: createChat,
    onSuccess: () => {
      setInput("");
      setFile(null);
      setPreview(null);
      setUploadedFileUrl(null);
    },
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    if (!selected) return;

    setFile(selected);

    if (preview) {
      URL.revokeObjectURL(preview);
    }

    if (selected.type.startsWith("image/")) {
      const url = URL.createObjectURL(selected);
      setPreview(url);
    } else {
      setPreview(null);
    }

    const formData = new FormData();
    formData.append("file", selected);

    uploadMutation.mutate(formData);
  };

  const handleCreateChat = () => {
    if (!input && !uploadedFileUrl) return;

    const formData = new FormData();
    formData.append("message", input);

    if (uploadedFileUrl) {
      formData.append("fileUrl", uploadedFileUrl);
    }

    chatMutation.mutate(formData);
  };

  return (
    <div className="flex h-screen w-full bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="hidden md:block">
        <SideBar />
      </div>

      <div className="flex-1 flex flex-col items-center justify-center px-4 sm:px-6">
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

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-xl sm:max-w-2xl"
        >
          <div className="border bg-white rounded-2xl px-4 py-3 shadow-md space-y-3">
            {file && (
              <div className="flex items-center gap-3 bg-gray-100 p-3 rounded-xl">
                {preview ? (
                  <div className="relative w-12 h-12">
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
                <span className="text-sm truncate">{file.name}</span>

                {uploadMutation.isPending && (
                  <span className="text-xs text-blue-500">Uploading...</span>
                )}
                {uploadedFileUrl && (
                  <span className="text-xs text-green-500">Uploaded ✓</span>
                )}
              </div>
            )}

            <div className="flex items-end gap-3">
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
                className="flex-1 resize-none border-none shadow-none focus-visible:ring-0 text-sm min-h-[40px] max-h-[120px]"
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    handleCreateChat();
                  }
                }}
              />

              <button
                onClick={handleCreateChat}
                disabled={
                  chatMutation.isPending ||
                  uploadMutation.isPending ||
                  (!input && !uploadedFileUrl)
                }
                className="p-2 rounded-full hover:bg-gray-100 disabled:opacity-50"
              >
                <Send size={18} />
              </button>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-2 justify-center">
            {suggestions.map((item, i) => (
              <button
                key={i}
                onClick={() => setInput(item)}
                className="px-4 py-2 text-sm bg-white border rounded-full hover:bg-gray-100 shadow-sm"
              >
                {item}
              </button>
            ))}
          </div>
        </motion.div>

        {(chatMutation.isPending || uploadMutation.isPending) && (
          <p className="mt-4 text-sm text-gray-500 animate-pulse">
            Processing...
          </p>
        )}
      </div>
    </div>
  );
}