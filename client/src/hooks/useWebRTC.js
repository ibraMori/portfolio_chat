import { useCallback, useEffect, useRef, useState } from "react";

const ICE_SERVERS = {
    iceServers: [
        { urls: "stun:stun.l.google.com:19302" },
        { urls: "stun:stun1.l.google.com:19302" }
    ]
};

export default function useWebRTC(socket, roomId, userName) {
    const [localStream, setLocalStream] = useState(null);
    const [remoteStreams, setRemoteStreams] = useState([]);
    const [participants, setParticipants] = useState([]);
    const [connectionStatus, setConnectionStatus] = useState("disconnected");
    const [audioEnabled, setAudioEnabled] = useState(true);
    const [videoEnabled, setVideoEnabled] = useState(true);

    const peerConnectionsRef = useRef(new Map());
    const localStreamRef = useRef(null);

    const createPeerConnection = useCallback((targetUserId) => {
        const pc = new RTCPeerConnection(ICE_SERVERS);

        if (localStreamRef.current) {
            localStreamRef.current.getTracks().forEach((track) => {
                pc.addTrack(track, localStreamRef.current);
            });
        }

        pc.onicecandidate = (event) => {
            if (event.candidate && socket) {
                socket.emit("video:ice-candidate", {
                    roomId,
                    targetUserId,
                    candidate: event.candidate
                });
            }
        };

        pc.ontrack = (event) => {
            const stream = event.streams[0];

            setRemoteStreams((prev) => {
                const exists = prev.some((item) => item.userId === targetUserId);

                if (exists) {
                    return prev.map((item) =>
                        item.userId === targetUserId
                            ? { ...item, stream }
                            : item
                    );
                }

                return [
                    ...prev,
                    {
                        userId: targetUserId,
                        stream
                    }
                ];
            });
        };

        pc.onconnectionstatechange = () => {
            if (pc.connectionState === "connected") {
                setConnectionStatus("connected");
            }

            if (
                pc.connectionState === "disconnected" ||
                pc.connectionState === "failed" ||
                pc.connectionState === "closed"
            ) {
                setRemoteStreams((prev) =>
                    prev.filter((item) => item.userId !== targetUserId)
                );
            }
        };

        peerConnectionsRef.current.set(targetUserId, pc);

        return pc;
    }, [socket, roomId]);

    const startMedia = useCallback(async () => {
        try {
            setConnectionStatus("connecting");

            const stream = await navigator.mediaDevices.getUserMedia({
                video: true,
                audio: true
            });

            localStreamRef.current = stream;
            setLocalStream(stream);

            if (socket && roomId) {
                socket.emit("video:join-room", {
                    roomId,
                    userName
                });
            }

            return stream;
        } catch (error) {
            setConnectionStatus("media-error");
            throw error;
        }
    }, [socket, roomId, userName]);

    const callUser = useCallback(async (targetUserId) => {
        const pc = createPeerConnection(targetUserId);

        const offer = await pc.createOffer();
        await pc.setLocalDescription(offer);

        socket.emit("video:offer", {
            roomId,
            targetUserId,
            offer
        });
    }, [socket, roomId, createPeerConnection]);

    const toggleAudio = useCallback(() => {
        if (!localStreamRef.current) return;

        const audioTrack = localStreamRef.current.getAudioTracks()[0];

        if (audioTrack) {
            audioTrack.enabled = !audioTrack.enabled;
            setAudioEnabled(audioTrack.enabled);

            socket?.emit("video:toggle-audio", {
                roomId,
                enabled: audioTrack.enabled
            });
        }
    }, [socket, roomId]);

    const toggleVideo = useCallback(() => {
        if (!localStreamRef.current) return;

        const videoTrack = localStreamRef.current.getVideoTracks()[0];

        if (videoTrack) {
            videoTrack.enabled = !videoTrack.enabled;
            setVideoEnabled(videoTrack.enabled);

            socket?.emit("video:toggle-video", {
                roomId,
                enabled: videoTrack.enabled
            });
        }
    }, [socket, roomId]);

    const leaveCall = useCallback(() => {
        socket?.emit("video:leave-room", { roomId });

        peerConnectionsRef.current.forEach((pc) => pc.close());
        peerConnectionsRef.current.clear();

        if (localStreamRef.current) {
            localStreamRef.current.getTracks().forEach((track) => track.stop());
        }

        localStreamRef.current = null;
        setLocalStream(null);
        setRemoteStreams([]);
        setParticipants([]);
        setConnectionStatus("disconnected");
    }, [socket, roomId]);

    useEffect(() => {
        if (!socket) return;

        const handleParticipants = (roomParticipants) => {
            const others = roomParticipants.filter((p) => p.id !== socket.id);
            setParticipants(others);

            others.forEach((participant) => {
                callUser(participant.id);
            });
        };

        const handleUserJoined = (user) => {
            if (user.id === socket.id) return;

            setParticipants((prev) => {
                const exists = prev.some((p) => p.id === user.id);
                return exists ? prev : [...prev, user];
            });
        };

        const handleOffer = async ({ offer, fromUserId }) => {
            let pc = peerConnectionsRef.current.get(fromUserId);

            if (!pc) {
                pc = createPeerConnection(fromUserId);
            }

            await pc.setRemoteDescription(new RTCSessionDescription(offer));

            const answer = await pc.createAnswer();
            await pc.setLocalDescription(answer);

            socket.emit("video:answer", {
                roomId,
                targetUserId: fromUserId,
                answer
            });
        };

        const handleAnswer = async ({ answer, fromUserId }) => {
            const pc = peerConnectionsRef.current.get(fromUserId);

            if (pc) {
                await pc.setRemoteDescription(new RTCSessionDescription(answer));
            }
        };

        const handleIceCandidate = async ({ candidate, fromUserId }) => {
            const pc = peerConnectionsRef.current.get(fromUserId);

            if (pc && candidate) {
                await pc.addIceCandidate(new RTCIceCandidate(candidate));
            }
        };

        const handleUserLeft = (user) => {
            const pc = peerConnectionsRef.current.get(user.id);

            if (pc) {
                pc.close();
                peerConnectionsRef.current.delete(user.id);
            }

            setParticipants((prev) => prev.filter((p) => p.id !== user.id));
            setRemoteStreams((prev) => prev.filter((s) => s.userId !== user.id));
        };

        socket.on("video:room-participants", handleParticipants);
        socket.on("video:user-joined", handleUserJoined);
        socket.on("video:offer", handleOffer);
        socket.on("video:answer", handleAnswer);
        socket.on("video:ice-candidate", handleIceCandidate);
        socket.on("video:user-left", handleUserLeft);

        return () => {
            socket.off("video:room-participants", handleParticipants);
            socket.off("video:user-joined", handleUserJoined);
            socket.off("video:offer", handleOffer);
            socket.off("video:answer", handleAnswer);
            socket.off("video:ice-candidate", handleIceCandidate);
            socket.off("video:user-left", handleUserLeft);
        };
    }, [socket, roomId, callUser, createPeerConnection]);

    return {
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
    };
}