import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Booking } from '../../data/mockData';

interface BookingTableProps {
  bookings: Booking[];
}

const BookingTable: React.FC<BookingTableProps> = ({ bookings }) => {
  const [hoveredRow, setHoveredRow] = useState<number | null>(null);
  
  const getStatusBadgeClass = (status: string) => {
    switch(status) {
      case 'confirmed':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };
  
  const getPaymentStatusBadgeClass = (status: string) => {
    switch(status) {
      case 'paid':
        return 'bg-blue-100 text-blue-800';
      case 'pending':
        return 'bg-orange-100 text-orange-800';
      case 'refunded':
        return 'bg-purple-100 text-purple-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };
  
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    }).format(date);
  };

  const tableVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const rowVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="p-6 border-b border-gray-100">
        <h2 className="text-xl font-bold text-gray-800">Réservations récentes</h2>
      </div>
      
      <div className="overflow-x-auto">
        <motion.table 
          className="w-full"
          variants={tableVariants}
          initial="hidden"
          animate="show"
        >
          <thead>
            <tr className="bg-gray-50 text-left">
              <th className="p-4 font-medium text-gray-500 text-sm">Client</th>
              <th className="p-4 font-medium text-gray-500 text-sm">Hébergement</th>
              <th className="p-4 font-medium text-gray-500 text-sm">Arrivée</th>
              <th className="p-4 font-medium text-gray-500 text-sm">Départ</th>
              <th className="p-4 font-medium text-gray-500 text-sm">Statut</th>
              <th className="p-4 font-medium text-gray-500 text-sm">Paiement</th>
              <th className="p-4 font-medium text-gray-500 text-sm">Montant</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((booking, index) => (
              <motion.tr 
                key={booking.id}
                className={`border-t border-gray-100 ${hoveredRow === booking.id ? 'bg-blue-50' : ''}`}
                onMouseEnter={() => setHoveredRow(booking.id)}
                onMouseLeave={() => setHoveredRow(null)}
                variants={rowVariants}
              >
                <td className="p-4 text-gray-800">{booking.guestName}</td>
                <td className="p-4 text-gray-600">{booking.accommodationName}</td>
                <td className="p-4 text-gray-600">{formatDate(booking.checkIn)}</td>
                <td className="p-4 text-gray-600">{formatDate(booking.checkOut)}</td>
                <td className="p-4">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusBadgeClass(booking.status)}`}>
                    {booking.status === 'confirmed' ? 'Confirmé' : booking.status === 'pending' ? 'En attente' : 'Annulé'}
                  </span>
                </td>
                <td className="p-4">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPaymentStatusBadgeClass(booking.paymentStatus)}`}>
                    {booking.paymentStatus === 'paid' ? 'Payé' : booking.paymentStatus === 'pending' ? 'En attente' : 'Remboursé'}
                  </span>
                </td>
                <td className="p-4 font-medium text-gray-800">{booking.amount.toLocaleString('fr-FR')} €</td>
              </motion.tr>
            ))}
          </tbody>
        </motion.table>
      </div>
      
      <div className="p-4 border-t border-gray-100 bg-gray-50 text-center">
        <button className="text-[#002D62] hover:underline font-medium text-sm">
          Voir toutes les réservations
        </button>
      </div>
    </div>
  );
};

export default BookingTable;
