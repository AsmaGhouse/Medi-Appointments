const express = require('express');
const router = express.Router();
const {
    getDoctorStats,
    getDoctorAppointments,
    updateAppointmentStatus,
    getDoctorProfile,
    updateDoctorProfile
} = require('../controllers/doctorController');
const { protect } = require('../middleware/authMiddleware');

// Middleware to ensure user is a doctor
const doctorCheck = (req, res, next) => {
    if (req.user && req.user.role === 'doctor') {
        next();
    } else {
        res.status(401);
        throw new Error('Not authorized as a doctor');
    }
};

router.use(protect);
router.use(doctorCheck);

router.get('/stats', getDoctorStats);
router.get('/appointments', getDoctorAppointments);
router.put('/appointments/:id', updateAppointmentStatus);
router.get('/profile', getDoctorProfile);
router.put('/profile', updateDoctorProfile);

module.exports = router;
