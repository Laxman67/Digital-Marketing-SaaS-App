import { useState } from "react";
import DashboardLayout from "../layouts/DashboardLayout";
import { BarChart3, TrendingUp, Users, HeartPlus, Eye, Share2, Calendar, Download, Filter } from "lucide-react";

const Analytics = () => {
  const [timeRange, setTimeRange] = useState('7d');

  const stats = [
    { label: "Total Reach", value: "45.2K", change: "+12%", icon: Eye, color: "blue" },
    { label: "Engagement Rate", value: "8.5%", change: "+2.3%", icon: HeartPlus, color: "red" },
    { label: "New Followers", value: "1,234", change: "+23%", icon: Users, color: "green" },
    { label: "Shares", value: "892", change: "+15%", icon: Share2, color: "purple" }
  ];

  const platformData = [
    { platform: "LinkedIn", reach: "15.2K", engagement: "6.8%", followers: "45.2K" },
    { platform: "Twitter", reach: "18.5K", engagement: "9.2%", followers: "32.1K" },
    { platform: "Instagram", reach: "11.5K", engagement: "12.1%", followers: "28.7K" }
  ];

  const topPosts = [
    { title: "10 AI tools that changed my workflow", engagement: "12.5K", platform: "LinkedIn", date: "2024-03-24" },
    { title: "The future of content creation", engagement: "8.3K", platform: "Twitter", date: "2024-03-23" },
    { title: "How to go viral on Instagram", engagement: "15.7K", platform: "Instagram", date: "2024-03-22" }
  ];

  return (
    <DashboardLayout>
      <div className="min-h-screen bg-gray-50 p-6">
        <div className="mb-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Analytics</h1>
              <p className="text-gray-600 mt-1">Track your social media performance</p>
            </div>
            <div className="flex gap-2">
              <select 
                value={timeRange}
                onChange={(e) => setTimeRange(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="7d">Last 7 days</option>
                <option value="30d">Last 30 days</option>
                <option value="90d">Last 90 days</option>
              </select>
              <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition flex items-center gap-2">
                <Download className="w-4 h-4" />
                Export
              </button>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-gray-600 text-sm font-medium">{stat.label}</h3>
                <stat.icon className={`w-5 h-5 text-${stat.color}-500`} />
              </div>
              <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              <div className="flex items-center mt-2 text-sm">
                <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
                <span className="text-green-500">{stat.change}</span>
                <span className="text-gray-500 ml-1">vs last period</span>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Chart Section */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow">
              <div className="p-6 border-b border-gray-200">
                <h2 className="text-lg font-semibold flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-blue-500" />
                  Performance Overview
                </h2>
              </div>
              <div className="p-6">
                <div className="bg-gray-50 rounded-lg p-8 text-center">
                  <BarChart3 className="w-16 h-16 mx-auto mb-4 text-gray-400" />
                  <p className="text-gray-600 mb-2">Analytics charts coming soon</p>
                  <p className="text-sm text-gray-500">Integration with analytics services in progress</p>
                </div>
              </div>
            </div>

            {/* Top Performing Posts */}
            <div className="bg-white rounded-xl shadow mt-6">
              <div className="p-6 border-b border-gray-200">
                <h2 className="text-lg font-semibold">Top Performing Posts</h2>
              </div>
              <div className="p-6">
                {topPosts.map((post, index) => (
                  <div key={index} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0">
                    <div className="flex-1">
                      <h4 className="font-medium text-gray-900">{post.title}</h4>
                      <div className="flex items-center gap-3 mt-1 text-sm text-gray-600">
                        <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded-full text-xs">
                          {post.platform}
                        </span>
                        <span>{post.date}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold text-gray-900">{post.engagement}</div>
                      <div className="text-sm text-gray-600">engagement</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Side Panel */}
          <div className="space-y-6">
            {/* Platform Performance */}
            <div className="bg-white rounded-xl shadow p-6">
              <h3 className="text-lg font-semibold mb-4">Platform Performance</h3>
              <div className="space-y-4">
                {platformData.map((platform, index) => (
                  <div key={index} className="border-b border-gray-100 pb-4 last:border-0">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium text-gray-900">{platform.platform}</h4>
                      <span className="text-sm text-gray-600">{platform.engagement}</span>
                    </div>
                    <div className="space-y-1 text-sm text-gray-600">
                      <div className="flex justify-between">
                        <span>Reach</span>
                        <span className="font-medium">{platform.reach}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Followers</span>
                        <span className="font-medium">{platform.followers}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Growth Metrics */}
            <div className="bg-white rounded-xl shadow p-6">
              <h3 className="text-lg font-semibold mb-4">Growth Metrics</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Followers Growth</span>
                  <span className="font-semibold text-green-600">+23%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Engagement Growth</span>
                  <span className="font-semibold text-green-600">+15%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Content Output</span>
                  <span className="font-semibold text-blue-600">+8%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Best Day</span>
                  <span className="font-semibold">Tuesday</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Best Time</span>
                  <span className="font-semibold">2:00 PM</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Analytics;
