const axios = require("axios");
const sgMail = require('@sendgrid/mail'); // optional
// const twilio = require('twilio'); // optional

const SEND_NOTIFICATIONS = process.env.SEND_NOTIFICATIONS === "true";

if (process.env.SENDGRID_API_KEY) {
  sgMail.setApiKey(process.env.SENDGRID_API_KEY);
}

// exports.notifyUser(user, subject, message, channels = ['email'])
async function notifyUser(user, subject, message, channels = ['email']) {
  if (!SEND_NOTIFICATIONS) {
    console.log("[notifyUser][mock] to:", user?.email || user, subject, message);
    return;
  }

  if (channels.includes('email') && user?.email && process.env.SENDGRID_API_KEY) {
    const msg = {
      to: user.email,
      from: process.env.NOTIFY_FROM_EMAIL || 'no-reply@simtodec.app',
      subject,
      text: message
    };
    await sgMail.send(msg);
  }

  // SMS via Twilio (optional)
  // if (channels.includes('sms') && user?.phone && process.env.TWILIO_ACCOUNT_SID) { ... }
}
module.exports = { notifyUser };
