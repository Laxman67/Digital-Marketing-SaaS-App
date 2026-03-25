import { useState } from "react";
import SocialSparkLogo from "../../assets/SOCIALSPARK_logo.png";
import { Sparkles, Lightbulb, Zap, Star, TrendingUp, Calendar, Target, ArrowRight, Send } from "lucide-react";

const AIFirstDashboard = () => {
  const [aiPrompt, setAiPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const aiSuggestions = [
    { 
      title: "Trending Topics", 
      description: "AI trends, productivity, tech", 
      icon: Lightbulb,
      color: "yellow",
      prompt: "Create a post about latest AI trends in productivity"
    },
    { 
      title: "Quick Posts", 
      description: "Daily tips, quick wins", 
      icon: Zap,
      color: "purple",
      prompt: "Generate 3 quick productivity tips for social media"
    },
    { 
      title: "Viral Ideas", 
      description: "High-engagement content", 
      icon: Star,
      color: "blue",
      prompt: "Give me viral content ideas for this week"
    }
  ];

  const recentGenerations = [
    { 
      prompt: "Productivity tips for remote workers", 
      result: "5 game-changing productivity hacks that transformed my remote work life 🚀 Thread 🧵",
      time: "2 min ago",
      platform: "Twitter"
    },
    { 
      prompt: "AI tools for content creators", 
      result: "The AI toolkit every content creator needs in 2024 🤖✨",
      time: "15 min ago",
      platform: "LinkedIn"
    },
    { 
      prompt: "Morning routine tips", 
      result: "Transform your mornings with these 7 simple habits ⏰✨",
      time: "1 hour ago",
      platform: "Instagram"
    }
  ];

  const quickActions = [
    { title: "Instagram Post", description: "Visual content with hashtags", color: "pink" },
    { title: "Twitter Thread", description: "Multi-tweet engaging content", color: "blue" },
    { title: "LinkedIn Article", description: "Professional long-form content", color: "blue" },
    { title: "TikTok Script", description: "Short video content ideas", color: "black" }
  ];

  const handleGenerate = () => {
    if (!aiPrompt.trim()) return;
    setIsGenerating(true);
    // Simulate AI generation
    setTimeout(() => {
      setIsGenerating(false);
      setAiPrompt('');
    }, 2000);
  };

  const handleSuggestionClick = (prompt) => {
    setAiPrompt(prompt);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <img 
          src={SocialSparkLogo} 
          alt="SocialSpark" 
          className="h-8 w-auto"
        />
        <div>
          <h1 className="text-2xl font-bold text-gray-900">AI Content Generator</h1>
          <p className="text-gray-600">Let AI create engaging content for your social media</p>
        </div>
      </div>

      {/* Big Central Input Box */}
      <div className="bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 p-8 rounded-xl border border-purple-200">
        <div className="max-w-3xl mx-auto text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Sparkles className="w-8 h-8 text-purple-500" />
            <h2 className="text-2xl font-bold text-gray-900">
              What do you want to post today?
            </h2>
          </div>
          <p className="text-gray-600 mb-8 text-lg">
            Describe your idea and let AI create the perfect content
          </p>
          
          <div className="flex gap-3">
            <div className="flex-1 relative">
              <input
                type="text"
                value={aiPrompt}
                onChange={(e) => setAiPrompt(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleGenerate()}
                placeholder="E.g., Create a post about productivity tips..."
                className="w-full px-6 py-4 text-lg border border-purple-300 rounded-xl focus:ring-4 focus:ring-purple-200 focus:border-purple-500 transition"
              />
              {aiPrompt && (
                <button
                  onClick={() => setAiPrompt('')}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  ✕
                </button>
              )}
            </div>
            <button
              onClick={handleGenerate}
              disabled={!aiPrompt.trim() || isGenerating}
              className="px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-xl hover:from-purple-700 hover:to-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 font-medium"
            >
              {isGenerating ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  Generating...
                </>
              ) : (
                <>
                  <Send className="w-5 h-5" />
                  Generate
                </>
              )}
            </button>
          </div>

          {/* AI Suggestions Below */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
            {aiSuggestions.map((suggestion, index) => (
              <button
                key={index}
                onClick={() => handleSuggestionClick(suggestion.prompt)}
                className="bg-white p-4 rounded-xl border border-gray-200 hover:border-purple-300 hover:shadow-lg transition text-left"
              >
                <suggestion.icon className={`w-6 h-6 text-${suggestion.color}-500 mb-3`} />
                <h3 className="font-semibold text-gray-900 mb-1">{suggestion.title}</h3>
                <p className="text-sm text-gray-600">{suggestion.description}</p>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Quick Actions */}
        <div className="bg-white p-6 rounded-xl border border-gray-200">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <Zap className="w-5 h-5 text-purple-500" />
            Quick Actions
          </h3>
          <div className="grid grid-cols-2 gap-3">
            {quickActions.map((action, index) => (
              <button
                key={index}
                className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition text-left"
              >
                <div className={`w-8 h-8 bg-${action.color}-100 text-${action.color}-600 rounded-lg flex items-center justify-center mb-2`}>
                  <Sparkles className="w-4 h-4" />
                </div>
                <h4 className="font-medium text-gray-900 text-sm">{action.title}</h4>
                <p className="text-xs text-gray-600 mt-1">{action.description}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Recent Generations */}
        <div className="bg-white p-6 rounded-xl border border-gray-200">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <Calendar className="w-5 h-5 text-blue-500" />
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
                  <span className="text-xs px-2 py-1 bg-blue-100 text-blue-700 rounded-full">
                    {gen.platform}
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <span>{gen.time}</span>
                  <button className="text-blue-600 hover:text-blue-700 flex items-center gap-1">
                    Use Again
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* AI Insights */}
      <div className="bg-white p-6 rounded-xl border border-gray-200">
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <Target className="w-5 h-5 text-green-500" />
          AI Insights
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="text-2xl font-bold text-gray-900">94%</div>
            <div className="text-sm text-gray-600">Content Accuracy</div>
            <div className="text-xs text-green-600 mt-1">+5% this week</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-gray-900">2.3s</div>
            <div className="text-sm text-gray-600">Avg. Generation Time</div>
            <div className="text-xs text-green-600 mt-1">-0.5s improvement</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-gray-900">156</div>
            <div className="text-sm text-gray-600">Posts Generated</div>
            <div className="text-xs text-green-600 mt-1">+23 this week</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIFirstDashboard;
