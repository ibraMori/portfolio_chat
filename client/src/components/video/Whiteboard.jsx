import React, { useEffect, useRef, useState } from "react";
import { Palette, X } from "lucide-react";

export default function Whiteboard({ socket, roomId }) {
    const [open, setOpen] = useState(false);
    const [isDrawing, setIsDrawing] = useState(false);
    const [color, setColor] = useState("#ffffff");
    const [lineWidth, setLineWidth] = useState(3);

    const canvasRef = useRef(null);
    const contextRef = useRef(null);
    const lastPointRef = useRef(null);

    useEffect(() => {
        if (!canvasRef.current || !socket) return;

        const canvas = canvasRef.current;
        canvas.width = 800;
        canvas.height = 600;

        const context = canvas.getContext("2d");
        context.lineCap = "round";
        context.strokeStyle = color;
        context.lineWidth = lineWidth;
        contextRef.current = context;

        const handleDraw = (data) => {
            const { x0, y0, x1, y1, color, lineWidth } = data;

            context.beginPath();
            context.moveTo(x0, y0);
            context.lineTo(x1, y1);
            context.strokeStyle = color;
            context.lineWidth = lineWidth;
            context.stroke();
        };

        const handleClear = () => {
            context.clearRect(0, 0, canvas.width, canvas.height);
        };

        socket.on("video:whiteboard-draw", handleDraw);
        socket.on("video:whiteboard-clear", handleClear);

        return () => {
            socket.off("video:whiteboard-draw", handleDraw);
            socket.off("video:whiteboard-clear", handleClear);
        };
    }, [socket]);

    const getPosition = (e) => {
        const rect = canvasRef.current.getBoundingClientRect();

        if (e.touches) {
            return {
                x: e.touches[0].clientX - rect.left,
                y: e.touches[0].clientY - rect.top
            };
        }

        return {
            x: e.clientX - rect.left,
            y: e.clientY - rect.top
        };
    };

    const startDrawing = (e) => {
        const point = getPosition(e);
        lastPointRef.current = point;
        setIsDrawing(true);
    };

    const finishDrawing = () => {
        setIsDrawing(false);
        lastPointRef.current = null;
    };

    const draw = (e) => {
        if (!isDrawing || !contextRef.current) return;

        const point = getPosition(e);
        const lastPoint = lastPointRef.current;

        if (!lastPoint) return;

        const context = contextRef.current;

        context.beginPath();
        context.moveTo(lastPoint.x, lastPoint.y);
        context.lineTo(point.x, point.y);
        context.strokeStyle = color;
        context.lineWidth = lineWidth;
        context.stroke();

        socket.emit("video:whiteboard-draw", {
            roomId,
            data: {
                x0: lastPoint.x,
                y0: lastPoint.y,
                x1: point.x,
                y1: point.y,
                color,
                lineWidth
            }
        });

        lastPointRef.current = point;
    };

    const clearCanvas = () => {
        const canvas = canvasRef.current;
        contextRef.current.clearRect(0, 0, canvas.width, canvas.height);

        socket.emit("video:whiteboard-clear", { roomId });
    };

    return (
        <div className="absolute left-0 top-0 h-full z-50 pointer-events-none">
            {!open && (
                <button
                    onClick={() => setOpen(true)}
                    className="pointer-events-auto absolute left-4 top-1/2 bg-primary text-primary-foreground px-3 py-2 rounded-xl shadow"
                >
                    <Palette className="w-5 h-5" />
                </button>
            )}

            {open && (
                <div className="pointer-events-auto h-full w-96 bg-card border-r border-border shadow-xl flex flex-col">
                    <div className="p-4 bg-primary text-primary-foreground flex justify-between items-center">
                        <h3 className="font-semibold">Tableau blanc</h3>

                        <button onClick={() => setOpen(false)}>
                            <X className="w-4 h-4" />
                        </button>
                    </div>

                    <div className="p-4 border-b border-border flex gap-3 items-center flex-wrap">
                        <input
                            type="color"
                            value={color}
                            onChange={(e) => setColor(e.target.value)}
                        />

                        <input
                            type="range"
                            min="1"
                            max="10"
                            value={lineWidth}
                            onChange={(e) => setLineWidth(Number(e.target.value))}
                        />

                        <button
                            onClick={clearCanvas}
                            className="px-3 py-1 bg-red-600 text-white rounded-lg text-sm"
                        >
                            Effacer
                        </button>
                    </div>

                    <div className="flex-1 overflow-auto p-4 bg-background">
                        <canvas
                            ref={canvasRef}
                            onMouseDown={startDrawing}
                            onMouseMove={draw}
                            onMouseUp={finishDrawing}
                            onMouseLeave={finishDrawing}
                            onTouchStart={startDrawing}
                            onTouchMove={draw}
                            onTouchEnd={finishDrawing}
                            className="bg-black border border-border rounded-xl cursor-crosshair max-w-full"
                        />
                    </div>
                </div>
            )}
        </div>
    );
}