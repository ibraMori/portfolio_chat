import React, { useEffect, useRef } from "react";

function VideoTile({ stream, name, muted = false }) {
    const videoRef = useRef(null);

    useEffect(() => {
        if (videoRef.current && stream) {
            videoRef.current.srcObject = stream;
        }
    }, [stream]);

    return (
        <div className="relative bg-black rounded-2xl overflow-hidden aspect-video border border-border">
            <video
                ref={videoRef}
                autoPlay
                playsInline
                muted={muted}
                className="w-full h-full object-cover"
            />

            <div className="absolute bottom-3 left-3 bg-black/60 text-white text-xs px-3 py-1 rounded-full">
                {name}
            </div>
        </div>
    );
}

export default function VideoGrid({ localStream, remoteStreams, participantMap, userName }) {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 p-5">
            {localStream && (
                <VideoTile
                    stream={localStream}
                    name={`${userName} (Moi)`}
                    muted
                />
            )}

            {remoteStreams.map(({ userId, stream }) => (
                <VideoTile
                    key={userId}
                    stream={stream}
                    name={participantMap.get(userId)?.name || "Participant"}
                />
            ))}
        </div>
    );
}