import React from 'react';
import { motion } from 'framer-motion';
import { Accommodation } from '../../data/mockData';

interface AccommodationListProps {
  accommodations: Accommodation[];
}

const AccommodationList: React.FC<AccommodationListProps> = ({ accommodations }) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="p-6 border-b border-gray-100">
        <h2 className="text-xl font-bold text-gray-800">Hébergements disponibles</h2>
      </div>

      <motion.div 
        className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {accommodations.map((accommodation) => (
          <motion.div
            key={accommodation.id}
            className="flex bg-white rounded-lg overflow-hidden border border-gray-100 hover:shadow-md transition-shadow"
            variants={itemVariants}
            whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
          >
            <div className="w-1/3 h-32 overflow-hidden">
              <img
                src={accommodation.image}
                alt={accommodation.name}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="w-2/3 p-4">
              <div className="flex justify-between items-start">
                <h3 className="font-medium text-gray-800">{accommodation.name}</h3>
                <div className="flex items-center bg-blue-50 text-blue-700 rounded-full px-2 py-0.5 text-xs">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 mr-1" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                  {accommodation.rating}
                </div>
              </div>
              <div className="flex items-center mt-1 text-sm text-gray-500">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                {accommodation.location}
              </div>
              <div className="flex justify-between items-center mt-3">
                <div className="text-[#002D62] font-bold">{accommodation.price} €<span className="text-gray-500 font-normal text-sm">/nuit</span></div>
                <button className="text-sm font-medium text-blue-600 hover:text-blue-800">
                  Détails
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
      
      <div className="p-4 border-t border-gray-100 bg-gray-50 text-center">
        <button className="text-[#002D62] hover:underline font-medium text-sm">
          Voir tous les hébergements
        </button>
      </div>
    </div>
  );
};

export default AccommodationList;
