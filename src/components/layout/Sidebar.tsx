import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface SidebarProps {
  isMobile: boolean;
  toggleSidebar: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isMobile, toggleSidebar }) => {
  const [activeItem, setActiveItem] = useState('dashboard');

  const sidebarItems = [
    { id: 'dashboard', label: 'Tableau de bord', icon: '📊' },
    { id: 'properties', label: 'Hébergements', icon: '🏠' },
    { id: 'bookings', label: 'Réservations', icon: '📅' },
    { id: 'guests', label: 'Clients', icon: '👥' },
    { id: 'payments', label: 'Paiements', icon: '💰' },
    { id: 'settings', label: 'Paramètres', icon: '⚙️' }
  ];

  const handleItemClick = (id: string) => {
    setActiveItem(id);
    if (isMobile) {
      toggleSidebar();
    }
  };

  const sidebarVariants = {
    open: { x: 0, opacity: 1 },
    closed: { x: "-100%", opacity: 0 }
  };

  return (
    <motion.div 
      className={`fixed top-0 left-0 z-40 h-full bg-[#002D62] text-white shadow-xl w-64 transition-all`}
      initial={isMobile ? "closed" : "open"}
      animate={isMobile ? "closed" : "open"}
      variants={sidebarVariants}
    >
      <div className="p-6">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold">HBook Manager</h2>
        </div>
        
        <nav className="mt-10">
          <ul className="space-y-2">
            {sidebarItems.map((item) => (
              <motion.li
                key={item.id}
                whileHover={{ scale: 1.05, x: 5 }}
                whileTap={{ scale: 0.95 }}
              >
                <button
                  onClick={() => handleItemClick(item.id)}
                  className={`flex items-center w-full p-3 rounded-lg transition-all ${
                    activeItem === item.id
                      ? 'bg-white text-[#002D62] font-medium'
                      : 'text-gray-300 hover:bg-blue-800'
                  }`}
                >
                  <span className="mr-3 text-xl">{item.icon}</span>
                  <span>{item.label}</span>
                </button>
              </motion.li>
            ))}
          </ul>
        </nav>
      </div>
      
      <div className="absolute bottom-0 left-0 right-0 p-6">
        <div className="flex items-center">
          <div className="w-10 h-10 bg-blue-400 rounded-full flex items-center justify-center text-white">
            AD
          </div>
          <div className="ml-3">
            <p className="font-medium">Admin Démo</p>
            <p className="text-xs text-gray-300">admin@wprentals.fr</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Sidebar;
