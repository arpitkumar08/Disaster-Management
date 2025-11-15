import React, { useState, useEffect } from 'react';
import Modal from './Modal';

const ReportMissingPersonModal = ({ isOpen, onClose, personData }) => {
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    gender: '',
    lastSeenDate: '',
    lastSeenLocation: '',
    disaster: '',
    description: '',
    image: '',
    contactName: '',
    contactPhone: '',
    contactEmail: '',
    additionalInfo: '',
  });

  // ✅ Prefill form if editing, reset when creating new
  useEffect(() => {
    if (personData) {
      setFormData(personData);
    } else {
      setFormData({
        name: '',
        age: '',
        gender: '',
        lastSeenDate: '',
        lastSeenLocation: '',
        disaster: '',
        description: '',
        image: '',
        contactName: '',
        contactPhone: '',
        contactEmail: '',
        additionalInfo: '',
      });
    }
  }, [personData, isOpen]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (personData) {
      console.log('Updated Report:', formData);
    } else {
      console.log('New Missing Person Report:', formData);
    }
    onClose();
  };

  return (
    <Modal
      title={personData ? 'Update Missing Person' : 'Report Missing Person'}
      isOpen={isOpen}
      onClose={onClose}
      size="md"
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Full Name */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Full Name
          </label>
          <input
            type="text"
            name="name"
            placeholder="Enter full name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full bg-[#f3f3f5] border border-gray-300 rounded-lg p-2 text-sm outline-none focus:ring-1 focus:ring-gray-500"
          />
        </div>

        {/* Age & Gender */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Age
            </label>
            <input
              type="number"
              name="age"
              placeholder="Enter age"
              value={formData.age}
              onChange={handleChange}
              required
              className="w-full bg-[#f3f3f5] border border-gray-300 rounded-lg p-2 text-sm outline-none focus:ring-1 focus:ring-gray-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Gender
            </label>
            <select
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              required
              className="w-full bg-[#f3f3f5] border border-gray-300 rounded-lg p-2 text-sm outline-none focus:ring-1 focus:ring-gray-500"
            >
              <option value="">Select gender</option>
              <option>Male</option>
              <option>Female</option>
              <option>Other</option>
            </select>
          </div>
        </div>

        {/* Date & Location */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Last Seen Date
            </label>
            <input
              type="date"
              name="lastSeenDate"
              value={formData.lastSeenDate}
              onChange={handleChange}
              required
              className="w-full bg-[#f3f3f5] border border-gray-300 rounded-lg p-2 text-sm outline-none focus:ring-1 focus:ring-gray-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Last Known Location
            </label>
            <input
              type="text"
              name="lastSeenLocation"
              placeholder="Enter last known location"
              value={formData.lastSeenLocation}
              onChange={handleChange}
              required
              className="w-full bg-[#f3f3f5] border border-gray-300 rounded-lg p-2 text-sm outline-none focus:ring-1 focus:ring-gray-500"
            />
          </div>
        </div>

        {/* Disaster */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Disaster
          </label>
          <select
            name="disaster"
            value={formData.disaster}
            onChange={handleChange}
            required
            className="w-full bg-[#f3f3f5] border border-gray-300 rounded-lg p-2 text-sm outline-none focus:ring-1 focus:ring-gray-500"
          >
            <option value="">Select disaster</option>
            <option>Flood</option>
            <option>Earthquake</option>
            <option>Fire</option>
            <option>Hurricane</option>
            <option>Landslide</option>
          </select>
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Physical Description
          </label>
          <textarea
            name="description"
            placeholder="Height, hair color, eye color, clothing, distinctive features..."
            value={formData.description}
            onChange={handleChange}
            rows="3"
            required
            className="w-full bg-[#f3f3f5] border border-gray-300 rounded-lg p-2 text-sm outline-none focus:ring-1 focus:ring-gray-500"
          />
        </div>

        {/* Image */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Image URL
          </label>
          <input
            type="url"
            name="image"
            placeholder="Provide a clear recent photo if available"
            value={formData.image}
            onChange={handleChange}
            className="w-full bg-[#f3f3f5] border border-gray-300 rounded-lg p-2 text-sm outline-none focus:ring-1 focus:ring-gray-500"
          />
        </div>

        {/* Contact Info */}
        <div className="pt-3 border-t border-gray-200">
          <h4 className="font-medium text-gray-800 mb-3 text-sm">
            Contact Information
          </h4>
          <div className="space-y-3">
            <input
              type="text"
              name="contactName"
              placeholder="Enter contact name"
              value={formData.contactName}
              onChange={handleChange}
              required
              className="w-full bg-[#f3f3f5] border border-gray-300 rounded-lg p-2 text-sm outline-none focus:ring-1 focus:ring-gray-500"
            />
            <input
              type="tel"
              name="contactPhone"
              placeholder="+1-555-0100"
              value={formData.contactPhone}
              onChange={handleChange}
              required
              className="w-full bg-[#f3f3f5] border border-gray-300 rounded-lg p-2 text-sm outline-none focus:ring-1 focus:ring-gray-500"
            />
            <input
              type="email"
              name="contactEmail"
              placeholder="email@example.com"
              value={formData.contactEmail}
              onChange={handleChange}
              required
              className="w-full bg-[#f3f3f5] border border-gray-300 rounded-lg p-2 text-sm outline-none focus:ring-1 focus:ring-gray-500"
            />
          </div>
        </div>

        {/* Additional Info */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Additional Information
          </label>
          <textarea
            name="additionalInfo"
            placeholder="Medical conditions, languages spoken, or other relevant information..."
            value={formData.additionalInfo}
            onChange={handleChange}
            rows="3"
            className="w-full bg-[#f3f3f5] border border-gray-300 rounded-lg p-2 text-sm outline-none focus:ring-1 focus:ring-gray-500"
          />
        </div>

        {/* Submit */}
        <div className="pt-3">
          <button
            type="submit"
            className="w-full py-2.5 rounded-lg bg-orange-600 text-white font-semibold text-sm hover:bg-orange-700 transition"
          >
            {personData ? 'Update Report' : 'Submit Report'}
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default ReportMissingPersonModal;
