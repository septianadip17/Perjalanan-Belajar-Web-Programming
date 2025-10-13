import LessonContent from "../components/LessonContent";

function TopicPage({ topic }) {
  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">{topic.title}</h1>
      <LessonContent filePath={topic.path} />
    </div>
  );
}

export default TopicPage;