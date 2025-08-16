import React from 'react';
import { motion } from 'framer-motion';

interface StatCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  change?: string;
  positive?: boolean;
  delay?: number;
}

const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  icon,
  change,
  positive = true,
  delay = 0,
}) => {
  return (
    <motion.div
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, delay }}
      className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow"
    >
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-gray-500 text-sm font-medium mb-1">{title}</h3>
          <h2 className="text-2xl font-bold text-gray-800">{value}</h2>
          {change && (
            <div className="flex items-center mt-2">
              <span
                className={`text-xs font-medium ${
                  positive ? 'text-green-600' : 'text-red-600'
                }`}
              >
                {positive ? '↑' : '↓'} {change}
              </span>
              <span className="text-xs text-gray-500 ml-1">vs mois dernier</span>
            </div>
          )}
        </div>
        <div className="bg-blue-50 rounded-full p-3 text-[#002D62]">{icon}</div>
      </div>
    </motion.div>
  );
};

export default StatCard;
