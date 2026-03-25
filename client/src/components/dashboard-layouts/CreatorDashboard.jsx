import { Lightbulb, Zap, Flame, Calendar, TrendingUp, Sparkles, Target, Clock, ArrowRight } from "lucide-react";

const CreatorDashboard = () => {
  const contentIdeas = [
    { 
      title: "Top 10 AI productivity hacks for 2024", 
      category: "AI Trends", 
      engagement: "High",
      aiScore: 95
    },
    { 
      title: "Behind the scenes: My content creation workflow", 
      category: "Behind the Scenes", 
      engagement: "Medium",
      aiScore: 88
    },
    { 
      title: "Myth vs Reality: Social media growth strategies", 
      category: "Growth Tips", 
      engagement: "High",
      aiScore: 92
    },
    { 
      title: "How I gained 10K followers in 30 days", 
      category: "Case Study", 
      engagement: "Viral",
      aiScore: 98
    },
    { 
      title: "The truth about viral content", 
      category: "Industry Insights", 
      engagement: "Medium",
      aiScore: 85
    },
    { 
      title: "AI tools that actually save time", 
      category: "Tool Reviews", 
      engagement: "High",
      aiScore: 91
    }
  ];

  const aiSuggestions = [
    { type: "trending", title: "AI in Healthcare", reason: "Growing 45% this week" },
    { type: "viral", title: "Productivity Myths", reason: "High engagement potential" },
    { type: "seasonal", title: "Spring Content Ideas", reason: "Seasonal relevance" }
  ];

  const getEngagementColor = (engagement) => {
    switch(engagement) {
      case 'Viral': return 'bg-red-100 text-red-700';
      case 'High': return 'bg-green-100 text-green-700';
      case 'Medium': return 'bg-yellow-100 text-yellow-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Creator Dashboard</h1>
        <p className="text-gray-600">Your creative command center</p>
      </div>

      {/* Daily Posting Streak */}
      <div className="bg-gradient-to-r from-orange-500 to-red-500 p-6 rounded-xl text-white">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <Flame className="w-8 h-8 text-orange-200" />
              <h3 className="text-xl font-bold">Daily Posting Streak</h3>
            </div>
            <p className="text-3xl font-bold mb-1">15 Days</p>
            <p className="text-orange-100">Keep it going! You're on fire 🔥</p>
          </div>
          <div className="text-right">
            <div className="text-4xl font-bold">15</div>
            <div className="text-orange-100">consecutive days</div>
          </div>
        </div>
        <div className="mt-4 flex gap-1">
          {Array.from({ length: 30 }, (_, i) => (
            <div
              key={i}
              className={`flex-1 h-2 rounded-full ${
                i < 15 ? 'bg-white' : 'bg-orange-300'
              }`}
            ></div>
          ))}
        </div>
      </div>

      {/* Today's Content Ideas */}
      <div className="bg-white p-6 rounded-xl border border-gray-200">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold flex items-center gap-2">
            <Lightbulb className="w-5 h-5 text-yellow-500" />
            Today's Content Ideas
          </h3>
          <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
            Generate More →
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {contentIdeas.map((idea, index) => (
            <div key={index} className="border border-gray-200 rounded-lg p-4 hover:shadow-lg transition cursor-pointer">
              <div className="flex items-start justify-between mb-3">
                <h4 className="font-medium text-gray-900 text-sm leading-tight">{idea.title}</h4>
                <div className="flex items-center gap-1 text-xs text-gray-500">
                  <Sparkles className="w-3 h-3" />
                  {idea.aiScore}
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-600">{idea.category}</span>
                <span className={`text-xs px-2 py-1 rounded-full ${getEngagementColor(idea.engagement)}`}>
                  {idea.engagement}
                </span>
              </div>
              <div className="mt-3 pt-3 border-t border-gray-100">
                <button className="w-full text-xs text-blue-600 hover:text-blue-700 font-medium flex items-center justify-center gap-1">
                  Use This Idea
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* AI Suggestions Widget */}
      <div className="bg-gradient-to-br from-blue-50 to-purple-50 p-6 rounded-xl border border-blue-200">
        <div className="flex items-center gap-2 mb-4">
          <Zap className="w-5 h-5 text-purple-500" />
          <h3 className="text-lg font-semibold">AI Suggestions</h3>
        </div>
        <div className="space-y-3">
          {aiSuggestions.map((suggestion, index) => (
            <div key={index} className="bg-white rounded-lg p-4 border border-gray-200 hover:border-purple-300 transition cursor-pointer">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium text-gray-900">{suggestion.title}</h4>
                  <p className="text-sm text-gray-600 mt-1">{suggestion.reason}</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    suggestion.type === 'trending' ? 'bg-red-100 text-red-700' :
                    suggestion.type === 'viral' ? 'bg-purple-100 text-purple-700' :
                    'bg-blue-100 text-blue-700'
                  }`}>
                    {suggestion.type}
                  </span>
                  <ArrowRight className="w-4 h-4 text-gray-400" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Creator Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl border border-gray-200">
          <div className="flex items-center gap-3 mb-4">
            <Target className="w-5 h-5 text-green-500" />
            <h3 className="font-semibold">Content Performance</h3>
          </div>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600">Avg. Engagement</span>
              <span className="font-semibold">8.5%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Best Time</span>
              <span className="font-semibold">2:00 PM</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Top Platform</span>
              <span className="font-semibold">Instagram</span>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-gray-200">
          <div className="flex items-center gap-3 mb-4">
            <TrendingUp className="w-5 h-5 text-blue-500" />
            <h3 className="font-semibold">Growth Metrics</h3>
          </div>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600">Followers</span>
              <span className="font-semibold text-green-600">+23%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Reach</span>
              <span className="font-semibold text-green-600">+45%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Engagement</span>
              <span className="font-semibold text-green-600">+12%</span>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-gray-200">
          <div className="flex items-center gap-3 mb-4">
            <Calendar className="w-5 h-5 text-purple-500" />
            <h3 className="font-semibold">Posting Schedule</h3>
          </div>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600">This Week</span>
              <span className="font-semibold">5 posts</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Scheduled</span>
              <span className="font-semibold">3 posts</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Ideas Bank</span>
              <span className="font-semibold">24 ideas</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreatorDashboard;
