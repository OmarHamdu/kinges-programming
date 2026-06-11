import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Kings Tech | م. عمر حمدي محمود",
  description:
    "منصة Kings Tech التعليمية. دليلك الشامل لاحتراف مجالات التكنولوجيا، البرمجة، التصميم، والمونتاج بخطوات عملية وخرائط طريق تفصيلية. من تأسيس م. عمر حمدي محمود.",
  keywords: [
    "Kings Tech",
    "تعليم التكنولوجيا",
    "برمجة",
    "تصميم",
    "مونتاج",
    "خرائط طريق",
  ],
  themeColor: "#050505",
  icons: {
    icon: "/logo.svg",
  },
  openGraph: {
    title: "Kings Tech | م. عمر حمدي محمود",
    description:
      "منصة Kings Tech التعليمية. دليلك الشامل لاحتراف مجالات التكنولوجيا، البرمجة، التصميم، والمونتاج بخطوات عملية وخرائط طريق تفصيلية.",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        alt: "Kings Tech - منصة تعليمية لتقنيات المستقبل",
      },
    ],
    locale: "ar_AR",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kings Tech | م. عمر حمدي محمود",
    description:
      "منصة Kings Tech التعليمية. دليلك الشامل لاحتراف مجالات التكنولوجيا، البرمجة، التصميم، والمونتاج بخطوات عملية وخرائط طريق تفصيلية.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" className="dark" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
