# 📧 Email Setup Guide for FlexCare Physio Service

This guide will help you set up email notifications for consultation bookings using **Nodemailer** with Gmail.

## 🚀 Quick Setup (5 minutes)

### Step 1: Enable Gmail App Password

1. **Go to your Google Account**: https://myaccount.google.com/
2. **Enable 2-Step Verification** (if not already enabled):
   - Go to Security → 2-Step Verification
   - Follow the setup process
3. **Create App Password**:
   - Go to Security → 2-Step Verification → App passwords
   - Select "Mail" and "Other (Custom name)"
   - Enter "FlexCare Physio Website"
   - Click "Generate"
   - **Copy the 16-character password** (you'll need this)

### Step 2: Create Environment File

1. **Create a file named `.env.local`** in the project root (same folder as `package.json`)
2. **Add the following content**:

```env
# Gmail Configuration
EMAIL_USER=your-gmail-address@gmail.com
EMAIL_PASS=your-16-character-app-password

# Doctor's Email (where notifications will be sent)
DOCTOR_EMAIL=dr.manjit@flexcarephysio.com
```

3. **Replace with your actual values**:
   - `EMAIL_USER`: Your Gmail address (e.g., flexcarephysio@gmail.com)
   - `EMAIL_PASS`: The 16-character app password from Step 1
   - `DOCTOR_EMAIL`: Email where booking notifications should be sent

### Step 3: Restart Development Server

```bash
# Stop the current server (Ctrl+C)
# Then restart:
npm run dev
```

## ✅ Testing the Email System

1. **Open your website**: http://localhost:3000
2. **Fill out the booking form** with test data
3. **Click "Proceed to Payment"**
4. **Click "Pay Now"** on the payment page
5. **Check your email**:
   - Doctor's email should receive booking notification
   - Patient's email should receive confirmation

## 📧 What Emails Are Sent?

### To Doctor:
- **Subject**: 🏥 New Consultation Booking - [Patient Name]
- **Contains**:
  - Patient details (name, email, phone)
  - Consultation type and amount
  - Preferred time (if provided)
  - Condition description (if provided)
  - Direct reply-to patient email

### To Patient:
- **Subject**: ✅ Consultation Booking Confirmed - FlexCare Physio Service
- **Contains**:
  - Booking confirmation
  - Consultation details
  - What happens next (24-hour response)
  - Contact information
  - Both doctors' information

## 🔧 Alternative Email Services

### Using Outlook/Hotmail:

```env
EMAIL_USER=your-email@outlook.com
EMAIL_PASS=your-password
DOCTOR_EMAIL=dr.manjit@flexcarephysio.com
```

Update `route.ts`:
```typescript
service: "hotmail"  // instead of "gmail"
```

### Using Custom SMTP:

```env
SMTP_HOST=smtp.yourprovider.com
SMTP_PORT=587
SMTP_SECURE=false
EMAIL_USER=your-email@domain.com
EMAIL_PASS=your-password
DOCTOR_EMAIL=dr.manjit@flexcarephysio.com
```

Update `route.ts`:
```typescript
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: parseInt(process.env.SMTP_PORT || "587"),
  secure: process.env.SMTP_SECURE === "true",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});
```

## 🆓 Free Email Services for Production

### 1. **Gmail** (Recommended for small scale)
- **Free tier**: 500 emails/day
- **Pros**: Easy setup, reliable
- **Cons**: Daily limit

### 2. **Brevo (formerly Sendinblue)**
- **Free tier**: 300 emails/day
- **Website**: https://www.brevo.com
- **Pros**: Higher deliverability, analytics
- **Setup**: Get SMTP credentials from dashboard

### 3. **Mailgun**
- **Free tier**: 5,000 emails/month (first 3 months)
- **Website**: https://www.mailgun.com
- **Pros**: Professional, scalable
- **Setup**: Get SMTP credentials from dashboard

### 4. **SendGrid**
- **Free tier**: 100 emails/day
- **Website**: https://sendgrid.com
- **Pros**: Reliable, good for startups
- **Setup**: Get API key from dashboard

## 🐛 Troubleshooting

### "Email service not configured" error:
- Make sure `.env.local` file exists in project root
- Check that variable names match exactly
- Restart the development server

### Emails not sending:
- Verify Gmail app password is correct (16 characters, no spaces)
- Check that 2-Step Verification is enabled
- Look at server console for error messages
- Try sending a test email from Gmail directly

### "Less secure app" error:
- Don't use regular Gmail password
- Must use App Password (requires 2-Step Verification)

## 📝 Current Configuration

- **Email Service**: Nodemailer with Gmail
- **Emails Sent**: 2 per booking (doctor + patient)
- **Features**:
  - ✅ HTML formatted emails
  - ✅ Reply-to functionality
  - ✅ Emojis for better readability
  - ✅ Responsive email design
  - ✅ Professional branding
  - ✅ Error handling

## 🔒 Security Notes

- ⚠️ **Never commit `.env.local`** to Git (already in .gitignore)
- ✅ Use App Passwords, not regular passwords
- ✅ Environment variables are secure in production (Netlify/Vercel)
- ✅ Email validation is handled by the form

## 📱 For Production Deployment

When deploying to Netlify/Vercel:

1. **Add environment variables** in your hosting dashboard:
   - Go to Site Settings → Environment Variables
   - Add: `EMAIL_USER`, `EMAIL_PASS`, `DOCTOR_EMAIL`
   
2. **Redeploy** the site after adding variables

3. **Test** the email system in production

---

Need help? Contact the development team or check the Nodemailer documentation: https://nodemailer.com/

