import lessons from "../data/lessons.json";

function Home() {
  return (
    <div className="p-4">
      <h1 className="text-xl font-bold mb-4">Daftar Materi Belajar</h1>
      <ul className="space-y-2">
        {lessons.map((lesson) => (
          <li key={lesson.id}>
            <a
              href={`/lesson/${lesson.id}`}
              className="text-blue-600 hover:underline"
            >
              {lesson.title}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Home;
