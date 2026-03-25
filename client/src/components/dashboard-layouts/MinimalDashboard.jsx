import { TrendingUp, HeartPlus, NotebookPen, Plus, Clock, CheckCircle, AlertCircle } from "lucide-react";

const MinimalDashboard = () => {
  const stats = [
    { label: "Total Posts", value: "1,234", change: "+12%", icon: NotebookPen, color: "blue" },
    { label: "Engagement", value: "45.2K", change: "+23%", icon: HeartPlus, color: "red" },
    { label: "Growth Rate", value: "15.3%", change: "+5%", icon: TrendingUp, color: "green" }
  ];

  const recentActivity = [
    { id: 1, action: "Post published", content: "10 AI tools for creators...", time: "2 min ago", status: "success" },
    { id: 2, action: "Content scheduled", content: "Monday motivation post", time: "15 min ago", status: "pending" },
    { id: 3, action: "New follower milestone", content: "Reached 50K followers", time: "1 hour ago", status: "success" },
    { id: 4, action: "AI content generated", content: "5 post ideas created", time: "2 hours ago", status: "info" }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600">Your social media overview</p>
        </div>
        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition flex items-center gap-2">
          <Plus className="w-4 h-4" />
          Generate Post
        </button>
      </div>

      {/* 3 Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white p-6 rounded-xl border border-gray-200 hover:shadow-lg transition">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-gray-600 text-sm font-medium">{stat.label}</h3>
              <stat.icon className={`w-5 h-5 text-${stat.color}-500`} />
            </div>
            <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
            <div className="flex items-center mt-2 text-sm">
              <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
              <span className="text-green-500">{stat.change}</span>
              <span className="text-gray-500 ml-1">vs last month</span>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Activity List */}
      <div className="bg-white rounded-xl border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold">Recent Activity</h2>
        </div>
        <div className="divide-y divide-gray-200">
          {recentActivity.map((activity) => (
            <div key={activity.id} className="p-4 hover:bg-gray-50 transition">
              <div className="flex items-center gap-3">
                <div className={`w-2 h-2 rounded-full ${
                  activity.status === 'success' ? 'bg-green-500' : 
                  activity.status === 'pending' ? 'bg-yellow-500' : 'bg-blue-500'
                }`}></div>
                <div className="flex-1">
                  <p className="font-medium text-gray-900">{activity.action}</p>
                  <p className="text-sm text-gray-600">{activity.content}</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-500">{activity.time}</span>
                  {activity.status === 'success' && <CheckCircle className="w-4 h-4 text-green-500" />}
                  {activity.status === 'pending' && <AlertCircle className="w-4 h-4 text-yellow-500" />}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MinimalDashboard;
