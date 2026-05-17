import type { Metadata } from "next";
import "./globals.css";
import Sidebar from "../src/components/Sidebar";

export const metadata: Metadata = {
  title: "KI Iron Consultant | Keonjhar Industrial Advisory",
  description:
    "Iron sourcing, fleet logistics, and industrial real estate consultancy for Keonjhar and Barbil.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <Sidebar />
        {children}
      </body>
    </html>
  );
}