import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: Number(process.env.EMAIL_PORT),
  secure: process.env.EMAIL_SECURE === "true",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

export async function sendBookingNotification(data: {
  fullName: string;
  phone: string;
  email: string;
  roomType: string;
  moveInDate: string;
}) {
  await transporter.sendMail({
    from: process.env.EMAIL_FROM,
    to: process.env.EMAIL_TO,
    subject: `New Booking Request — ${data.fullName}`,
    html: `
      <h2>New Booking Request</h2>
      <p><strong>Name:</strong> ${data.fullName}</p>
      <p><strong>Phone:</strong> ${data.phone}</p>
      <p><strong>Email:</strong> ${data.email}</p>
      <p><strong>Room Type:</strong> ${data.roomType}</p>
      <p><strong>Move-in Date:</strong> ${data.moveInDate}</p>
    `,
  });

  await transporter.sendMail({
    from: process.env.EMAIL_FROM,
    to: data.email,
    subject: "Booking Request Received — Premium Tower Palace",
    html: `
      <h2>Hi ${data.fullName},</h2>
      <p>Thank you for your booking request at Premium Tower Palace.</p>
      <p>We have received your request for a <strong>${data.roomType}</strong> with a move-in date of <strong>${data.moveInDate}</strong>.</p>
      <p>Our team will contact you within 24 hours to confirm your room.</p>
      <br/>
      <p>Comfort · Class · Convenience</p>
      <p><strong>Premium Tower Palace</strong></p>
    `,
  });
}
