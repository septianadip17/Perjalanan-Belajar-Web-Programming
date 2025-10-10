import { useParams } from "react-router-dom";
import lessons from "../data/lessons.json";
import LessonContent from "../components/LessonContent";

function LessonPage() {
  const { id } = useParams();
  const lesson = lessons.find((l) => l.id === id);

  if (!lesson) return <div>Materi tidak ditemukan</div>;

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">{lesson.title}</h1>
      <ul className="mb-4">
        {lesson.topics.map((topic) => (
          <li key={topic.id}>
            <a
              href={topic.path}
              className="text-blue-600 hover:underline"
            >
              {topic.title}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default LessonPage;