const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');

// Load env vars
dotenv.config({ path: path.join(__dirname, '.env') });

const API_URL = 'http://localhost:5000/api';

// Helper for colored logs
const colors = {
    reset: "\x1b[0m",
    green: "\x1b[32m",
    red: "\x1b[31m",
    yellow: "\x1b[33m",
    blue: "\x1b[34m"
};

const log = (msg, color = colors.reset) => console.log(`${color}${msg}${colors.reset}`);

const runTest = async () => {
    try {
        log('--- Starting Doctor & Patient Flow Test ---', colors.blue);

        // 1. Login as Doctor
        log('\n1. Logging in as Doctor...', colors.yellow);
        const doctorLoginRes = await fetch(`${API_URL}/users/auth`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: 'doctor@example.com', password: 'password123' })
        });

        if (!doctorLoginRes.ok) throw new Error(`Doctor login failed: ${doctorLoginRes.status}`);
        const doctorData = await doctorLoginRes.json();
        const doctorCookie = doctorLoginRes.headers.get('set-cookie');
        log(`✓ Doctor logged in: ${doctorData.name}`, colors.green);

        // 2. Login as Patient
        log('\n2. Logging in as Patient...', colors.yellow);
        const patientLoginRes = await fetch(`${API_URL}/users/auth`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: 'patient@example.com', password: 'password123' })
        });

        if (!patientLoginRes.ok) throw new Error(`Patient login failed: ${patientLoginRes.status}`);
        const patientData = await patientLoginRes.json();
        const patientCookie = patientLoginRes.headers.get('set-cookie');
        log(`✓ Patient logged in: ${patientData.name}`, colors.green);

        // 3. Patient: Get Doctors List (Check specialization)
        log('\n3. Patient: Fetching Doctors List...', colors.yellow);
        const doctorsListRes = await fetch(`${API_URL}/patient/doctors`, {
            headers: { 'Cookie': patientCookie }
        });
        if (!doctorsListRes.ok) throw new Error(`Fetch doctors failed: ${doctorsListRes.status}`);
        const doctorsList = await doctorsListRes.json();
        const targetDoctor = doctorsList.find(d => d.email === 'doctor@example.com');

        if (!targetDoctor) throw new Error('Test doctor not found in list');
        if (!targetDoctor.specialization) log('⚠ Warning: Doctor specialization missing', colors.red);
        else log(`✓ Doctor found with specialization: ${targetDoctor.specialization}`, colors.green);

        // 4. Patient: Book Appointment
        log('\n4. Patient: Booking Appointment...', colors.yellow);
        const appointmentData = {
            doctorId: targetDoctor._id,
            date: new Date().toISOString().split('T')[0], // Today
            time: '14:30',
            reason: 'Test Appointment from Script'
        };
        const bookRes = await fetch(`${API_URL}/patient/appointments`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Cookie': patientCookie
            },
            body: JSON.stringify(appointmentData)
        });
        if (!bookRes.ok) {
            const err = await bookRes.json();
            throw new Error(`Booking failed: ${err.message}`);
        }
        const newAppointment = await bookRes.json();
        log(`✓ Appointment booked! ID: ${newAppointment._id}`, colors.green);

        // 5. Doctor: Approve Appointment
        log('\n5. Doctor: Approving Appointment...', colors.yellow);
        const approveRes = await fetch(`${API_URL}/doctor/appointments/${newAppointment._id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Cookie': doctorCookie
            },
            body: JSON.stringify({ status: 'approved' })
        });
        if (!approveRes.ok) throw new Error(`Approval failed: ${approveRes.status}`);
        const approvedAppointment = await approveRes.json();

        if (approvedAppointment.status === 'approved') {
            log(`✓ Appointment approved successfully`, colors.green);
        } else {
            throw new Error(`Status update failed. Got: ${approvedAppointment.status}`);
        }

        // 6. Verification: Check Stats or List
        log('\n6. Doctor: Checking Stats...', colors.yellow);
        const statsRes = await fetch(`${API_URL}/doctor/stats`, {
            headers: { 'Cookie': doctorCookie }
        });
        const stats = await statsRes.json();
        log(`✓ Stats retrieved: ${JSON.stringify(stats)}`, colors.green);

        log('\n--- Test Completed Successfully ---', colors.blue);

    } catch (error) {
        log(`\n❌ ERROR: ${error.message}`, colors.red);
        if (error.stack) console.error(error.stack);
        process.exit(1);
    }
};

runTest();
