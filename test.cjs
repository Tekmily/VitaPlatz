const http = require('http');

http.get('http://localhost:3000/api/users', (res) => {
  res.resume(); // consume response body
  res.on('end', () => {
    http.get('http://localhost:3000/api/last-error', (res2) => {
      let data = '';
      res2.on('data', (chunk) => { data += chunk; });
      res2.on('end', () => { console.log("LAST ERROR:", data); });
    });
  });
}).on('error', (err) => {
  console.log("Error: " + err.message);
});
