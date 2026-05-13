import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "@/pages/Home";
import Chat from "@/pages/Chat";
import Knowledge from "@/pages/Knowledge";
import Interview from "@/pages/Interview";
import Resume from "@/pages/Resume";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/chat" element={<Chat />} />
        <Route path="/knowledge" element={<Knowledge />} />
        <Route path="/interview" element={<Interview />} />
        <Route path="/resume" element={<Resume />} />
      </Routes>
    </Router>
  );
}
