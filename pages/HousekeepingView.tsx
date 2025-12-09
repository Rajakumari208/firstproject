import React, { useState, useEffect } from 'react';
import { db } from '../services/mockDatabase';
import { Room, RoomStatus } from '../types';
import { Check, AlertTriangle, Droplet } from 'lucide-react';

export const HousekeepingView: React.FC = () => {
  const [rooms, setRooms] = useState<Room[]>([]);

  useEffect(() => {
    setRooms(db.getRooms());
  }, []);

  const updateStatus = (id: string, status: RoomStatus) => {
    db.updateRoomStatus(id, status);
    setRooms(db.getRooms());
  };

  // Sort: Dirty rooms first
  const sortedRooms = [...rooms].sort((a, b) => {
    if (a.status === RoomStatus.DIRTY) return -1;
    if (b.status === RoomStatus.DIRTY) return 1;
    return 0;
  });

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {sortedRooms.map(room => (
        <div key={room.roomId} className={`p-6 rounded-xl border-l-8 shadow-sm bg-white
            ${room.status === RoomStatus.DIRTY ? 'border-red-500' : 
              room.status === RoomStatus.AVAILABLE ? 'border-green-500' : 'border-gray-300'}`}>
          
          <div className="flex justify-between items-start mb-4">
            <h3 className="text-2xl font-bold text-gray-800">Room {room.roomNumber}</h3>
            <span className={`px-2 py-1 rounded text-xs font-bold uppercase
                ${room.status === RoomStatus.DIRTY ? 'bg-red-100 text-red-800' : 
                  room.status === RoomStatus.AVAILABLE ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
                {room.status}
            </span>
          </div>

          <p className="text-gray-500 text-sm mb-6">{room.type} Room</p>

          <div className="flex space-x-2">
            {room.status === RoomStatus.DIRTY && (
                <button 
                    onClick={() => updateStatus(room.roomId, RoomStatus.AVAILABLE)}
                    className="flex-1 bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 flex justify-center items-center space-x-2"
                >
                    <Check size={18} />
                    <span>Mark Clean</span>
                </button>
            )}
            
            {room.status === RoomStatus.AVAILABLE && (
                <button 
                    onClick={() => updateStatus(room.roomId, RoomStatus.MAINTENANCE)}
                    className="flex-1 bg-gray-200 text-gray-700 py-2 rounded-lg hover:bg-gray-300 flex justify-center items-center space-x-2"
                >
                    <AlertTriangle size={18} />
                    <span>Maintenance</span>
                </button>
            )}

            {room.status === RoomStatus.MAINTENANCE && (
                <button 
                    onClick={() => updateStatus(room.roomId, RoomStatus.AVAILABLE)}
                    className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 flex justify-center items-center space-x-2"
                >
                    <Check size={18} />
                    <span>Fixed</span>
                </button>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};