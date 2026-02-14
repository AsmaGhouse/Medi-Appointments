import { Link } from 'react-router-dom';
import { Calendar, User, PlusCircle } from 'lucide-react';
import { useAuthStore } from '../store/useAuthStore';

const PatientDashboard = () => {
    const { authUser } = useAuthStore();

    return (
        <div className="space-y-6">
            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
                <h1 className="text-3xl font-bold text-gray-900">Welcome back, {authUser?.name}!</h1>
                <p className="text-gray-500 mt-2">Manage your health and appointments easily.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Link to="/patient/book-appointment" className="group">
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow cursor-pointer h-full">
                        <div className="flex items-center justify-between mb-4">
                            <div className="p-3 bg-blue-50 rounded-full group-hover:bg-blue-100 transition-colors">
                                <PlusCircle className="w-8 h-8 text-blue-600" />
                            </div>
                        </div>
                        <h3 className="text-xl font-semibold text-gray-900">Book Appointment</h3>
                        <p className="text-gray-500 mt-2">Find a doctor and schedule a visit.</p>
                    </div>
                </Link>

                <Link to="/patient/appointments" className="group">
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow cursor-pointer h-full">
                        <div className="flex items-center justify-between mb-4">
                            <div className="p-3 bg-purple-50 rounded-full group-hover:bg-purple-100 transition-colors">
                                <Calendar className="w-8 h-8 text-purple-600" />
                            </div>
                        </div>
                        <h3 className="text-xl font-semibold text-gray-900">My Appointments</h3>
                        <p className="text-gray-500 mt-2">View upcoming and past appointments.</p>
                    </div>
                </Link>

                <Link to="/patient/profile" className="group">
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow cursor-pointer h-full">
                        <div className="flex items-center justify-between mb-4">
                            <div className="p-3 bg-green-50 rounded-full group-hover:bg-green-100 transition-colors">
                                <User className="w-8 h-8 text-green-600" />
                            </div>
                        </div>
                        <h3 className="text-xl font-semibold text-gray-900">My Profile</h3>
                        <p className="text-gray-500 mt-2">Update your personal information.</p>
                    </div>
                </Link>
            </div>
        </div>
    );
};

export default PatientDashboard;
