import React from "react";

interface PillProps {
  label: string;
  isActive?: boolean;
  onClick?: () => void;
}

const Pill: React.FC<PillProps> = ({ label, isActive = false, onClick }) => {
  return (
    <button
      onClick={onClick}
      className={`px-6 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap ${
        isActive
          ? "bg-blue-600 text-white shadow-md"
          : "bg-white text-gray-700 border border-gray-300 hover:border-blue-600 hover:text-blue-600"
      }`}
    >
      {label}
    </button>
  );
};

export default Pill;