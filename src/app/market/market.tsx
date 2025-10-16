"use client";

import Image from "next/image";
import { useState } from "react";
import { motion } from "framer-motion";
import AddCart from "./addCart";

const recommendedProducts = [
  { id: 1, name: "lamborgini", price: 1000000, img: "/products/1.jpg" },
  { id: 2, name: "pego pars", price: 120, img: "/products/2.jpg" },
  { id: 3, name: "lambo", price: 90, img: "/products/3.jpg" },
];

// 🚗 تعداد ماشین‌ها بیشتر از 10 تا باشه تا pagination فعال شه
const cars = [
  { id: 1, name: "ماشین ۱", price: 1000000, img: "/cars/1.jpg" },
  { id: 2, name: "ماشین ۲", price: 1200, img: "/cars/3.jpg" },
  { id: 3, name: "ماشین ۳", price: 900, img: "/cars/3.jpg" },
  { id: 4, name: "ماشین ۴", price: 1100, img: "/cars/3.jpg" },
  { id: 5, name: "ماشین ۵", price: 950, img: "/cars/3.jpg" },
  { id: 6, name: "ماشین ۶", price: 1250, img: "/cars/3.jpg" },
  { id: 7, name: "ماشین ۷", price: 990, img: "/cars/3.jpg" },
  { id: 8, name: "ماشین ۸", price: 1150, img: "/cars/3.jpg" },
  { id: 9, name: "ماشین ۹", price: 1080, img: "/cars/3.jpg" },
  { id: 10, name: "ماشین ۱۰", price: 1000, img: "/cars/3.jpg" },
  { id: 11, name: "ماشین ۱۱", price: 1040, img: "/cars/3.jpg" },
  { id: 12, name: "ماشین ۱۲", price: 1120, img: "/cars/3.jpg" },
];




export default function ShopPage() {
  const [currentPage, setCurrentPage] = useState(1);
  const carsPerPage = 8;

  const totalPages = Math.ceil(cars.length / carsPerPage);
  const startIndex = (currentPage - 1) * carsPerPage;
  const endIndex = startIndex + carsPerPage;
  const currentCars = cars.slice(startIndex, endIndex);

  
  return (
    <div className="min-h-screen bg-[#313338] px-6 py-12">
      <h1 className="text-3xl font-bold text-white mb-12 text-center">
        فروشگاه
      </h1>

      {/* ردیف محصولات پیشنهادی */}
     <h2
        className="text-2xl font-bold text-white mb-6 flex justify-center animate-glow"
    >
        پیشنهادات ویژه
        </h2>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12">
        {recommendedProducts.map((prod) => (
          <div
            key={prod.id}
            className="bg-gray-800 rounded-2xl shadow-lg flex flex-col items-center overflow-hidden hover:scale-105 transition-transform duration-300"
          >
            <Image
              src={prod.img}
              alt={prod.name}
              width={400}
              height={400}
              className="object-cover w-full h-80"
            />
            <div className="p-4 flex flex-col items-center w-full">
              
               <AddCart
                  car={{
                    id: prod.id,
                    name: prod.name,
                    price: prod.price, 
                  }}
                />
            </div>
          </div>
        ))}
      </div>

      {/* ردیف ماشین‌ها */}
      <h2 className="text-xl text-yellow-400 mb-6 flex justify-center">سایر ماشین‌ها</h2>

      <motion.div
        key={currentPage} // برای انیمیشن هنگام تعویض صفحه
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="grid grid-cols-1 sm:grid-cols-4 gap-6"
      >
        {currentCars.map((car) => (
          <div
            key={car.id}
            className="bg-gray-800 rounded-2xl shadow-lg flex flex-col items-center overflow-hidden hover:scale-105 transition-transform duration-300"
          >
            <Image
              src={car.img}
              alt={car.name}
              width={400}
              height={400}
              className="object-cover w-full h-48"
            />
            <AddCart car={car} />
          </div>
        ))}
      </motion.div>

      {/* صفحه‌بندی */}
      {totalPages > 1 && (
        <div className="flex justify-center items-center gap-4 mt-10">
          <button
            onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
            disabled={currentPage === 1}
            className={`px-4 py-2 rounded-lg font-semibold ${
              currentPage === 1
                ? "bg-gray-700 text-gray-400 cursor-not-allowed"
                : "bg-yellow-500 hover:bg-yellow-400 text-black transition"
            }`}
          >
            قبلی
          </button>

          <span className="text-white font-medium">
            صفحه {currentPage} از {totalPages}
          </span>

          <button
            onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
            disabled={currentPage === totalPages}
            className={`px-4 py-2 rounded-lg font-semibold ${
              currentPage === totalPages
                ? "bg-gray-700 text-gray-400 cursor-not-allowed"
                : "bg-yellow-500 hover:bg-yellow-400 text-black transition"
            }`}
          >
            بعدی
          </button>
        </div>
      )}
    </div>
  );
}
