"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Plus, MessageSquare } from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";

type Chat = {
    id: string;
    title: string;
    date: string;
};

export default function SideBar() {
    const router = useRouter();

    const chats: Chat[] = [
        { id: "1", title: "AI Notes", date: "Today" },
        { id: "2", title: "Search AI", date: "Today" },
        { id: "3", title: "React Notes Summary", date: "Yesterday" },
        { id: "4", title: "AI Project Ideas", date: "Yesterday" },
        { id: "5", title: "Startup Plan", date: "Last 7 days" },
    ];

    const grouped = chats.reduce((acc: Record<string, Chat[]>, chat) => {
        if (!acc[chat.date]) acc[chat.date] = [];
        acc[chat.date].push(chat);
        return acc;
    }, {});

    return (
        <div className="w-72 h-screen bg-white border-r flex flex-col justify-between">

            <div className="p-4">
                <h2 className="text-lg font-semibold mb-4">Notes AI</h2>

                <Button
                    onClick={() => router.push("/")}
                    className="w-full mb-5 flex items-center justify-center gap-2 rounded-xl"
                >
                    <Plus size={16} /> New Chat
                </Button>

                <div className="overflow-y-auto max-h-[70vh] pr-1">
                    {Object.keys(grouped).map((group) => (
                        <div key={group} className="mb-5">
                            <p className="text-xs text-muted-foreground mb-2 px-1">
                                {group}
                            </p>

                            <div className="space-y-1">
                                {grouped[group].map((chat) => (
                                    <motion.div
                                        key={chat.id}
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                        onClick={() => router.push(`/chat/${chat.id}`)}
                                        className="flex items-center gap-3 px-3 py-2 rounded-xl cursor-pointer hover:bg-muted transition"
                                    >
                                        <MessageSquare size={16} className="text-muted-foreground" />
                                        <span className="text-sm truncate">
                                            {chat.title}
                                        </span>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="p-4 border-t">
                <div className="flex items-center gap-3 rounded-xl border p-3 bg-muted/50">

                    <div className="relative w-10 h-10">
                        <Image
                            src="/profile.svg"
                            alt="profile"
                            fill
                            className="rounded-full object-cover"
                        />
                    </div>

                    <div>
                        <p className="text-sm font-medium">Sohit</p>
                        <p className="text-xs text-muted-foreground">Free Plan</p>
                    </div>

                </div>
            </div>
        </div>
    );
}