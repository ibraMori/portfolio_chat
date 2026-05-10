import React, { useEffect, useRef, useState } from "react";
import { MessageCircle, Send, X } from "lucide-react";

export default function VideoChat({ socket, roomId, userName }) {
    const [open, setOpen] = useState(false);
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState("");
    const bottomRef = useRef(null);

    useEffect(() => {
        if (!socket) return;

        const handleMessage = (message) => {
            setMessages((prev) => [...prev, message]);
        };

        socket.on("video:chat-message", handleMessage);

        return () => {
            socket.off("video:chat-message", handleMessage);
        };
    }, [socket]);

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);

    const sendMessage = (e) => {
        e.preventDefault();

        if (!input.trim()) return;

        socket.emit("video:chat-message", {
            roomId,
            message: input.trim(),
            userName
        });

        setInput("");
    };

    return (
        <div className="absolute right-0 top-0 h-full z-50 pointer-events-none">
            {!open && (
                <button
                    onClick={() => setOpen(true)}
                    className="pointer-events-auto absolute right-4 top-1/2 bg-primary text-primary-foreground px-3 py-2 rounded-xl shadow"
                >
                    <MessageCircle className="w-5 h-5" />
                </button>
            )}

            {open && (
                <div className="pointer-events-auto h-full w-80 bg-card border-l border-border shadow-xl flex flex-col">
                    <div className="p-4 bg-primary text-primary-foreground flex justify-between items-center">
                        <h3 className="font-semibold">Discussion</h3>

                        <button onClick={() => setOpen(false)}>
                            <X className="w-4 h-4" />
                        </button>
                    </div>

                    <div className="flex-1 overflow-y-auto p-4 space-y-3">
                        {messages.map((msg) => (
                            <div
                                key={msg.id}
                                className={`p-3 rounded-xl text-sm ${
                                    msg.userName === userName
                                        ? "bg-primary/20 ml-8"
                                        : "bg-secondary mr-8"
                                }`}
                            >
                                <div className="text-xs text-muted-foreground">
                                    {msg.userName}
                                </div>

                                <div>{msg.message}</div>
                            </div>
                        ))}

                        <div ref={bottomRef} />
                    </div>

                    <form onSubmit={sendMessage} className="p-4 border-t border-border flex gap-2">
                        <input
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            placeholder="Message..."
                            className="flex-1 px-3 py-2 bg-secondary rounded-xl outline-none text-sm"
                        />

                        <button className="w-10 h-10 bg-primary text-primary-foreground rounded-xl flex items-center justify-center">
                            <Send className="w-4 h-4" />
                        </button>
                    </form>
                </div>
            )}
        </div>
    );
}