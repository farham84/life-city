"use client";

import Link from "next/link";
import Image from "next/image";
import Cookies from "universal-cookie";

export default function Nav() {
  const cookies = new Cookies();
  const token = cookies.get("Token"); // بررسی وجود کوکی

  return (
    <div className="bg-[#2B2D31]/90 backdrop-blur-md shadow-lg border-b border-[#3C3F45] flex items-center gap-10 p-5 sticky top-0 z-50">
      
      <Image 
        src="/logo.png" 
        alt="Server Logo" 
        width={40} 
        height={40} 
        className="rounded-lg hover:scale-110 transition-transform duration-300"
      />

      <Link 
        href="/" 
        className="text-gray-300 hover:text-[#5865F2] font-semibold text-lg tracking-wide transition-all duration-300 hover:scale-110 hover:drop-shadow-[0_0_10px_#5865F2]"
      >
        صفحه اصلی
      </Link>

      <Link 
        href="https://discord.com/invite/4Nstp4fGcU" 
        className="text-gray-300 hover:text-[#5865F2] font-semibold text-lg tracking-wide transition-all duration-300 hover:scale-110 hover:drop-shadow-[0_0_10px_#5865F2]"
      >
        دیسکورد
      </Link>

      <Link 
        href="/" 
        className="text-gray-300 hover:text-[#5865F2] font-semibold text-lg tracking-wide transition-all duration-300 hover:scale-110 hover:drop-shadow-[0_0_10px_#5865F2]"
      >
        قوانین سرور
      </Link>

      {/* رندر شرطی دکمه‌ها یا سبد خرید */}
      {!token ? (
        <div className="inline-flex justify-end rounded-lg overflow-hidden border bg-black border-[#3b56f5]">
          <Link
            href="/login"
            className="px-6 py-2 bg-[#2B2D31]/80 text-gray-300 font-semibold hover:text-[#5865F2] transition-all duration-300 hover:scale-105 hover:drop-shadow-[0_0_10px_#5865F2]"
          >
            ورود
          </Link>
          <Link
            href="/register"
            className="px-6 py-2 bg-[#2B2D31]/80 text-gray-300 font-semibold hover:text-[#43B581] transition-all duration-300 hover:scale-105 hover:drop-shadow-[0_0_10px_#43B581]"
          >
            ثبت‌نام
          </Link>
        </div>
      ) : (
        <Link
          href="/cart"
          className="px-4 py-2 bg-[#5865F2] text-white font-semibold rounded-lg hover:bg-[#4752C4] transition-all duration-300"
        >
          🛒 سبد خرید
        </Link>
      )}
    </div>
  );
}
