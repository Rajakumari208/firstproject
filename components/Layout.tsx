import React from 'react';
import { useAuth } from '../context/AuthContext';
import { UserRole } from '../types';
import { LogOut, Home, Calendar, Users, BarChart2, BedDouble, Key, Sparkles, User as UserIcon } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  activePage: string;
  onNavigate: (page: string) => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, activePage, onNavigate }) => {
  const { user, logout } = useAuth();

  if (!user) return <>{children}</>;

  const getMenuItems = () => {
    switch (user.role) {
      case UserRole.ADMIN:
        return [
          { id: 'admin-dashboard', label: 'Dashboard', icon: BarChart2 },
          { id: 'admin-rooms', label: 'Manage Rooms', icon: BedDouble },
          { id: 'admin-staff', label: 'Staff', icon: Users },
        ];
      case UserRole.RECEPTIONIST:
        return [
          { id: 'reception-dashboard', label: 'Front Desk', icon: Key },
          { id: 'reception-guests', label: 'Guests', icon: Users },
        ];
      case UserRole.HOUSEKEEPING:
        return [
          { id: 'housekeeping', label: 'Tasks', icon: Sparkles },
        ];
      case UserRole.CUSTOMER:
        return [
          { id: 'customer-search', label: 'Book a Room', icon: Home },
          { id: 'customer-bookings', label: 'My Bookings', icon: Calendar },
        ];
      default:
        return [];
    }
  };

  return (
    <div className="flex h-screen bg-brand-50 font-sans">
      {/* Sidebar */}
      <aside className="w-64 bg-brand-900 text-white flex flex-col shadow-xl">
        <div className="p-6 border-b border-brand-800">
          <h1 className="text-2xl font-serif font-bold tracking-wider text-brand-200">LuxStay</h1>
          <p className="text-xs text-brand-400 mt-1 uppercase tracking-widest">Hotel Management</p>
        </div>
        
        <div className="p-4">
            <div className="flex items-center space-x-3 mb-8 px-2">
                <div className="w-10 h-10 rounded-full bg-brand-700 flex items-center justify-center">
                    <UserIcon size={20} />
                </div>
                <div>
                    <p className="text-sm font-semibold">{user.name}</p>
                    <p className="text-xs text-brand-400 capitalize">{user.role}</p>
                </div>
            </div>

            <nav className="space-y-1">
            {getMenuItems().map((item) => (
                <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                    activePage === item.id 
                    ? 'bg-brand-700 text-white' 
                    : 'text-brand-300 hover:bg-brand-800 hover:text-white'
                }`}
                >
                <item.icon size={18} />
                <span>{item.label}</span>
                </button>
            ))}
            </nav>
        </div>

        <div className="mt-auto p-4 border-t border-brand-800">
          <button 
            onClick={logout}
            className="w-full flex items-center space-x-3 px-4 py-2 text-red-300 hover:text-red-100 transition-colors"
          >
            <LogOut size={18} />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        <header className="bg-white shadow-sm p-6 sticky top-0 z-10">
          <h2 className="text-2xl font-serif font-bold text-gray-800">
            {getMenuItems().find(i => i.id === activePage)?.label || 'Dashboard'}
          </h2>
        </header>
        <div className="p-8 max-w-7xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
};