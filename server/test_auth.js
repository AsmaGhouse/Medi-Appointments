
const http = require('http');

const email = `test${Math.floor(Math.random() * 10000)}@example.com`;
const password = 'password123';
const data = JSON.stringify({ name: 'Test User', email, password });

function request(options, body) {
    return new Promise((resolve, reject) => {
        const req = http.request(options, (res) => {
            let data = '';
            res.on('data', (chunk) => data += chunk);
            res.on('end', () => resolve({ statusCode: res.statusCode, headers: res.headers, body: data }));
        });
        req.on('error', reject);
        if (body) req.write(body);
        req.end();
    });
}

(async () => {
    try {
        console.log('Registering User...');
        const regRes = await request({
            hostname: '127.0.0.1',
            port: 5000,
            path: '/api/users',
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Content-Length': data.length
            }
        }, data);

        if (regRes.statusCode !== 201) throw new Error(`Registration failed: ${regRes.statusCode} ${regRes.body}`);
        const user = JSON.parse(regRes.body);
        console.log('Registration Success:', user._id);

        const cookies = regRes.headers['set-cookie'];
        if (!cookies) throw new Error('No cookies received');

        console.log('Accessing Profile...');
        const profileRes = await request({
            hostname: '127.0.0.1',
            port: 5000,
            path: '/api/users/profile',
            method: 'GET',
            headers: { 'Cookie': cookies }
        });

        if (profileRes.statusCode !== 200) throw new Error(`Profile access failed: ${profileRes.statusCode} ${profileRes.body}`);
        const profile = JSON.parse(profileRes.body);
        console.log('Profile Access Success:', profile.email);

        if (profile.email !== email) throw new Error('Profile email mismatch');

        console.log('Logging out...');
        const logoutRes = await request({
            hostname: '127.0.0.1',
            port: 5000,
            path: '/api/users/logout',
            method: 'POST',
            headers: { 'Cookie': cookies }
        });

        if (logoutRes.statusCode !== 200) throw new Error(`Logout failed: ${logoutRes.statusCode}`);
        console.log('Logout Success');

    } catch (err) {
        console.error('Test Failed:', err.message);
        process.exit(1);
    }
})();
