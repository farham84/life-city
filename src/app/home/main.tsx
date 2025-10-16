"use client"

import { useRef, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import Link from "next/link";

export default function Main() {
  const swiperRef = useRef<any>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      if (swiperRef.current && swiperRef.current.swiper) {
        swiperRef.current.swiper.slideNext();
      }
    }, 5000); // ۲٫۵ ثانیه بین اسلایدها

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-15 px-8 py-32">
      {/* سمت راست - متن */}
      <div className="w-full lg:w-2/6 text-right">
        <h2 className="text-4xl font-bold text-white mb-5 tracking-wide drop-shadow-lg">
          سرور ایرانیزه لایف سیتی
        </h2>
        <p className="text-gray-300 text-lg leading-relaxed mb-6">
          سرور لایف سیتی دارای شغل‌های ایرانی واقعی مانند سپاه و اطلاعات است،  
          با ماشین‌های ایرانی جذاب و محیطی حرفه‌ای برای بازی.  
          تجربه‌ای کاملاً متفاوت از دیگر سرورها.
        </p>

        <div className="flex gap-4">
          <button className="bg-[#5865F2] hover:bg-[#4752C4] text-white font-semibold px-6 py-3 rounded-xl shadow-lg transition-all duration-300">
            ورود به سرور
          </button>
          <Link href="/market" className="bg-[#43B581] hover:bg-[#369b6b] text-white font-semibold px-6 py-3 rounded-xl shadow-lg transition-all duration-300">
            فروشگاه
          </Link>
        </div>
      </div>

      {/* سمت چپ - اسلایدر */}
      <div className="w-full lg:w-4/6 -ml-20">
        <Swiper
          ref={swiperRef}
          spaceBetween={20}
          slidesPerView={1}
          loop={true}
          className="rounded-xl shadow-2xl"
        >
          <SwiperSlide>
            <img src="/Screenshot1.png" alt="Screenshot 1" className="rounded-xl w-full h-auto" />
          </SwiperSlide>
          <SwiperSlide>
            <img src="/Screenshot2.png" alt="Screenshot 2" className="rounded-xl w-full h-auto" />
          </SwiperSlide>
          <SwiperSlide>
            <img src="/Screenshot3.png" alt="Screenshot 3" className="rounded-xl w-full h-auto" />
          </SwiperSlide>
        </Swiper>
      </div>
    </section>
  );
}
