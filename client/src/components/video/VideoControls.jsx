import React from "react";
import { Mic, MicOff, Video, VideoOff, PhoneOff } from "lucide-react";

export default function VideoControls({
                                          audioEnabled,
                                          videoEnabled,
                                          onToggleAudio,
                                          onToggleVideo,
                                          onLeave
                                      }) {
    return (
        <div className="bg-card border-t border-border p-4 flex justify-center gap-4">
            <button
                onClick={onToggleAudio}
                className={`px-5 py-3 rounded-xl flex items-center gap-2 ${
                    audioEnabled
                        ? "bg-secondary text-foreground"
                        : "bg-red-600 text-white"
                }`}
            >
                {audioEnabled ? <Mic className="w-4 h-4" /> : <MicOff className="w-4 h-4" />}
                {audioEnabled ? "Couper micro" : "Activer micro"}
            </button>

            <button
                onClick={onToggleVideo}
                className={`px-5 py-3 rounded-xl flex items-center gap-2 ${
                    videoEnabled
                        ? "bg-secondary text-foreground"
                        : "bg-red-600 text-white"
                }`}
            >
                {videoEnabled ? <Video className="w-4 h-4" /> : <VideoOff className="w-4 h-4" />}
                {videoEnabled ? "Couper caméra" : "Activer caméra"}
            </button>

            <button
                onClick={onLeave}
                className="px-5 py-3 rounded-xl bg-red-700 text-white flex items-center gap-2"
            >
                <PhoneOff className="w-4 h-4" />
                Quitter
            </button>
        </div>
    );
}