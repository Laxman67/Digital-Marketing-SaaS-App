import { Link } from 'react-router-dom';

const Sidebar = () => {
  return (
    <div className="w-45 bg-white shadow-md hidden md:block">
      <div className="p-4 text-xl font-bold border-b">SaaS AI</div>

      <nav className="p-4 space-y-2">
        <Link to="/" className="block p-2 rounded hover:bg-gray-200">
          Dashboard
        </Link>
        <Link to="/posts" className="block p-2 rounded hover:bg-gray-200">
          Posts
        </Link>
        <Link to="/analytics" className="block p-2 rounded hover:bg-gray-200">
          Analytics
        </Link>
        <Link to="/settings" className="block p-2 rounded hover:bg-gray-200">
          Settings
        </Link>
      </nav>
    </div>
  );
};

export default Sidebar;
