import { Award, Flame, Target, Trophy, Zap, Star, TrendingUp, Calendar, Lock, CheckCircle } from "lucide-react";
import SocialSparkLogo from "../../assets/SOCIALSPARK_logo.png";

const GamifiedDashboard = () => {
  const currentLevel = 12;
  const currentXP = 2450;
  const nextLevelXP = 3000;
  const xpProgress = (currentXP / nextLevelXP) * 100;
  const postingStreak = 15;
  const growthProgress = 78;

  const achievements = [
    { id: 1, title: "First Post", description: "Published your first post", icon: Star, unlocked: true, date: "2 weeks ago" },
    { id: 2, title: "Week Warrior", description: "Posted for 7 days straight", icon: Flame, unlocked: true, date: "1 week ago" },
    { id: 3, title: "Viral Master", description: "Get 10K+ engagement on a post", icon: Trophy, unlocked: true, date: "3 days ago" },
    { id: 4, title: "Content King", description: "Publish 100 posts", icon: Award, unlocked: false, progress: "87/100" },
    { id: 5, title: "Engagement Expert", description: "Maintain 10%+ engagement rate", icon: Target, unlocked: false, progress: "8.5%" },
    { id: 6, title: "Streak Legend", description: "30 day posting streak", icon: Zap, unlocked: false, progress: "15/30 days" }
  ];

  const challenges = [
    { 
      id: 1, 
      title: "Daily Poster", 
      description: "Post once every day this week", 
      reward: "500 XP", 
      progress: 3, 
      total: 7,
      type: "daily"
    },
    { 
      id: 2, 
      title: "Engagement Booster", 
      description: "Get 100+ likes on your next post", 
      reward: "300 XP", 
      progress: 67, 
      total: 100,
      type: "engagement"
    },
    { 
      id: 3, 
      title: "Content Creator", 
      description: "Create 5 new posts", 
      reward: "250 XP", 
      progress: 2, 
      total: 5,
      type: "content"
    }
  ];

  const leaderboard = [
    { rank: 1, name: "You", xp: 2450, level: 12, change: "up", avatar: "👤" },
    { rank: 2, name: "Sarah Chen", xp: 2380, level: 11, change: "up", avatar: "👩" },
    { rank: 3, name: "Mike Johnson", xp: 2290, level: 11, change: "down", avatar: "👨" },
    { rank: 4, name: "Emma Davis", xp: 2150, level: 10, change: "same", avatar: "👩" },
    { rank: 5, name: "Alex Kumar", xp: 2080, level: 10, change: "up", avatar: "👨" }
  ];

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
          <h1 className="text-2xl font-bold text-gray-900">Gamified Dashboard</h1>
          <p className="text-gray-600">Level up your social media game</p>
        </div>
      </div>

      {/* Top Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* XP Points */}
        <div className="bg-gradient-to-r from-purple-600 to-pink-600 p-6 rounded-xl text-white">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-purple-100 text-sm font-medium">Current Level</p>
              <p className="text-3xl font-bold">Level {currentLevel}</p>
              <p className="text-purple-100 text-sm mt-1">{currentXP.toLocaleString()} / {nextLevelXP.toLocaleString()} XP</p>
            </div>
            <Award className="w-12 h-12 text-purple-200" />
          </div>
          <div className="bg-purple-400 rounded-full h-3">
            <div 
              className="bg-white rounded-full h-3 transition-all duration-500"
              style={{ width: `${xpProgress}%` }}
            ></div>
          </div>
          <p className="text-xs text-purple-100 mt-2">{(nextLevelXP - currentXP).toLocaleString()} XP to next level</p>
        </div>

        {/* Posting Streak */}
        <div className="bg-gradient-to-r from-orange-500 to-red-500 p-6 rounded-xl text-white">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-orange-100 text-sm font-medium">Posting Streak</p>
              <p className="text-3xl font-bold">{postingStreak} Days</p>
              <p className="text-orange-100 text-sm mt-1">Keep it going! 🔥</p>
            </div>
            <Flame className="w-12 h-12 text-orange-200" />
          </div>
          <div className="flex gap-1">
            {Array.from({ length: 30 }, (_, i) => (
              <div
                key={i}
                className={`flex-1 h-2 rounded-full ${
                  i < postingStreak ? 'bg-white' : 'bg-orange-300'
                }`}
              ></div>
            ))}
          </div>
          <p className="text-xs text-orange-100 mt-2">15 more days for 30-day badge!</p>
        </div>

        {/* Growth Progress */}
        <div className="bg-gradient-to-r from-green-500 to-teal-500 p-6 rounded-xl text-white">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-green-100 text-sm font-medium">Monthly Goal</p>
              <p className="text-3xl font-bold">{growthProgress}%</p>
              <p className="text-green-100 text-sm mt-1">Growth progress</p>
            </div>
            <Target className="w-12 h-12 text-green-200" />
          </div>
          <div className="bg-green-400 rounded-full h-3">
            <div 
              className="bg-white rounded-full h-3 transition-all duration-500"
              style={{ width: `${growthProgress}%` }}
            ></div>
          </div>
          <p className="text-xs text-green-100 mt-2">22% to reach monthly target</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Achievements */}
        <div className="lg:col-span-2">
          <div className="bg-white p-6 rounded-xl border border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold flex items-center gap-2">
                <Trophy className="w-5 h-5 text-yellow-500" />
                Achievements
              </h3>
              <span className="text-sm text-gray-600">3/6 Unlocked</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {achievements.map((achievement) => (
                <div
                  key={achievement.id}
                  className={`p-4 rounded-lg border transition ${
                    achievement.unlocked 
                      ? 'border-yellow-300 bg-yellow-50' 
                      : 'border-gray-200 bg-gray-50'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className={`p-2 rounded-lg ${
                      achievement.unlocked 
                        ? 'bg-yellow-200 text-yellow-700' 
                        : 'bg-gray-200 text-gray-400'
                    }`}>
                      {achievement.unlocked ? (
                        <achievement.icon className="w-5 h-5" />
                      ) : (
                        <Lock className="w-5 h-5" />
                      )}
                    </div>
                    <div className="flex-1">
                      <h4 className={`font-medium ${
                        achievement.unlocked ? 'text-gray-900' : 'text-gray-500'
                      }`}>
                        {achievement.title}
                      </h4>
                      <p className="text-sm text-gray-600 mt-1">{achievement.description}</p>
                      {achievement.unlocked ? (
                        <div className="flex items-center gap-1 mt-2 text-xs text-green-600">
                          <CheckCircle className="w-3 h-3" />
                          {achievement.date}
                        </div>
                      ) : (
                        <div className="mt-2 text-xs text-gray-500">
                          Progress: {achievement.progress}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Active Challenges */}
          <div className="bg-white p-6 rounded-xl border border-gray-200 mt-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold flex items-center gap-2">
                <Target className="w-5 h-5 text-blue-500" />
                Active Challenges
              </h3>
              <span className="text-sm text-blue-600 font-medium">View All →</span>
            </div>
            <div className="space-y-4">
              {challenges.map((challenge) => (
                <div key={challenge.id} className="p-4 border border-gray-200 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium text-gray-900">{challenge.title}</h4>
                    <span className="text-sm font-semibold text-blue-600">{challenge.reward}</span>
                  </div>
                  <p className="text-sm text-gray-600 mb-3">{challenge.description}</p>
                  <div className="flex items-center gap-3">
                    <div className="flex-1 bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-blue-500 rounded-full h-2 transition-all duration-500"
                        style={{ width: `${(challenge.progress / challenge.total) * 100}%` }}
                      ></div>
                    </div>
                    <span className="text-sm text-gray-600">
                      {challenge.progress}/{challenge.total}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Leaderboard */}
        <div className="bg-white p-6 rounded-xl border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-green-500" />
              Leaderboard
            </h3>
            <span className="text-sm text-gray-600">This Week</span>
          </div>
          <div className="space-y-3">
            {leaderboard.map((user) => (
              <div
                key={user.rank}
                className={`flex items-center gap-3 p-3 rounded-lg transition ${
                  user.name === "You" ? 'bg-blue-50 border border-blue-200' : 'hover:bg-gray-50'
                }`}
              >
                <div className="flex items-center justify-center w-8 h-8 rounded-full bg-gray-100 text-sm font-semibold">
                  {user.rank}
                </div>
                <div className="text-2xl">{user.avatar}</div>
                <div className="flex-1">
                  <div className="font-medium text-gray-900">
                    {user.name}
                    {user.name === "You" && (
                      <span className="ml-2 text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full">You</span>
                    )}
                  </div>
                  <div className="text-sm text-gray-600">
                    Level {user.level} • {user.xp.toLocaleString()} XP
                  </div>
                </div>
                <div className="text-right">
                  {user.change === 'up' && <TrendingUp className="w-4 h-4 text-green-500" />}
                  {user.change === 'down' && <TrendingUp className="w-4 h-4 text-red-500 rotate-180" />}
                  {user.change === 'same' && <div className="w-4 h-4 bg-gray-300 rounded-full" />}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default GamifiedDashboard;
