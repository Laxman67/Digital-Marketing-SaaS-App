import { useState } from "react";
import { Plus, HeartPlus, MessageSquare, Share2, TrendingUp, Users, Eye, Calendar, Sparkles, Search, Bell, Menu, X } from "lucide-react";

const MobileDashboard = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');

  const stats = [
    { label: "Posts", value: "1,234", change: "+12%", icon: MessageSquare, color: "blue" },
    { label: "Engagement", value: "45.2K", change: "+23%", icon: HeartPlus, color: "red" },
    { label: "Followers", value: "89.5K", change: "+8%", icon: Users, color: "green" },
    { label: "Growth", value: "15.3%", change: "+5%", icon: TrendingUp, color: "purple" }
  ];

  const recentActivity = [
    { id: 1, action: "Post published", content: "10 AI tools for creators...", time: "2 min ago", status: "success" },
    { id: 2, action: "Content scheduled", content: "Monday motivation post", time: "15 min ago", status: "pending" },
    { id: 3, action: "New follower milestone", content: "Reached 50K followers", time: "1 hour ago", status: "success" }
  ];

  const quickActions = [
    { title: "Generate Post", icon: Sparkles, color: "purple" },
    { title: "Schedule", icon: Calendar, color: "blue" },
    { title: "Analytics", icon: Eye, color: "green" },
    { title: "Messages", icon: MessageSquare, color: "orange" }
  ];

  const contentSuggestions = [
    { title: "AI trends post", category: "Technology", engagement: "High" },
    { title: "Productivity tips", category: "Lifestyle", engagement: "Medium" },
    { title: "Morning routine", category: "Wellness", engagement: "High" }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Mobile Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 hover:bg-gray-100 rounded-lg transition"
            >
              {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
            <div>
              <h1 className="text-lg font-bold text-gray-900">Dashboard</h1>
              <p className="text-xs text-gray-600">Social media overview</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button className="p-2 hover:bg-gray-100 rounded-lg transition relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white text-sm font-semibold">
              JD
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="border-t border-gray-200 bg-white">
            <div className="p-4 space-y-3">
              <button className="w-full text-left p-3 hover:bg-gray-50 rounded-lg transition">
                <div className="font-medium">Overview</div>
              </button>
              <button className="w-full text-left p-3 hover:bg-gray-50 rounded-lg transition">
                <div className="font-medium">Analytics</div>
              </button>
              <button className="w-full text-left p-3 hover:bg-gray-50 rounded-lg transition">
                <div className="font-medium">Content</div>
              </button>
              <button className="w-full text-left p-3 hover:bg-gray-50 rounded-lg transition">
                <div className="font-medium">Schedule</div>
              </button>
              <button className="w-full text-left p-3 hover:bg-gray-50 rounded-lg transition">
                <div className="font-medium">Settings</div>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Main Content */}
      <div className="p-4 space-y-6">
        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input
            type="text"
            placeholder="Search content, analytics..."
            className="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        {/* Stacked Stats Cards */}
        <div className="space-y-3">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white p-4 rounded-lg border border-gray-200">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`p-2 bg-${stat.color}-100 rounded-lg`}>
                    <stat.icon className={`w-5 h-5 text-${stat.color}-600`} />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">{stat.label}</p>
                    <p className="text-xl font-bold text-gray-900">{stat.value}</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-1 text-green-600">
                    <TrendingUp className="w-4 h-4" />
                    <span className="text-sm font-medium">{stat.change}</span>
                  </div>
                  <p className="text-xs text-gray-500">vs last month</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <h3 className="font-semibold text-gray-900 mb-3">Quick Actions</h3>
          <div className="grid grid-cols-2 gap-3">
            {quickActions.map((action, index) => (
              <button
                key={index}
                className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition"
              >
                <div className={`w-8 h-8 bg-${action.color}-100 rounded-lg flex items-center justify-center mb-2 mx-auto`}>
                  <action.icon className={`w-4 h-4 text-${action.color}-600`} />
                </div>
                <p className="text-sm font-medium text-gray-900">{action.title}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Content Suggestions */}
        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold text-gray-900">Content Ideas</h3>
            <button className="text-sm text-blue-600 font-medium">See All</button>
          </div>
          <div className="space-y-3">
            {contentSuggestions.map((suggestion, index) => (
              <div key={index} className="p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-900 text-sm">{suggestion.title}</h4>
                    <p className="text-xs text-gray-600 mt-1">{suggestion.category}</p>
                  </div>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    suggestion.engagement === 'High' 
                      ? 'bg-green-100 text-green-700' 
                      : 'bg-yellow-100 text-yellow-700'
                  }`}>
                    {suggestion.engagement}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold text-gray-900">Recent Activity</h3>
            <button className="text-sm text-blue-600 font-medium">View All</button>
          </div>
          <div className="space-y-3">
            {recentActivity.map((activity) => (
              <div key={activity.id} className="flex items-start gap-3">
                <div className={`w-2 h-2 rounded-full mt-2 ${
                  activity.status === 'success' ? 'bg-green-500' : 
                  activity.status === 'pending' ? 'bg-yellow-500' : 'bg-blue-500'
                }`}></div>
                <div className="flex-1">
                  <p className="font-medium text-gray-900 text-sm">{activity.action}</p>
                  <p className="text-xs text-gray-600">{activity.content}</p>
                  <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Performance Summary */}
        <div className="bg-gradient-to-r from-blue-500 to-purple-500 p-4 rounded-lg text-white">
          <h3 className="font-semibold mb-3">This Week's Performance</h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-2xl font-bold">23</p>
              <p className="text-xs text-blue-100">Posts Published</p>
            </div>
            <div>
              <p className="text-2xl font-bold">89.5K</p>
              <p className="text-xs text-blue-100">Total Reach</p>
            </div>
            <div>
              <p className="text-2xl font-bold">8.5%</p>
              <p className="text-xs text-blue-100">Engagement Rate</p>
            </div>
            <div>
              <p className="text-2xl font-bold">+23%</p>
              <p className="text-xs text-blue-100">Growth</p>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Action Button */}
      <button className="fixed bottom-6 right-6 w-14 h-14 bg-blue-600 text-white rounded-full shadow-lg hover:bg-blue-700 transition flex items-center justify-center z-50">
        <Plus className="w-6 h-6" />
      </button>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-40">
        <div className="grid grid-cols-4 gap-1">
          <button className="py-3 flex flex-col items-center gap-1 text-blue-600">
            <Eye className="w-5 h-5" />
            <span className="text-xs">Overview</span>
          </button>
          <button className="py-3 flex flex-col items-center gap-1 text-gray-600">
            <Calendar className="w-5 h-5" />
            <span className="text-xs">Schedule</span>
          </button>
          <button className="py-3 flex flex-col items-center gap-1 text-gray-600">
            <HeartPlus className="w-5 h-5" />
            <span className="text-xs">Analytics</span>
          </button>
          <button className="py-3 flex flex-col items-center gap-1 text-gray-600">
            <MessageSquare className="w-5 h-5" />
            <span className="text-xs">Content</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default MobileDashboard;
