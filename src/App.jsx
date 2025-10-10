import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import LessonPage from "./pages/LessonPage";
import TopicPage from "./pages/TopicPage";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/lesson/:lessonId" element={<LessonPage />} />
        <Route path="/lesson/:lessonId/:topicId" element={<TopicPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;