import React, { useEffect, useState } from 'react';
import Modal from './Modal';

const AlertModal = ({ isOpen, onClose, alertData }) => {
  const initialForm = {
    title: '',
    message: '',
    severity: 'Medium',
    type: 'Information',
    location: '',
    issuedAt: '',
    status: 'Active',
    affectedAreas: [],
  };

  const [formData, setFormData] = useState(initialForm);

  // ✅ Prefill data when editing
  useEffect(() => {
    if (alertData) {
      setFormData(alertData);
    } else {
      setFormData(initialForm);
    }
  }, [alertData, isOpen]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(alertData ? 'Updated Alert:' : 'New Alert:', formData);
    onClose();
  };

  return (
    <Modal
      title={alertData ? 'Update Alert' : 'Issue New Alert'}
      isOpen={isOpen}
      onClose={onClose}
      size="md"
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Title */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-0.5">Alert Title</label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Enter alert title"
            required
            className="w-full bg-[#f3f3f5] border border-gray-300 rounded-lg p-2 text-sm outline-none focus:ring-1 focus:ring-gray-500"
          />
        </div>

        {/* Severity and Type */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Severity</label>
            <select
              name="severity"
              value={formData.severity}
              onChange={handleChange}
              className="w-full bg-[#f3f3f5] border border-gray-300 rounded-lg p-2 text-sm outline-none focus:ring-1 focus:ring-gray-500"
            >
              <option value="Critical">Critical</option>
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
            <select
              name="type"
              value={formData.type}
              onChange={handleChange}
              className="w-full bg-[#f3f3f5] border border-gray-300 rounded-lg p-2 text-sm outline-none focus:ring-1 focus:ring-gray-500"
            >
              <option value="Emergency">Emergency</option>
              <option value="Warning">Warning</option>
              <option value="Information">Information</option>
              <option value="All Clear">All Clear</option>
            </select>
          </div>
        </div>

        {/* Location */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Location / Region</label>
          <input
            type="text"
            name="location"
            value={formData.location}
            onChange={handleChange}
            placeholder="Enter affected location"
            className="w-full bg-[#f3f3f5] border border-gray-300 rounded-lg p-2 text-sm outline-none focus:ring-1 focus:ring-gray-500"
          />
        </div>

        {/* Message */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Alert Message</label>
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="Enter detailed alert message..."
            rows={4}
            className="w-full bg-[#f3f3f5] border border-gray-300 rounded-lg p-2 text-sm outline-none focus:ring-1 focus:ring-gray-500"
          />
        </div>

        {/* Affected Areas */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Affected Areas (comma separated)
          </label>
          <input
            type="text"
            name="affectedAreas"
            value={
              Array.isArray(formData.affectedAreas)
                ? formData.affectedAreas.join(', ')
                : formData.affectedAreas
            }
            onChange={handleChange}
            placeholder="Zone 1, Zone 2, Zone 3"
            className="w-full bg-[#f3f3f5] border border-gray-300 rounded-lg p-2 text-sm outline-none focus:ring-1 focus:ring-gray-500"
          />
        </div>

        <div className="flex pt-3">
          <button
            type="submit"
            className="px-4 py-2 w-full bg-red-600 hover:bg-red-700 text-white rounded-lg text-sm font-medium transition"
          >
            {alertData ? 'Update Alert' : 'Broadcast Alert'}
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default AlertModal;
