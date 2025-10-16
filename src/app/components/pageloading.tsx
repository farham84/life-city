"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";

export default function PageLoading() {
  const [loading, setLoading] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    // وقتی مسیر تغییر کنه، لودینگ فعال میشه
    setLoading(true);

    // تایمر کوتاه برای جلوگیری از چشمک زدن سریع لودینگ
    const timer = setTimeout(() => setLoading(false), 700); // ۰٫۷ ثانیه

    return () => clearTimeout(timer);
  }, [pathname]);

  if (!loading) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
      <div className="flex flex-col items-center">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-blue-500"></div>
        <span className="mt-4 text-white font-semibold text-lg">در حال بارگذاری...</span>
      </div>
    </div>
  );
}
