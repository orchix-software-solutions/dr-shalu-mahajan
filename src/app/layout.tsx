import type { Metadata } from "next";
import { DM_Sans, Playfair_Display } from "next/font/google";
import AppointmentProvider from "@/components/ui/AppointmentProvider";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title:
    "Dr. Shalu Mahajan's Dental & Wellness Clinic | Premium Dental Care in Moradabad",
  description:
    "Advanced dental care with a gentle, modern, and personalized approach. Root canal, cosmetic dentistry, dental implants & more. Book your appointment today.",
  keywords:
    "dentist moradabad, dental clinic moradabad, root canal moradabad, cosmetic dentistry, dental implants, Dr Shalu Mahajan, best dentist moradabad",
  openGraph: {
    title: "Dr. Shalu Mahajan's Dental & Wellness Clinic",
    description:
      "Your smile, our priority. Advanced dental care in Moradabad.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${playfair.variable} antialiased`}
    >
      <body className="min-h-screen flex flex-col">
        <AppointmentProvider>{children}</AppointmentProvider>
      </body>
    </html>
  );
}
