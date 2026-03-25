import React from "react";
import { BarChart3, TrendingUp, Users, Eye, Share2, Calendar, Clock, ArrowUpRight, ArrowDownRight } from "lucide-react";

const AnalyticsDashboard = () => {
  const topPosts = [
    { title: "10 AI tools that changed my workflow", engagement: "12.5K", platform: "LinkedIn", change: "+23%" },
    { title: "The future of content creation", engagement: "8.3K", platform: "Twitter", change: "+15%" },
    { title: "How to go viral on Instagram", engagement: "15.7K", platform: "Instagram", change: "+45%" }
  ];

  const heatmapData = () => {
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const hours = [6, 9, 12, 15, 18, 21];
    
    return days.map(day => ({
      day,
      hours: hours.map(hour => ({
        hour,
        value: Math.random() > 0.5 ? Math.floor(Math.random() * 100) : 0
      }))
    }));
  };

  const getHeatmapColor = (value) => {
    if (value === 0) return 'bg-gray-100';
    if (value < 33) return 'bg-blue-200';
    if (value < 66) return 'bg-blue-400';
    return 'bg-blue-600';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Analytics Dashboard</h1>
        <p className="text-gray-600">Deep dive into your social media performance</p>
      </div>

      {/* Large Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Followers Growth Chart */}
        <div className="bg-white p-6 rounded-xl border border-gray-200">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-blue-500" />
            Followers Growth
          </h3>
          <div className="h-64 bg-gradient-to-br from-blue-50 to-indigo-100 rounded-lg flex items-center justify-center">
            <div className="text-center">
              <BarChart3 className="w-16 h-16 mx-auto mb-2 text-blue-400" />
              <p className="text-gray-600">Growth Chart Visualization</p>
              <p className="text-sm text-gray-500 mt-1">+2,345 followers this month</p>
            </div>
          </div>
          <div className="mt-4 flex justify-between text-sm">
            <span className="text-gray-600">Jan</span>
            <span className="font-semibold text-green-600">+23%</span>
            <span className="text-gray-600">Dec</span>
          </div>
        </div>

        {/* Engagement Chart */}
        <div className="bg-white p-6 rounded-xl border border-gray-200">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <Users className="w-5 h-5 text-green-500" />
            Engagement Rate
          </h3>
          <div className="h-64 bg-gradient-to-br from-green-50 to-emerald-100 rounded-lg flex items-center justify-center">
            <div className="text-center">
              <BarChart3 className="w-16 h-16 mx-auto mb-2 text-green-400" />
              <p className="text-gray-600">Engagement Analytics</p>
              <p className="text-sm text-gray-500 mt-1">8.5% average rate</p>
            </div>
          </div>
          <div className="mt-4 flex justify-between text-sm">
            <span className="text-gray-600">Likes</span>
            <span className="font-semibold">45.2K</span>
            <span className="text-gray-600">Comments</span>
            <span className="font-semibold">3.1K</span>
          </div>
        </div>
      </div>

      {/* Best Posting Times Heatmap */}
      <div className="bg-white p-6 rounded-xl border border-gray-200">
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <Clock className="w-5 h-5 text-purple-500" />
          Best Posting Times Heatmap
        </h3>
        <div className="overflow-x-auto">
          <div className="min-w-max">
            <div className="grid grid-cols-8 gap-2">
              <div></div>
              {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => (
                <div key={day} className="text-center text-sm font-medium text-gray-600">
                  {day}
                </div>
              ))}
              
              {[6, 9, 12, 15, 18, 21].map(hour => (
                <React.Fragment key={hour}>
                  <div className="text-sm text-gray-600">{hour}:00</div>
                  {heatmapData().map((dayData, dayIndex) => {
                    const hourData = dayData.hours.find(h => h.hour === hour);
                    return (
                      <div
                        key={`${dayIndex}-${hour}`}
                        className={`w-8 h-8 rounded ${getHeatmapColor(hourData?.value || 0)} hover:ring-2 hover:ring-blue-300 transition cursor-pointer`}
                        title={`${dayData.day} ${hour}:00 - ${hourData?.value || 0} engagements`}
                      ></div>
                    );
                  })}
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-4 flex items-center gap-4 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-gray-100 rounded"></div>
            <span className="text-gray-600">Low</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-blue-200 rounded"></div>
            <span className="text-gray-600">Medium</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-blue-400 rounded"></div>
            <span className="text-gray-600">High</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-blue-600 rounded"></div>
            <span className="text-gray-600">Peak</span>
          </div>
        </div>
      </div>

      {/* Top Performing Posts */}
      <div className="bg-white p-6 rounded-xl border border-gray-200">
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <Share2 className="w-5 h-5 text-orange-500" />
          Top Performing Posts
        </h3>
        <div className="space-y-4">
          {topPosts.map((post, index) => (
            <div key={index} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition">
              <div className="flex-1">
                <h4 className="font-medium text-gray-900">{post.title}</h4>
                <div className="flex items-center gap-4 mt-2 text-sm text-gray-600">
                  <span className="flex items-center gap-1">
                    <Eye className="w-4 h-4" />
                    {post.engagement} engagement
                  </span>
                  <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded-full text-xs">
                    {post.platform}
                  </span>
                </div>
              </div>
              <div className="text-right">
                <div className="flex items-center gap-1 text-green-600">
                  <ArrowUpRight className="w-4 h-4" />
                  <span className="font-semibold">{post.change}</span>
                </div>
                <div className="text-sm text-gray-600">vs last period</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AnalyticsDashboard;
