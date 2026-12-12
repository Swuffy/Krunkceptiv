const http = require('http');
const build = require('./build');
const fs = require('fs');

const server = http.createServer(async (req, res) => {
    console.log('Rebuilding...');
    await build();
    console.log('Rebuild complete');
    res.writeHead(200, {
        'Access-Control-Allow-Origin': '*',
        'Content-Type': 'text/javascript'
    });
    res.end(fs.readFileSync('./bundle.user.js'));
});

server.listen(31337, () => console.log('Server running on port 31337'));