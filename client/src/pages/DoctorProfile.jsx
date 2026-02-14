import { useEffect, useState } from 'react';
import { axiosInstance } from '../lib/axios';
import { toast } from 'react-hot-toast';
import { Save } from 'lucide-react';

const DoctorProfile = () => {
    const [profile, setProfile] = useState({
        specialization: '',
        experience: '',
        qualifications: '',
        fees: '',
        hospitalName: '',
        hospitalAddress: '',
        availableHours: ''
    });
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const res = await axiosInstance.get('/doctor/profile');
                if (res.data && Object.keys(res.data).length > 0) {
                    setProfile(res.data);
                }
            } catch (error) {
                console.error("Error fetching profile", error);
                // Don't show error if it's just 404/empty profile, user might be new
            } finally {
                setLoading(false);
            }
        };
        fetchProfile();
    }, []);

    const handleChange = (e) => {
        setProfile({ ...profile, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);
        try {
            await axiosInstance.put('/doctor/profile', profile);
            toast.success("Profile updated successfully");
        } catch (error) {
            toast.error("Failed to update profile");
            console.error(error);
        } finally {
            setSaving(false);
        }
    };

    if (loading) return <div>Loading...</div>;

    return (
        <div className="max-w-3xl mx-auto space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold text-gray-800">Doctor Profile</h1>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Specialization</label>
                            <input
                                type="text"
                                name="specialization"
                                value={profile.specialization}
                                onChange={handleChange}
                                className="w-full rounded-lg border-gray-300 shadow-sm focus:border-primary-500 focus:ring-0 focus:outline-none"
                                placeholder="e.g. Cardiologist"
                                required
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Years of Experience</label>
                            <input
                                type="number"
                                name="experience"
                                value={profile.experience}
                                onChange={handleChange}
                                className="w-full rounded-lg border-gray-300 shadow-sm focus:border-primary-500 focus:ring-0 focus:outline-none"
                                placeholder="e.g. 10"
                                required
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Qualifications</label>
                            <input
                                type="text"
                                name="qualifications"
                                value={profile.qualifications}
                                onChange={handleChange}
                                className="w-full rounded-lg border-gray-300 shadow-sm focus:border-primary-500 focus:ring-0 focus:outline-none"
                                placeholder="e.g. MBBS, MD"
                                required
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Consultation Fee ($)</label>
                            <input
                                type="number"
                                name="fees"
                                value={profile.fees}
                                onChange={handleChange}
                                className="w-full rounded-lg border-gray-300 shadow-sm focus:border-primary-500 focus:ring-0 focus:outline-none"
                                placeholder="e.g. 150"
                                required
                            />
                        </div>

                        <div className="md:col-span-2">
                            <label className="block text-sm font-medium text-gray-700 mb-1">Hospital/Clinic Name</label>
                            <input
                                type="text"
                                name="hospitalName"
                                value={profile.hospitalName}
                                onChange={handleChange}
                                className="w-full rounded-lg border-gray-300 shadow-sm focus:border-primary-500 focus:ring-0 focus:outline-none"
                                placeholder="e.g. City General Hospital"
                                required
                            />
                        </div>

                        <div className="md:col-span-2">
                            <label className="block text-sm font-medium text-gray-700 mb-1">Hospital Address</label>
                            <textarea
                                name="hospitalAddress"
                                value={profile.hospitalAddress}
                                onChange={handleChange}
                                rows="3"
                                className="w-full rounded-lg border-gray-300 shadow-sm focus:border-primary-500 focus:ring-0 focus:outline-none"
                                placeholder="Full address"
                                required
                            ></textarea>
                        </div>

                        <div className="md:col-span-2">
                            <label className="block text-sm font-medium text-gray-700 mb-1">Available Hours</label>
                            <input
                                type="text"
                                name="availableHours"
                                value={profile.availableHours}
                                onChange={handleChange}
                                className="w-full rounded-lg border-gray-300 shadow-sm focus:border-primary-500 focus:ring-0 focus:outline-none"
                                placeholder="e.g. Mon-Fri 09:00 - 17:00"
                                required
                            />
                        </div>
                    </div>

                    <div className="flex justify-end pt-4">
                        <button
                            type="submit"
                            disabled={saving}
                            className="flex items-center px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:opacity-50"
                        >
                            <Save className="w-4 h-4 mr-2" />
                            {saving ? 'Saving...' : 'Save Profile'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default DoctorProfile;
