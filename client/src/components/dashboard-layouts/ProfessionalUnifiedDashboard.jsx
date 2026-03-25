import { useState, useEffect } from "react";
import SocialSparkLogo from "../assets/SOCIALSPARK_logo.png";
import { 
  Sparkles, BarChart3, TrendingUp, Users, Eye, HeartPlus, MessageSquare, Share2, 
  Calendar, Target, Award, Flame, Trophy, Zap, Star, Activity, Bell, Search, 
  Menu, X, Plus, ArrowUpRight, ArrowDownRight, Clock, Filter, Download, 
  RefreshCw, Settings, UserPlus, Lock, CheckCircle, ChevronRight, ChevronDown,
  Send, Lightbulb, Grid, Layout, Smartphone
} from "lucide-react";

const ProfessionalUnifiedDashboard = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [selectedClient, setSelectedClient] = useState('all');
  const [aiPrompt, setAiPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [selectedTimeRange, setSelectedTimeRange] = useState('7d');
  const [activeTab, setActiveTab] = useState('overview');
  const [notifications, setNotifications] = useState(3);
  const [realTimeStats, setRealTimeStats] = useState({
    followers: 45234,
    engagement: 8.5,
    reach: 156789,
    posts: 234
  });

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setRealTimeStats(prev => ({
        followers: prev.followers + Math.floor(Math.random() * 5),
        engagement: Math.min(15, prev.engagement + (Math.random() * 0.1 - 0.05)),
        reach: prev.reach + Math.floor(Math.random() * 20),
        posts: prev.posts
      }));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const clients = [
    { id: 'all', name: 'All Clients', followers: '264.6K', growth: '+19.2%', status: 'active' },
    { id: 'Client A', name: 'Tech Startup Inc', followers: '45.2K', growth: '+23%', status: 'active' },
    { id: 'Client B', name: 'Fashion Brand Co', followers: '128.5K', growth: '+15%', status: 'active' },
    { id: 'Client C', name: 'Food & Beverage', followers: '67.8K', growth: '+8%', status: 'active' }
  ];

  const quickStats = [
    { 
      label: "Followers", 
      value: realTimeStats.followers.toLocaleString(), 
      change: "+23%", 
      trend: "up", 
      icon: Users, 
      color: "blue",
      detail: "+1,234 this week"
    },
    { 
      label: "Engagement", 
      value: `${realTimeStats.engagement.toFixed(1)}%`, 
      change: "+2.3%", 
      trend: "up", 
      icon: HeartPlus, 
      color: "red",
      detail: "Above average"
    },
    { 
      label: "Reach", 
      value: (realTimeStats.reach / 1000).toFixed(1) + 'K', 
      change: "+15%", 
      trend: "up", 
      icon: Eye, 
      color: "green",
      detail: "+45K impressions"
    },
    { 
      label: "Posts", 
      value: realTimeStats.posts, 
      change: "+8%", 
      trend: "up", 
      icon: MessageSquare, 
      color: "purple",
      detail: "23 this week"
    }
  ];

  const aiSuggestions = [
    { 
      title: "Trending Topics", 
      description: "AI trends, productivity, tech", 
      icon: Lightbulb,
      color: "yellow",
      prompt: "Create a post about latest AI trends in productivity",
      engagement: "High"
    },
    { 
      title: "Quick Wins", 
      description: "Daily tips, quick wins", 
      icon: Zap,
      color: "purple",
      prompt: "Generate 3 quick productivity tips for social media",
      engagement: "Medium"
    },
    { 
      title: "Viral Content", 
      description: "High-engagement ideas", 
      icon: Star,
      color: "blue",
      prompt: "Give me viral content ideas for this week",
      engagement: "High"
    }
  ];

  const recentActivity = [
    { id: 1, user: "Sarah Chen", action: "Created 5 posts for Tech Startup", time: "10 min ago", avatar: "SC", type: "content" },
    { id: 2, user: "Mike Johnson", action: "Scheduled content for Fashion Brand", time: "25 min ago", avatar: "MJ", type: "schedule" },
    { id: 3, user: "Emma Davis", action: "Analyzed performance metrics", time: "1 hour ago", avatar: "ED", type: "analytics" },
    { id: 4, user: "AI Assistant", action: "Generated 12 content ideas", time: "2 hours ago", avatar: "AI", type: "ai" }
  ];

  const topPosts = [
    { title: "10 AI tools that changed my workflow", engagement: "12.5K", platform: "LinkedIn", change: "+23%", status: "trending" },
    { title: "The future of content creation", engagement: "8.3K", platform: "Twitter", change: "+15%", status: "rising" },
    { title: "How to go viral on Instagram", engagement: "15.7K", platform: "Instagram", change: "+45%", status: "viral" }
  ];

  const achievements = [
    { id: 1, title: "Content Master", description: "100+ posts created", icon: Award, unlocked: true, progress: "100/100" },
    { id: 2, title: "Engagement Expert", description: "10%+ engagement rate", icon: Target, unlocked: true, progress: "10.2%" },
    { id: 3, title: "Growth Hacker", description: "50%+ follower growth", icon: TrendingUp, unlocked: false, progress: "23/50%" }
  ];

  const handleGenerate = () => {
    if (!aiPrompt.trim()) return;
    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
      setAiPrompt('');
      // Add to recent activity
      setRealTimeStats(prev => ({ ...prev, posts: prev.posts + 1 }));
    }, 2000);
  };

  const selectedClientData = clients.find(c => c.id === selectedClient);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      {/* Professional Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="p-2 hover:bg-gray-100 rounded-lg transition lg:hidden"
              >
                {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
              <div className="flex items-center gap-3">
                <img 
                  src={SocialSparkLogo} 
                  alt="SocialSpark" 
                  className="h-8 w-auto"
                />
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">SocialSpark</h1>
                  <p className="text-sm text-gray-600">Professional Dashboard</p>
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              {/* Client Selector */}
              <div className="hidden md:flex items-center gap-2">
                <label className="text-sm font-medium text-gray-700">Client:</label>
                <select 
                  value={selectedClient} 
                  onChange={(e) => setSelectedClient(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                >
                  {clients.map(client => (
                    <option key={client.id} value={client.id}>{client.name}</option>
                  ))}
                </select>
              </div>

              {/* Time Range Selector */}
              <div className="hidden md:flex items-center gap-2 bg-gray-100 rounded-lg p-1">
                {['24h', '7d', '30d', '90d'].map(range => (
                  <button
                    key={range}
                    onClick={() => setSelectedTimeRange(range)}
                    className={`px-3 py-1 rounded-md text-sm font-medium transition ${
                      selectedTimeRange === range 
                        ? 'bg-white text-blue-600 shadow-sm' 
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    {range}
                  </button>
                ))}
              </div>

              {/* Action Buttons */}
              <button className="p-2 hover:bg-gray-100 rounded-lg transition relative">
                <Bell className="w-5 h-5" />
                {notifications > 0 && (
                  <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                )}
              </button>
              <button className="p-2 hover:bg-gray-100 rounded-lg transition">
                <Settings className="w-5 h-5" />
              </button>
              <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white text-sm font-semibold">
                JD
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="border-t border-gray-200">
          <div className="px-6">
            <nav className="flex space-x-8">
              {['overview', 'analytics', 'content', 'ai-generator', 'team'].map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`py-3 px-1 border-b-2 font-medium text-sm transition ${
                    activeTab === tab
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  {tab.charAt(0).toUpperCase() + tab.slice(1).replace('-', ' ')}
                </button>
              ))}
            </nav>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar Navigation - Desktop */}
        <aside className="hidden lg:block w-64 bg-white border-r border-gray-200 min-h-screen">
          <div className="p-6 space-y-6">
            {/* Quick Actions */}
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-3">Quick Actions</h3>
              <div className="space-y-2">
                <button className="w-full flex items-center gap-3 px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-lg transition">
                  <Plus className="w-4 h-4" />
                  Create Post
                </button>
                <button className="w-full flex items-center gap-3 px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-lg transition">
                  <Calendar className="w-4 h-4" />
                  Schedule Content
                </button>
                <button className="w-full flex items-center gap-3 px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-lg transition">
                  <BarChart3 className="w-4 h-4" />
                  View Analytics
                </button>
                <button className="w-full flex items-center gap-3 px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-lg transition">
                  <Sparkles className="w-4 h-4" />
                  AI Generator
                </button>
              </div>
            </div>

            {/* Achievements */}
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-3">Recent Achievements</h3>
              <div className="space-y-2">
                {achievements.slice(0, 3).map(achievement => (
                  <div key={achievement.id} className="flex items-center gap-3 p-2">
                    <div className={`p-1 rounded ${
                      achievement.unlocked ? 'bg-yellow-100 text-yellow-600' : 'bg-gray-100 text-gray-400'
                    }`}>
                      <achievement.icon className="w-4 h-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate">{achievement.title}</p>
                      <p className="text-xs text-gray-500">{achievement.progress}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6">
          {activeTab === 'overview' && (
            <div className="space-y-6">
              {/* Client Overview Card */}
              <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-6 rounded-xl text-white">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-semibold mb-1">{selectedClientData?.name}</h3>
                    <div className="flex items-center gap-4 text-blue-100">
                      <span className="flex items-center gap-1">
                        <Users className="w-4 h-4" />
                        {selectedClientData?.followers} followers
                      </span>
                      <span className="flex items-center gap-1">
                        <TrendingUp className="w-4 h-4" />
                        {selectedClientData?.growth} growth
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-blue-100">Status</div>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                      <span className="font-medium">Active</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {quickStats.map((stat, index) => (
                  <div key={index} className="bg-white p-6 rounded-xl border border-gray-200 hover:shadow-lg transition-all duration-200">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-sm font-medium text-gray-600">{stat.label}</h3>
                      <div className={`p-2 bg-${stat.color}-100 rounded-lg`}>
                        <stat.icon className={`w-5 h-5 text-${stat.color}-600`} />
                      </div>
                    </div>
                    <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                    <div className="flex items-center mt-2 text-sm">
                      {stat.trend === 'up' ? (
                        <ArrowUpRight className="w-4 h-4 text-green-500 mr-1" />
                      ) : (
                        <ArrowDownRight className="w-4 h-4 text-red-500 mr-1" />
                      )}
                      <span className={stat.trend === 'up' ? 'text-green-500' : 'text-red-500'}>
                        {stat.change}
                      </span>
                      <span className="text-gray-500 ml-1">{stat.detail}</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* AI Content Generator Section */}
              <div className="bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50 p-6 rounded-xl border border-purple-200">
                <div className="flex items-center gap-2 mb-4">
                  <Sparkles className="w-6 h-6 text-purple-500" />
                  <h2 className="text-xl font-bold text-gray-900">AI Content Generator</h2>
                </div>
                
                <div className="flex gap-3 mb-4">
                  <div className="flex-1 relative">
                    <input
                      type="text"
                      value={aiPrompt}
                      onChange={(e) => setAiPrompt(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && handleGenerate()}
                      placeholder="Describe what you want to create..."
                      className="w-full px-4 py-3 border border-purple-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    />
                    {aiPrompt && (
                      <button
                        onClick={() => setAiPrompt('')}
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                      >
                        ✕
                      </button>
                    )}
                  </div>
                  <button
                    onClick={handleGenerate}
                    disabled={!aiPrompt.trim() || isGenerating}
                    className="px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg hover:from-purple-700 hover:to-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 font-medium"
                  >
                    {isGenerating ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        Generating...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        Generate
                      </>
                    )}
                  </button>
                </div>

                {/* AI Suggestions */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {aiSuggestions.map((suggestion, index) => (
                    <button
                      key={index}
                      onClick={() => setAiPrompt(suggestion.prompt)}
                      className="bg-white p-3 rounded-lg border border-gray-200 hover:border-purple-300 hover:shadow-md transition text-left"
                    >
                      <div className="flex items-start gap-3">
                        <suggestion.icon className={`w-5 h-5 text-${suggestion.color}-500 mt-0.5`} />
                        <div className="flex-1">
                          <h4 className="font-medium text-gray-900 text-sm">{suggestion.title}</h4>
                          <p className="text-xs text-gray-600 mt-1">{suggestion.description}</p>
                          <span className={`inline-block mt-2 text-xs px-2 py-1 rounded-full ${
                            suggestion.engagement === 'High' 
                              ? 'bg-green-100 text-green-700' 
                              : 'bg-yellow-100 text-yellow-700'
                          }`}>
                            {suggestion.engagement} Engagement
                          </span>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Two Column Layout */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Recent Activity */}
                <div className="bg-white p-6 rounded-xl border border-gray-200">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold flex items-center gap-2">
                      <Activity className="w-5 h-5 text-green-500" />
                      Recent Activity
                    </h3>
                    <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
                      View All →
                    </button>
                  </div>
                  <div className="space-y-3">
                    {recentActivity.map((activity) => (
                      <div key={activity.id} className="flex items-start gap-3 p-3 hover:bg-gray-50 rounded-lg transition">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold ${
                          activity.type === 'ai' ? 'bg-purple-100 text-purple-600' :
                          activity.type === 'content' ? 'bg-blue-100 text-blue-600' :
                          activity.type === 'schedule' ? 'bg-green-100 text-green-600' :
                          'bg-gray-100 text-gray-600'
                        }`}>
                          {activity.avatar}
                        </div>
                        <div className="flex-1">
                          <p className="font-medium text-gray-900 text-sm">{activity.user}</p>
                          <p className="text-sm text-gray-600">{activity.action}</p>
                        </div>
                        <span className="text-xs text-gray-500">{activity.time}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Top Performing Posts */}
                <div className="bg-white p-6 rounded-xl border border-gray-200">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold flex items-center gap-2">
                      <Trophy className="w-5 h-5 text-yellow-500" />
                      Top Performing Posts
                    </h3>
                    <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
                      Analytics →
                    </button>
                  </div>
                  <div className="space-y-3">
                    {topPosts.map((post, index) => (
                      <div key={index} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition">
                        <div className="flex-1">
                          <h4 className="font-medium text-gray-900 text-sm">{post.title}</h4>
                          <div className="flex items-center gap-3 mt-1 text-xs text-gray-600">
                            <span className={`px-2 py-1 rounded-full ${
                              post.status === 'viral' ? 'bg-red-100 text-red-700' :
                              post.status === 'trending' ? 'bg-orange-100 text-orange-700' :
                              'bg-blue-100 text-blue-700'
                            }`}>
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
              </div>
            </div>
          )}

          {activeTab === 'analytics' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-gray-900">Analytics Overview</h2>
                <div className="flex items-center gap-3">
                  <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition">
                    <Filter className="w-4 h-4" />
                    Filter
                  </button>
                  <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition">
                    <Download className="w-4 h-4" />
                    Export
                  </button>
                  <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
                    <RefreshCw className="w-4 h-4" />
                    Refresh
                  </button>
                </div>
              </div>

              {/* Analytics Charts Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-xl border border-gray-200">
                  <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-blue-500" />
                    Growth Analytics
                  </h3>
                  <div className="h-64 bg-gradient-to-br from-blue-50 to-indigo-100 rounded-lg flex items-center justify-center">
                    <div className="text-center">
                      <BarChart3 className="w-16 h-16 mx-auto mb-2 text-blue-400" />
                      <p className="text-gray-600">Growth Chart Visualization</p>
                      <p className="text-sm text-gray-500 mt-1">+23% growth this month</p>
                    </div>
                  </div>
                </div>

                <div className="bg-white p-6 rounded-xl border border-gray-200">
                  <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                    <Users className="w-5 h-5 text-green-500" />
                    Engagement Metrics
                  </h3>
                  <div className="h-64 bg-gradient-to-br from-green-50 to-emerald-100 rounded-lg flex items-center justify-center">
                    <div className="text-center">
                      <BarChart3 className="w-16 h-16 mx-auto mb-2 text-green-400" />
                      <p className="text-gray-600">Engagement Analytics</p>
                      <p className="text-sm text-gray-500 mt-1">8.5% average rate</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'content' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-gray-900">Content Management</h2>
                <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
                  <Plus className="w-4 h-4" />
                  Create New Post
                </button>
              </div>
              
              <div className="bg-white p-6 rounded-xl border border-gray-200">
                <div className="text-center py-12">
                  <Grid className="w-16 h-16 mx-auto mb-4 text-gray-400" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Content Calendar</h3>
                  <p className="text-gray-600">Schedule and manage your social media content</p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'ai-generator' && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-gray-900">AI Content Generator</h2>
              
              <div className="bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50 p-8 rounded-xl border border-purple-200">
                <div className="max-w-3xl mx-auto text-center">
                  <Sparkles className="w-12 h-12 text-purple-500 mx-auto mb-4" />
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Advanced AI Generator</h3>
                  <p className="text-gray-600 mb-6">Create powerful, engaging content with AI assistance</p>
                  
                  <div className="flex gap-3">
                    <input
                      type="text"
                      value={aiPrompt}
                      onChange={(e) => setAiPrompt(e.target.value)}
                      placeholder="What would you like to create?"
                      className="flex-1 px-4 py-3 text-lg border border-purple-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    />
                    <button
                      onClick={handleGenerate}
                      className="px-8 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg hover:from-purple-700 hover:to-blue-700 transition flex items-center gap-2 font-medium"
                    >
                      <Sparkles className="w-5 h-5" />
                      Generate
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'team' && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-gray-900">Team Collaboration</h2>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-xl border border-gray-200">
                  <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                    <Users className="w-5 h-5 text-blue-500" />
                    Team Members
                  </h3>
                  <div className="space-y-3">
                    {recentActivity.map((activity) => (
                      <div key={activity.id} className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg">
                        <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-sm font-semibold">
                          {activity.avatar}
                        </div>
                        <div className="flex-1">
                          <p className="font-medium text-gray-900">{activity.user}</p>
                          <p className="text-sm text-gray-600">Content Manager</p>
                        </div>
                        <button className="text-sm text-blue-600 hover:text-blue-700">View Profile</button>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white p-6 rounded-xl border border-gray-200">
                  <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                    <Activity className="w-5 h-5 text-green-500" />
                    Team Activity Feed
                  </h3>
                  <div className="space-y-3">
                    {recentActivity.map((activity) => (
                      <div key={activity.id} className="flex items-start gap-3 p-3 hover:bg-gray-50 rounded-lg transition">
                        <div className="w-8 h-8 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-xs font-semibold">
                          {activity.avatar}
                        </div>
                        <div className="flex-1">
                          <p className="font-medium text-gray-900 text-sm">{activity.user}</p>
                          <p className="text-sm text-gray-600">{activity.action}</p>
                          <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Floating Action Button */}
      <button className="fixed bottom-6 right-6 w-14 h-14 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full shadow-lg hover:from-blue-700 hover:to-purple-700 transition flex items-center justify-center z-40">
        <Plus className="w-6 h-6" />
      </button>
    </div>
  );
};

export default ProfessionalUnifiedDashboard;
