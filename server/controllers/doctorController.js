const Appointment = require('../models/appointmentModel');
const DoctorProfile = require('../models/doctorProfileModel');
const User = require('../models/userModel');

// @desc    Get doctor stats
// @route   GET /api/doctor/stats
// @access  Private (Doctor)
const getDoctorStats = async (req, res, next) => {
    try {
        const doctorId = req.user._id;

        const appointments = await Appointment.find({ doctorId });
        const patients = await Appointment.find({ doctorId }).distinct('patientId');

        const totalAppointments = appointments.length;
        const totalPatients = patients.length;
        // Simple calculation for earnings (assuming fixed price or summing from appointments if we had price there)
        // For now, let's just say 0 or mock it, or get from profile fees * completed appointments
        const completedAppointments = appointments.filter(app => app.status === 'completed').length;

        let earnings = 0;
        const profile = await DoctorProfile.findOne({ userId: doctorId });
        if (profile) {
            earnings = completedAppointments * profile.fees;
        }

        res.status(200).json({
            totalAppointments,
            totalPatients,
            earnings
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Get doctor appointments
// @route   GET /api/doctor/appointments
// @access  Private (Doctor)
const getDoctorAppointments = async (req, res, next) => {
    try {
        const doctorId = req.user._id;
        // Populating patient details (name, email) from User model
        const appointments = await Appointment.find({ doctorId })
            .populate('patientId', 'name email')
            .sort({ date: 1, time: 1 });

        res.status(200).json(appointments);
    } catch (error) {
        next(error);
    }
};

// @desc    Update appointment status
// @route   PUT /api/doctor/appointments/:id
// @access  Private (Doctor)
const updateAppointmentStatus = async (req, res, next) => {
    try {
        const { status } = req.body;
        const appointmentId = req.params.id;

        const appointment = await Appointment.findById(appointmentId);

        if (!appointment) {
            res.status(404);
            throw new Error('Appointment not found');
        }

        // Verify that this appointment belongs to the logged-in doctor
        if (appointment.doctorId.toString() !== req.user._id.toString()) {
            res.status(401);
            throw new Error('Not authorized to update this appointment');
        }

        appointment.status = status;
        await appointment.save();

        res.status(200).json(appointment);
    } catch (error) {
        next(error);
    }
};

// @desc    Get doctor profile
// @route   GET /api/doctor/profile
// @access  Private (Doctor)
const getDoctorProfile = async (req, res, next) => {
    try {
        const doctorId = req.user._id;
        const profile = await DoctorProfile.findOne({ userId: doctorId });

        if (profile) {
            res.status(200).json(profile);
        } else {
            // Return empty object or specific status if profile not created yet
            // Frontend should handle "no profile" state by showing create form
            res.status(200).json({});
        }
    } catch (error) {
        next(error);
    }
};

// @desc    Update doctor profile
// @route   PUT /api/doctor/profile
// @access  Private (Doctor)
const updateDoctorProfile = async (req, res, next) => {
    try {
        const doctorId = req.user._id;
        const {
            specialization,
            experience,
            qualifications,
            fees,
            hospitalName,
            hospitalAddress,
            availableHours
        } = req.body;

        let profile = await DoctorProfile.findOne({ userId: doctorId });

        if (profile) {
            // Update existing
            profile.specialization = specialization !== undefined ? specialization : profile.specialization;
            profile.experience = experience !== undefined ? experience : profile.experience;
            profile.qualifications = qualifications !== undefined ? qualifications : profile.qualifications;
            profile.fees = fees !== undefined ? fees : profile.fees;
            profile.hospitalName = hospitalName !== undefined ? hospitalName : profile.hospitalName;
            profile.hospitalAddress = hospitalAddress !== undefined ? hospitalAddress : profile.hospitalAddress;
            profile.availableHours = availableHours !== undefined ? availableHours : profile.availableHours;

            const updatedProfile = await profile.save();
            res.status(200).json(updatedProfile);
        } else {
            // Create new
            const newProfile = await DoctorProfile.create({
                userId: doctorId,
                specialization,
                experience,
                qualifications,
                fees,
                hospitalName,
                hospitalAddress,
                availableHours
            });
            res.status(201).json(newProfile);
        }
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getDoctorStats,
    getDoctorAppointments,
    updateAppointmentStatus,
    getDoctorProfile,
    updateDoctorProfile
};
