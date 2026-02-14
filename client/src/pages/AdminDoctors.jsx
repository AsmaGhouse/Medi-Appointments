import { useEffect, useState } from 'react';
import axios from 'axios';
import { Check, X, ShieldCheck } from 'lucide-react';
import toast from 'react-hot-toast';

const AdminDoctors = () => {
    const [doctors, setDoctors] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchDoctors();
    }, []);

    const fetchDoctors = async () => {
        try {
            const res = await axios.get('http://localhost:5000/api/admin/doctors', {
                withCredentials: true
            });
            setDoctors(res.data);
        } catch (error) {
            console.error('Error fetching doctors:', error);
            toast.error('Failed to load doctors');
        } finally {
            setLoading(false);
        }
    };

    const handleApprove = async (id) => {
        try {
            await axios.put(`http://localhost:5000/api/admin/doctors/${id}/approve`, {}, {
                withCredentials: true
            });
            toast.success('Doctor approved successfully');
            fetchDoctors();
        } catch (error) {
            console.error('Error approving doctor:', error);
            toast.error('Failed to approve doctor');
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
            <h1 className="text-2xl font-bold text-gray-800">Doctor Management</h1>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-gray-50 border-b border-gray-100">
                            <tr>
                                <th className="px-6 py-4 font-medium text-gray-500">Name</th>
                                <th className="px-6 py-4 font-medium text-gray-500">Email</th>
                                <th className="px-6 py-4 font-medium text-gray-500">Specialization</th>
                                <th className="px-6 py-4 font-medium text-gray-500">Experience</th>
                                <th className="px-6 py-4 font-medium text-gray-500">Status</th>
                                <th className="px-6 py-4 font-medium text-gray-500 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {doctors.map((doctor) => (
                                <tr key={doctor._id} className="hover:bg-gray-50 transition-colors">
                                    <td className="px-6 py-4 font-medium text-gray-800">
                                        {doctor.userId ? doctor.userId.name : 'Unknown'}
                                    </td>
                                    <td className="px-6 py-4 text-gray-600">
                                        {doctor.userId ? doctor.userId.email : 'Unknown'}
                                    </td>
                                    <td className="px-6 py-4 text-gray-600">{doctor.specialization}</td>
                                    <td className="px-6 py-4 text-gray-600">{doctor.experience} years</td>
                                    <td className="px-6 py-4">
                                        <span className={`px-3 py-1 rounded-full text-xs font-medium 
                                            ${doctor.status === 'approved' ? 'bg-green-100 text-green-700' :
                                                doctor.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                                                    'bg-red-100 text-red-700'}`}>
                                            {doctor.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        {doctor.status === 'pending' && (
                                            <button
                                                onClick={() => handleApprove(doctor._id)}
                                                className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors mr-2"
                                                title="Approve Doctor"
                                            >
                                                <Check className="w-4 h-4" />
                                            </button>
                                        )}
                                        {doctor.status === 'approved' && (
                                            <div className="inline-flex items-center text-green-600">
                                                <ShieldCheck className="w-4 h-4 mr-1" />
                                                <span className="text-xs">Approved</span>
                                            </div>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                {doctors.length === 0 && (
                    <div className="text-center py-12 text-gray-500">
                        No doctors found
                    </div>
                )}
            </div>
        </div>
    );
};

export default AdminDoctors;
