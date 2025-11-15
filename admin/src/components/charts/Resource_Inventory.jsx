import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, Cell } from 'recharts';

const Resource_Inventory = () => {
  const resourceData = [
    { name: 'Medical Supplies', value: 850 },
    { name: 'Food & Water', value: 1200 },
    { name: 'Shelter', value: 450 },
    { name: 'Equipment', value: 347 },
  ];

  const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444'];

  return (
    <div className="bg-white p-6 rounded-lg shadow-lg">
      <h2 className="text-xl font-semibold text-gray-800 mb-2">Resource Inventory</h2>
      <p className="text-sm text-gray-600 mb-4">Current stock levels across resource categories</p>
      
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={resourceData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis 
            dataKey="name" 
            stroke="#6b7280"
            style={{ fontSize: '12px' }}
            angle={-15}
            textAnchor="end"
            height={80}
          />
          <YAxis 
            stroke="#6b7280"
            style={{ fontSize: '12px' }}
          />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: '#fff', 
              border: '1px solid #e5e7eb',
              borderRadius: '8px',
              boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
            }}
            formatter={(value) => `${value} units`}
          />
          <Legend />
          <Bar 
            dataKey="value" 
            name="Units Available"
            radius={[8, 8, 0, 0]}
          >
            {resourceData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default Resource_Inventory;