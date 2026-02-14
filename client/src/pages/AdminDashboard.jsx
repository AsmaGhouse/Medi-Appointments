import { useEffect, useState } from 'react';
import axios from 'axios';
import { Users, Stethoscope, Calendar, TrendingUp } from 'lucide-react';
import toast from 'react-hot-toast';

const AdminDashboard = () => {
    const [stats, setStats] = useState({
        totalDoctors: 0,
        totalPatients: 0,
        totalAppointments: 0,
        totalRevenue: 0
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const res = await axios.get('http://localhost:5000/api/admin/stats', {
                    withCredentials: true
                });
                setStats(res.data);
            } catch (error) {
                console.error('Error fetching stats:', error);
                toast.error('Failed to load dashboard stats');
            } finally {
                setLoading(false);
            }
        };

        fetchStats();
    }, []);

    if (loading) {
        return (
            <div className="flex justify-center items-center h-64">
                <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-primary-600"></div>
            </div>
        );
    }

    const statCards = [
        {
            title: 'Total Doctors',
            value: stats.totalDoctors,
            icon: Stethoscope,
            color: 'bg-blue-500',
            bg: 'bg-blue-50',
            textColor: 'text-blue-600'
        },
        {
            title: 'Total Patients',
            value: stats.totalPatients,
            icon: Users,
            color: 'bg-green-500',
            bg: 'bg-green-50',
            textColor: 'text-green-600'
        },
        {
            title: 'Appointments',
            value: stats.totalAppointments,
            icon: Calendar,
            color: 'bg-purple-500',
            bg: 'bg-purple-50',
            textColor: 'text-purple-600'
        },
        {
            title: 'Revenue',
            value: `$${stats.totalRevenue}`,
            icon: TrendingUp,
            color: 'bg-yellow-500',
            bg: 'bg-yellow-50',
            textColor: 'text-yellow-600'
        }
    ];

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold text-gray-800">Admin Dashboard</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {statCards.map((stat, index) => (
                    <div key={index} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 transition-all hover:shadow-md">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-gray-500 mb-1">{stat.title}</p>
                                <h3 className="text-2xl font-bold text-gray-800">{stat.value}</h3>
                            </div>
                            <div className={`p-3 rounded-lg ${stat.bg}`}>
                                <stat.icon className={`w-6 h-6 ${stat.textColor}`} />
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Placeholder for Recent Activity */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <h2 className="text-lg font-bold text-gray-800 mb-4">Recent Activity</h2>
                <div className="text-gray-500 text-center py-8">
                    No recent activity to display
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
