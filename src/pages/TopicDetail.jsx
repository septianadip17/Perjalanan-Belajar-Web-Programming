import { useParams } from "react-router-dom";

function TopicDetail() {
  const { id } = useParams();

  const content = {
    "react-hooks": "Belajar useState, useEffect, dan custom hooks.",
    tailwind: "Pelajari utility-first CSS framework yang efisien.",
    javascript: "Kuasai dasar JS: variable, function, dan DOM.",
  };

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4 capitalize">
        {id.replace("-", " ")}
      </h2>
      <p className="text-gray-700">{content[id]}</p>
    </div>
  );
}

export default TopicDetail;
