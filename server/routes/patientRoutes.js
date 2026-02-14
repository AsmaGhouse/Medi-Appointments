const express = require('express');
const router = express.Router();
const {
    getPatientAppointments,
    bookAppointment,
    getPatientProfile,
    updatePatientProfile,
    getDoctorsList
} = require('../controllers/patientController');
const { protect } = require('../middleware/authMiddleware');

// Middleware to ensure user is a patient
const patientCheck = (req, res, next) => {
    if (req.user && req.user.role === 'patient') {
        next();
    } else {
        res.status(401);
        throw new Error('Not authorized as a patient');
    }
};

router.use(protect);
router.use(patientCheck);

router.get('/appointments', getPatientAppointments);
router.post('/appointments', bookAppointment);
router.get('/profile', getPatientProfile);
router.put('/profile', updatePatientProfile);
router.get('/doctors', getDoctorsList);

module.exports = router;
