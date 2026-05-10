import React, { useState } from "react";
import { Video, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import VideoRoom from "./VideoRoom.jsx";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000/api";

export default function VideoConference() {
    const [open, setOpen] = useState(false);
    const [screen, setScreen] = useState("home");
    const [roomId, setRoomId] = useState("");
    const [activeRoomId, setActiveRoomId] = useState("");
    const [userName, setUserName] = useState("");
    const [error, setError] = useState("");

    const createRoom = async () => {
        if (!userName.trim()) {
            setError("Entrez votre nom.");
            return;
        }

        try {
            const response = await fetch(`${API_URL}/video/rooms`, {
                method: "POST"
            });

            const data = await response.json();

            setActiveRoomId(data.roomId);
            setScreen("room");
            setError("");
        } catch {
            setError("Impossible de créer la salle.");
        }
    };

    const joinRoom = async (e) => {
        e.preventDefault();

        if (!userName.trim()) {
            setError("Entrez votre nom.");
            return;
        }

        if (!roomId.trim()) {
            setError("Entrez un Room ID.");
            return;
        }

        try {
            const response = await fetch(`${API_URL}/video/rooms/${roomId}`);
            const data = await response.json();

            if (!data.exists) {
                setError("Cette salle n'existe pas.");
                return;
            }

            setActiveRoomId(roomId);
            setScreen("room");
            setError("");
        } catch {
            setError("Impossible de rejoindre la salle.");
        }
    };

    const closeConference = () => {
        setScreen("home");
        setActiveRoomId("");
        setOpen(false);
    };

    return (
        <div className="fixed bottom-6 right-6 z-50">
            <AnimatePresence>
                {open && (
                    <motion.div
                        initial={{ opacity: 0, y: 20, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.95 }}
                        className="fixed inset-4 md:inset-8 bg-background border border-border rounded-3xl shadow-2xl overflow-hidden z-50"
                    >
                        {screen === "room" ? (
                            <VideoRoom
                                roomId={activeRoomId}
                                userName={userName || "Utilisateur"}
                                onLeave={closeConference}
                            />
                        ) : (
                            <div className="h-full flex items-center justify-center p-6 bg-gradient-to-br from-background via-background to-primary/10">
                                <div className="w-full max-w-md bg-card border border-border rounded-3xl p-8 shadow-xl">
                                    <div className="flex justify-between items-center mb-6">
                                        <div>
                                            <h2 className="font-playfair text-3xl font-bold">
                                                Appel vidéo
                                            </h2>
                                            <p className="text-muted-foreground text-sm mt-1">
                                                Créez ou rejoignez une salle WebRTC.
                                            </p>
                                        </div>

                                        <button
                                            onClick={() => setOpen(false)}
                                            className="w-10 h-10 rounded-full border border-border flex items-center justify-center"
                                        >
                                            <X className="w-4 h-4" />
                                        </button>
                                    </div>

                                    {error && (
                                        <p className="mb-4 text-sm text-destructive">
                                            {error}
                                        </p>
                                    )}

                                    <input
                                        value={userName}
                                        onChange={(e) => setUserName(e.target.value)}
                                        placeholder="Votre nom"
                                        className="w-full mb-4 px-4 py-3 rounded-xl bg-secondary border border-border outline-none"
                                    />

                                    <button
                                        onClick={createRoom}
                                        className="w-full bg-primary text-primary-foreground py-3 rounded-xl font-medium mb-5"
                                    >
                                        Créer une salle
                                    </button>

                                    <form onSubmit={joinRoom} className="space-y-4">
                                        <input
                                            value={roomId}
                                            onChange={(e) => setRoomId(e.target.value)}
                                            placeholder="Room ID"
                                            className="w-full px-4 py-3 rounded-xl bg-secondary border border-border outline-none"
                                        />

                                        <button
                                            type="submit"
                                            className="w-full border border-primary text-primary py-3 rounded-xl font-medium"
                                        >
                                            Rejoindre une salle
                                        </button>
                                    </form>
                                </div>
                            </div>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>

            <motion.button
                onClick={() => setOpen(true)}
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
                className="w-14 h-14 bg-primary text-primary-foreground rounded-full flex items-center justify-center shadow-lg shadow-primary/30"
            >
                <Video className="w-6 h-6" />
            </motion.button>
        </div>
    );
}