import { useState } from "react";
import { HeartPlus, MessageSquare, Share2, Bookmark, MoreHorizontal, Sparkles, TrendingUp, Eye, UserPlus, Filter, Search } from "lucide-react";

const FeedDashboard = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const aiGeneratedPosts = [
    {
      id: 1,
      author: { name: "AI Assistant", avatar: "🤖", verified: true },
      content: {
        title: "10 AI tools that will revolutionize your workflow in 2024 🚀",
        description: "I've tested hundreds of AI tools this year. Here are the absolute game-changers that actually deliver results. Thread 🧵",
        image: "https://via.placeholder.com/600x400/4F46E5/FFFFFF?text=AI+Tools+2024",
        tags: ["AI", "Productivity", "Tools"]
      },
      engagement: { likes: "2.3K", comments: "234", shares: "89", views: "45.2K" },
      platform: "Twitter",
      timestamp: "2 hours ago",
      aiScore: 95,
      trending: true
    },
    {
      id: 2,
      author: { name: "Content Creator Pro", avatar: "👨‍💼", verified: true },
      content: {
        title: "The content creation system that got me to 100K followers 📈",
        description: "Stop guessing what works. Here's my exact system for creating viral content consistently. This changed everything for me...",
        image: "https://via.placeholder.com/600x400/10B981/FFFFFF?text=Content+System",
        tags: ["Growth", "Strategy", "Social Media"]
      },
      engagement: { likes: "5.1K", comments: "567", shares: "234", views: "89.3K" },
      platform: "LinkedIn",
      timestamp: "4 hours ago",
      aiScore: 92,
      trending: true
    },
    {
      id: 3,
      author: { name: "Marketing Genius", avatar: "👩‍💻", verified: true },
      content: {
        title: "I analyzed 1M viral posts. Here's what I learned 🔥",
        description: "After spending 6 months analyzing viral content across all platforms, I found patterns that will blow your mind. The results are surprising...",
        image: "https://via.placeholder.com/600x400/F59E0B/FFFFFF?text=Viral+Analysis",
        tags: ["Analytics", "Viral", "Research"]
      },
      engagement: { likes: "8.7K", comments: "892", shares: "445", views: "156.8K" },
      platform: "Instagram",
      timestamp: "6 hours ago",
      aiScore: 98,
      trending: true
    },
    {
      id: 4,
      author: { name: "AI Content Bot", avatar: "🤖", verified: false },
      content: {
        title: "Morning motivation: 5 quotes to start your day right ✨",
        description: "Start your day with these powerful motivational quotes that will set the tone for success. Which one resonates with you?",
        image: "https://via.placeholder.com/600x400/8B5CF6/FFFFFF?text=Morning+Motivation",
        tags: ["Motivation", "Quotes", "Daily"]
      },
      engagement: { likes: "1.2K", comments: "89", shares: "34", views: "23.4K" },
      platform: "Instagram",
      timestamp: "8 hours ago",
      aiScore: 78,
      trending: false
    },
    {
      id: 5,
      author: { name: "Tech Innovator", avatar: "👨‍🔬", verified: true },
      content: {
        title: "The future of AI in content creation is here 🤖✨",
        description: "AI is not just helping creators anymore - it's becoming the creator. Here's what this means for the future of content...",
        image: "https://via.placeholder.com/600x400/EF4444/FFFFFF?text=Future+of+AI",
        tags: ["AI", "Future", "Innovation"]
      },
      engagement: { likes: "3.4K", comments: "445", shares: "178", views: "67.9K" },
      platform: "Twitter",
      timestamp: "12 hours ago",
      aiScore: 88,
      trending: false
    }
  ];

  const filters = [
    { id: 'all', label: 'All Posts', count: aiGeneratedPosts.length },
    { id: 'trending', label: 'Trending', count: aiGeneratedPosts.filter(p => p.trending).length },
    { id: 'high-score', label: 'High AI Score', count: aiGeneratedPosts.filter(p => p.aiScore >= 90).length },
    { id: 'recent', label: 'Recent', count: aiGeneratedPosts.filter(p => parseInt(p.timestamp) <= 6).length }
  ];

  const getPlatformIcon = (platform) => {
    switch(platform) {
      case 'Twitter': return '🐦';
      case 'LinkedIn': return '💼';
      case 'Instagram': return '📷';
      default: return '📱';
    }
  };

  const getPlatformColor = (platform) => {
    switch(platform) {
      case 'Twitter': return 'bg-blue-100 text-blue-700';
      case 'LinkedIn': return 'bg-blue-100 text-blue-700';
      case 'Instagram': return 'bg-pink-100 text-pink-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const filteredPosts = aiGeneratedPosts.filter(post => {
    if (activeFilter === 'trending') return post.trending;
    if (activeFilter === 'high-score') return post.aiScore >= 90;
    if (activeFilter === 'recent') return parseInt(post.timestamp) <= 6;
    return true;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">AI Generated Feed</h1>
        <p className="text-gray-600">Discover AI-created content tailored for your audience</p>
      </div>

      {/* Search and Filter Bar */}
      <div className="bg-white p-4 rounded-xl border border-gray-200">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search AI-generated content..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <div className="flex gap-2">
            {filters.map(filter => (
              <button
                key={filter.id}
                onClick={() => setActiveFilter(filter.id)}
                className={`px-4 py-2 rounded-lg transition ${
                  activeFilter === filter.id
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {filter.label}
                <span className="ml-2 text-xs opacity-75">({filter.count})</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Feed Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Posts</p>
              <p className="text-xl font-bold text-gray-900">{aiGeneratedPosts.length}</p>
            </div>
            <Sparkles className="w-8 h-8 text-purple-400" />
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Trending</p>
              <p className="text-xl font-bold text-gray-900">{aiGeneratedPosts.filter(p => p.trending).length}</p>
            </div>
            <TrendingUp className="w-8 h-8 text-green-400" />
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Reach</p>
              <p className="text-xl font-bold text-gray-900">382.6K</p>
            </div>
            <Eye className="w-8 h-8 text-blue-400" />
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Avg. AI Score</p>
              <p className="text-xl font-bold text-gray-900">90.2</p>
            </div>
            <UserPlus className="w-8 h-8 text-orange-400" />
          </div>
        </div>
      </div>

      {/* Feed */}
      <div className="space-y-6">
        {filteredPosts.map(post => (
          <div key={post.id} className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition">
            {/* Post Header */}
            <div className="p-4 border-b border-gray-100">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-lg">
                    {post.author.avatar}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="font-semibold text-gray-900">{post.author.name}</h4>
                      {post.author.verified && (
                        <div className="w-4 h-4 bg-blue-500 rounded-full flex items-center justify-center">
                          <span className="text-white text-xs">✓</span>
                        </div>
                      )}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <span>{post.timestamp}</span>
                      <span>•</span>
                      <span className={`px-2 py-1 rounded-full text-xs ${getPlatformColor(post.platform)}`}>
                        {getPlatformIcon(post.platform)} {post.platform}
                      </span>
                      {post.trending && (
                        <span className="px-2 py-1 bg-red-100 text-red-700 rounded-full text-xs flex items-center gap-1">
                          <TrendingUp className="w-3 h-3" />
                          Trending
                        </span>
                      )}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="text-right">
                    <div className="text-xs text-gray-600">AI Score</div>
                    <div className="text-sm font-semibold text-green-600">{post.aiScore}/100</div>
                  </div>
                  <button className="p-2 hover:bg-gray-100 rounded-lg transition">
                    <MoreHorizontal className="w-4 h-4 text-gray-400" />
                  </button>
                </div>
              </div>
            </div>

            {/* Post Content */}
            <div className="p-4">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{post.content.title}</h3>
              <p className="text-gray-700 mb-4">{post.content.description}</p>
              
              {/* Image */}
              <div className="mb-4 rounded-lg overflow-hidden">
                <img 
                  src={post.content.image} 
                  alt={post.content.title}
                  className="w-full h-64 object-cover"
                />
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-4">
                {post.content.tags.map((tag, index) => (
                  <span key={index} className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">
                    #{tag}
                  </span>
                ))}
              </div>

              {/* Engagement */}
              <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                <div className="flex items-center gap-6">
                  <button className="flex items-center gap-2 text-gray-600 hover:text-red-600 transition">
                    <HeartPlus className="w-5 h-5" />
                    <span className="text-sm font-medium">{post.engagement.likes}</span>
                  </button>
                  <button className="flex items-center gap-2 text-gray-600 hover:text-blue-600 transition">
                    <MessageSquare className="w-5 h-5" />
                    <span className="text-sm font-medium">{post.engagement.comments}</span>
                  </button>
                  <button className="flex items-center gap-2 text-gray-600 hover:text-green-600 transition">
                    <Share2 className="w-5 h-5" />
                    <span className="text-sm font-medium">{post.engagement.shares}</span>
                  </button>
                  <div className="flex items-center gap-2 text-gray-600">
                    <Eye className="w-5 h-5" />
                    <span className="text-sm font-medium">{post.engagement.views}</span>
                  </div>
                </div>
                <button className="p-2 hover:bg-gray-100 rounded-lg transition">
                  <Bookmark className="w-5 h-5 text-gray-400" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Load More */}
      <div className="text-center">
        <button className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
          Load More AI Content
        </button>
      </div>
    </div>
  );
};

export default FeedDashboard;
