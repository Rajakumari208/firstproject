import React, { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Layout } from './components/Layout';
import { UserRole } from './types';
import { CustomerView } from './pages/CustomerView';
import { ReceptionView } from './pages/ReceptionView';
import { HousekeepingView } from './pages/HousekeepingView';
import { AdminView } from './pages/AdminView';

const LoginScreen = () => {
  const { login, register, isLoading } = useAuth();
  
  // Toggle between Login and Register
  const [isRegistering, setIsRegistering] = useState(false);

  // Login State
  const [email, setEmail] = useState('admin@luxstay.com');

  // Register State
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPhone, setRegPhone] = useState('');
  const [regPassword, setRegPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isRegistering) {
        if (!regName || !regEmail || !regPassword) {
            alert("Please fill in all required fields.");
            return;
        }
        register(regName, regEmail, regPhone);
    } else {
        login(email);
    }
  };

  return (
    <div className="min-h-screen bg-brand-900 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl overflow-hidden max-w-4xl w-full flex flex-col md:flex-row min-h-[500px]">
        <div className="md:w-1/2 p-12 flex flex-col justify-center transition-all duration-300">
            <h1 className="text-4xl font-serif font-bold text-brand-900 mb-2">LuxStay</h1>
            <p className="text-gray-500 mb-8">
                {isRegistering ? "Create your customer account" : "Welcome back to LuxStay"}
            </p>
            
            <form onSubmit={handleSubmit} className="space-y-4">
                {isRegistering ? (
                    <>
                         <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                            <input 
                                type="text" 
                                value={regName}
                                onChange={(e) => setRegName(e.target.value)}
                                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:outline-none"
                                placeholder="John Doe"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                            <input 
                                type="email" 
                                value={regEmail}
                                onChange={(e) => setRegEmail(e.target.value)}
                                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:outline-none"
                                placeholder="john@example.com"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                            <input 
                                type="tel" 
                                value={regPhone}
                                onChange={(e) => setRegPhone(e.target.value)}
                                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:outline-none"
                                placeholder="+1 555 0123"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                            <input 
                                type="password" 
                                value={regPassword}
                                onChange={(e) => setRegPassword(e.target.value)}
                                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:outline-none"
                                placeholder="••••••••"
                            />
                        </div>
                    </>
                ) : (
                    <>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                            <input 
                                type="email" 
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:outline-none"
                            />
                        </div>
                        <div className="text-sm text-gray-500 p-2 bg-gray-50 rounded border border-gray-100">
                            <p className="font-semibold mb-1">Demo Credentials:</p>
                            <ul className="list-disc pl-4 space-y-1 text-xs">
                                <li>admin@luxstay.com (Admin)</li>
                                <li>reception@luxstay.com (Reception)</li>
                                <li>housekeeping@luxstay.com (Staff)</li>
                            </ul>
                        </div>
                    </>
                )}
                
                <button 
                    type="submit" 
                    disabled={isLoading}
                    className="w-full bg-brand-600 text-white py-3 rounded-lg font-semibold hover:bg-brand-700 transition-colors disabled:opacity-50 mt-4"
                >
                    {isLoading ? 'Processing...' : (isRegistering ? 'Create Account' : 'Sign In')}
                </button>
            </form>

            <div className="mt-6 text-center">
                <button 
                    onClick={() => setIsRegistering(!isRegistering)}
                    className="text-brand-600 hover:text-brand-800 font-medium text-sm hover:underline"
                >
                    {isRegistering ? "Already have an account? Sign In" : "Don't have an account? Sign Up"}
                </button>
            </div>
        </div>
        
        <div className="md:w-1/2 bg-cover bg-center hidden md:block" style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80")' }}>
            <div className="h-full w-full bg-brand-900/40 backdrop-blur-[2px] flex items-end p-12">
                <div className="text-white">
                    <h2 className="text-3xl font-serif font-bold mb-2">Experience Luxury</h2>
                    <p className="text-brand-100">Manage your stay with ease and comfort.</p>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

const DashboardRouter = () => {
  const { user } = useAuth();
  const [currentPage, setCurrentPage] = useState<string>('');

  // Set default page on load based on role
  React.useEffect(() => {
    if (!user) return;
    if (user.role === UserRole.ADMIN) setCurrentPage('admin-dashboard');
    else if (user.role === UserRole.RECEPTIONIST) setCurrentPage('reception-dashboard');
    else if (user.role === UserRole.HOUSEKEEPING) setCurrentPage('housekeeping');
    else setCurrentPage('customer-search');
  }, [user]);

  if (!user) return <LoginScreen />;

  const renderPage = () => {
    if (currentPage.startsWith('customer')) return <CustomerView activeTab={currentPage} />;
    if (currentPage.startsWith('reception')) return <ReceptionView activeTab={currentPage} />;
    if (currentPage.startsWith('housekeeping')) return <HousekeepingView />;
    if (currentPage.startsWith('admin')) return <AdminView activeTab={currentPage} />;
    return <div>Page not found</div>;
  };

  return (
    <Layout activePage={currentPage} onNavigate={setCurrentPage}>
      {renderPage()}
    </Layout>
  );
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <DashboardRouter />
    </AuthProvider>
  );
};

export default App;