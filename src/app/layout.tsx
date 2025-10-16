import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Nav from "./home/navBar";
import Footer from "./home/footer";

import PageLoading from "./components/pageloading";
import { ToastContainer } from "react-toastify";


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Life City RolePlay",
  description: "سرور ایرانیزه لایف سیتی",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased  bg-[#313338] text-white`}
      >
        
        <Nav />

        <PageLoading />
        {children}
        <ToastContainer 
        position="top-right"
        autoClose={3000} // ۳ ثانیه
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={true}
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />

        
      </body>
    </html>
  );
}
