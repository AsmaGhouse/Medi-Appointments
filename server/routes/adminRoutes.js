const express = require('express');
const router = express.Router();
const {
    getDashboardStats,
    getAllUsers,
    getAllDoctors,
    approveDoctor,
    deleteUser,
    getAllAppointments
} = require('../controllers/adminController');
const { protect, admin } = require('../middleware/authMiddleware');

router.use(protect);
router.use(admin);

router.get('/stats', getDashboardStats);
router.get('/users', getAllUsers);
router.get('/doctors', getAllDoctors);
router.put('/doctors/:id/approve', approveDoctor);
router.delete('/users/:id', deleteUser);
router.get('/appointments', getAllAppointments);

module.exports = router;
