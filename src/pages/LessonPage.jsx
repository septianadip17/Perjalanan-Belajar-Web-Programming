import { useParams, Link } from "react-router-dom";
import lessons from "../data/lessons.json";

function LessonPage() {
  const { lessonId } = useParams();
  const lesson = lessons.find((l) => l.id === lessonId);

  if (!lesson) return <div className="p-4">Materi tidak ditemukan</div>;

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">{lesson.title}</h1>
      <ul className="space-y-2">
        {lesson.topics.map((topic) => (
          <li key={topic.id}>
            <Link
              to={`/lesson/${lesson.id}/${topic.id}`}
              className="text-blue-600 hover:underline"
            >
              {topic.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default LessonPage;