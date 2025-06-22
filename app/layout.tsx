
import "./globals.css";
import Card from "./components/card";

import { Space_Mono } from "next/font/google";

const spaceMono = Space_Mono({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-space-mono",
});


export default function Home({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html>
      <body className={spaceMono.variable}>
        <Card />
        {children}
      </body>
    </html>
  );
}
