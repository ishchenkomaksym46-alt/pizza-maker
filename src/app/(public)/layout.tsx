import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Header from "@/components/Header";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    template: '%s - Pizza Maker',
    default: 'Pizza Maker'
  },
  description: "Pizza Maker is a Next.js application that allows users to create and customize their own pizzas. With a user-friendly interface and a wide variety of toppings and crust options, Pizza Maker makes it easy for anyone to craft the perfect pizza. Whether you're a fan of classic pepperoni or prefer a more adventurous combination, Pizza Maker has something for everyone. Start creating your delicious pizza today!",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-full flex flex-col">
      <Header />
      {children}
      </body>
    </html>
  );
}
