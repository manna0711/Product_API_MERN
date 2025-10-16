
const dotenv=require('dotenv')
dotenv.config()
const nodemailer = require('nodemailer');

let transporter = nodemailer.createTransport({
    host: process.env.EMAIL_HOST || 'smtp.gmail.com',
    port: process.env.EMAIL_PORT || 587,
    secure: false, // true for 465, false for other ports
    auth: {
      user: process.env.EMAIL_USER || 'manna.arijit.1994@gmail.com', // Admin Gmail ID
      pass: process.env.EMAIL_PASS || 'rhvj qgqf gehs krhj', // Admin Gmail Password
    },
    tls: {
      rejectUnauthorized: false
    }
  })
  
  module.exports= transporter
