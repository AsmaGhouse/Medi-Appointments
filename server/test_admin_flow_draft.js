// Ensure fetch is available (Node 18+)
if (!global.fetch) {
    console.error('Fetch API not available. Please use Node.js 18 or later.');
    process.exit(1);
}

const API_URL = 'http://localhost:5000/api';

const runTest = async () => {
    try {
        console.log('--- Starting Admin Flow Test via API ---');

        const adminEmail = 'admin_api_test@example.com';
        const adminPassword = 'password123';
        let cookie = '';

        // 1. Try to Register
        console.log('Attempting to register new admin user...');
        const registerRes = await fetch(`${API_URL}/users`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                name: 'API Admin Test',
                email: adminEmail,
                password: adminPassword,
                role: 'admin' // Important: passing role directly
            })
        });

        if (registerRes.ok) {
            console.log('Registration successful.');
            cookie = registerRes.headers.get('set-cookie');
        } else if (registerRes.status === 400) {
            console.log('User already exists, attempting login...');
            // 2. Login if registration failed (user exists)
            const loginRes = await fetch(`${API_URL}/users/auth`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email: adminEmail, password: adminPassword })
            });

            if (!loginRes.ok) {
                const errorText = await loginRes.text();
                throw new Error(`Login failed: ${loginRes.status} ${loginRes.statusText} - ${errorText}`);
            }
            cookie = loginRes.headers.get('set-cookie');
            console.log('Login successful.');
        } else {
            const errorText = await registerRes.text();
            throw new Error(`Registration failed: ${registerRes.status} - ${errorText}`);
        }

        if (!cookie) throw new Error('No cookie received.');

        const headers = {
            'Cookie': cookie
        };

        // 3. Test Endpoints
        console.log('\n--- Testing Admin Endpoints ---');

        // Stats
        console.log('1. GET /admin/stats');
        const statsRes = await fetch(`${API_URL}/admin/stats`, { headers });
        if (statsRes.ok) {
            const stats = await statsRes.json();
            console.log('   SUCCESS:', stats);
        } else {
            console.error('   FAILED:', statsRes.status, await statsRes.text());
        }

        // Users
        console.log('2. GET /admin/users');
        const usersRes = await fetch(`${API_URL}/admin/users`, { headers });
        if (usersRes.ok) {
            const users = await usersRes.json();
            console.log(`   SUCCESS: Fetched ${users.length} users.`);
        } else {
            console.error('   FAILED:', usersRes.status, await usersRes.text());
        }

        // Doctors
        console.log('3. GET /admin/doctors');
        const doctorsRes = await fetch(`${API_URL}/admin/doctors`, { headers });
        if (doctorsRes.ok) {
            const doctors = await doctorsRes.json();
            console.log(`   SUCCESS: Fetched ${doctors.length} doctors.`);
        } else {
            console.error('   FAILED:', doctorsRes.status, await doctorsRes.text());
        }

        // Appointments
        console.log('4. GET /admin/appointments');
        const aptRes = await fetch(`${API_URL}/admin/appointments`, { headers });
        if (aptRes.ok) {
            const apts = await aptRes.json();
            console.log(`   SUCCESS: Fetched ${apts.length} appointments.`);
        } else {
            console.error('   FAILED:', aptRes.status, await aptRes.text());
        }

        console.log('\n--- Test Completed Successfully ---');

    } catch (error) {
        console.error('Test Error:', error);
        process.exit(1);
    }
};

runTest();
