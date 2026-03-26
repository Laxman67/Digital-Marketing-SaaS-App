import { useState } from "react";
import DashboardLayout from "../layouts/DashboardLayout";
import DashboardLayoutSelector from "../components/DashboardLayoutSelector";

// Import all dashboard layouts
import MinimalDashboard from "../components/dashboard-layouts/MinimalDashboard";
import AnalyticsDashboard from "../components/dashboard-layouts/AnalyticsDashboard";
import CreatorDashboard from "../components/dashboard-layouts/CreatorDashboard";
import AgencyDashboard from "../components/dashboard-layouts/AgencyDashboard";
import AIFirstDashboard from "../components/dashboard-layouts/AIFirstDashboard";
import GamifiedDashboard from "../components/dashboard-layouts/GamifiedDashboard";
import KanbanDashboard from "../components/dashboard-layouts/KanbanDashboard";
import FeedDashboard from "../components/dashboard-layouts/FeedDashboard";
import SplitScreenDashboard from "../components/dashboard-layouts/SplitScreenDashboard";
import MobileDashboard from "../components/dashboard-layouts/MobileDashboard";

const Dashboard = () => {
  const [selectedClient, setSelectedClient] = useState('Client A');
  const [dashboardLayout, setDashboardLayout] = useState('minimal');

  // Layout components mapping
  const layoutComponents = {
    minimal: MinimalDashboard,
    analytics: AnalyticsDashboard,
    creator: CreatorDashboard,
    agency: AgencyDashboard,
    'ai-first': AIFirstDashboard,
    gamified: GamifiedDashboard,
    kanban: KanbanDashboard,
    feed: FeedDashboard,
    split: SplitScreenDashboard,
    mobile: MobileDashboard
  };

  const CurrentLayout = layoutComponents[dashboardLayout];

  const clients = ["Client A", "Client B", "Client C", "Client D"];

  return (
    <DashboardLayout>
      <div className={`${dashboardLayout === 'mobile' ? '' : 'min-h-screen bg-gray-50 p-6'}`}>
        {/* Header with Layout Selector */}
        {dashboardLayout !== 'mobile' && dashboardLayout !== 'split' && (
          <div className="mb-6">
            <div className="flex justify-between items-center">
              {/* <div>
                <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
                <p className="text-gray-600">Welcome back! Here's your social media overview</p>
              </div> */}
              <DashboardLayoutSelector
                currentLayout={dashboardLayout}
                onLayoutChange={setDashboardLayout}
              />
            </div>
          </div>
        )}

        {/* Agency Dashboard - Client Switcher (only show for agency layout) */}
        {dashboardLayout === 'agency' && (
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
        )}

        {/* Render the selected layout */}
        <CurrentLayout />
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;