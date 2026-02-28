import { Link } from "react-router-dom";

const GuruSidebar = () => {
  return (
    <div className="w-64 bg-gray-800 text-white min-h-screen p-4">
      <h2 className="text-xl font-bold mb-4">Guru Panel</h2>
      <nav>
        <ul>
          <li className="mb-2">
            <Link to="/dashboard" className="hover:text-blue-300">Dashboard</Link>
          </li>
        </ul>
      </nav>
    </div>
  );
};

export default GuruSidebar;
