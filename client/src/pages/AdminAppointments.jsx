import { useEffect, useState } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';

const AdminAppointments = () => {
    const [appointments, setAppointments] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchAppointments();
    }, []);

    const fetchAppointments = async () => {
        try {
            const res = await axios.get('http://localhost:5000/api/admin/appointments', {
                withCredentials: true
            });
            setAppointments(res.data);
        } catch (error) {
            console.error('Error fetching appointments:', error);
            toast.error('Failed to load appointments');
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center h-64">
                <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-primary-600"></div>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold text-gray-800">All Appointments</h1>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-gray-50 border-b border-gray-100">
                            <tr>
                                <th className="px-6 py-4 font-medium text-gray-500">Patient</th>
                                <th className="px-6 py-4 font-medium text-gray-500">Doctor</th>
                                <th className="px-6 py-4 font-medium text-gray-500">Date</th>
                                <th className="px-6 py-4 font-medium text-gray-500">Time</th>
                                <th className="px-6 py-4 font-medium text-gray-500">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {appointments.map((apt) => (
                                <tr key={apt._id} className="hover:bg-gray-50 transition-colors">
                                    <td className="px-6 py-4 font-medium text-gray-800">
                                        {apt.patientId ? apt.patientId.name : 'Unknown'}
                                    </td>
                                    <td className="px-6 py-4 text-gray-600">
                                        {apt.doctorId ? apt.doctorId.name : 'Unknown'}
                                    </td>
                                    <td className="px-6 py-4 text-gray-600">
                                        {new Date(apt.date).toLocaleDateString()}
                                    </td>
                                    <td className="px-6 py-4 text-gray-600">{apt.time}</td>
                                    <td className="px-6 py-4">
                                        <span className={`px-3 py-1 rounded-full text-xs font-medium 
                                            ${apt.status === 'confirmed' ? 'bg-green-100 text-green-700' :
                                                apt.status === 'completed' ? 'bg-blue-100 text-blue-700' :
                                                    apt.status === 'cancelled' ? 'bg-red-100 text-red-700' :
                                                        'bg-yellow-100 text-yellow-700'}`}>
                                            {apt.status}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                {appointments.length === 0 && (
                    <div className="text-center py-12 text-gray-500">
                        No appointments found
                    </div>
                )}
            </div>
        </div>
    );
};

export default AdminAppointments;
