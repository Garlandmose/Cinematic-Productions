// server/utils/sendEmail.js
const nodemailer = require('nodemailer');
require('dotenv').config();
const fs = require('fs');

const sendEmail = async (data) => {
  try {
    // ✅ Validate file exists
    if (!fs.existsSync(data.resumePath)) {
      throw new Error(`Resume file not found: ${data.resumePath}`);
    }

    const transporter = nodemailer.createTransport({
      service: 'Gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      }
    });

    const mailOptions = {
      from: `"Cinematic Careers" <${process.env.EMAIL_USER}>`,
      to: process.env.RECEIVER_EMAIL,
      subject: `[Job App] ${data.role} - ${data.name}`,
      html: `
        <h2>New Job Application</h2>
        <p><strong>Name:</strong> ${data.name}</p>
        <p><strong>Email:</strong> ${data.email}</p>
        <p><strong>Phone:</strong> ${data.phone}</p>
        <p><strong>Address:</strong> ${data.address}</p>
        <p><strong>Date of Birth:</strong> ${data.dob}</p>
        
        <h3>Emergency Contact</h3>
        <p><strong>Name:</strong> ${data.emergencyName}</p>
        <p><strong>Phone:</strong> ${data.emergencyPhone}</p>
        
        <p><strong>Applying For:</strong> ${data.role}</p>
        <p><strong>Experience:</strong> ${data.experience}</p>
        <p><strong>Availability:</strong> ${data.availability}</p>
      `,
      attachments: [
        {
          filename: data.resumeName,
          path: data.resumePath
        }
      ]
    };

    await transporter.sendMail(mailOptions);
    console.log(`📧 Email sent to ${process.env.RECEIVER_EMAIL}`);
  } catch (err) {
    console.error('📧 EMAIL FAILED:', err.message || err);
    throw err;
  }
};

module.exports = sendEmail;