import React, { useEffect, useMemo, useState } from "react";
import { io } from "socket.io-client";
import useWebRTC from "@/hooks/useWebRTC";
import VideoGrid from "./VideoGrid";
import VideoControls from "./VideoControls";
import VideoChat from "./VideoChat";
import Whiteboard from "./Whiteboard";

const SERVER_URL = import.meta.env.VITE_CHAT_SERVER_URL || "http://localhost:3000";

export default function VideoRoom({ roomId, userName, onLeave }) {
    const [socket, setSocket] = useState(null);
    const [connected, setConnected] = useState(false);
    const [mediaStarted, setMediaStarted] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        const s = io(SERVER_URL, {
            transports: ["websocket"]
        });

        setSocket(s);

        s.on("connect", () => setConnected(true));
        s.on("disconnect", () => setConnected(false));

        return () => {
            s.disconnect();
        };
    }, []);

    const {
        localStream,
        remoteStreams,
        participants,
        connectionStatus,
        audioEnabled,
        videoEnabled,
        startMedia,
        toggleAudio,
        toggleVideo,
        leaveCall
    } = useWebRTC(socket, roomId, userName);

    const participantMap = useMemo(() => {
        const map = new Map();
        participants.forEach((p) => map.set(p.id, p));
        return map;
    }, [participants]);

    const handleStart = async () => {
        try {
            await startMedia();
            setMediaStarted(true);
        } catch {
            setError("Impossible d'accéder à la caméra ou au microphone.");
        }
    };

    const handleLeave = () => {
        leaveCall();
        onLeave();
    };

    if (!connected) {
        return (
            <div className="h-full bg-background flex items-center justify-center">
                <p className="text-muted-foreground">Connexion au serveur...</p>
            </div>
        );
    }

    if (!mediaStarted) {
        return (
            <div className="h-full bg-background flex items-center justify-center p-6">
                <div className="max-w-md w-full bg-card border border-border rounded-3xl p-8 text-center">
                    <h2 className="font-playfair text-3xl font-bold">
                        Rejoindre l’appel
                    </h2>

                    <p className="text-sm text-muted-foreground mt-2 break-all">
                        Salle : {roomId}
                    </p>

                    {error && (
                        <p className="text-destructive text-sm mt-4">
                            {error}
                        </p>
                    )}

                    <button
                        onClick={handleStart}
                        className="w-full mt-6 bg-primary text-primary-foreground py-3 rounded-xl font-medium"
                    >
                        Démarrer caméra et micro
                    </button>

                    <button
                        onClick={handleLeave}
                        className="w-full mt-3 border border-border py-3 rounded-xl"
                    >
                        Retour
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="h-full bg-background flex flex-col">
            <div className="bg-card border-b border-border px-5 py-4 flex justify-between items-center">
                <div>
                    <h1 className="font-playfair text-xl font-bold">
                        Video Conference
                    </h1>

                    <p className="text-xs text-muted-foreground break-all">
                        Salle : {roomId}
                    </p>

                    <p className="text-xs text-primary mt-1">
                        Statut : {connectionStatus}
                    </p>
                </div>

                <div className="text-sm text-muted-foreground">
                    {participants.length + 1} participant(s)
                </div>
            </div>

            <div className="flex-1 overflow-auto">
                <VideoGrid
                    localStream={localStream}
                    remoteStreams={remoteStreams}
                    participantMap={participantMap}
                    userName={userName}
                />
            </div>

            <VideoControls
                audioEnabled={audioEnabled}
                videoEnabled={videoEnabled}
                onToggleAudio={toggleAudio}
                onToggleVideo={toggleVideo}
                onLeave={handleLeave}
            />

            <VideoChat
                socket={socket}
                roomId={roomId}
                userName={userName}
            />

            <Whiteboard
                socket={socket}
                roomId={roomId}
            />
        </div>
    );
}