const User = require('../models/userModel');
const Doctor = require('../models/doctorProfileModel'); // Fixed import
const Appointment = require('../models/appointmentModel');

// @desc    Get dashboard stats
// @route   GET /api/admin/stats
// @access  Private/Admin
const getDashboardStats = async (req, res, next) => {
    try {
        const totalDoctors = await User.countDocuments({ role: 'doctor' });
        const totalPatients = await User.countDocuments({ role: 'patient' });
        const totalAppointments = await Appointment.countDocuments();

        // Calculate total revenue if you have a price field, otherwise just count
        // For now, let's assume a fixed consultation fee or just return 0
        const totalRevenue = 0;

        res.status(200).json({
            totalDoctors,
            totalPatients,
            totalAppointments,
            totalRevenue
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Get all users
// @route   GET /api/admin/users
// @access  Private/Admin
const getAllUsers = async (req, res, next) => {
    try {
        const users = await User.find({}).select('-password');
        res.status(200).json(users);
    } catch (error) {
        next(error);
    }
};

// @desc    Get all doctors
// @route   GET /api/admin/doctors
// @access  Private/Admin
const getAllDoctors = async (req, res, next) => {
    try {
        // 1. Find all users with role 'doctor'
        const doctorUsers = await User.find({ role: 'doctor' }).select('-password');

        // 2. Find profiles for these users
        const doctorIds = doctorUsers.map(d => d._id);
        const profiles = await Doctor.find({ userId: { $in: doctorIds } });

        const profileMap = profiles.reduce((acc, profile) => {
            acc[profile.userId.toString()] = profile;
            return acc;
        }, {});

        const doctorsWithProfiles = doctorUsers.map((user) => {
            const profile = profileMap[user._id.toString()];

            if (profile) {
                return {
                    ...profile.toObject(),
                    userId: user
                };
            } else {
                return {
                    _id: 'no-profile-' + user._id,
                    userId: user,
                    specialization: 'N/A',
                    experience: 0,
                    status: 'pending',
                    isProfileComplete: false
                };
            }
        });

        res.status(200).json(doctorsWithProfiles);
    } catch (error) {
        next(error);
    }
};

// @desc    Approve a doctor
// @route   PUT /api/admin/doctors/:id/approve
// @access  Private/Admin
const approveDoctor = async (req, res, next) => {
    try {
        const doctor = await Doctor.findById(req.params.id);

        if (doctor) {
            doctor.status = 'approved';
            const updatedDoctor = await doctor.save();
            res.status(200).json(updatedDoctor);
        } else {
            res.status(404);
            throw new Error('Doctor not found');
        }
    } catch (error) {
        next(error);
    }
};

// @desc    Delete user
// @route   DELETE /api/admin/users/:id
// @access  Private/Admin
const deleteUser = async (req, res, next) => {
    try {
        const user = await User.findById(req.params.id);

        if (user) {
            await user.deleteOne();
            // Also delete associated doctor profile if exists
            if (user.role === 'doctor') {
                await Doctor.deleteOne({ userId: user._id }); // Use userId
            }
            // Also delete associated patient profile if/when implemented
            // if (user.role === 'patient') { ... }

            res.status(200).json({ message: 'User removed' });
        } else {
            res.status(404);
            throw new Error('User not found');
        }
    } catch (error) {
        next(error);
    }
};

// @desc    Get all appointments
// @route   GET /api/admin/appointments
// @access  Private/Admin
const getAllAppointments = async (req, res, next) => {
    try {
        const appointments = await Appointment.find({})
            .populate('patientId', 'name')
            .populate('doctorId', 'name');
        res.status(200).json(appointments);
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getDashboardStats,
    getAllUsers,
    getAllDoctors,
    approveDoctor,
    deleteUser,
    getAllAppointments
};
