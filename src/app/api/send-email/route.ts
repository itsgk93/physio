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

    // Validate environment variables
    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
      console.error("Email configuration missing. Please set EMAIL_USER and EMAIL_PASS in .env.local");
      return NextResponse.json(
        { success: false, message: "Email service not configured. Please contact us directly." },
        { status: 500 }
      );
    }

    // Create transporter with Gmail
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    // Email to doctor
    const doctorEmailHtml = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
        <div style="background: linear-gradient(135deg, #0ea5e9, #3b82f6); padding: 30px; border-radius: 12px; margin-bottom: 20px;">
          <h2 style="color: #ffffff; margin: 0;">🏥 New Consultation Booking</h2>
          <p style="color: #e0f2fe; margin: 5px 0 0 0;">FlexCare Physio Service, Kanpur</p>
        </div>
        
        <div style="background-color: #f8fafc; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #0ea5e9;">
          <h3 style="color: #1e293b; margin-top: 0;">👤 Patient Details</h3>
          <p style="margin: 8px 0;"><strong>Name:</strong> ${name}</p>
          <p style="margin: 8px 0;"><strong>Email:</strong> <a href="mailto:${email}" style="color: #0ea5e9;">${email}</a></p>
          <p style="margin: 8px 0;"><strong>Phone:</strong> <a href="tel:${phone}" style="color: #0ea5e9;">${phone}</a></p>
          <p style="margin: 8px 0;"><strong>Consultation Type:</strong> ${consultationType}</p>
          <p style="margin: 8px 0;"><strong>Amount:</strong> <span style="color: #059669; font-weight: bold;">₹${amount}</span></p>
          ${
            preferredTime
              ? `<p style="margin: 8px 0;"><strong>Preferred Time:</strong> ${preferredTime}</p>`
              : ""
          }
        </div>
        
        ${
          condition
            ? `
        <div style="background-color: #fef3c7; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #f59e0b;">
          <h3 style="color: #1e293b; margin-top: 0;">📋 Condition Description</h3>
          <p style="white-space: pre-wrap; color: #374151;">${condition}</p>
        </div>
        `
            : `
        <div style="background-color: #f3f4f6; padding: 15px; border-radius: 8px; margin: 20px 0;">
          <p style="color: #6b7280; font-style: italic; margin: 0;">Patient did not provide condition details.</p>
        </div>
        `
        }
        
        <div style="background-color: #e0f2fe; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <h3 style="color: #1e293b; margin-top: 0;">📞 Next Steps</h3>
          <p style="color: #374151;">Please contact the patient to confirm the appointment details and schedule the consultation.</p>
        </div>
        
        <div style="text-align: center; padding: 20px; background-color: #f8fafc; border-radius: 8px; margin-top: 30px;">
          <p style="color: #64748b; font-size: 12px; margin: 0;">
            This booking was made through flexcarephysio.com<br/>
            Best Physiotherapy Centre in Kanpur
          </p>
        </div>
      </div>
    `;

    // Email to patient
    const patientEmailHtml = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
        <div style="background: linear-gradient(135deg, #0ea5e9, #3b82f6); padding: 30px; border-radius: 12px; margin-bottom: 20px; text-align: center;">
          <h2 style="color: #ffffff; margin: 0;">✅ Booking Confirmed!</h2>
          <p style="color: #e0f2fe; margin: 10px 0 0 0; font-size: 18px;">FlexCare Physio Service</p>
          <p style="color: #bae6fd; margin: 5px 0 0 0; font-size: 14px;">Best Physiotherapy Centre in Kanpur</p>
        </div>
        
        <p style="font-size: 16px; color: #1e293b;">Dear <strong>${name}</strong>,</p>
        
        <p style="color: #475569; line-height: 1.6;">
          Thank you for booking a consultation with <strong>FlexCare Physio Service</strong>. 
          Your booking has been confirmed successfully!
        </p>
        
        <div style="background-color: #f0f9ff; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #0ea5e9;">
          <h3 style="color: #1e293b; margin-top: 0;">📋 Your Booking Details</h3>
          <p style="margin: 8px 0;"><strong>Consultation Type:</strong> ${consultationType}</p>
          <p style="margin: 8px 0;"><strong>Amount:</strong> <span style="color: #059669; font-weight: bold;">₹${amount}</span></p>
          ${
            preferredTime
              ? `<p style="margin: 8px 0;"><strong>Preferred Time:</strong> ${preferredTime}</p>`
              : ""
          }
        </div>
        
        <div style="background-color: #ecfdf5; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #10b981;">
          <h3 style="color: #1e293b; margin-top: 0;">✨ What Happens Next?</h3>
          <p style="color: #374151; margin: 8px 0;">Our expert team will contact you within <strong>24 hours</strong> to:</p>
          <ul style="color: #374151; margin: 10px 0; padding-left: 20px;">
            <li>Confirm your appointment details</li>
            <li>Schedule your consultation time</li>
            <li>Answer any questions you may have</li>
          </ul>
        </div>
        
        <div style="background-color: #f1f5f9; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <h3 style="color: #1e293b; margin-top: 0;">📞 Contact Information</h3>
          <p style="margin: 8px 0;"><strong>Phone:</strong> <a href="tel:+919876543210" style="color: #0ea5e9;">+91-9876543210</a></p>
          <p style="margin: 8px 0;"><strong>Email:</strong> <a href="mailto:dr.manjit@flexcarephysio.com" style="color: #0ea5e9;">dr.manjit@flexcarephysio.com</a></p>
          <p style="margin: 8px 0;"><strong>Location:</strong> Kanpur, Uttar Pradesh</p>
          <p style="margin: 8px 0;"><strong>Services:</strong> Online & Home Visit Available</p>
        </div>

        <div style="background: linear-gradient(135deg, #dbeafe, #e0f2fe); padding: 20px; border-radius: 8px; margin: 20px 0; text-align: center;">
          <p style="color: #1e40af; font-weight: bold; margin: 0;">🏥 Expert Care by</p>
          <p style="color: #1e40af; margin: 5px 0;">Dr. Manjit Kumar (PhD, MPT - 10+ years)</p>
          <p style="color: #1e40af; margin: 5px 0;">Dr. Rashika Malviya (MPT Orthopaedics - 10+ years)</p>
        </div>
        
        <div style="text-align: center; padding: 20px; margin-top: 30px;">
          <p style="color: #64748b; font-size: 12px; margin: 0;">
            Thank you for choosing FlexCare Physio Service<br/>
            We look forward to helping you achieve a healthy life! 💙
          </p>
        </div>
      </div>
    `;

    // Get doctor's email from environment or use default
    const doctorEmail = process.env.DOCTOR_EMAIL || "dr.manjit@flexcarephysio.com";

    // Send email to doctor
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: doctorEmail,
      subject: `🏥 New Consultation Booking - ${name}`,
      html: doctorEmailHtml,
      replyTo: email, // Allow doctor to reply directly to patient
    });

    // Send confirmation email to patient
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: email,
      subject: "✅ Consultation Booking Confirmed - FlexCare Physio Service",
      html: patientEmailHtml,
      replyTo: doctorEmail, // Allow patient to reply to doctor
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
