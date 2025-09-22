const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static(__dirname)); // Serve index.html and other static files

// Route to handle review submission
app.post('/submit-review', (req, res) => {
  const { title, review, rating } = req.body;
  console.log('📥 New Review Received:');
  console.log(`Title: ${title}`);
  console.log(`Review: ${review}`);
  console.log(`Rating: ${rating} Stars`);
  res.json({ message: '✅ Review submitted successfully!' });
});

// Route to handle contact (if needed)
app.post('/contact', (req, res) => {
  const { name, email, message } = req.body;
  console.log('📨 New Contact Message:');
  console.log(`Name: ${name}`);
  console.log(`Email: ${email}`);
  console.log(`Message: ${message}`);
  res.json({ message: '✅ Contact info received!' });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});


