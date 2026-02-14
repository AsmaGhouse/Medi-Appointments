import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { axiosInstance } from '../lib/axios';
import toast from 'react-hot-toast';

const BookAppointment = () => {
    const navigate = useNavigate();
    const [doctors, setDoctors] = useState([]);
    const [formData, setFormData] = useState({
        doctorId: '',
        date: '',
        time: '',
        reason: ''
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDoctors = async () => {
            try {
                const res = await axiosInstance.get('/patient/doctors');
                setDoctors(res.data);
            } catch (error) {
                console.error("Error fetching doctors:", error);
                toast.error("Failed to load doctors");
            } finally {
                setLoading(false);
            }
        };

        fetchDoctors();
    }, []);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axiosInstance.post('/patient/appointments', formData);
            toast.success("Appointment booked successfully!");
            navigate('/patient/appointments');
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to book appointment");
        }
    };

    if (loading) {
        return <div className="p-6">Loading...</div>;
    }

    return (
        <div className="max-w-2xl mx-auto bg-white p-8 rounded-xl shadow-sm border border-gray-100">
            <h1 className="text-2xl font-bold text-gray-900 mb-6">Book an Appointment</h1>

            <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Select Doctor</label>
                    <select
                        name="doctorId"
                        value={formData.doctorId}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                    >
                        <option value="">-- Select a Doctor --</option>
                        {doctors.map((doctor) => (
                            <option key={doctor._id} value={doctor._id}>
                                {doctor.name} {doctor.specialization ? `(${doctor.specialization})` : ''}
                            </option>
                        ))}
                    </select>
                </div>

                {
                    formData.doctorId && (
                        <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
                            {doctors.find(d => d._id === formData.doctorId) && (
                                <div className="flex justify-between items-center">
                                    <div>
                                        <p className="font-semibold text-blue-900">
                                            Dr. {doctors.find(d => d._id === formData.doctorId).name}
                                        </p>
                                        <p className="text-sm text-blue-700">
                                            {doctors.find(d => d._id === formData.doctorId).specialization || 'General Specialist'}
                                        </p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-sm text-blue-600">Consultation Fee</p>
                                        <p className="text-xl font-bold text-blue-800">
                                            ${doctors.find(d => d._id === formData.doctorId).fees || 0}
                                        </p>
                                    </div>
                                </div>
                            )}
                        </div>
                    )
                }

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
                        <input
                            type="date"
                            name="date"
                            value={formData.date}
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Time</label>
                        <input
                            type="time"
                            name="time"
                            value={formData.time}
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                        />
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Reason for Visit</label>
                    <textarea
                        name="reason"
                        value={formData.reason}
                        onChange={handleChange}
                        required
                        rows="3"
                        className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                        placeholder="Briefly describe your symptoms or reason for visit..."
                    ></textarea>
                </div>

                <div className="flex justify-end">
                    <button
                        type="submit"
                        className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
                    >
                        Book Appointment
                    </button>
                </div>
            </form >
        </div >
    );
};

export default BookAppointment;
