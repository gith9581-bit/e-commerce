import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Do'konimiz - E-commerce",
  description: "Eng yaxshi mahsulotlar bilan online do'kon",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
