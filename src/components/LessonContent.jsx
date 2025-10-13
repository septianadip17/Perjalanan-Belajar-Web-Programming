
import { useEffect, useState } from "react";
import ReactMarkdown from "react-markdown";

function LessonContent({ filePath }) {
  const [content, setContent] = useState("");

  useEffect(() => {
    fetch(filePath)
      .then((res) => res.text())
      .then((text) => setContent(text))
      .catch(() => setContent("Failed to load content."));
  }, [filePath]);

  return (
    <div className="prose max-w-none">
      <ReactMarkdown>{content}</ReactMarkdown>
    </div>
  );
}

export default LessonContent;