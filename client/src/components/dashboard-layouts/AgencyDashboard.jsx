import { useState } from "react";
import SocialSparkLogo from "../../assets/SOCIALSPARK_logo.png";
import { Users, TrendingUp, Calendar, Activity, UserPlus, Eye, HeartPlus, MessageSquare, ChevronRight } from "lucide-react";

const AgencyDashboard = () => {
  const [selectedClient, setSelectedClient] = useState('Client A');
  
  const clients = [
    { id: 'Client A', name: 'Tech Startup Inc', followers: '45.2K', growth: '+23%', status: 'active' },
    { id: 'Client B', name: 'Fashion Brand Co', followers: '128.5K', growth: '+15%', status: 'active' },
    { id: 'Client C', name: 'Food & Beverage', followers: '67.8K', growth: '+8%', status: 'active' },
    { id: 'Client D', name: 'Fitness Studio', followers: '23.1K', growth: '+31%', status: 'active' }
  ];

  const clientStats = [
    { label: "Total Posts", value: "3,456", change: "+18%", icon: MessageSquare, color: "blue" },
    { label: "Total Reach", value: "2.1M", change: "+32%", icon: Eye, color: "green" },
    { label: "Engagement", value: "156K", change: "+24%", icon: HeartPlus, color: "red" },
    { label: "New Followers", value: "12.3K", change: "+45%", icon: UserPlus, color: "purple" }
  ];

  const teamActivity = [
    { id: 1, user: "Sarah Chen", action: "Created 5 posts for Tech Startup", time: "10 min ago", avatar: "SC" },
    { id: 2, user: "Mike Johnson", action: "Scheduled content for Fashion Brand", time: "25 min ago", avatar: "MJ" },
    { id: 3, user: "Emma Davis", action: "Analyzed performance metrics", time: "1 hour ago", avatar: "ED" },
    { id: 4, user: "Alex Kumar", action: "Generated AI content ideas", time: "2 hours ago", avatar: "AK" },
    { id: 5, user: "Lisa Wang", action: "Updated client strategy", time: "3 hours ago", avatar: "LW" }
  ];

  const selectedClientData = clients.find(c => c.id === selectedClient);

  return (
    <div className="space-y-6">
      {/* Header with Client Switcher */}
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-3">
          <img 
            src={SocialSparkLogo} 
            alt="SocialSpark" 
            className="h-8 w-auto"
          />
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Agency Dashboard</h1>
            <p className="text-gray-600">Manage all your clients from one place</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <label className="text-sm font-medium text-gray-700">Client:</label>
            <select 
              value={selectedClient} 
              onChange={(e) => setSelectedClient(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {clients.map(client => (
                <option key={client.id} value={client.id}>{client.name}</option>
              ))}
            </select>
          </div>
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
            Add Client
          </button>
        </div>
      </div>

      {/* Selected Client Overview */}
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

      {/* Client Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {clientStats.map((stat, index) => (
          <div key={index} className="bg-white p-6 rounded-xl border border-gray-200 hover:shadow-lg transition">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-gray-600 text-sm font-medium">{stat.label}</h3>
              <stat.icon className={`w-5 h-5 text-${stat.color}-500`} />
            </div>
            <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
            <div className="flex items-center mt-2 text-sm">
              <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
              <span className="text-green-500">{stat.change}</span>
              <span className="text-gray-500 ml-1">vs last month</span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Client Performance Grid */}
        <div className="bg-white p-6 rounded-xl border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold flex items-center gap-2">
              <Users className="w-5 h-5 text-blue-500" />
              Client Performance
            </h3>
            <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
              View All →
            </button>
          </div>
          <div className="space-y-3">
            {clients.map((client, index) => (
              <div 
                key={index} 
                className={`p-4 border rounded-lg cursor-pointer transition ${
                  selectedClient === client.id 
                    ? 'border-blue-500 bg-blue-50' 
                    : 'border-gray-200 hover:bg-gray-50'
                }`}
                onClick={() => setSelectedClient(client.id)}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium text-gray-900">{client.name}</h4>
                    <div className="flex items-center gap-3 mt-1 text-sm text-gray-600">
                      <span>{client.followers} followers</span>
                      <span className="text-green-600">{client.growth}</span>
                    </div>
                  </div>
                  <ChevronRight className={`w-4 h-4 ${
                    selectedClient === client.id ? 'text-blue-600' : 'text-gray-400'
                  }`} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Team Activity Panel */}
        <div className="bg-white p-6 rounded-xl border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold flex items-center gap-2">
              <Activity className="w-5 h-5 text-green-500" />
              Team Activity
            </h3>
            <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
              View All →
            </button>
          </div>
          <div className="space-y-3">
            {teamActivity.map((activity) => (
              <div key={activity.id} className="flex items-start gap-3 p-3 hover:bg-gray-50 rounded-lg transition">
                <div className="w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-xs font-semibold">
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
      </div>

      {/* Agency Overview Stats */}
      <div className="bg-white p-6 rounded-xl border border-gray-200">
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <Calendar className="w-5 h-5 text-purple-500" />
          Agency Overview
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="text-2xl font-bold text-gray-900">4</div>
            <div className="text-sm text-gray-600">Active Clients</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-gray-900">264.6K</div>
            <div className="text-sm text-gray-600">Total Reach</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-gray-900">3,456</div>
            <div className="text-sm text-gray-600">Posts Created</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-gray-900">19.2%</div>
            <div className="text-sm text-gray-600">Avg. Growth</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AgencyDashboard;
