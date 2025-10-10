import { useEffect, useState } from "react";
import ReactMarkdown from "react-markdown";

function LessonContent({ filePath }) {
  const [content, setContent] = useState("");

  useEffect(() => {
    fetch(filePath)
      .then((res) => res.text())
      .then((text) => setContent(text));
  }, [filePath]);

  return (
    <div className="prose p-4">
      <ReactMarkdown>{content}</ReactMarkdown>
    </div>
  );
}

export default LessonContent;