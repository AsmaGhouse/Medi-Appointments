// Use native fetch if available
const _fetch = global.fetch;

if (!_fetch) {
    console.error("Fetch not available");
    process.exit(1);
}

const run = async () => {
    try {
        console.log('Sending request with Capitalized Role...');
        const res = await _fetch('http://localhost:5000/api/users', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                name: 'Test Setup',
                email: `test_${Date.now()}@example.com`,
                password: 'password123',
                role: 'Admin' // Capital A
            })
        });

        console.log(`Status: ${res.status}`);
        const data = await res.json();
        console.log('Body:', data);

    } catch (e) {
        console.error(e);
    }
};

run();
