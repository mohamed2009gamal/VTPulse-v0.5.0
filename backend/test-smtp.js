const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });
const nodemailer = require('nodemailer');

function getEnv(name) {
  return (process.env[name] || '').trim();
}

function buildTransport() {
  const smtpHost = getEnv('SMTP_HOST');
  const smtpPort = getEnv('SMTP_PORT') ? Number(getEnv('SMTP_PORT')) : undefined;
  const smtpSecure = getEnv('SMTP_SECURE') ? getEnv('SMTP_SECURE').toLowerCase() === 'true' : undefined;
  const smtpService = getEnv('SMTP_SERVICE');
  const user = getEnv('SMTP_USER') || getEnv('EMAIL_USER');
  const pass = getEnv('SMTP_PASS') || getEnv('EMAIL_PASS');

  if (smtpHost) {
    return nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort || 465,
      secure: typeof smtpSecure === 'boolean' ? smtpSecure : true,
      auth: { user, pass }
    });
  }

  if (smtpService) {
    return nodemailer.createTransport({
      service: smtpService,
      auth: { user, pass }
    });
  }

  // Fallback to gmail service
  return nodemailer.createTransport({
    service: 'gmail',
    auth: { user, pass }
  });
}

async function run() {
  const user = getEnv('SMTP_USER') || getEnv('EMAIL_USER');
  const from = getEnv('EMAIL_FROM') || user;
  const to = getEnv('CONTACT_NOTIFY_EMAIL') || user;

  if (!user) {
    console.error('Missing EMAIL_USER/SMTP_USER in environment (.env)');
    process.exit(2);
  }

  const transporter = buildTransport();

  console.log('Verifying transporter...');
  try {
    await transporter.verify();
    console.log('Transporter verified — ready to send.');
  } catch (err) {
    console.error('Failed to verify transporter:', err && err.message ? err.message : err);
    if (err && err.response) console.error('Response:', err.response);
    process.exit(3);
  }

  console.log(`Sending test message from ${from} → ${to}`);
  try {
    const info = await transporter.sendMail({
      from,
      to,
      subject: 'SMTP test from VENOMTECH backend',
      text: 'If you receive this, SMTP credentials are working.'
    });
    console.log('Message sent:', info && info.messageId ? info.messageId : info);
    process.exit(0);
  } catch (err) {
    console.error('Error sending test message:', err && err.message ? err.message : err);
    if (err && err.response) console.error('Response:', err.response);
    if (err && err.code) console.error('Code:', err.code);
    process.exit(4);
  }
}

run();
