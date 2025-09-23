import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      name,
      email,
      phone,
      consultationType,
      condition,
      preferredTime,
      amount,
    } = body;

    // Create transporter (using Gmail as example - replace with your email service)
    const transporter = nodemailer.createTransporter({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER || "your-email@gmail.com",
        pass: process.env.EMAIL_PASS || "your-app-password",
      },
    });

    // Email to doctor
    const doctorEmailHtml = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #0ea5e9;">New Consultation Booking - Flexcare Physio Service</h2>
        
        <div style="background-color: #f8fafc; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <h3 style="color: #1e293b; margin-top: 0;">Patient Details</h3>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Phone:</strong> ${phone}</p>
          <p><strong>Consultation Type:</strong> ${consultationType}</p>
          <p><strong>Amount Paid:</strong> ₹${amount}</p>
          ${
            preferredTime
              ? `<p><strong>Preferred Time:</strong> ${preferredTime}</p>`
              : ""
          }
        </div>
        
        ${
          condition
            ? `
        <div style="background-color: #f1f5f9; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <h3 style="color: #1e293b; margin-top: 0;">Condition Description</h3>
          <p style="white-space: pre-wrap;">${condition}</p>
        </div>
        `
            : ""
        }
        
        <div style="background-color: #e0f2fe; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <h3 style="color: #1e293b; margin-top: 0;">Next Steps</h3>
          <p>Please contact the patient to confirm the appointment details and schedule the consultation.</p>
        </div>
        
        <p style="color: #64748b; font-size: 14px; margin-top: 30px;">
          This booking was made through the Flexcare Physio Service website.
        </p>
      </div>
    `;

    // Email to patient
    const patientEmailHtml = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #0ea5e9;">Consultation Booking Confirmed - Flexcare Physio Service</h2>
        
        <p>Dear ${name},</p>
        
        <p>Thank you for booking a consultation with Dr. Manjit Kumar. Your payment has been processed successfully.</p>
        
        <div style="background-color: #f8fafc; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <h3 style="color: #1e293b; margin-top: 0;">Booking Details</h3>
          <p><strong>Consultation Type:</strong> ${consultationType}</p>
          <p><strong>Amount Paid:</strong> ₹${amount}</p>
          ${
            preferredTime
              ? `<p><strong>Preferred Time:</strong> ${preferredTime}</p>`
              : ""
          }
        </div>
        
        <div style="background-color: #e0f2fe; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <h3 style="color: #1e293b; margin-top: 0;">What's Next?</h3>
          <p>Dr. Manjit Kumar will contact you within 24 hours to confirm the appointment details and schedule your consultation.</p>
        </div>
        
        <div style="background-color: #f1f5f9; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <h3 style="color: #1e293b; margin-top: 0;">Contact Information</h3>
          <p><strong>Phone:</strong> +91-9876543210</p>
          <p><strong>Email:</strong> dr.manjit@flexcarephysio.com</p>
          <p><strong>Service Areas:</strong> All regions of Kanpur, UP</p>
        </div>
        
        <p style="color: #64748b; font-size: 14px; margin-top: 30px;">
          Thank you for choosing Flexcare Physio Service. We look forward to helping you on your journey to better health.
        </p>
      </div>
    `;

    // Send email to doctor
    await transporter.sendMail({
      from: process.env.EMAIL_USER || "your-email@gmail.com",
      to: "dr.manjit@flexcarephysio.com", // Doctor's email
      subject: `New Consultation Booking - ${name}`,
      html: doctorEmailHtml,
    });

    // Send confirmation email to patient
    await transporter.sendMail({
      from: process.env.EMAIL_USER || "your-email@gmail.com",
      to: email,
      subject: "Consultation Booking Confirmed - Flexcare Physio Service",
      html: patientEmailHtml,
    });

    return NextResponse.json({
      success: true,
      message: "Emails sent successfully",
    });
  } catch (error) {
    console.error("Error sending emails:", error);
    return NextResponse.json(
      { success: false, message: "Failed to send emails" },
      { status: 500 }
    );
  }
}
