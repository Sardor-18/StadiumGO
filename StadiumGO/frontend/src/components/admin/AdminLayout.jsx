import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
    LayoutDashboard,
    CalendarClock,
    BookCheck,
    Wallet,
    Settings,
    Menu,
    X,
    LogOut,
} from 'lucide-react';

const AdminLayout = ({ children }) => {
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);
    const location = useLocation();
    const navigate = useNavigate();
    const { user, logout } = useAuth();

    const menuItems = [
        { title: 'Dashboard', icon: <LayoutDashboard size={20} />, path: '/admin/dashboard' },
        { title: 'Time Slots', icon: <CalendarClock size={20} />, path: '/admin/timeslots' },
        { title: 'Bookings', icon: <BookCheck size={20} />, path: '/admin/bookings' },
        { title: 'Revenue', icon: <Wallet size={20} />, path: '/admin/revenue' },
        { title: 'Settings', icon: <Settings size={20} />, path: '/admin/settings' },
    ];

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <div className="flex h-screen bg-gray-50 overflow-hidden">
            <aside
                className={`${isSidebarOpen ? 'w-64' : 'w-20'
                    } bg-white shadow-lg transition-all duration-300 ease-in-out flex flex-col z-20`}
            >
                <div className="p-4 flex items-center justify-between border-b border-gray-100 h-16">
                    {isSidebarOpen ? (
                        <h1 className="text-xl font-bold text-blue-600 truncate">Stadium Admin</h1>
                    ) : (
                        <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center text-white font-bold mx-auto">S</div>
                    )}
                    <button
                        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                        className="p-1 hover:bg-gray-100 rounded-full transition-colors hidden lg:block"
                    >
                        {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
                    </button>
                </div>

                <nav className="flex-grow py-4 px-2 space-y-1">
                    {menuItems.map((item) => (
                        <Link
                            key={item.path}
                            to={item.path}
                            className={`flex items-center p-3 rounded-lg transition-all duration-200 ${location.pathname === item.path
                                    ? 'bg-blue-50 text-blue-600 border-l-4 border-blue-600 font-medium'
                                    : 'text-gray-600 hover:bg-gray-100'
                                }`}
                        >
                            <span className="flex-shrink-0">{item.icon}</span>
                            {isSidebarOpen && <span className="ml-3 font-medium">{item.title}</span>}
                        </Link>
                    ))}
                </nav>

                <div className="p-2 border-t border-gray-100">
                    <button
                        onClick={handleLogout}
                        className="w-full flex items-center p-3 text-red-600 hover:bg-red-50 rounded-lg transition-colors group"
                    >
                        <LogOut size={20} />
                        {isSidebarOpen && <span className="ml-3 font-medium">Logout</span>}
                    </button>
                </div>
            </aside>

            <div className="flex-grow flex flex-col overflow-hidden">
                <header className="bg-white shadow-sm h-16 flex items-center justify-between px-6 z-10">
                    <div className="flex items-center">
                        <button
                            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                            className="lg:hidden p-2 hover:bg-gray-100 rounded-md mr-4"
                        >
                            <Menu size={24} />
                        </button>
                        <h2 className="text-xl font-semibold text-gray-800">
                            {menuItems.find(item => item.path === location.pathname)?.title || 'Admin'}
                        </h2>
                    </div>

                    <div className="flex items-center space-x-4">
                        <div className="text-right hidden sm:block">
                            <p className="text-sm font-medium text-gray-900">{user?.name || 'Admin User'}</p>
                            <p className="text-xs text-gray-500">Stadium Owner</p>
                        </div>
                        <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold border-2 border-white shadow-sm">
                            {(user?.name || 'A').charAt(0).toUpperCase()}
                        </div>
                    </div>
                </header>

                <main className="flex-grow overflow-y-auto p-6 bg-[#f8f9fa]">
                    <div className="max-w-7xl mx-auto">
                        {children}
                    </div>
                </main>
            </div>
        </div>
    );
};

export default AdminLayout;
