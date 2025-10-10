import { useParams } from "react-router-dom";
import lessons from "../data/lessons.json";
import LessonContent from "../components/LessonContent";

function TopicPage() {
  const { lessonId, topicId } = useParams();
  const lesson = lessons.find((l) => l.id === lessonId);

  if (!lesson) return <div className="p-4">Materi tidak ditemukan</div>;

  const topic = lesson.topics.find((t) => t.id === topicId);
  if (!topic) return <div className="p-4">Submateri tidak ditemukan</div>;

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">{topic.title}</h1>
      <LessonContent filePath={topic.path} />

      <div className="mt-6">
        <a
          href={`/lesson/${lessonId}`}
          className="text-blue-600 hover:underline"
        >
          ← Kembali ke Daftar Topik
        </a>
      </div>
    </div>
  );
}

export default TopicPage;
