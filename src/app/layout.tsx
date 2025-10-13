import type { Metadata } from "next";
import { Lexend } from "next/font/google";
import "./globals.css";

const lexend = Lexend({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-lexend",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://flexcarephysio.com"),
  title: {
    default: "FlexCare Physio Service - Dr. Manjit Kumar & Dr. Rashika Malviya | Kanpur",
    template: "%s | FlexCare Physio Service",
  },
  description:
    "Best Physiotherapy Centre in Kanpur - FlexCare Physio Service for healthy life. Expert care by Dr. Manjit Kumar (PhD, MPT - 10+ years experience) & Dr. Rashika Malviya (MPT Orthopaedics - 10+ years). Online physiotherapy consultation available in Kanpur. Book now!",
  keywords: [
    "best physiotherapy centre in kanpur",
    "physiotherapy services for healthy life kanpur",
    "online physiotherapy consultation kanpur",
    "physiotherapist kanpur",
    "physiotherapy kanpur",
    "Dr Manjit Kumar",
    "Dr Rashika Malviya",
    "Flexcare Physio Service",
    "neurological physiotherapy",
    "musculoskeletal physiotherapy",
    "orthopaedic physiotherapy",
    "pediatric physiotherapy",
    "sports injury rehabilitation",
    "spine care kanpur",
    "joint replacement rehabilitation",
    "stroke rehabilitation",
    "cerebral palsy treatment",
    "Kochi Method",
    "osteopathic treatment",
    "chiropractic treatment",
    "dry needling",
    "acupuncture kanpur",
    "cupping therapy",
    "manipulation techniques",
    "home physiotherapy service",
    "online physiotherapy consultation",
  ],
  authors: [
    { name: "Dr. Manjit Kumar" },
    { name: "Dr. Rashika Malviya" }
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "https://flexcarephysio.com/",
    title: "Best Physiotherapy Centre in Kanpur - FlexCare Physio Service",
    description:
      "Best Physiotherapy Centre in Kanpur - FlexCare Physio Service for healthy life. Expert care by Dr. Manjit Kumar (10+ years) & Dr. Rashika Malviya (10+ years). Online physiotherapy consultation available in Kanpur.",
    siteName: "FlexCare Physio Service",
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        alt: "FlexCare Physio Service - Dr. Manjit Kumar & Dr. Rashika Malviya | Kanpur",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Best Physiotherapy Centre in Kanpur - FlexCare Physio Service",
    description:
      "Best Physiotherapy Centre in Kanpur - FlexCare Physio Service for healthy life. Expert care by Dr. Manjit Kumar (10+ years) & Dr. Rashika Malviya (10+ years). Online physiotherapy consultation available in Kanpur.",
    images: ["/og.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="" suppressHydrationWarning>
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined&display=optional"
          rel="stylesheet"
        />
        <style
          dangerouslySetInnerHTML={{
            __html: `
            .material-symbols-outlined {
              font-variation-settings: 'FILL' 1, 'wght' 400, 'GRAD' 0, 'opsz' 24;
            }
          `,
          }}
        />
      </head>
      <body
        className={`${lexend.variable} antialiased bg-white text-slate-800`}
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
