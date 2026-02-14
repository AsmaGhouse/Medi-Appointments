import { useEffect, useState } from 'react';
import { axiosInstance } from '../lib/axios';
import { Check, X, Clock } from 'lucide-react';
import { toast } from 'react-hot-toast';

const DoctorAppointments = () => {
    const [appointments, setAppointments] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchAppointments();
    }, []);

    const fetchAppointments = async () => {
        try {
            const res = await axiosInstance.get('/doctor/appointments');
            setAppointments(res.data);
        } catch (error) {
            toast.error("Failed to fetch appointments");
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const handleStatusUpdate = async (id, status) => {
        try {
            await axiosInstance.put(`/doctor/appointments/${id}`, { status });
            toast.success(`Appointment ${status}`);
            fetchAppointments(); // Refresh list
        } catch (error) {
            toast.error("Failed to update status");
        }
    };

    if (loading) return <div>Loading...</div>;

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold text-gray-800">Appointments</h1>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase">Patient</th>
                            <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase">Date & Time</th>
                            <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase">Reason</th>
                            <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase">Status</th>
                            <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {appointments.map((app) => (
                            <tr key={app._id} className="hover:bg-gray-50">
                                <td className="px-6 py-4">
                                    <div className="font-medium text-gray-900">{app.patientId?.name}</div>
                                    <div className="text-sm text-gray-500">{app.patientId?.email}</div>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="text-sm text-gray-900">{new Date(app.date).toLocaleDateString()}</div>
                                    <div className="text-sm text-gray-500">{app.time}</div>
                                </td>
                                <td className="px-6 py-4 text-sm text-gray-500">
                                    {app.reason}
                                </td>
                                <td className="px-6 py-4">
                                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${app.status === 'approved' ? 'bg-green-100 text-green-800' :
                                            app.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                                                app.status === 'cancelled' ? 'bg-red-100 text-red-800' :
                                                    'bg-gray-100 text-gray-800'
                                        }`}>
                                        {app.status.charAt(0).toUpperCase() + app.status.slice(1)}
                                    </span>
                                </td>
                                <td className="px-6 py-4">
                                    {app.status === 'pending' && (
                                        <div className="flex space-x-2">
                                            <button
                                                onClick={() => handleStatusUpdate(app._id, 'approved')}
                                                className="p-1 text-green-600 hover:bg-green-50 rounded"
                                                title="Approve"
                                            >
                                                <Check size={18} />
                                            </button>
                                            <button
                                                onClick={() => handleStatusUpdate(app._id, 'cancelled')}
                                                className="p-1 text-red-600 hover:bg-red-50 rounded"
                                                title="Cancel"
                                            >
                                                <X size={18} />
                                            </button>
                                        </div>
                                    )}
                                    {app.status === 'approved' && (
                                        <button
                                            onClick={() => handleStatusUpdate(app._id, 'completed')}
                                            className="text-sm text-blue-600 hover:underline"
                                        >
                                            Mark Complete
                                        </button>
                                    )}
                                </td>
                            </tr>
                        ))}
                        {appointments.length === 0 && (
                            <tr>
                                <td colSpan="5" className="px-6 py-4 text-center text-gray-500">
                                    No appointments found.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default DoctorAppointments;
