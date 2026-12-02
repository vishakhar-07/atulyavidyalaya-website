
const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

const sendEnquiryEmail = async (enquiry) => {
  return transporter.sendMail({
    from: process.env.EMAIL_USER,
    to: process.env.RECEIVER_EMAIL,
    replyTo: enquiry.email,
    subject: "New School Website Enquiry",
    text: `
New enquiry received!

Name: ${enquiry.name}
Email: ${enquiry.email}
Phone: ${enquiry.phone}

Message:
${enquiry.message}
    `,
  });
};

module.exports = sendEnquiryEmail;
