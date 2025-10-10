import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div className="w-48 h-screen bg-gray-900 text-white p-4">
      <h2 className="text-lg font-bold mb-4">Belajar</h2>
      <nav className="flex flex-col gap-2">
        <Link to="/" className="hover:bg-gray-800 p-2 rounded">
          Home
        </Link>
        <Link to="/react" className="hover:bg-gray-800 p-2 rounded">
          React
        </Link>
        <Link to="/javascript" className="hover:bg-gray-800 p-2 rounded">
          JavaScript
        </Link>
        <Link to="/tailwind" className="hover:bg-gray-800 p-2 rounded">
          Tailwind
        </Link>
      </nav>
    </div>
  );
}

export default Sidebar;
