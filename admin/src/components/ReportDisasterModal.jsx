// 📁 src/components/ReportDisasterModal.jsx
import React, { useEffect, useState } from 'react';
import Modal from './Modal';

const ReportDisasterModal = ({ isOpen, onClose, disasterData }) => {
  const initialEmptyForm = {
    type: '',
    location: '',
    severity: 'Medium',
    affectedPeople: '',
    description: '',
  };

  const [formData, setFormData] = useState(initialEmptyForm);

  // ✅ Prefill data when editing, reset for new entry
  useEffect(() => {
    if (disasterData) {
      setFormData(disasterData);
    } else {
      setFormData(initialEmptyForm);
    }
  }, [disasterData, isOpen]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (disasterData) {
      console.log('✅ Updated Disaster:', formData);
    } else {
      console.log('🆕 New Disaster Reported:', formData);
    }

    onClose();
  };

  return (
    <Modal
      title={disasterData ? 'Update Disaster Details' : 'Report New Disaster'}
      isOpen={isOpen}
      onClose={onClose}
      size="md"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Disaster Type */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Disaster Type
          </label>
          <input
            type="text"
            name="type"
            value={formData.type}
            onChange={handleChange}
            placeholder="e.g. Flood, Earthquake"
            required
            className="w-full bg-[#f3f3f5] border border-gray-300 rounded-lg p-2 text-sm outline-none focus:ring-1 focus:ring-gray-500"
          />
        </div>

        {/* Location */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Location
          </label>
          <input
            type="text"
            name="location"
            value={formData.location}
            onChange={handleChange}
            placeholder="Enter location"
            required
            className="w-full bg-[#f3f3f5] border border-gray-300 rounded-lg p-2 text-sm outline-none focus:ring-1 focus:ring-gray-500"
          />
        </div>

        {/* Severity & Affected People */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Severity
            </label>
            <select
              name="severity"
              value={formData.severity}
              onChange={handleChange}
              className="w-full bg-[#f3f3f5] border border-gray-300 rounded-lg p-2 text-sm outline-none focus:ring-1 focus:ring-gray-500"
            >
              <option>Critical</option>
              <option>High</option>
              <option>Medium</option>
              <option>Low</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Affected People
            </label>
            <input
              type="number"
              name="affectedPeople"
              value={formData.affectedPeople}
              onChange={handleChange}
              placeholder="e.g. 5000"
              required
              className="w-full bg-[#f3f3f5] border border-gray-300 rounded-lg p-2 text-sm outline-none focus:ring-1 focus:ring-gray-500"
            />
          </div>
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Description
          </label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Describe the situation..."
            rows="3"
            required
            className="w-full bg-[#f3f3f5] border border-gray-300 rounded-lg p-2 text-sm outline-none focus:ring-1 focus:ring-gray-500"
          />
        </div>

        {/* Submit Button */}
        <div className="flex justify-end gap-3 pt-3">
          <button
            type="submit"
            className="px-4 w-full py-2 rounded-lg bg-black text-white font-semibold text-sm hover:bg-[#1c1b2b] transition"
          >
            {disasterData ? 'Update Disaster' : 'Submit Report'}
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default ReportDisasterModal;
