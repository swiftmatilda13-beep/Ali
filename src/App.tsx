import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from '@/components/Layout';
import Home from '@/pages/Home';
import Chat from '@/pages/Chat';
import Knowledge from '@/pages/Knowledge';
import Analysis from '@/pages/Analysis';
import Interview from '@/pages/Interview';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/chat" element={<Chat />} />
          <Route path="/knowledge" element={<Knowledge />} />
          <Route path="/analysis" element={<Analysis />} />
          <Route path="/interview" element={<Interview />} />
        </Route>
      </Routes>
    </Router>
  );
}