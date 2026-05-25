import { io } from "socket.io-client";
import { useEffect, useRef } from "react";
import { fabric } from "fabric";

const CanvasBoard = ({ tool, fabricRef, color, roomId }) => {
  const canvasRef = useRef(null);
  const socket = io("http://localhost:5000");

  useEffect(() => {

    // Create canvas only once
    if (!fabricRef.current) {

      const canvas = new fabric.Canvas(canvasRef.current, {
        width: 1000,
        height: 500,
        backgroundColor: "white",
      });

      fabricRef.current = canvas;
    }
    const canvas = fabricRef.current;

    socket.emit("join-room", roomId || "default-room");

canvas.on("mouse:up", () => {

  socket.emit("drawing", canvas.toJSON());

});

socket.on("drawing", (data) => {

  canvas.loadFromJSON(data, () => {

    canvas.renderAll();

  });

});
    
    
    // SAVE WHITEBOARD
  canvas.on("object:added", () => {

    const json = JSON.stringify(canvas.toJSON());

    localStorage.setItem("whiteboard", json);
  });

  // LOAD SAVED WHITEBOARD
  const savedBoard =
    localStorage.getItem("whiteboard");

  if (savedBoard) {

    canvas.loadFromJSON(savedBoard, () => {

      canvas.renderAll();
    });
  }

    

    

    // Reset events
    canvas.isDrawingMode = false;
    canvas.off("mouse:down");

    // Pencil Tool
    if (tool === "pencil") {

      canvas.isDrawingMode = true;
    
      canvas.freeDrawingBrush.width = 3;
    
      canvas.freeDrawingBrush.color = color;

      canvas.on("mouse:up", () => {

        socket.emit("drawing", canvas.toJSON());
      });
    
    } else {
    
      canvas.isDrawingMode = false;
    }


    // Circle Tool
    if (tool === "circle") {

      canvas.on("mouse:down", (options) => {

        const pointer = canvas.getPointer(options.e);

        const circle = new fabric.Circle({
          radius: 40,
          fill: "transparent",
          stroke: "color",
          strokeWidth: 2,
          left: pointer.x,
          top: pointer.y,
        });

        canvas.add(circle);
      });
    }

    // Square Tool
    if (tool === "square") {

      canvas.on("mouse:down", (options) => {
    
        const pointer = canvas.getPointer(options.e);
    
        const rect = new fabric.Rect({
          left: pointer.x,
          top: pointer.y,
          width: 100,
          height: 100,
          fill: "transparent",
          stroke: "color",
          strokeWidth: 2,
        });
    
        canvas.add(rect);
    
        canvas.renderAll();
      });
    }
    

  }, [tool, fabricRef]);

  return (
    <canvas
      ref={canvasRef}
      className="border border-gray-400"
    />
  );
};

export default CanvasBoard;