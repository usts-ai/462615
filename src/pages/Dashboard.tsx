import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import StatCard from '../components/dashboard/StatCard';
import BookingTable from '../components/dashboard/BookingTable';
import BookingChart from '../components/dashboard/BookingChart';
import AccommodationList from '../components/dashboard/AccommodationList';
import AvailabilityCalendar from '../components/dashboard/AvailabilityCalendar';
import { bookings, accommodations, monthlyData, statistics } from '../data/mockData';

const Dashboard = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simuler un chargement de données
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 800);
    
    return () => clearTimeout(timer);
  }, []);

  const pageVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { 
        duration: 0.5,
        when: "beforeChildren",
        staggerChildren: 0.2
      }
    }
  };

  const sectionVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.5 }
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-50">
        <motion.div
          initial={{ rotate: 0 }}
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="w-12 h-12 border-4 border-t-[#002D62] border-r-[#002D62] border-b-transparent border-l-transparent rounded-full"
        />
      </div>
    );
  }

  return (
    <motion.div 
      className="p-6"
      variants={pageVariants}
      initial="hidden"
      animate="visible"
    >
      <div className="mb-8">
        <motion.h1 
          className="text-3xl font-bold text-gray-800"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          Tableau de Bord
        </motion.h1>
        <motion.p 
          className="text-gray-500"
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          Bienvenue dans l'interface de gestion HBook pour WPRentals
        </motion.p>
      </div>

      <motion.div 
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
        variants={sectionVariants}
      >
        <StatCard 
          title="Réservations Totales" 
          value={statistics.totalBookings} 
          icon={
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          }
          change="8.5%"
          positive={true}
          delay={0.1}
        />
        <StatCard 
          title="Revenus (€)" 
          value={statistics.totalRevenue.toLocaleString('fr-FR')} 
          icon={
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          }
          change="12.3%"
          positive={true}
          delay={0.2}
        />
        <StatCard 
          title="Taux d'Occupation" 
          value={`${statistics.occupancyRate}%`} 
          icon={
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
          }
          change="5.2%"
          positive={true}
          delay={0.3}
        />
        <StatCard 
          title="Note Moyenne" 
          value={statistics.averageRating} 
          icon={
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
            </svg>
          }
          change="0.2"
          positive={true}
          delay={0.4}
        />
      </motion.div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        <motion.div 
          className="xl:col-span-2"
          variants={sectionVariants}
        >
          <BookingChart data={monthlyData} />
        </motion.div>

        <motion.div
          variants={sectionVariants}
        >
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden h-full">
            <div className="p-6 border-b border-gray-100">
              <h2 className="text-xl font-bold text-gray-800">Actions rapides</h2>
            </div>
            <div className="p-6">
              <div className="space-y-3">
                {['Ajouter un nouvel hébergement', 'Créer une réservation', 'Exporter les données', 'Configurer les paramètres de paiement'].map((action, index) => (
                  <motion.button
                    key={action}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full flex items-center justify-between p-4 bg-gray-50 hover:bg-blue-50 rounded-lg transition-colors group"
                  >
                    <span className="font-medium text-gray-700 group-hover:text-[#002D62]">
                      {action}
                    </span>
                    <span className="text-gray-400 group-hover:text-[#002D62]">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </span>
                  </motion.button>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div 
          className="xl:col-span-2"
          variants={sectionVariants}
        >
          <BookingTable bookings={bookings} />
        </motion.div>

        <motion.div
          variants={sectionVariants}
        >
          <AvailabilityCalendar accommodations={accommodations} />
        </motion.div>

        <motion.div 
          className="xl:col-span-3"
          variants={sectionVariants}
        >
          <AccommodationList accommodations={accommodations} />
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Dashboard;
