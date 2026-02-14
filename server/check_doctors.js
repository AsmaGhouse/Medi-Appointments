const mongoose = require('mongoose');
const User = require('./models/userModel');
const dotenv = require('dotenv');

dotenv.config();

const checkDoctors = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB Connected');

        const doctors = await User.find({ role: 'doctor' });
        console.log(`Found ${doctors.length} doctors:`);
        doctors.forEach(doc => console.log(`- ${doc.name} (${doc.email})`));

        process.exit();
    } catch (error) {
        console.error(`Error: ${error.message}`);
        process.exit(1);
    }
};

checkDoctors();
