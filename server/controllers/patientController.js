const Appointment = require('../models/appointmentModel');
const User = require('../models/userModel');
const DoctorProfile = require('../models/doctorProfileModel');

// @desc    Get patient appointments
// @route   GET /api/patient/appointments
// @access  Private/Patient
const getPatientAppointments = async (req, res, next) => {
    try {
        const appointments = await Appointment.find({ patientId: req.user._id })
            .populate('doctorId', 'name specialization')
            .sort({ date: 1, time: 1 });
        res.json(appointments);
    } catch (error) {
        next(error);
    }
};

// @desc    Book a new appointment
// @route   POST /api/patient/appointments
// @access  Private/Patient
const bookAppointment = async (req, res, next) => {
    try {
        const { doctorId, date, time, reason } = req.body;

        const doctor = await User.findById(doctorId);
        if (!doctor || doctor.role !== 'doctor') {
            res.status(404);
            throw new Error('Doctor not found');
        }

        const appointment = await Appointment.create({
            patientId: req.user._id,
            doctorId,
            date,
            time,
            reason,
            status: 'pending'
        });

        if (appointment) {
            res.status(201).json(appointment);
        } else {
            res.status(400);
            throw new Error('Invalid appointment data');
        }
    } catch (error) {
        next(error);
    }
};

// @desc    Get patient profile
// @route   GET /api/patient/profile
// @access  Private/Patient
const getPatientProfile = async (req, res, next) => {
    try {
        const user = await User.findById(req.user._id);

        if (user) {
            res.json({
                _id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                // Add other fields if necessary
            });
        } else {
            res.status(404);
            throw new Error('User not found');
        }
    } catch (error) {
        next(error);
    }
};

// @desc    Update patient profile
// @route   PUT /api/patient/profile
// @access  Private/Patient
const updatePatientProfile = async (req, res, next) => {
    try {
        const user = await User.findById(req.user._id);

        if (user) {
            user.name = req.body.name || user.name;
            user.email = req.body.email || user.email;
            if (req.body.password) {
                user.password = req.body.password;
            }

            const updatedUser = await user.save();

            res.json({
                _id: updatedUser._id,
                name: updatedUser.name,
                email: updatedUser.email,
                role: updatedUser.role,
            });
        } else {
            res.status(404);
            throw new Error('User not found');
        }
    } catch (error) {
        next(error);
    }
};

// @desc    Get all doctors
// @route   GET /api/patient/doctors
// @access  Private/Patient
const getDoctorsList = async (req, res, next) => {
    try {
        const doctors = await User.find({ role: 'doctor' }).select('-password');

        const doctorIds = doctors.map(d => d._id);
        const profiles = await DoctorProfile.find({ userId: { $in: doctorIds } });

        const profileMap = profiles.reduce((acc, profile) => {
            acc[profile.userId.toString()] = profile;
            return acc;
        }, {});

        const doctorsWithProfile = doctors.map((doc) => {
            const profile = profileMap[doc._id.toString()];
            return {
                ...doc.toObject(),
                specialization: profile ? profile.specialization : (doc.specialization || 'General'),
                fees: profile ? profile.fees : 0,
                experience: profile ? profile.experience : 0
            };
        });

        res.json(doctorsWithProfile);
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getPatientAppointments,
    bookAppointment,
    getPatientProfile,
    updatePatientProfile,
    getDoctorsList
};
