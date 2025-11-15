import React, { useState } from 'react';
import { Search, MapPin, Eye, Edit3, Plus } from 'lucide-react';
import ReportDisasterModal from '../components/ReportDisasterModal'; // adjust path if needed
import ReportButton from '../components/ReportButton';

const mockDisasters = [
  {
    id: '1',
    type: 'Flood',
    location: 'Coastal Region A',
    severity: 'High',
    status: 'Active',
    reportedDate: '2025-11-07',
    affectedPeople: 5000,
    description: 'Heavy rainfall causing severe flooding',
  },
  {
    id: '2',
    type: 'Earthquake',
    location: 'Northern District',
    severity: 'Critical',
    status: 'Active',
    reportedDate: '2025-11-06',
    affectedPeople: 12000,
    description: '6.5 magnitude earthquake',
  },
  {
    id: '3',
    type: 'Fire',
    location: 'Forest Area B',
    severity: 'Medium',
    status: 'Monitoring',
    reportedDate: '2025-11-05',
    affectedPeople: 800,
    description: 'Wildfire spreading in forest area',
  },
  {
    id: '4',
    type: 'Hurricane',
    location: 'Coastal City',
    severity: 'High',
    status: 'Active',
    reportedDate: '2025-11-04',
    affectedPeople: 8500,
    description: 'Category 3 hurricane approaching',
  },
  {
    id: '5',
    type: 'Landslide',
    location: 'Mountain Region',
    severity: 'Medium',
    status: 'Resolved',
    reportedDate: '2025-11-01',
    affectedPeople: 300,
    description: 'Heavy rains triggered landslide',
  },
];

const Disaster = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [openReportDisasterModal, setOpenDisasterModal] = useState(false);
  const [selectedDisaster, setSelectedDisaster] = useState(null);

  const filteredDisasters = mockDisasters.filter(
    (disaster) =>
      disaster.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
      disaster.location.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const statusColors = {
    Active: 'bg-red-100 text-red-600',
    Monitoring: 'bg-yellow-100 text-yellow-600',
    Resolved: 'bg-green-100 text-green-600',
  };

  // ✅ Handle edit click → open modal with prefilled data
  const handleEditClick = (disaster) => {
    setSelectedDisaster(disaster);
    setOpenDisasterModal(true);
  };

  // ✅ Handle new report → clear previous data
  const handleNewReport = () => {
    setSelectedDisaster(null);
    setOpenDisasterModal(true);
  };

  return (
    <div className="w-full p-6 relative">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-semibold text-gray-800">Disaster Management</h2>
          <p className="text-sm text-gray-500">Track and manage disaster incidents efficiently</p>
        </div>

        <ReportButton
          label="Report New Disaster"
          onClick={handleNewReport}
          className="bg-black hover:bg-[#1c1b2b]"
          icon={Plus}
        />
      </div>

      {/* Search Filter */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 mb-6">
        <div className="flex items-center bg-[#f3f3f5] rounded-lg px-3 py-2 w-full">
          <Search className="text-gray-500 w-5 h-5 mr-2" />
          <input
            type="text"
            placeholder="Search by disaster type or location..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-transparent outline-none text-sm text-gray-700 placeholder-gray-400"
          />
        </div>
      </div>

      {/* Disaster List */}
      <div className="space-y-4">
        {filteredDisasters.length > 0 ? (
          filteredDisasters.map((disaster) => (
            <div
              key={disaster.id}
              className="flex flex-col sm:flex-row justify-between items-start sm:items-center bg-white border border-gray-200 rounded-2xl shadow-sm p-4 hover:shadow-md transition relative"
            >
              {/* Left Colored Severity Bar */}
              <div
                className={`absolute left-0 top-0 bottom-0 w-0.5 rounded-l-full ${
                  disaster.severity === 'Critical'
                    ? 'bg-red-600'
                    : disaster.severity === 'High'
                    ? 'bg-orange-500'
                    : disaster.severity === 'Medium'
                    ? 'bg-yellow-400'
                    : 'bg-green-500'
                }`}
              ></div>

              {/* Main Info */}
              <div className="ml-4 flex-1">
                <h3 className="text-lg font-semibold text-gray-800">{disaster.type}</h3>
                <div className="flex items-center text-sm text-gray-500 mt-0.5">
                  <MapPin size={14} className="mr-1" />
                  {disaster.location}
                </div>
                <p className="text-gray-600 text-sm mt-1">{disaster.description}</p>

                <div className="text-sm text-gray-600 mt-2 flex flex-wrap gap-x-6 gap-y-1">
                  <p>
                    Severity:{' '}
                    <span
                      className={`font-semibold ${
                        disaster.severity === 'Critical'
                          ? 'text-red-600'
                          : disaster.severity === 'High'
                          ? 'text-orange-500'
                          : 'text-yellow-500'
                      }`}
                    >
                      {disaster.severity}
                    </span>
                  </p>
                  <p>
                    Affected:{' '}
                    <span className="font-semibold">
                      {disaster.affectedPeople.toLocaleString()}
                    </span>{' '}
                    people
                  </p>
                  <p>
                    Reported: <span className="font-semibold">{disaster.reportedDate}</span>
                  </p>
                </div>
              </div>

              {/* Right Controls */}
              <div className="flex items-center gap-2 mt-3 sm:mt-0">
                <span
                  className={`px-3 py-1 text-xs font-medium rounded-full ${statusColors[disaster.status]}`}
                >
                  {disaster.status}
                </span>

                <button className="flex items-center gap-1 border border-gray-300 text-sm px-3 py-1.5 rounded-lg hover:bg-gray-100 transition">
                  <Eye size={14} /> View
                </button>

                {/* ✅ Edit button opens modal with prefilled data */}
                <button
                  className="flex items-center gap-1 border border-gray-300 text-sm px-3 py-1.5 rounded-lg bg-black text-white hover:bg-[#1c1b2b] transition"
                  onClick={() => handleEditClick(disaster)}
                >
                  <Edit3 size={14} /> Edit
                </button>
              </div>
            </div>
          ))
        ) : (
          <p className="text-center text-gray-500 text-sm mt-6">No disasters found.</p>
        )}
      </div>

      {/* ✅ Report Disaster Modal */}
      <ReportDisasterModal
        isOpen={openReportDisasterModal}
        onClose={() => setOpenDisasterModal(false)}
        disasterData={selectedDisaster} // pass prefilled data
      />
    </div>
  );
};

export default Disaster;
