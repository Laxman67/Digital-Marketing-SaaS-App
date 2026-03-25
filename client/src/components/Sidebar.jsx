import { NavLink } from "react-router-dom";
import {BookText, BrainCircuit, ChartArea, ChartColumnBig, ClockArrowUp, House, Settings} from 'lucide-react'
const Sidebar = () => {
  const linkClass =
    "flex items-center gap-3 p-2 rounded-lg transition";

  return (
    <div className="w-64 bg-white shadow-lg hidden md:flex flex-col justify-between">
      
      {/* Top */}
      <div>
        <div className="p-5 text-2xl font-bold ">
          🚀 SaaS AI
        </div>

        <nav className="p-4 space-y-2">
          <NavLink to="/" className={({ isActive }) =>
            `${linkClass} ${isActive ? "bg-blue-500 text-white" : "hover:bg-gray-100"}`
          }>
          <House />  Dashboard
          </NavLink>
          <NavLink to="/ai-generator" className={({ isActive }) =>
            `${linkClass} ${isActive ? "bg-blue-500 text-white" : "hover:bg-gray-100"}`
          }>
      <BrainCircuit absoluteStrokeWidth />  AI Generaotor
          </NavLink>
          <NavLink to="/scheduler" className={({ isActive }) =>
            `${linkClass} ${isActive ? "bg-blue-500 text-white" : "hover:bg-gray-100"}`
          }>
    <ClockArrowUp absoluteStrokeWidth />  Scheduler 
          </NavLink>

          <NavLink to="/posts" className={({ isActive }) =>
            `${linkClass} ${isActive ? "bg-blue-500 text-white" : "hover:bg-gray-100"}`
          }>
       <BookText absoluteStrokeWidth />     Posts
          </NavLink>

          <NavLink to="/analytics" className={({ isActive }) =>
            `${linkClass} ${isActive ? "bg-blue-500 text-white" : "hover:bg-gray-100"}`
          }>
    <ChartColumnBig absoluteStrokeWidth />
      Analytics
          </NavLink>

          <NavLink to="/settings" className={({ isActive }) =>
            `${linkClass} ${isActive ? "bg-blue-500 text-white" : "hover:bg-gray-100"}`
          }>
         <Settings />   Settings
          </NavLink>
        </nav>
      </div>

      {/* Bottom */}
      <div className="p-4 border-t">
        <button className="w-full p-2 bg-red-500 text-white rounded">
          Logout
        </button>
      </div>

    </div>
  );
};

export default Sidebar;