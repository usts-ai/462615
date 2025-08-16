import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Header from './Header';
import Sidebar from './Sidebar';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 1024);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 1024);
      if (window.innerWidth >= 1024) {
        setSidebarOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <div className="flex flex-grow">
        {/* Sidebar pour desktop */}
        <div className="hidden lg:block">
          <Sidebar isMobile={false} toggleSidebar={toggleSidebar} />
        </div>

        {/* Sidebar mobile avec overlay */}
        <AnimatePresence>
          {sidebarOpen && isMobile && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.5 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="fixed inset-0 bg-black z-30"
                onClick={toggleSidebar}
              />
              <Sidebar isMobile={false} toggleSidebar={toggleSidebar} />
            </>
          )}
        </AnimatePresence>

        {/* Main content */}
        <div className="flex-1 flex flex-col min-w-0 lg:ml-64">
          <Header toggleSidebar={toggleSidebar} />
          <main className="flex-1 overflow-y-auto">
            {children}
          </main>

          <footer className="bg-white border-t border-gray-200 p-6 text-center text-gray-600 text-sm">
            <div className="max-w-7xl mx-auto">
              <p>© 2025 HBook Manager pour WPRentals. Tous droits réservés.</p>
              <div className="mt-2 flex justify-center space-x-6">
                <a href="#" className="hover:text-[#002D62] transition-colors">Conditions d'utilisation</a>
                <a href="#" className="hover:text-[#002D62] transition-colors">Politique de confidentialité</a>
                <a href="#" className="hover:text-[#002D62] transition-colors">Aide</a>
              </div>
            </div>
          </footer>
        </div>
      </div>
    </div>
  );
};

export default Layout;
