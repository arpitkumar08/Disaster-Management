import React, { useState } from 'react';
import { AlertTriangle, CheckCircle, Clock, MapPin, Eye, Edit3, Search, Plus } from 'lucide-react';
import ReportButton from '../components/ReportButton';
import AlertModal from '../components/AlertModal';

const Alerts = () => {
  const mockAlerts = [
    {
      id: '1',
      title: 'Flash Flood Warning',
      message:
        'Heavy rainfall expected in coastal areas. Residents advised to move to higher ground immediately.',
      severity: 'Critical',
      type: 'Emergency',
      location: 'Coastal Region A',
      issuedAt: '2025-11-08 08:30',
      status: 'Active',
      affectedAreas: ['Zone 1A', 'Zone 1B', 'Zone 1C'],
    },
    {
      id: '2',
      title: 'Earthquake Aftershock Alert',
      message: 'Minor aftershocks expected in the next 24 hours. Residents should remain cautious.',
      severity: 'High',
      type: 'Warning',
      location: 'Northern District',
      issuedAt: '2025-11-08 06:15',
      status: 'Active',
      affectedAreas: ['North Zone 1', 'North Zone 2'],
    },
    {
      id: '3',
      title: 'Road Closure Notice',
      message: 'Highway 45 closed due to landslide. Alternative routes available via Highway 60.',
      severity: 'Medium',
      type: 'Information',
      location: 'Mountain Region',
      issuedAt: '2025-11-07 14:20',
      status: 'Active',
      affectedAreas: ['Mountain Pass'],
    },
    {
      id: '4',
      title: 'Hurricane Warning Lifted',
      message:
        'Hurricane has changed course. All evacuations are cancelled. Residents can return home.',
      severity: 'Low',
      type: 'All Clear',
      location: 'Coastal City',
      issuedAt: '2025-11-07 09:45',
      status: 'Expired',
      affectedAreas: ['Coastal Zone A', 'Coastal Zone B'],
    },
  ];

  const [searchTerm, setSearchTerm] = useState('');
  const [openModal, setOpenModal] = useState(false);
  const [selectedAlert, setSelectedAlert] = useState(null);

  const statusColors = {
    Active: 'bg-green-100 text-green-700',
    Expired: 'bg-gray-100 text-gray-500',
  };

  const severityColors = {
    Critical: 'text-red-600',
    High: 'text-orange-600',
    Medium: 'text-yellow-600',
    Low: 'text-blue-600',
  };

  const filteredAlerts = mockAlerts.filter(
    (alert) =>
      alert.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      alert.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
      alert.type.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // ✅ Handle New Alert
  const handleNewAlert = () => {
    setSelectedAlert(null);
    setOpenModal(true);
  };

  // ✅ Handle Update Alert (prefilled)
  const handleEditAlert = (alert) => {
    setSelectedAlert(alert);
    setOpenModal(true);
  };

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex flex-col gap-1">
          <h2 className="text-2xl font-semibold text-gray-800">Alert System</h2>
          <p className="text-sm text-gray-500">Manage and broadcast emergency alerts</p>
        </div>

        <ReportButton
          label="New Alert"
          icon={Plus}
          onClick={handleNewAlert}
          className="bg-red-500 hover:bg-red-700"
        />
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <div className="bg-white border border-gray-200 rounded-2xl p-4 shadow-sm">
          <p className="text-sm text-gray-500">Total Alerts</p>
          <h3 className="text-2xl font-semibold text-gray-800 mt-1">{mockAlerts.length}</h3>
        </div>
        <div className="bg-white border border-gray-200 rounded-2xl p-4 shadow-sm">
          <p className="text-sm text-gray-500">Active Alerts</p>
          <h3 className="text-2xl font-semibold text-green-600 mt-1">
            {mockAlerts.filter((a) => a.status === 'Active').length}
          </h3>
        </div>
        <div className="bg-white border border-gray-200 rounded-2xl p-4 shadow-sm">
          <p className="text-sm text-gray-500">Expired Alerts</p>
          <h3 className="text-2xl font-semibold text-gray-500 mt-1">
            {mockAlerts.filter((a) => a.status === 'Expired').length}
          </h3>
        </div>
      </div>

      {/* Search Filter */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 mb-6">
        <div className="flex items-center bg-[#f3f3f5] rounded-lg px-3 py-2 w-full">
          <Search className="text-gray-500 w-5 h-5 mr-2" />
          <input
            type="text"
            placeholder="Search alerts by title, location or type..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-transparent outline-none text-sm text-gray-700 placeholder-gray-400"
          />
        </div>
      </div>

      {/* Alerts Grid */}
      {filteredAlerts.length > 0 ? (
        <div className="grid grid-cols-1 gap-6">
          {filteredAlerts.map((alert) => (
            <div
              key={alert.id}
              className="bg-white border border-gray-200 rounded-2xl shadow-sm p-5 hover:shadow-md transition"
            >
              <div className="flex justify-between items-start mb-3">
                <div className="flex items-center gap-2">
                  <AlertTriangle className={`${severityColors[alert.severity]} w-5 h-5`} />
                  <h3 className="text-lg font-semibold text-gray-800">{alert.title}</h3>
                </div>
                <span
                  className={`px-3 py-1 text-xs font-medium rounded-full ${statusColors[alert.status]}`}
                >
                  {alert.status}
                </span>
              </div>

              <p className="text-sm text-gray-600 mb-2">{alert.message}</p>
              <div className="flex items-center text-sm text-gray-500 mb-1">
                <MapPin size={14} className="mr-1" /> {alert.location}
              </div>
              <div className="flex items-center text-sm text-gray-500 mb-1">
                <Clock size={14} className="mr-1" /> Issued: {alert.issuedAt}
              </div>
              <p className="text-sm text-gray-700 mt-2">
                <span className="font-medium">Type:</span> {alert.type}
              </p>
              <p className="text-sm text-gray-700">
                <span className="font-medium">Severity:</span>{' '}
                <span className={severityColors[alert.severity]}>{alert.severity}</span>
              </p>

              <div className="mt-3 text-sm text-gray-600">
                <span className="font-medium">Affected Areas:</span>{' '}
                {alert.affectedAreas.join(', ')}
              </div>

              <div className="flex justify-end mt-4">
                
                <button
                  className="flex items-center gap-1 border border-gray-300 text-sm px-3 py-1.5 rounded-lg bg-red-600 hover:bg-red-700 text-white transition"
                  onClick={() => handleEditAlert(alert)}
                >
                  <Edit3 size={14} /> Update
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-500 text-sm mt-10">
          No matching alerts found.
        </p>
      )}

      {/* ✅ Alert Modal */}
      <AlertModal
        isOpen={openModal}
        onClose={() => setOpenModal(false)}
        alertData={selectedAlert} // 👈 pass prefilled data here
      />
    </div>
  );
};

export default Alerts;
