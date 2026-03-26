import { NavLink } from "react-router-dom";
import { BookText, BrainCircuit, ChartArea, ChartColumnBig, ClockArrowUp, House, Settings, Waypoints } from 'lucide-react'
import SocialSparkLogo from "../assets/SOCIALSPARK_logo.png";
import SocialSparkLogo2 from "../assets/SOCIALSPARK_logo (2).png";
const Sidebar = () => {
  const linkClass =
    "flex items-center gap-3 p-2 rounded-lg transition";

  return (
    <div className="w-64 bg-white shadow-lg hidden md:flex flex-col justify-between">

      {/* Top */}
      <div>
        <div className="p-2 text-lg bg-purple-950 text-emerald-50 font-bold flex gap-2 items-center">
          <img src={SocialSparkLogo2} width={50} /> SocialSpark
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
          <NavLink to="/socials" className={({ isActive }) =>
            `${linkClass} ${isActive ? "bg-blue-500 text-white" : "hover:bg-gray-100"}`
          }>
            <Waypoints />
            Socials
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