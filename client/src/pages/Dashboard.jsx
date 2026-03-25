import { 
  HeartPlus, NotebookPen, UserPlus, TrendingUp, Calendar, Clock, 
  Zap, Target, Award, BarChart3, Users, MessageSquare, 
  Plus, Sparkles, Lightbulb, Flame, Star, ChevronRight,
  Activity, PieChart, Filter, Search, Bell, Settings,
  ArrowUpRight, ArrowDownRight, MoreHorizontal, Edit3,
  CheckCircle, Circle, AlertCircle, Hash, Eye, Share2
} from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import DashboardLayout from "../layouts/DashboardLayout";

const Dashboard = () => {
  const navigate = useNavigate();
  const [selectedClient, setSelectedClient] = useState('Client A');

  // Mock data
  const stats = [
    { label: "Total Posts", value: "1,234", change: "+12%", icon: NotebookPen, color: "blue" },
    { label: "Engagement", value: "45.2K", change: "+23%", icon: HeartPlus, color: "red" },
    { label: "Followers", value: "89.5K", change: "+8%", icon: UserPlus, color: "green" },
    { label: "Growth Rate", value: "15.3%", change: "+5%", icon: TrendingUp, color: "purple" }
  ];

  const recentActivity = [
    { id: 1, action: "Post published", content: "10 AI tools for creators...", time: "2 min ago", status: "success" },
    { id: 2, action: "Content scheduled", content: "Monday motivation post", time: "15 min ago", status: "pending" },
    { id: 3, action: "New follower milestone", content: "Reached 50K followers", time: "1 hour ago", status: "success" },
    { id: 4, action: "AI content generated", content: "5 post ideas created", time: "2 hours ago", status: "info" }
  ];

  const contentIdeas = [
    "Top 10 AI productivity hacks for 2024",
    "Behind the scenes: My content creation workflow",
    "Myth vs Reality: Social media growth strategies",
    "How I gained 10K followers in 30 days",
    "The truth about viral content"
  ];

  const kanbanColumns = [
    { title: "Ideas", items: ["AI trends post", "Tutorial video", "Case study"] },
    { title: "Drafts", items: ["Q&A session", "Product review"] },
    { title: "Scheduled", items: ["Monday motivation", "Wednesday tips"] },
    { title: "Published", items: ["Weekend recap", "Tool showcase"] }
  ];

  const topPosts = [
    { title: "10 AI tools that changed my workflow", engagement: "12.5K", platform: "LinkedIn" },
    { title: "The future of content creation", engagement: "8.3K", platform: "Twitter" },
    { title: "How to go viral on Instagram", engagement: "15.7K", platform: "Instagram" }
  ];

  const clients = ["Client A", "Client B", "Client C", "Client D"];

  return (
    <DashboardLayout>
      <div className="min-h-screen bg-gray-50 p-6">
        {/* Agency Dashboard - Client Switcher */}
        <div className="mb-6">
          <div className="flex items-center gap-4">
            <label className="text-sm font-medium text-gray-700">Client:</label>
            <select 
              value={selectedClient} 
              onChange={(e) => setSelectedClient(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {clients.map(client => (
                <option key={client} value={client}>{client}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
            <p className="text-gray-600 mt-1">Welcome back! Here's your social media overview</p>
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Left: Analytics */}
          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-blue-500" />
              Analytics Overview
            </h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Followers Growth</span>
                <span className="font-semibold">+23%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-blue-500 rounded-full h-2 w-3/4"></div>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Engagement Rate</span>
                <span className="font-semibold">4.8%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-green-500 rounded-full h-2 w-1/2"></div>
              </div>
            </div>
          </div>

          {/* Right: Quick Generator */}
          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Plus className="w-5 h-5 text-green-500" />
              Quick Generate
            </h3>
            <div className="space-y-3">
              <button className="w-full text-left p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition">
                <div className="flex items-center justify-between">
                  <span className="font-medium">Instagram Post</span>
                  <ChevronRight className="w-4 h-4 text-gray-400" />
                </div>
              </button>
              <button className="w-full text-left p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition">
                <div className="flex items-center justify-between">
                  <span className="font-medium">Twitter Thread</span>
                  <ChevronRight className="w-4 h-4 text-gray-400" />
                </div>
              </button>
              <button className="w-full text-left p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition">
                <div className="flex items-center justify-between">
                  <span className="font-medium">LinkedIn Article</span>
                  <ChevronRight className="w-4 h-4 text-gray-400" />
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* Creator Focus Dashboard - Content Ideas */}
        <div className="bg-white p-6 rounded-xl shadow mb-6">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <Lightbulb className="w-5 h-5 text-yellow-500" />
            Today's Content Ideas
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {contentIdeas.map((idea, index) => (
              <div key={index} className="p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer transition">
                <p className="text-sm font-medium">{idea}</p>
                <div className="flex items-center gap-2 mt-2">
                  <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">High Engagement</span>
                  <span className="text-xs text-gray-500">AI Suggested</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Kanban-style Dashboard */}
        <div className="bg-white p-6 rounded-xl shadow mb-6">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <Calendar className="w-5 h-5 text-purple-500" />
            Content Pipeline
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {kanbanColumns.map((column, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-4">
                <h4 className="font-medium mb-3 flex items-center justify-between">
                  {column.title}
                  <span className="text-xs bg-gray-100 px-2 py-1 rounded">{column.items.length}</span>
                </h4>
                <div className="space-y-2">
                  {column.items.map((item, itemIndex) => (
                    <div key={itemIndex} className="p-2 bg-gray-50 rounded text-sm hover:bg-gray-100 cursor-pointer transition">
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Feed-style Dashboard */}
        <div className="bg-white p-6 rounded-xl shadow mb-6">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-green-500" />
            AI Generated Feed
          </h3>
          <div className="space-y-4">
            {topPosts.map((post, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h4 className="font-medium mb-2">{post.title}</h4>
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <span className="flex items-center gap-1">
                        <Eye className="w-4 h-4" />
                        {post.engagement} views
                      </span>
                      <span className="flex items-center gap-1">
                        <Share2 className="w-4 h-4" />
                        {post.platform}
                      </span>
                    </div>
                  </div>
                  <button className="p-2 hover:bg-gray-100 rounded">
                    <MoreHorizontal className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white p-6 rounded-xl shadow mb-6">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <Clock className="w-5 h-5 text-blue-500" />
            Recent Activity
          </h3>
          <div className="space-y-3">
            {recentActivity.map((activity) => (
              <div key={activity.id} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition">
                <div className="flex items-center gap-3">
                  <div className={`w-2 h-2 rounded-full ${
                    activity.status === 'success' ? 'bg-green-500' : 
                    activity.status === 'pending' ? 'bg-yellow-500' : 'bg-blue-500'
                  }`}></div>
                  <div>
                    <p className="font-medium text-sm">{activity.action}</p>
                    <p className="text-xs text-gray-600">{activity.content}</p>
                  </div>
                </div>
                <span className="text-xs text-gray-500">{activity.time}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Floating Action Button for Mobile */}
        <button className="fixed bottom-6 right-6 w-14 h-14 bg-blue-500 text-white rounded-full shadow-lg hover:bg-blue-600 transition flex items-center justify-center lg:hidden">
          <Plus className="w-6 h-6" />
        </button>
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;