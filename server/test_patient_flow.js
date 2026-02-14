const mongoose = require('mongoose');
const User = require('./models/userModel');
const dotenv = require('dotenv');

dotenv.config();

const testFlow = async () => {
    try {
        // 1. Connect to DB to ensure we have a patient or create one
        await mongoose.connect(process.env.MONGO_URI);
        let patient = await User.findOne({ email: 'testpatient@example.com' });

        if (!patient) {
            console.log('Creating test patient...');
            patient = await User.create({
                name: 'Test Patient',
                email: 'testpatient@example.com',
                password: 'password123',
                role: 'patient'
            });
        } else {
            console.log('Test patient exists.');
        }

        // 2. Login to get token
        console.log('Attempting login...');
        const loginRes = await fetch('http://localhost:5000/api/users/auth', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                email: 'testpatient@example.com',
                password: 'password123'
            })
        });

        if (!loginRes.ok) {
            throw new Error(`Login failed with status ${loginRes.status}`);
        }

        const cookie = loginRes.headers.get('set-cookie');

        if (!cookie) {
            console.warn('Login successful but NO cookie received.');
        } else {
            console.log('Login successful. Cookie received:', cookie);
        }

        // 3. Access protected route
        console.log('Fetching doctors list...');
        const doctorsRes = await fetch('http://localhost:5000/api/patient/doctors', {
            headers: {
                'Cookie': cookie
            }
        });

        if (!doctorsRes.ok) {
            const errorText = await doctorsRes.text();
            throw new Error(`Failed to fetch doctors with status ${doctorsRes.status}: ${errorText}`);
        }

        const doctors = await doctorsRes.json();
        console.log('Doctors fetched successfully:', doctors.length);
        console.log(doctors);

    } catch (error) {
        console.error('Test failed:', error.message);
    } finally {
        await mongoose.disconnect();
    }
};

testFlow();
