import { useState } from "react";
import lessons from "./data/lessons.json";
import TopicPage from "./pages/TopicPage";

function App() {
  const [selectedLesson, setSelectedLesson] = useState(lessons[0]);
  const [selectedTopic, setSelectedTopic] = useState(lessons[0].topics[0]);

  return (
    <div className="flex h-screen">
      {/* Sidebar */}
      <aside className="w-56 bg-gray-900 text-white p-4 overflow-y-auto">
        <h2 className="text-lg font-bold mb-4">Learning Notes</h2>

        {lessons.map((lesson) => (
          <div key={lesson.id} className="mb-3">
            <button
              onClick={() => setSelectedLesson(lesson)}
              className={`font-semibold mb-2 block ${
                selectedLesson.id === lesson.id ? "text-yellow-400" : "text-white"
              }`}
            >
              {lesson.title}
            </button>

            {selectedLesson.id === lesson.id && (
              <div className="ml-3 flex flex-col gap-1">
                {lesson.topics.map((topic) => (
                  <button
                    key={topic.id}
                    onClick={() => setSelectedTopic(topic)}
                    className={`text-sm text-left p-1 rounded ${
                      selectedTopic.id === topic.id ? "bg-gray-700" : "hover:bg-gray-800"
                    }`}
                  >
                    {topic.title}
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}
      </aside>

      {/* Content */}
      <main className="flex-1 overflow-y-auto p-6">
        <TopicPage topic={selectedTopic} />
      </main>
    </div>
  );
}

export default App;