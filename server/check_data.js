const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/userModel');
const DoctorProfile = require('./models/doctorProfileModel');
const Appointment = require('./models/appointmentModel');
const connectDB = require('./config/db');

const path = require('path');
dotenv.config({ path: path.join(__dirname, '.env') });

const checkData = async () => {
    try {
        await connectDB();

        const userCount = await User.countDocuments();
        const doctorUserCount = await User.countDocuments({ role: 'doctor' });
        const doctorProfileCount = await DoctorProfile.countDocuments();
        const appointmentCount = await Appointment.countDocuments();

        console.log('--- Database Counts ---');
        console.log(`Total Users: ${userCount}`);
        console.log(`Doctor Users (role='doctor'): ${doctorUserCount}`);
        console.log(`Doctor Profiles: ${doctorProfileCount}`);
        console.log(`Appointments: ${appointmentCount}`);
        console.log('-----------------------');

        if (doctorProfileCount === 0) {
            console.log('WARNING: No Doctor Profiles found. Admin > Doctors table will be empty.');
        }

    } catch (error) {
        console.error('Error checking data:', error);
    } finally {
        await mongoose.connection.close();
        process.exit();
    }
};

checkData();
