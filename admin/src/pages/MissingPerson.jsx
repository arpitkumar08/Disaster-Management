import React, { useState } from 'react';
import { MapPin, Phone, Mail, Eye, Edit3, Plus, Search } from 'lucide-react';
import ReportButton from '../components/ReportButton';
import ReportMissingPersonModal from '../components/ReportMissingPersonModal';

const MissingPerson = () => {
  const mockMissingPersons = [
    {
      id: '1',
      name: 'Sarah Williams',
      age: 34,
      gender: 'Female',
      lastSeenLocation: 'Coastal Region A, Near Beach Road',
      lastSeenDate: '2025-11-07',
      disaster: 'Flood - Coastal Region A',
      description: '5\'6" tall, brown hair, blue eyes, wearing blue jacket and jeans',
      contactName: 'John Williams',
      contactPhone: '+1-555-0201',
      contactEmail: 'john.williams@email.com',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400',
      status: 'Missing',
      reportedDate: '2025-11-07',
      additionalInfo: 'Has medical condition requiring medication',
    },
    {
      id: '2',
      name: 'Michael Chen',
      age: 8,
      gender: 'Male',
      lastSeenLocation: 'Northern District, School Area',
      lastSeenDate: '2025-11-06',
      disaster: 'Earthquake - Northern District',
      description: '4\'2" tall, black hair, brown eyes, wearing red t-shirt and blue shorts',
      contactName: 'Lisa Chen',
      contactPhone: '+1-555-0202',
      contactEmail: 'lisa.chen@email.com',
      image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400',
      status: 'Found',
      reportedDate: '2025-11-06',
      additionalInfo: 'Speaks English and Mandarin',
    },
    {
      id: '3',
      name: 'Robert Martinez',
      age: 67,
      gender: 'Male',
      lastSeenLocation: 'Coastal City, Downtown Area',
      lastSeenDate: '2025-11-04',
      disaster: 'Hurricane - Coastal City',
      description: '5\'10" tall, gray hair, brown eyes, wearing glasses and brown jacket',
      contactName: 'Maria Martinez',
      contactPhone: '+1-555-0203',
      contactEmail: 'maria.martinez@email.com',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
      status: 'Reunited',
      reportedDate: '2025-11-04',
      additionalInfo: 'May be confused or disoriented',
    },
    {
      id: '4',
      name: 'Emma Johnson',
      age: 28,
      gender: 'Female',
      lastSeenLocation: 'Forest Area B, Hiking Trail',
      lastSeenDate: '2025-11-05',
      disaster: 'Fire - Forest Area B',
      description: '5\'4" tall, blonde hair, green eyes, wearing hiking gear',
      contactName: 'David Johnson',
      contactPhone: '+1-555-0204',
      contactEmail: 'david.j@email.com',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400',
      status: 'Missing',
      reportedDate: '2025-11-05',
      additionalInfo: 'Experienced hiker, carrying emergency supplies',
    },
  ];

  const [openModal, setOpenModal] = useState(false);
  const [selectedPerson, setSelectedPerson] = useState(null); // ✅ store selected person
  const [searchTerm, setSearchTerm] = useState('');

  const statusColors = {
    Missing: 'bg-red-100 text-red-600',
    Found: 'bg-yellow-100 text-yellow-700',
    Reunited: 'bg-green-100 text-green-600',
  };

  // ✅ Filter results
  const filteredPersons = mockMissingPersons.filter(
    (p) =>
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.lastSeenLocation.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.disaster.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // ✅ Handle "Update Status" click
  const handleUpdateClick = (person) => {
    setSelectedPerson(person);
    setOpenModal(true);
  };

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex flex-col gap-1">
          <h2 className="text-2xl font-semibold text-gray-800">Missing Persons</h2>
          <p className="text-sm text-gray-500">Track and manage missing person reports</p>
        </div>

        <ReportButton
          label="Report Missing Person"
          icon={Plus}
          onClick={() => {
            setSelectedPerson(null); // New report → no prefill
            setOpenModal(true);
          }}
          className="bg-orange-600 hover:bg-orange-700"
        />
      </div>

      {/* Search Filter */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 mb-6">
        <div className="flex items-center bg-[#f3f3f5] rounded-lg px-3 py-2 w-full">
          <Search className="text-gray-500 w-5 h-5 mr-2" />
          <input
            type="text"
            placeholder="Search by name, location or disaster..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-transparent outline-none text-sm text-gray-700 placeholder-gray-400"
          />
        </div>
      </div>

      {/* Missing Persons Grid */}
      {filteredPersons.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredPersons.map((person) => (
            <div
              key={person.id}
              className="bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden hover:shadow-md transition"
            >
              <div className="relative">
                <img src={person.image} alt={person.name} className="w-full h-68 object-cover" />
                <span
                  className={`absolute top-3 left-3 px-3 py-1 text-xs font-medium rounded-full ${statusColors[person.status]}`}
                >
                  {person.status}
                </span>
              </div>

              <div className="p-4 space-y-2">
                <h3 className="text-lg font-semibold text-gray-800">{person.name}</h3>
                <p className="text-sm text-gray-600">
                  {person.age} years • {person.gender}
                </p>
                <div className="flex items-center text-sm text-gray-500">
                  <MapPin size={14} className="mr-1" />
                  {person.lastSeenLocation}
                </div>
                <p className="text-sm text-gray-500">
                  Last Seen: <span className="font-medium text-gray-700">{person.lastSeenDate}</span>
                </p>
                <p className="text-sm text-gray-700">
                  <span className="font-medium">Disaster:</span> {person.disaster}
                </p>

                <div className="border-t border-gray-200 pt-3 mt-3 text-sm text-gray-600">
                  <p className="flex items-center gap-2">
                    <Phone size={14} className="text-gray-500" /> {person.contactPhone}
                  </p>
                  <p className="flex items-center gap-2">
                    <Mail size={14} className="text-gray-500" /> {person.contactEmail}
                  </p>
                </div>

                <div className="flex justify-between gap-2 mt-3">
                  <button className="flex items-center gap-1 border border-gray-300 text-sm px-3 py-1.5 rounded-lg hover:bg-gray-100 transition">
                    <Eye size={14} /> View
                  </button>
                  <button
                    className="flex items-center gap-1 border border-gray-300 text-sm px-3 py-1.5 rounded-lg bg-orange-600 hover:bg-orange-700 text-white transition"
                    onClick={() => handleUpdateClick(person)}
                  >
                    <Edit3 size={14} /> Update Status
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-500 text-sm mt-10">No matching results found.</p>
      )}

      {/* ✅ Modal for Add/Edit */}
      <ReportMissingPersonModal
        isOpen={openModal}
        onClose={() => setOpenModal(false)}
        personData={selectedPerson} // 👈 Pass prefilled data here
      />
    </div>
  );
};

export default MissingPerson;
