# Flexcare Physio Service - Dr. Manjit Kumar

A modern, SEO-friendly website for Dr. Manjit Kumar's physiotherapy practice in Kanpur, Uttar Pradesh.

## Features

- **Single Page Application** built with Next.js 14 and React
- **SEO Optimized** with proper metadata, Open Graph, and Twitter cards
- **Responsive Design** using Tailwind CSS
- **Booking System** with payment integration
- **Email Notifications** for appointment confirmations
- **Modern UI** with dark mode support

## Services Offered

- Sports Injury Management
- Post-Operative Rehabilitation
- Neurological Rehabilitation
- Pediatric Care
- Gynecological Care
- Geriatric Care
- Home Visit Services
- Online Consultations

## Technologies Used

- **Frontend**: Next.js 14, React, TypeScript
- **Styling**: Tailwind CSS
- **Email**: Nodemailer
- **Icons**: Material Symbols
- **Fonts**: Lexend (Google Fonts)

## Setup Instructions

1. **Install Dependencies**

   ```bash
   npm install
   ```

2. **Configure Environment Variables**
   Create a `.env.local` file in the root directory:

   ```env
   EMAIL_USER=your-email@gmail.com
   EMAIL_PASS=your-app-password
   NEXT_PUBLIC_SITE_URL=https://flexcarephysio.com
   ```

3. **Run Development Server**

   ```bash
   npm run dev
   ```

4. **Build for Production**
   ```bash
   npm run build
   npm start
   ```

## Email Configuration

To enable email notifications, you need to:

1. Use Gmail with App Password:

   - Enable 2-factor authentication
   - Generate an App Password
   - Use the App Password in `EMAIL_PASS`

2. Or configure with other email providers:
   - Update the transporter configuration in `src/app/api/send-email/route.ts`
   - Modify SMTP settings as needed

## Payment Integration

The current implementation includes a mock payment system. To integrate real payments:

1. **Razorpay Integration** (Recommended for India):

   ```bash
   npm install razorpay
   ```

2. **Stripe Integration** (International):

   ```bash
   npm install stripe
   ```

3. **PayU Integration** (Alternative for India):
   ```bash
   npm install payu
   ```

## SEO Features

- Structured data (JSON-LD)
- Meta tags optimization
- Open Graph tags
- Twitter Card tags
- Sitemap generation
- Robots.txt
- Canonical URLs

## Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Connect repository to Vercel
3. Add environment variables
4. Deploy

### Netlify

1. Build the project: `npm run build`
2. Deploy the `out` folder
3. Configure environment variables

### Custom Server

1. Build: `npm run build`
2. Start: `npm start`
3. Configure reverse proxy (Nginx/Apache)

## File Structure

```
src/
├── app/
│   ├── api/
│   │   └── send-email/
│   │       └── route.ts
│   ├── payment/
│   │   └── page.tsx
│   ├── layout.tsx
│   ├── page.tsx
│   ├── robots.ts
│   └── sitemap.ts
└── globals.css
```

## Contact Information

- **Doctor**: Dr. Manjit Kumar (PhD. MPT)
- **Specialization**: Neurology, Musculoskeletal, Pediatrics
- **Location**: Kanpur, Uttar Pradesh
- **Phone**: +91-9876543210
- **Email**: dr.manjit@flexcarephysio.com

## License

© 2024 Dr. Manjit Kumar - Flexcare Physio Service. All Rights Reserved.
# physio
