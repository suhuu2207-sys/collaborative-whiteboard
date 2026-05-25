import { Routes, Route } from "react-router-dom";
import Whiteboard from "./pages/Whiteboard";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Whiteboard />} />
      <Route path="/room/:roomId" element={<Whiteboard />} />
    </Routes>
  );
}

export default App;