import { useParams } from "react-router-dom";
import React, { useRef, useState } from "react";
import Toolbar from "../components/Toolbar";
import CanvasBoard from "../components/CanvasBoard";



const Whiteboard = () => {
  const { roomId } = useParams();
   console.log(roomId);
  const [tool, setTool] = useState("pencil");
  const fabricRef = useRef(null);
  const [color, setColor] = useState("black");

  const clearCanvas = () => {
    if (fabricRef.current) {
      fabricRef.current.clear();

      fabricRef.current.backgroundColor = "white";

      fabricRef.current.renderAll();
    }
  };
  const history = useRef([]);
  const redoHistory = useRef([]);

// UNDO
const undo = () => {

  const canvas = fabricRef.current;

  if (!canvas) return;

  const objects = canvas.getObjects();

  if (objects.length > 0) {

    const lastObject = objects[objects.length - 1];

    history.current.push(lastObject);

    canvas.remove(lastObject);

    canvas.renderAll();
  }
};

// REDO
const redo = () => {

  const canvas = fabricRef.current;

  if (!canvas) return;

  if (history.current.length > 0) {

    const object =
      history.current[history.current.length - 1];

    history.current.pop();

    canvas.add(object);

    canvas.renderAll();
  }
};

const downloadCanvas = () => {

  const canvas = fabricRef.current;

  if (!canvas) return;

  const dataURL = canvas.toDataURL({
    format: "png",
  });

  const link = document.createElement("a");

  link.href = dataURL;

  link.download = "whiteboard.png";

  link.click();
};

  return (
    <div className="bg-[#0f172a] min-h-screen text-white">
  
      <Toolbar
        setTool={setTool}
        fabricRef={fabricRef}
        setColor={setColor}
        undo={undo}
        redo={redo}
        clearCanvas={clearCanvas}
        downloadCanvas={downloadCanvas}

      />


  
      <div className="p-5">
  
        <h1 className="text-2xl font-bold mb-4">
          Collaborative Whiteboard
        </h1>
  
        <CanvasBoard
          tool={tool}
          fabricRef={fabricRef}
          color={color}
          roomId={roomId}
        />
  
      </div>
  
    </div>
  );
}
 

export default Whiteboard;