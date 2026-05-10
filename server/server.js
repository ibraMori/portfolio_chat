import dotenv from "dotenv";
dotenv.config();

import express from "express";
import http from "node:http";
import { Server } from "socket.io";
import cors from "cors";
import crypto from "node:crypto";
import axios from "axios";

// API REST
import "./db.js";
import authRoutes from "./routes/authRoutes.js";
import projectRoutes from "./routes/projectRoutes.js";
import skillRoutes from "./routes/skillRoutes.js";
import experienceRoutes from "./routes/experienceRoutes.js";
import contactRoutes from "./routes/contactRoutes.js";
import { errorHandler } from "./middleware/errorHandler.js";
import swaggerUi from "swagger-ui-express";
import swaggerSpec from "./swagger.js";
const app = express();
const server = http.createServer(app);

app.use(cors({
    origin: process.env.CLIENT_URL || "*"
}));
app.use(express.json());
app.use("/api/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

const io = new Server(server, {
    cors: {
        origin: process.env.CLIENT_URL || "*",
        methods: ["GET", "POST"],
    },
});

// ─────────────────────────────
// API REST PORTFOLIO
// ─────────────────────────────
app.use("/api/auth", authRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/skills", skillRoutes);
app.use("/api/experiences", experienceRoutes);
app.use("/api", contactRoutes);

app.get("/", (req, res) => {
    res.json({ message: "Portfolio Chat API fonctionne" });
});

// ─────────────────────────────
// LIVE CHAT MEMORY STORE
// ─────────────────────────────
const firstMessages = new Map();
const roomMessages = new Map();
const waitingRooms = new Map();

const MAX_HISTORY = 100;

function getHistory(roomId) {
    return roomMessages.get(roomId) || [];
}

function saveMessage(roomId, msg) {
    const history = getHistory(roomId);
    roomMessages.set(roomId, [...history, msg].slice(-MAX_HISTORY));
}

// ─────────────────────────────
// VIDEO CONFERENCE MEMORY STORE
// ─────────────────────────────
const videoRooms = new Map();
const videoUsers = new Map();

app.post("/api/video/rooms", (req, res) => {
    const roomId = crypto.randomUUID();

    videoRooms.set(roomId, {
        id: roomId,
        participants: [],
        createdAt: new Date().toISOString()
    });

    res.json({ roomId });
});

app.get("/api/video/rooms/:roomId", (req, res) => {
    const room = videoRooms.get(req.params.roomId);

    if (!room) {
        return res.json({ exists: false });
    }

    res.json({
        exists: true,
        participants: room.participants
    });
});

// ─────────────────────────────
// TELEGRAM
// ─────────────────────────────
async function notifyTelegram({ roomId, visitorName, pageUrl }) {
    const token = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = process.env.TELEGRAM_CHAT_ID;

    if (!token || !chatId) {
        console.log("Missing Telegram env");
        return;
    }

    const text =
        `Nouveau visiteur

Nom: ${visitorName}
Room: ${roomId}
Page: ${pageUrl}`;

    try {
        await axios.post(`https://api.telegram.org/bot${token}/sendMessage`, {
            chat_id: chatId,
            text,
        });
    } catch (err) {
        console.log("Telegram error:", err.response?.data || err.message);
    }
}

async function notifyTelegramFirstMessage({ roomId, visitorName, message }) {
    const token = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = process.env.TELEGRAM_CHAT_ID;

    if (!token || !chatId) return;

    const adminLink = `${process.env.CLIENT_URL || "http://localhost:5174"}/chat?roomId=${roomId}`;

    const text =
        `Nouveau chat ouvert

Nom: ${visitorName}
Room: ${roomId}

Premier message:
"${message}"

Ouvrir chat admin:
${adminLink}`;

    try {
        await axios.post(`https://api.telegram.org/bot${token}/sendMessage`, {
            chat_id: chatId,
            text,
            disable_web_page_preview: true,
        });
    } catch (err) {
        console.log("Telegram error:", err.response?.data || err.message);
    }
}

// ─────────────────────────────
// LIVE CHAT ROUTES
// ─────────────────────────────
app.post("/api/live-chat/notify", async (req, res) => {
    const roomId = req.body?.roomId || crypto.randomUUID();
    const visitorName = req.body?.visitorName || "Anonyme";
    const pageUrl = req.body?.pageUrl || "";

    if (!waitingRooms.has(roomId)) {
        waitingRooms.set(roomId, {
            roomId,
            visitorName,
            pageUrl,
            status: "waiting",
            createdAt: new Date().toISOString(),
        });
    }

    io.emit("rooms-updated", [...waitingRooms.values()]);

    await notifyTelegram({ roomId, visitorName, pageUrl });

    res.json({ ok: true, roomId });
});

app.get("/api/live-chat/rooms", (req, res) => {
    res.json({ rooms: [...waitingRooms.values()] });
});

// ─────────────────────────────
// SOCKET SYSTEM
// ─────────────────────────────
io.on("connection", (socket) => {
    console.log("Connecté:", socket.id);

    // ─────────────────────────────
    // LIVE CHAT
    // ─────────────────────────────
    socket.on("join-room", ({ roomId, role }) => {
        socket.join(roomId);
        socket.data.roomId = roomId;
        socket.data.role = role;

        socket.emit("history", getHistory(roomId));
    });

    socket.on("message", (data) => {
        const text = (data?.text || "").trim();
        const sender = data?.sender;
        const roomId = data?.roomId;

        if (!text || !roomId) return;

        const msg = {
            id: crypto.randomUUID(),
            roomId,
            text,
            sender,
            time: new Date().toISOString(),
        };

        saveMessage(roomId, msg);

        if (sender === "visitor" && !firstMessages.has(roomId)) {
            firstMessages.set(roomId, msg);

            notifyTelegramFirstMessage({
                roomId,
                visitorName: "Visiteur portfolio",
                message: msg.text,
            });
        }

        io.to(roomId).emit("message", msg);

        console.log(`[${sender}] ${text}`);
    });

    // ─────────────────────────────
    // VIDEO CONFERENCE
    // ─────────────────────────────
    socket.on("video:join-room", ({ roomId, userName }) => {
        socket.join(roomId);

        if (!videoRooms.has(roomId)) {
            videoRooms.set(roomId, {
                id: roomId,
                participants: [],
                createdAt: new Date().toISOString()
            });
        }

        const room = videoRooms.get(roomId);

        const user = {
            id: socket.id,
            name: userName || "Utilisateur",
            socketId: socket.id
        };

        videoUsers.set(socket.id, { ...user, roomId });

        const alreadyExists = room.participants.some(p => p.id === socket.id);

        if (!alreadyExists) {
            room.participants.push(user);
        }

        socket.to(roomId).emit("video:user-joined", user);
        socket.emit("video:room-participants", room.participants);

        console.log(`Video user ${user.name} joined room ${roomId}`);
    });

    socket.on("video:offer", ({ offer, targetUserId, roomId }) => {
        socket.to(targetUserId).emit("video:offer", {
            offer,
            fromUserId: socket.id,
            roomId
        });
    });

    socket.on("video:answer", ({ answer, targetUserId, roomId }) => {
        socket.to(targetUserId).emit("video:answer", {
            answer,
            fromUserId: socket.id,
            roomId
        });
    });

    socket.on("video:ice-candidate", ({ candidate, targetUserId, roomId }) => {
        socket.to(targetUserId).emit("video:ice-candidate", {
            candidate,
            fromUserId: socket.id,
            roomId
        });
    });

    socket.on("video:chat-message", ({ roomId, message, userName }) => {
        io.to(roomId).emit("video:chat-message", {
            id: crypto.randomUUID(),
            message,
            userId: socket.id,
            userName: userName || "Utilisateur",
            timestamp: new Date().toISOString()
        });
    });

    socket.on("video:whiteboard-draw", ({ roomId, data }) => {
        socket.to(roomId).emit("video:whiteboard-draw", data);
    });

    socket.on("video:whiteboard-clear", ({ roomId }) => {
        socket.to(roomId).emit("video:whiteboard-clear");
    });

    socket.on("video:toggle-video", ({ roomId, enabled }) => {
        socket.to(roomId).emit("video:user-video-toggled", {
            userId: socket.id,
            enabled
        });
    });

    socket.on("video:toggle-audio", ({ roomId, enabled }) => {
        socket.to(roomId).emit("video:user-audio-toggled", {
            userId: socket.id,
            enabled
        });
    });

    socket.on("video:leave-room", ({ roomId }) => {
        const user = videoUsers.get(socket.id);

        if (user) {
            const room = videoRooms.get(roomId);

            if (room) {
                room.participants = room.participants.filter(p => p.id !== socket.id);
                socket.to(roomId).emit("video:user-left", user);

                if (room.participants.length === 0) {
                    videoRooms.delete(roomId);
                }
            }

            videoUsers.delete(socket.id);
            socket.leave(roomId);
        }
    });

    // ─────────────────────────────
    // DISCONNECT
    // ─────────────────────────────
    socket.on("disconnect", () => {
        console.log("Déconnecté:", socket.id);

        const videoUser = videoUsers.get(socket.id);

        if (videoUser) {
            const { roomId } = videoUser;
            const room = videoRooms.get(roomId);

            if (room) {
                room.participants = room.participants.filter(p => p.id !== socket.id);
                socket.to(roomId).emit("video:user-left", videoUser);

                if (room.participants.length === 0) {
                    videoRooms.delete(roomId);
                }
            }

            videoUsers.delete(socket.id);
        }
    });
});

// Middleware erreurs API
app.use(errorHandler);

const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});