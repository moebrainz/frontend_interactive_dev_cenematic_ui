import type { Metadata } from "next";
import localFont from "next/font/local";
import Header from "./components/Header";
import "./globals.css";

// const geistSans = Geist({
//   variable: "--font-geist-sans",
//   subsets: ["latin"],
// });

// Load a local "Kilimanjaro" font from the folder you added under public/fonts.
// Ensure the path matches the actual file in your repo. The font file present in
// the workspace is `public/fonts/Kilimanjaro-Sans/The Fonts/Kilimanjaro Sans.otf`.
const kilimanjaro = localFont({
  src: "../public/fonts/Kilimanjaro_Sans.otf",
  variable: "--font-kilimanjaro",
  display: "swap",
});

// const geistMono = Geist_Mono({
//   variable: "--font-geist-mono",
//   subsets: ["latin"],
// });

export const metadata: Metadata = {
  title: "Afcon - The Stage",
  description:
    "Walking through the brightest moments in African football history.",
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
