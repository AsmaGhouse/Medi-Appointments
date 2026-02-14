const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');
const User = require('./models/userModel');
const DoctorProfile = require('./models/doctorProfileModel');
const connectDB = require('./config/db');

dotenv.config({ path: path.join(__dirname, '.env') });

const checkProfile = async () => {
    try {
        await connectDB();

        console.log('Checking Doctor Profile...');
        const doctor = await User.findOne({ email: 'doctor@example.com' });
        if (!doctor) {
            console.log('Doctor User NOT found!');
            process.exit(1);
        }
        console.log(`Doctor User Found: ${doctor._id}`);

        const profile = await DoctorProfile.findOne({ userId: doctor._id });
        if (!profile) {
            console.log('Doctor Profile NOT found!');
        } else {
            console.log('Doctor Profile Found:');
            console.log(JSON.stringify(profile, null, 2));
        }

        process.exit();
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
};

checkProfile();
