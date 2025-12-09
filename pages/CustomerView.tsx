import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { db } from '../services/mockDatabase';
import { Room, Booking, BookingStatus } from '../types';
import { Calendar, Search, CreditCard, CheckCircle } from 'lucide-react';
import { addDays, format } from 'date-fns';

export const CustomerView: React.FC<{ activeTab: string }> = ({ activeTab }) => {
  const { user } = useAuth();
  const [rooms, setRooms] = useState<Room[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);
  
  // Search state
  const [checkIn, setCheckIn] = useState(format(new Date(), 'yyyy-MM-dd'));
  const [checkOut, setCheckOut] = useState(format(addDays(new Date(), 1), 'yyyy-MM-dd'));

  useEffect(() => {
    if (activeTab === 'customer-search') {
      setRooms(db.getAvailableRooms());
    } else if (activeTab === 'customer-bookings' && user) {
      setBookings(db.getBookings({ customerId: user.id }));
    }
  }, [activeTab, user]);

  const handleBook = () => {
    if (!selectedRoom || !user) return;
    try {
        // Simple day difference calculation for price
        const start = new Date(checkIn);
        const end = new Date(checkOut);
        const diffTime = Math.abs(end.getTime() - start.getTime());
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)); 
        const total = diffDays * selectedRoom.price;

        db.createBooking(user.id, selectedRoom.roomId, checkIn, checkOut, total);
        alert(`Booking Confirmed! Total: $${total}`);
        setSelectedRoom(null);
        setRooms(db.getAvailableRooms()); // Refresh list
    } catch (e) {
        alert("Booking failed");
    }
  };

  if (activeTab === 'customer-bookings') {
    return (
      <div className="space-y-6">
        <h3 className="text-lg font-semibold text-gray-700">Your Booking History</h3>
        {bookings.length === 0 ? (
          <p className="text-gray-500 italic">No bookings found.</p>
        ) : (
          <div className="grid gap-4">
            {bookings.map(b => (
              <div key={b.bookingId} className="bg-white p-6 rounded-lg shadow-md border-l-4 border-brand-500 flex justify-between items-center">
                <div>
                  <p className="font-bold text-gray-800">Room {b.roomNumber}</p>
                  <p className="text-sm text-gray-600">
                    {format(new Date(b.checkInDate), 'MMM d, yyyy')} - {format(new Date(b.checkOutDate), 'MMM d, yyyy')}
                  </p>
                </div>
                <div className="text-right">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold 
                        ${b.status === BookingStatus.CONFIRMED ? 'bg-green-100 text-green-800' : 
                          b.status === BookingStatus.CANCELLED ? 'bg-red-100 text-red-800' : 'bg-gray-100 text-gray-800'}`}>
                        {b.status}
                    </span>
                    <p className="font-bold mt-2">${b.totalAmount}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  // Default: Search View
  return (
    <div className="space-y-8">
      {/* Search Bar */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Check-in</label>
            <div className="relative">
                <Calendar className="absolute left-3 top-2.5 text-gray-400" size={18} />
                <input 
                    type="date" 
                    value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                    className="pl-10 w-full p-2 border rounded-md focus:ring-brand-500 focus:border-brand-500" 
                />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Check-out</label>
            <div className="relative">
                <Calendar className="absolute left-3 top-2.5 text-gray-400" size={18} />
                <input 
                    type="date" 
                    value={checkOut}
                    onChange={(e) => setCheckOut(e.target.value)}
                    className="pl-10 w-full p-2 border rounded-md focus:ring-brand-500 focus:border-brand-500" 
                />
            </div>
          </div>
          <div className="flex items-end">
            <button onClick={() => setRooms(db.getAvailableRooms())} className="w-full bg-brand-600 text-white p-2 rounded-md hover:bg-brand-700 flex items-center justify-center space-x-2">
                <Search size={18} />
                <span>Find Rooms</span>
            </button>
          </div>
        </div>
      </div>

      {/* Room Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {rooms.map(room => (
          <div key={room.roomId} className="bg-white rounded-xl shadow-lg overflow-hidden transition-transform hover:-translate-y-1">
            <div className="h-48 bg-gray-200 relative">
                <img src={room.imageUrl} alt={room.type} className="w-full h-full object-cover" />
                <div className="absolute top-4 right-4 bg-white/90 px-3 py-1 rounded-full text-xs font-bold text-brand-800">
                    {room.type}
                </div>
            </div>
            <div className="p-6">
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-xl font-serif font-bold text-gray-900">Room {room.roomNumber}</h3>
                <span className="text-lg font-semibold text-brand-600">${room.price}<span className="text-sm text-gray-500">/night</span></span>
              </div>
              <p className="text-gray-600 text-sm mb-4 line-clamp-2">{room.description}</p>
              <button 
                onClick={() => setSelectedRoom(room)}
                className="w-full border-2 border-brand-600 text-brand-600 py-2 rounded-lg font-semibold hover:bg-brand-50 transition-colors"
              >
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Booking Modal */}
      {selectedRoom && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl">
            <h3 className="text-2xl font-serif font-bold mb-4">Confirm Booking</h3>
            <div className="space-y-4 mb-6">
                <div className="flex justify-between border-b pb-2">
                    <span className="text-gray-600">Room</span>
                    <span className="font-semibold">{selectedRoom.roomNumber} ({selectedRoom.type})</span>
                </div>
                <div className="flex justify-between border-b pb-2">
                    <span className="text-gray-600">Dates</span>
                    <span className="font-semibold">{checkIn} to {checkOut}</span>
                </div>
                <div className="flex justify-between items-center pt-2">
                    <span className="text-gray-600">Total Price</span>
                    <span className="text-2xl font-bold text-brand-700">
                        ${ Math.ceil(Math.abs(new Date(checkOut).getTime() - new Date(checkIn).getTime()) / (86400000)) * selectedRoom.price }
                    </span>
                </div>
            </div>
            
            <div className="space-y-3">
                <button 
                    onClick={handleBook}
                    className="w-full bg-brand-600 text-white py-3 rounded-lg font-semibold hover:bg-brand-700 flex items-center justify-center space-x-2"
                >
                    <CreditCard size={18} />
                    <span>Pay & Confirm</span>
                </button>
                <button 
                    onClick={() => setSelectedRoom(null)}
                    className="w-full text-gray-500 py-2 hover:text-gray-700"
                >
                    Cancel
                </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};