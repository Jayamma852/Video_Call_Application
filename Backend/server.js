const express = require('express');
const cors = require('cors');
const nodemailer = require('nodemailer');
const bodyParser = require('body-parser');

const app = express();
app.use(cors());
app.use(bodyParser.json());

const otpStore = {}; // Store OTPs temporarily

// Configure email transporter (Gmail SMTP)
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'youremail@gmail.com',
    pass: 'your_gmail_app_password'
  }
});

// Generate random 6-digit OTP
function generateOTP() {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

// Send OTP route
app.post('/send-otp', async (req, res) => {
  const { email } = req.body;
  const otp = generateOTP();
  const expiry = Date.now() + 5 * 60 * 1000; // 5 mins

  otpStore[email] = { otp, expiry };

  try {
    await transporter.sendMail({
      from: '"OTP Auth" <youremail@gmail.com>',
      to: email,
      subject: 'Your OTP Code',
      text: `Your OTP is: ${otp}`
    });

    res.json({ message: 'OTP sent' });
  } catch (err) {
    res.status(500).json({ message: 'Failed to send email' });
  }
});

// Verify OTP route
app.post('/verify-otp', (req, res) => {
  const { email, otp } = req.body;
  const record = otpStore[email];

  if (!record) return res.status(400).json({ message: 'No OTP sent to this email' });

  if (Date.now() > record.expiry) return res.status(400).json({ message: 'OTP expired' });

  if (record.otp !== otp) return res.status(400).json({ message: 'Invalid OTP' });

  delete otpStore[email]; // remove after success
  res.json({ message: 'OTP verified. Login success!' });
});

app.listen(5000, () => {
  console.log('Server running on http://localhost:5000');
});
