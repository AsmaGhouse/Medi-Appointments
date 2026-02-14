import { Outlet, Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Calendar, User, LogOut, PlusCircle } from 'lucide-react';
import { useAuthStore } from '../store/useAuthStore';

const PatientLayout = () => {
    const { logout } = useAuthStore();
    const location = useLocation();

    const isActive = (path) => location.pathname === path;

    const navItems = [
        { path: '/patient', icon: LayoutDashboard, label: 'Dashboard' },
        { path: '/patient/book-appointment', icon: PlusCircle, label: 'Book Appointment' },
        { path: '/patient/appointments', icon: Calendar, label: 'My Appointments' },
        { path: '/patient/profile', icon: User, label: 'Profile' },
    ];

    return (
        <div className="flex h-screen bg-gray-50">
            {/* Sidebar */}
            <div className="w-64 bg-white shadow-lg hidden md:block">
                <div className="p-6 border-b">
                    <h2 className="text-2xl font-bold text-primary-600">MediCare</h2>
                    <p className="text-sm text-gray-500">Patient Portal</p>
                </div>
                <nav className="p-4 space-y-2">
                    {navItems.map((item) => (
                        <Link
                            key={item.path}
                            to={item.path}
                            className={`flex items-center px-4 py-3 rounded-lg transition-colors ${isActive(item.path)
                                ? 'bg-primary-50 text-primary-600'
                                : 'text-gray-600 hover:bg-gray-50'
                                }`}
                        >
                            <item.icon className="w-5 h-5 mr-3" />
                            <span className="font-medium">{item.label}</span>
                        </Link>
                    ))}
                </nav>
                <div className="absolute bottom-0 w-64 p-4 border-t">
                    <button
                        onClick={logout}
                        className="flex items-center w-full px-4 py-3 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    >
                        <LogOut className="w-5 h-5 mr-3" />
                        <span className="font-medium">Logout</span>
                    </button>
                </div>
            </div>

            {/* Mobile Header */}
            <div className="md:hidden fixed top-0 w-full bg-white shadow-sm z-10 p-4 flex justify-between items-center">
                <span className="font-bold text-primary-600">MediCare Patient</span>
            </div>

            {/* Main Content */}
            <div className="flex-1 overflow-auto md:ml-0 pt-16 md:pt-0">
                <div className="p-6 md:p-8">
                    <Outlet />
                </div>
            </div>
        </div>
    );
};

export default PatientLayout;
