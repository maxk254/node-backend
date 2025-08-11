const nodemailer = require("nodemailer");

// Create a transporter object using your email service and authentication
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "your_email@gmail.com", // Your email address
    pass: "your_app_password", // Your generated app password
  },
});

// Email content
const mailOptions = {
  from: "your_email@gmail.com",
  to: "your_email@gmail.com", // Send the email to yourself
  subject: "Hello from Node.js!",
  text: "This is a test email sent from a Node.js application.",
};

// Send the email
transporter.sendMail(mailOptions, (error, info) => {
  if (error) {
    console.error("Error sending email:", error);
  } else {
    console.log("Email sent:", info.response);
  }
});
