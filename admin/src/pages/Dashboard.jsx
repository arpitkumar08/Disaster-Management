import React from 'react';
import InfoCard from '../components/InfoCard';
import Disaster_Incidents from '../components/charts/Disaster_Incidents';
import Disaster_Types from '../components/charts/Disaster_Types';
import Resource_Inventory from '../components/charts/Resource_Inventory';

const Dashboard = () => {
  const disasterData = [
    { month: 'Jan', count: 5 },
    { month: 'Feb', count: 8 },
    { month: 'Mar', count: 6 },
    { month: 'Apr', count: 10 },
    { month: 'May', count: 12 },
    { month: 'Jun', count: 9 },
  ];

  const resourceData = [
    { name: 'Medical Supplies', value: 850 },
    { name: 'Food & Water', value: 1200 },
    { name: 'Shelter', value: 450 },
    { name: 'Equipment', value: 347 },
  ];

  const disasterTypeData = [
    { name: 'Flood', value: 35 },
    { name: 'Earthquake', value: 25 },
    { name: 'Fire', value: 20 },
    { name: 'Hurricane', value: 15 },
    { name: 'Other', value: 5 },
  ];

  const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

  return (
    <div className="flex flex-col w-full min-h-screen bg-[#f9fafb]">
      {/* Header */}
      <div className="p-6 bg-white shadow-xl w-full">
        <h1 className="font-semibold text-2xl text-gray-800">Dashboard Overview</h1>
        <p className="text-[#4a5565] text-sm">
          Monitor disaster management operations in real-time
        </p>
      </div>

      {/* Entire content scrolls together */}
      <div className="px-8 py-8 space-y-8">
        {/* Info cards */}
        <InfoCard />

        {/* Charts */}
        <div className="grid grid-cols-1 gap-6">
          <Disaster_Incidents data={disasterData} />
          <Disaster_Types data={disasterTypeData} colors={COLORS} />
          <Resource_Inventory data={resourceData} />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
