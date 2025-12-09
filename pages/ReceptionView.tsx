import React, { useState, useEffect } from 'react';
import { db } from '../services/mockDatabase';
import { Booking, BookingStatus } from '../types';
import { Search, LogIn, LogOut, FileText } from 'lucide-react';
import { format } from 'date-fns';

export const ReceptionView: React.FC<{ activeTab: string }> = ({ activeTab }) => {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [filterId, setFilterId] = useState('');

  const refresh = () => {
    // In a real app, we would query the API. Here we just get all bookings.
    setBookings(db.getBookings());
  };

  useEffect(() => {
    refresh();
  }, [activeTab]);

  const handleCheckIn = (id: string) => {
    db.checkInGuest(id);
    refresh();
  };

  const handleCheckOut = (id: string) => {
    db.checkOutGuest(id);
    alert(`Invoice generated for Booking #${id}`);
    refresh();
  };

  const filteredBookings = bookings.filter(b => 
    b.bookingId.toLowerCase().includes(filterId.toLowerCase()) || 
    b.roomNumber.includes(filterId)
  );

  return (
    <div className="space-y-6">
      {/* Filters */}
      <div className="flex items-center space-x-4 bg-white p-4 rounded-lg shadow-sm">
        <div className="relative flex-1">
            <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
            <input 
                type="text" 
                placeholder="Search by Booking ID or Room Number..." 
                className="pl-10 w-full p-2 border rounded-md"
                value={filterId}
                onChange={(e) => setFilterId(e.target.value)}
            />
        </div>
      </div>

      {/* Booking List Table */}
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
                <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Booking ID</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Room</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Dates</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Action</th>
                </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
                {filteredBookings.map((booking) => (
                    <tr key={booking.bookingId}>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-brand-600">{booking.bookingId}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{booking.roomNumber}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {format(new Date(booking.checkInDate), 'MMM d')} - {format(new Date(booking.checkOutDate), 'MMM d')}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                            <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full 
                                ${booking.status === BookingStatus.CONFIRMED ? 'bg-blue-100 text-blue-800' : 
                                  booking.status === BookingStatus.CHECKED_IN ? 'bg-green-100 text-green-800' :
                                  booking.status === BookingStatus.CHECKED_OUT ? 'bg-gray-100 text-gray-800' : 'bg-red-100 text-red-800'}`}>
                                {booking.status}
                            </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                            {booking.status === BookingStatus.CONFIRMED && (
                                <button onClick={() => handleCheckIn(booking.bookingId)} className="text-indigo-600 hover:text-indigo-900 flex items-center space-x-1">
                                    <LogIn size={16} /> <span>Check In</span>
                                </button>
                            )}
                            {booking.status === BookingStatus.CHECKED_IN && (
                                <button onClick={() => handleCheckOut(booking.bookingId)} className="text-orange-600 hover:text-orange-900 flex items-center space-x-1">
                                    <LogOut size={16} /> <span>Check Out</span>
                                </button>
                            )}
                            {booking.status === BookingStatus.CHECKED_OUT && (
                                <button className="text-gray-400 cursor-not-allowed flex items-center space-x-1">
                                    <FileText size={16} /> <span>Invoiced</span>
                                </button>
                            )}
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
      </div>
    </div>
  );
};