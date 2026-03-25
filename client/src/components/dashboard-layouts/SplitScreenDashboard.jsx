import { useState } from "react";
import { BarChart3, TrendingUp, Users, Eye, HeartPlus, MessageSquare, Share2, Sparkles, Send, Calendar, Target, ArrowUpRight, ArrowDownRight } from "lucide-react";

const SplitScreenDashboard = () => {
  const [aiPrompt, setAiPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const analyticsData = {
    followers: { current: "45.2K", change: "+23%", trend: "up" },
    engagement: { current: "8.5%", change: "+2.3%", trend: "up" },
    reach: { current: "156.8K", change: "+15%", trend: "up" },
    posts: { current: "234", change: "+8%", trend: "up" }
  };

  const topPosts = [
    { title: "10 AI tools that changed my workflow", engagement: "12.5K", platform: "LinkedIn", change: "+23%" },
    { title: "The future of content creation", engagement: "8.3K", platform: "Twitter", change: "+15%" },
    { title: "How to go viral on Instagram", engagement: "15.7K", platform: "Instagram", change: "+45%" },
    { title: "Productivity hacks for remote work", engagement: "6.2K", platform: "LinkedIn", change: "+12%" }
  ];

  const quickActions = [
    { title: "Instagram Post", description: "Visual content with hashtags", icon: "📷" },
    { title: "Twitter Thread", description: "Multi-tweet engaging content", icon: "🐦" },
    { title: "LinkedIn Article", description: "Professional long-form content", icon: "💼" },
    { title: "TikTok Script", description: "Short video content ideas", icon: "🎵" }
  ];

  const recentGenerations = [
    { prompt: "Productivity tips", result: "5 game-changing productivity hacks...", time: "2 min ago" },
    { prompt: "AI tools review", result: "The AI toolkit every creator needs...", time: "15 min ago" },
    { prompt: "Morning routine", result: "Transform your mornings with these habits...", time: "1 hour ago" }
  ];

  const handleGenerate = () => {
    if (!aiPrompt.trim()) return;
    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
      setAiPrompt('');
    }, 2000);
  };

  return (
    <div className="h-screen flex flex-col">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Split Screen Dashboard</h1>
            <p className="text-gray-600">Analytics + Quick Generator</p>
          </div>
          <div className="flex items-center gap-4">
            <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition">
              <Calendar className="w-4 h-4 mr-2" />
              Schedule
            </button>
            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
              View Full Analytics
            </button>
          </div>
        </div>
      </div>

      {/* Main Content - Split Screen */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left: Analytics */}
        <div className="w-1/2 bg-gray-50 border-r border-gray-200 overflow-y-auto">
          <div className="p-6 space-y-6">
            {/* Quick Stats */}
            <div className="grid grid-cols-2 gap-4">
              {Object.entries(analyticsData).map(([key, data], index) => (
                <div key={key} className="bg-white p-4 rounded-lg border border-gray-200">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-sm font-medium text-gray-600 capitalize">{key}</h3>
                    {data.trend === 'up' ? (
                      <ArrowUpRight className="w-4 h-4 text-green-500" />
                    ) : (
                      <ArrowDownRight className="w-4 h-4 text-red-500" />
                    )}
                  </div>
                  <p className="text-xl font-bold text-gray-900">{data.current}</p>
                  <p className={`text-sm ${
                    data.trend === 'up' ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {data.change} vs last period
                  </p>
                </div>
              ))}
            </div>

            {/* Chart Area */}
            <div className="bg-white p-6 rounded-lg border border-gray-200">
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-blue-500" />
                Performance Overview
              </h3>
              <div className="h-64 bg-gradient-to-br from-blue-50 to-indigo-100 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <BarChart3 className="w-16 h-16 mx-auto mb-2 text-blue-400" />
                  <p className="text-gray-600">Analytics Chart</p>
                  <p className="text-sm text-gray-500 mt-1">Growth visualization</p>
                </div>
              </div>
            </div>

            {/* Top Performing Posts */}
            <div className="bg-white p-6 rounded-lg border border-gray-200">
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-green-500" />
                Top Performing Posts
              </h3>
              <div className="space-y-3">
                {topPosts.map((post, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition">
                    <div className="flex-1">
                      <h4 className="font-medium text-gray-900 text-sm">{post.title}</h4>
                      <div className="flex items-center gap-3 mt-1 text-xs text-gray-600">
                        <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded-full">
                          {post.platform}
                        </span>
                        <span>{post.engagement} engagement</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center gap-1 text-green-600 text-sm">
                        <ArrowUpRight className="w-3 h-3" />
                        {post.change}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Engagement Metrics */}
            <div className="bg-white p-6 rounded-lg border border-gray-200">
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <Users className="w-5 h-5 text-purple-500" />
                Engagement Metrics
              </h3>
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-2xl font-bold text-gray-900">45.2K</div>
                  <div className="text-sm text-gray-600">Total Likes</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-gray-900">3.1K</div>
                  <div className="text-sm text-gray-600">Comments</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-gray-900">892</div>
                  <div className="text-sm text-gray-600">Shares</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Quick Generator */}
        <div className="w-1/2 bg-white overflow-y-auto">
          <div className="p-6 space-y-6">
            {/* Generator Header */}
            <div className="text-center">
              <Sparkles className="w-8 h-8 text-purple-500 mx-auto mb-2" />
              <h2 className="text-xl font-bold text-gray-900">Quick Content Generator</h2>
              <p className="text-gray-600">Create engaging content instantly</p>
            </div>

            {/* Input Area */}
            <div className="bg-gradient-to-br from-purple-50 to-blue-50 p-6 rounded-xl border border-purple-200">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    What do you want to create?
                  </label>
                  <textarea
                    value={aiPrompt}
                    onChange={(e) => setAiPrompt(e.target.value)}
                    placeholder="E.g., Create a post about productivity tips for remote workers..."
                    className="w-full px-4 py-3 border border-purple-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
                    rows={4}
                  />
                </div>
                <button
                  onClick={handleGenerate}
                  disabled={!aiPrompt.trim() || isGenerating}
                  className="w-full px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg hover:from-purple-700 hover:to-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 font-medium"
                >
                  {isGenerating ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      Generating...
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      Generate Content
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Quick Actions */}
            <div>
              <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                <Target className="w-5 h-5 text-blue-500" />
                Quick Actions
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {quickActions.map((action, index) => (
                  <button
                    key={index}
                    className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition text-left"
                  >
                    <div className="text-2xl mb-2">{action.icon}</div>
                    <h4 className="font-medium text-gray-900 text-sm">{action.title}</h4>
                    <p className="text-xs text-gray-600 mt-1">{action.description}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Recent Generations */}
            <div>
              <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                <Calendar className="w-5 h-5 text-green-500" />
                Recent Generations
              </h3>
              <div className="space-y-3">
                {recentGenerations.map((gen, index) => (
                  <div key={index} className="p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-900 mb-1">{gen.result}</p>
                        <p className="text-xs text-gray-600">Prompt: "{gen.prompt}"</p>
                      </div>
                    </div>
                    <div className="text-xs text-gray-500">{gen.time}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* AI Insights */}
            <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
              <h3 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-blue-500" />
                AI Insights
              </h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Generation Speed</span>
                  <span className="font-medium">2.3s</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Success Rate</span>
                  <span className="font-medium text-green-600">98%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Content Quality</span>
                  <span className="font-medium text-blue-600">94/100</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SplitScreenDashboard;
