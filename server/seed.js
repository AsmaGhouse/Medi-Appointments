const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/userModel');
const Appointment = require('./models/appointmentModel');
const DoctorProfile = require('./models/doctorProfileModel');
const connectDB = require('./config/db');

const path = require('path');
dotenv.config({ path: path.join(__dirname, '.env') });

const seedData = async () => {
    try {
        await connectDB();

        console.log('Cleaning existing data...');
        // Optional: clear existing data? Maybe not, to avoid destroying user data.
        // Let's just create new unique ones if possible, or upsert.

        // 1. Create Doctor
        const doctorEmail = 'doctor@example.com';
        let doctor = await User.findOne({ email: doctorEmail });

        if (!doctor) {
            console.log('Creating doctor...');
            doctor = await User.create({
                name: 'Dr. Gregory House',
                email: doctorEmail,
                password: 'password123', // Will be hashed by pre-save hook
                role: 'doctor',
                isDoctor: true
            });
        } else {
            console.log('Doctor already exists.');
        }

        // 2. Create Patient
        const patientEmail = 'patient@example.com';
        let patient = await User.findOne({ email: patientEmail });

        if (!patient) {
            console.log('Creating patient...');
            patient = await User.create({
                name: 'John Doe',
                email: patientEmail,
                password: 'password123',
                role: 'patient'
            });
        } else {
            console.log('Patient already exists.');
        }

        // 3. Create Doctor Profile
        let profile = await DoctorProfile.findOne({ userId: doctor._id });
        if (!profile) {
            console.log('Creating doctor profile...');
            await DoctorProfile.create({
                userId: doctor._id,
                specialization: 'Diagnostician',
                experience: 15,
                qualifications: 'MD',
                fees: 500,
                hospitalName: 'Princeton-Plainsboro',
                hospitalAddress: 'Princeton, NJ',
                availableHours: '09:00 - 17:00',
                status: 'approved'
            });
        }

        // 4. Create Appointments
        const appointmentCount = await Appointment.countDocuments({ doctorId: doctor._id });
        if (appointmentCount === 0) {
            console.log('Creating appointments...');
            await Appointment.create([
                {
                    patientId: patient._id,
                    doctorId: doctor._id,
                    date: new Date(),
                    time: '10:00 AM',
                    status: 'pending',
                    reason: 'Severe leg pain'
                },
                {
                    patientId: patient._id,
                    doctorId: doctor._id,
                    date: new Date(new Date().setDate(new Date().getDate() + 1)),
                    time: '11:00 AM',
                    status: 'approved',
                    reason: 'Follow-up'
                }
            ]);
        } else {
            console.log('Appointments already exist.');
        }

        console.log('Seeding completed successfully!');
        console.log(`Doctor Login: ${doctorEmail} / password123`);
        process.exit();
    } catch (error) {
        console.error('Error seeding data:', error);
        process.exit(1);
    }
};

seedData();
