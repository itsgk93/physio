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
    default: "Dr. Manjit Kumar - Flexcare Physio Service Kanpur",
    template: "%s | Dr. Manjit Kumar",
  },
  description:
    "Dr. Manjit Kumar (PhD. MPT) - Expert Physiotherapist in Kanpur. Specialized in Neurology, Musculoskeletal, Pediatrics. Former Professor at Rama Medical College. Book consultation online.",
  keywords: [
    "physiotherapist kanpur",
    "physiotherapy kanpur",
    "Dr Manjit Kumar",
    "Flexcare Physio Service",
    "neurological physiotherapy",
    "musculoskeletal physiotherapy",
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
    "home physiotherapy service",
    "online physiotherapy consultation",
  ],
  authors: [{ name: "Dr. Manjit Kumar" }],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "https://flexcarephysio.com/",
    title: "Dr. Manjit Kumar - Flexcare Physio Service Kanpur",
    description:
      "Dr. Manjit Kumar (PhD. MPT) - Expert Physiotherapist in Kanpur. Specialized in Neurology, Musculoskeletal, Pediatrics. Former Professor at Rama Medical College. Book consultation online.",
    siteName: "Flexcare Physio Service",
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        alt: "Dr. Manjit Kumar - Flexcare Physio Service Kanpur",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Dr. Manjit Kumar - Flexcare Physio Service Kanpur",
    description:
      "Dr. Manjit Kumar (PhD. MPT) - Expert Physiotherapist in Kanpur. Specialized in Neurology, Musculoskeletal, Pediatrics. Former Professor at Rama Medical College. Book consultation online.",
    images: ["/og.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined"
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
        className={`${lexend.variable} antialiased bg-[#f6f7f8] dark:bg-[#101c22] text-slate-800 dark:text-slate-200`}
      >
        {children}
      </body>
    </html>
  );
}
