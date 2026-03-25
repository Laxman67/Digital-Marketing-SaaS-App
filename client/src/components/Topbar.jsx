const Topbar = () => {
  return (
    <div className="bg-white px-6 py-4 shadow flex justify-between items-center">
      
      <h1 className="text-xl font-semibold">Dashboard</h1>

      <div className="flex items-center gap-4">
        
        {/* Notification */}
        <div className="relative">
          🔔
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs px-1 rounded-full">
            2
          </span>
        </div>

        {/* User */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gray-300 rounded-full"></div>
          <span className="text-sm">Laxman</span>
        </div>

      </div>

    </div>
  );
};

export default Topbar;