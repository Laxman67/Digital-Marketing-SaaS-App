import DashboardLayout from '../layouts/DashboardLayout';

const Dashboard = () => {
  return (
    <DashboardLayout>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-4 rounded shadow">
          <h2 className="text-sm text-gray-500">Total Posts</h2>
          <p className="text-2xl font-bold">120</p>
        </div>

        <div className="bg-white p-4 rounded shadow">
          <h2 className="text-sm text-gray-500">Engagement</h2>
          <p className="text-2xl font-bold">3.2K</p>
        </div>

        <div className="bg-white p-4 rounded shadow">
          <h2 className="text-sm text-gray-500">Followers</h2>
          <p className="text-2xl font-bold">8.5K</p>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;
