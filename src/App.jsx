import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import lessons from "./data/lessons.json";
import TopicPage from "./pages/TopicPage";

function App() {
  return (
    <BrowserRouter>
      <div className="flex">
        {/* Sidebar */}
        <div className="w-48 h-screen bg-gray-900 text-white p-4">
          <h2 className="text-lg font-bold mb-4">Materi</h2>
          <nav className="flex flex-col gap-2">
            {lessons.map((lesson) => (
              <Link
                key={lesson.id}
                to={`/lesson/${lesson.id}/${lesson.topics[0].id}`}
                className="hover:bg-gray-800 p-2 rounded"
              >
                {lesson.title}
              </Link>
            ))}
          </nav>
        </div>

        {/* Konten */}
        <div className="flex-1 p-6">
          <Routes>
            <Route
              path="/"
              element={<h1>Selamat Datang di Kelas Belajar Web</h1>}
            />
            <Route path="/lesson/:lessonId/:topicId" element={<TopicPage />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
