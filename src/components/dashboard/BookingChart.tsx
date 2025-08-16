import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { ChartData } from '../../data/mockData';

interface BookingChartProps {
  data: ChartData[];
}

const BookingChart: React.FC<BookingChartProps> = ({ data }) => {
  const [activeMetric, setActiveMetric] = useState<'bookings' | 'revenue'>('bookings');

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-4 border border-gray-200 shadow-lg rounded-md">
          <p className="font-medium text-sm">{label}</p>
          {activeMetric === 'bookings' ? (
            <p className="text-[#002D62] font-bold">
              {payload[0].value} réservations
            </p>
          ) : (
            <p className="text-[#00AEEF] font-bold">
              {payload[0].value.toLocaleString('fr-FR')} €
            </p>
          )}
        </div>
      );
    }
    return null;
  };

  const chartVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.8 }
    }
  };

  const buttonVariants = {
    inactive: { scale: 1 },
    active: { scale: 1.05 },
    tap: { scale: 0.95 }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
      <div className="flex flex-wrap items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-gray-800">Performances de l'année</h2>
        <div className="flex space-x-2 mt-2 sm:mt-0">
          <motion.button
            variants={buttonVariants}
            initial="inactive"
            animate={activeMetric === 'bookings' ? 'active' : 'inactive'}
            whileTap="tap"
            onClick={() => setActiveMetric('bookings')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              activeMetric === 'bookings'
                ? 'bg-[#002D62] text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            Réservations
          </motion.button>
          <motion.button
            variants={buttonVariants}
            initial="inactive"
            animate={activeMetric === 'revenue' ? 'active' : 'inactive'}
            whileTap="tap"
            onClick={() => setActiveMetric('revenue')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              activeMetric === 'revenue'
                ? 'bg-[#00AEEF] text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            Revenus
          </motion.button>
        </div>
      </div>

      <motion.div
        variants={chartVariants}
        initial="hidden"
        animate="visible"
        className="h-72"
      >
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={data}
            margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
          >
            <defs>
              {activeMetric === 'bookings' ? (
                <linearGradient id="colorBookings" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#002D62" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#002D62" stopOpacity={0.1} />
                </linearGradient>
              ) : (
                <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#00AEEF" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#00AEEF" stopOpacity={0.1} />
                </linearGradient>
              )}
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
            <XAxis 
              dataKey="name" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: '#9ca3af', fontSize: 12 }}
            />
            <YAxis 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: '#9ca3af', fontSize: 12 }}
              width={30}
            />
            <Tooltip content={<CustomTooltip />} />
            {activeMetric === 'bookings' ? (
              <Area
                type="monotone"
                dataKey="bookings"
                stroke="#002D62"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#colorBookings)"
              />
            ) : (
              <Area
                type="monotone"
                dataKey="revenue"
                stroke="#00AEEF"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#colorRevenue)"
              />
            )}
          </AreaChart>
        </ResponsiveContainer>
      </motion.div>
    </div>
  );
};

export default BookingChart;
