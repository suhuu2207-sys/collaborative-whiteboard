import React from "react";
import { Pencil, Circle, Square, Trash2 } from "lucide-react";


function Toolbar({ setTool, clearCanvas, undo, redo, setColor, downloadCanvas, }) {
  return (
    <div
      style={{
        display: "flex",
        gap: "20px",
        padding: "15px",
        backgroundColor: "#111827",
      }}
    >
      <button onClick={() => setTool("pencil")}>
        ✏️ Pencil
        </button>

      <button onClick={() => setTool("circle")}>
        🔴 Circle
         </button>

      <button onClick={() => setTool("square")}>
        ◻️ Square
         </button>

      <button onClick={clearCanvas}>
        🗑️ Clear
        </button>

      <input
        type="color"
        onChange={(e) => setColor(e.target.value)}
        />
        <button onClick={undo}>
         Undo
        </button>

        <button onClick={redo}>
        Redo
        </button>
        <button onClick={downloadCanvas}>
        downloadCanvas
        </button>

    </div>
  );
}



export default Toolbar;