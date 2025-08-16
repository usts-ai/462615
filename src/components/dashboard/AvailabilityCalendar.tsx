import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Accommodation } from '../../data/mockData';

interface AvailabilityCalendarProps {
  accommodations: Accommodation[];
}

const AvailabilityCalendar: React.FC<AvailabilityCalendarProps> = ({ accommodations }) => {
  const [selectedMonth, setSelectedMonth] = useState<number>(8); // Septembre (0-indexé)
  const [selectedYear, setSelectedYear] = useState<number>(2025);
  const [selectedAccommodation, setSelectedAccommodation] = useState<number>(accommodations[0].id);
  
  // Générer les jours du mois sélectionné
  const getDaysInMonth = (month: number, year: number) => {
    return new Date(year, month + 1, 0).getDate();
  };
  
  const getFirstDayOfMonth = (month: number, year: number) => {
    return new Date(year, month, 1).getDay();
  };
  
  const daysInMonth = getDaysInMonth(selectedMonth, selectedYear);
  const firstDayOfMonth = getFirstDayOfMonth(selectedMonth, selectedYear);
  
  const monthDays = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  const blankDays = Array.from({ length: firstDayOfMonth === 0 ? 6 : firstDayOfMonth - 1 }, (_, i) => i);
  
  // Déterminer les jours de disponibilité pour l'hébergement sélectionné
  const selectedAccommodationData = accommodations.find(acc => acc.id === selectedAccommodation);
  
  const months = [
    'Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin',
    'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'
  ];
  
  const isDayBooked = (day: number): boolean => {
    if (!selectedAccommodationData) return false;
    
    const currentDate = new Date(selectedYear, selectedMonth, day);
    
    return selectedAccommodationData.availability.some(range => {
      const startDate = new Date(range.start);
      const endDate = new Date(range.end);
      return currentDate >= startDate && currentDate <= endDate;
    });
  };
  
  const handlePrevMonth = () => {
    if (selectedMonth === 0) {
      setSelectedMonth(11);
      setSelectedYear(selectedYear - 1);
    } else {
      setSelectedMonth(selectedMonth - 1);
    }
  };
  
  const handleNextMonth = () => {
    if (selectedMonth === 11) {
      setSelectedMonth(0);
      setSelectedYear(selectedYear + 1);
    } else {
      setSelectedMonth(selectedMonth + 1);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="p-6 border-b border-gray-100">
        <h2 className="text-xl font-bold text-gray-800">Calendrier de disponibilité</h2>
      </div>
      
      <div className="p-6">
        <div className="flex flex-wrap items-center justify-between mb-6">
          <div className="flex items-center space-x-2 mb-4 sm:mb-0">
            <label htmlFor="accommodation" className="text-sm font-medium text-gray-700">
              Hébergement:
            </label>
            <select
              id="accommodation"
              value={selectedAccommodation}
              onChange={(e) => setSelectedAccommodation(Number(e.target.value))}
              className="form-select rounded-md border-gray-300 shadow-sm focus:border-[#002D62] focus:ring focus:ring-[#002D62] focus:ring-opacity-50"
            >
              {accommodations.map((acc) => (
                <option key={acc.id} value={acc.id}>
                  {acc.name}
                </option>
              ))}
            </select>
          </div>
          
          <div className="flex items-center space-x-2">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handlePrevMonth}
              className="p-2 rounded-full hover:bg-gray-100"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </motion.button>
            
            <span className="text-lg font-medium text-gray-700">
              {months[selectedMonth]} {selectedYear}
            </span>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleNextMonth}
              className="p-2 rounded-full hover:bg-gray-100"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </motion.button>
          </div>
        </div>
        
        <div className="border rounded-lg overflow-hidden">
          <div className="grid grid-cols-7 bg-gray-50">
            {['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'].map((day, i) => (
              <div
                key={day}
                className="py-2 text-center text-sm font-medium text-gray-700"
              >
                {day}
              </div>
            ))}
          </div>
          
          <div className="grid grid-cols-7">
            {blankDays.map((day, i) => (
              <div key={`blank-${i}`} className="h-14 border-t border-r"></div>
            ))}
            
            {monthDays.map((day) => (
              <motion.div
                key={`day-${day}`}
                className={`h-14 border-t border-r flex flex-col items-center justify-center relative ${
                  isDayBooked(day) ? 'bg-green-50' : ''
                }`}
                whileHover={{ backgroundColor: '#f0f9ff' }}
              >
                <span className="text-sm font-medium text-gray-700">{day}</span>
                {isDayBooked(day) && (
                  <span className="text-xs text-green-700 mt-1">Disponible</span>
                )}
              </motion.div>
            ))}
            
            {/* Remplir les cellules restantes si nécessaire */}
            {Array.from({ length: (7 - ((blankDays.length + monthDays.length) % 7)) % 7 }, (_, i) => (
              <div key={`end-blank-${i}`} className="h-14 border-t border-r"></div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AvailabilityCalendar;
