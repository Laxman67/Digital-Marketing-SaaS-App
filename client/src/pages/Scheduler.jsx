import { useState } from "react";
import DashboardLayout from "../layouts/DashboardLayout";
import { Calendar, Clock, Plus, Edit3, Trash2, CheckCircle } from "lucide-react";

const Scheduler = () => {
  const [scheduledPosts, setScheduledPosts] = useState([
    { id: 1, title: "Monday motivation", date: "2024-03-25", time: "09:00", platform: "LinkedIn", status: "scheduled" },
    { id: 2, title: "Tech trends update", date: "2024-03-25", time: "14:00", platform: "Twitter", status: "scheduled" },
    { id: 3, title: "Product tutorial", date: "2024-03-26", time: "11:00", platform: "Instagram", status: "draft" }
  ]);

  return (
    <DashboardLayout>
      <div className="min-h-screen bg-gray-50 p-6">
        <div className="mb-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Scheduler</h1>
              <p className="text-gray-600 mt-1">Plan and schedule your social media content</p>
            </div>
            <button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition flex items-center gap-2">
              <Plus className="w-5 h-5" />
              Schedule Post
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow">
              <div className="p-6 border-b border-gray-200">
                <h2 className="text-lg font-semibold flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-blue-500" />
                  Scheduled Posts
                </h2>
              </div>
              <div className="p-6">
                {scheduledPosts.map(post => (
                  <div key={post.id} className="border-b border-gray-100 pb-4 mb-4 last:border-0">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <h3 className="font-medium text-gray-900">{post.title}</h3>
                        <div className="flex items-center gap-4 mt-2 text-sm text-gray-600">
                          <span className="flex items-center gap-1">
                            <Calendar className="w-4 h-4" />
                            {post.date}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            {post.time}
                          </span>
                          <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded-full text-xs">
                            {post.platform}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        {post.status === 'scheduled' && (
                          <CheckCircle className="w-5 h-5 text-green-500" />
                        )}
                        <button className="p-2 text-gray-600 hover:text-blue-500 transition">
                          <Edit3 className="w-4 h-4" />
                        </button>
                        <button className="p-2 text-gray-600 hover:text-red-500 transition">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow p-6">
              <h3 className="text-lg font-semibold mb-4">Calendar View</h3>
              <div className="bg-gray-50 rounded-lg p-4 text-center text-gray-500">
                <Calendar className="w-12 h-12 mx-auto mb-2 text-gray-400" />
                <p className="text-sm">Calendar integration coming soon</p>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow p-6">
              <h3 className="text-lg font-semibold mb-4">Quick Stats</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Posts this week</span>
                  <span className="font-semibold">12</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Pending approval</span>
                  <span className="font-semibold">3</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Published today</span>
                  <span className="font-semibold">2</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Scheduler;
