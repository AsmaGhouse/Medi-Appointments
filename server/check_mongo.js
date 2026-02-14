
const net = require('net');
const client = new net.Socket();
client.connect(27017, '127.0.0.1', function () {
    console.log('MongoDB is running');
    client.destroy();
});
client.on('error', function (err) {
    console.log('MongoDB is NOT running');
    process.exit(1);
});
