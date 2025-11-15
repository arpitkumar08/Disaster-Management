import React from 'react';
import { Plus } from 'lucide-react';



const ReportButton = ({
  label = 'Report',
  onClick,
  icon: Icon = Plus,
  className = '',
}) => {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold text-white transition 
      hover:opacity-90 focus:ring-2 focus:ring-offset-1 focus:ring-gray-200 ${className}`}
    >
      <Icon size={18} />
      <span>{label}</span>
    </button>
  );
};

export default ReportButton;
