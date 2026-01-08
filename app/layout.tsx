import type { Metadata } from "next";
import localFont from "next/font/local";
import Header from "./components/Header";
import "./globals.css";

const kilimanjaro = localFont({
  src: "../public/fonts/Kilimanjaro_Sans.otf",
  variable: "--font-kilimanjaro",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Afcon - The Stage",
  description:
    "Walking through the brightest moments in African football history.",
  icons: {
    icon: "/images/afcon-trans.png",
    shortcut: "/images/afcon-trans.png",
    apple: "/images/afcon-trans.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${kilimanjaro.variable} antialiased`}>
        <Header />
        {children}
      </body>
    </html>
  );
}
