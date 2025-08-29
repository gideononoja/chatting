const express = require('express');
const nodemailer = require('nodemailer');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(bodyParser.json());

let verificationCodes = {}; // store email:code temporarily

// Gmail SMTP transporter
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'gideononoja314@gmail.com',       // your Gmail
    pass: 'jrmzjrxemrlufkqx',               // your App Password
  },
});

// Signup endpoint
app.post('/signup', (req, res) => {
  const { email, fullname } = req.body;

  const code = Math.floor(100000 + Math.random() * 900000);
  verificationCodes[email] = code;

  const mailOptions = {
    from: 'gideononoja314@gmail.com',  // use your Gmail here
    to: email,
    subject: 'MyChat Verification Code',
    text: `Hello ${fullname}, your verification code is: ${code}`,
  };

  transporter.sendMail(mailOptions, (err, info) => {
    if(err) return res.status(500).json({ message: 'Error sending email' });
    res.json({ message: 'Verification code sent', email });
  });
});

// Verify endpoint
app.post('/verify', (req, res) => {
  const { email, code } = req.body;
  if(verificationCodes[email] && verificationCodes[email] == code){
    delete verificationCodes[email];
    return res.json({ success: true, message: 'Email verified!' });
  } else {
    return res.status(400).json({ success: false, message: 'Invalid code' });
  }
});

app.listen(3000, () => console.log('Server running on port 3000'));
