import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import StatCard from "../components/StatCard";
import PerformanceChart from "../components/PerformanceChart";
import OverviewCard from "../components/OverviewCard";
import ActivityTable from "../components/ActivityTable";

function Dashboard({ toggleTheme, darkMode }) {
  return (
    <div className="min-h-screen flex bg-[#0f172a] text-white">

      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex-1 p-8 space-y-8">

        {/* Navbar */}
        <Navbar toggleTheme={toggleTheme} darkMode={darkMode} />

        {/* Top Stat Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <StatCard title="Total Courses" value="8" />
          <StatCard title="Assignments" value="12" />
          <StatCard title="Attendance" value="92%" />
        </div>

        {/* Middle Section (Chart + Summary) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* Big Chart - takes 2 columns */}
          <div className="lg:col-span-2">
            <PerformanceChart />
          </div>

          {/* Right Panel */}
          <OverviewCard />

        </div>

        {/* Bottom Activity Table */}
        <ActivityTable />

      </div>
    </div>
  );
}

export default Dashboard;