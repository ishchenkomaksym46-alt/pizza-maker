import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./global.css";

const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
});

export const metadata: Metadata = {
    title: 'Pizza Maker',
    description: "Pizza Maker is a website for ordering delicious pizzas online. Choose from a variety of toppings and crusts to create your perfect pizza. Fast delivery and great taste guaranteed!",
};

export default function RootLayout({
                                       children,
                                   }: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
        <body className={`${geistSans.variable} min-h-full flex flex-col antialiased`}>
            {children}
        </body>
        </html>
    );
}