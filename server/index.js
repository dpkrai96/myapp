const http = require('node:http');
const PORT = 5000;
// const hostname = "http://localhost";
const hostname = "127.0.0.1";

server = http.createServer(function(req, res){
  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/plain');
  res.end('Hello, World!!\n');
});

server.listen(PORT, hostname, () => {
  console.log(`Server running at http://${hostname}:${PORT}/`);
});
