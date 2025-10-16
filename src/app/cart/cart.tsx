'use client'

import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import Cookies from "universal-cookie";

interface CartItem {
  objectid: string;
  cartId: string;      // شناسه یکتا برای هر آیتم در سبد
  userid: string;
  id: number;          // id محصول
  name: string;
  price: number;
  image?: string;
}

export default function CartPage() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);

  const cookies = new Cookies();
  const userToken = cookies.get("Token"); // id کاربر

  // دریافت سبد خرید مخصوص کاربر
  useEffect(() => {
    const fetchCart = async () => {
      if (!userToken) {
        toast.error("لطفاً ابتدا وارد شوید 🔒");
        setLoading(false);
        return;
      }

      try {
        const res = await fetch(`https://68c8c24eceef5a150f623f87.mockapi.io/cartItems?userid=${userToken}`);
        const data = await res.json();

        if (Array.isArray(data)) {
          setCartItems(data);
        } else {
          console.warn("Unexpected data format:", data);
          setCartItems([]);
        }
      } catch (err) {
        console.error(err);
        toast.error("خطا در دریافت اطلاعات سبد خرید");
      } finally {
        setLoading(false);
      }
    };

    fetchCart();
  }, [userToken]);

  // حذف آیتم از سبد بر اساس cartId
  const removeItem = async (objectid: string) => {
  try {
    const res = await fetch(`https://68c8c24eceef5a150f623f87.mockapi.io/cartItems/${objectid}`, {
      method: "DELETE",
    });

    if (!res.ok) throw new Error("delete failed");

    setCartItems(prev => prev.filter(item => item.objectid !== objectid));
    toast.success("محصول از سبد حذف شد 🗑️");
  } catch (err) {
    console.error(err);
    toast.error("خطا در حذف محصول");
  }
};


  const totalPrice = cartItems.reduce((sum, item) => sum + item.price, 0);

  if (loading) return <p className="text-white text-center mt-10">در حال بارگذاری...</p>;

  return (
    <div className="max-w-4xl mx-auto mt-10 p-5 text-white">
      <h1 className="text-2xl font-bold mb-6 border-b border-gray-600 pb-3">
        سبد خرید شما
      </h1>

      {cartItems.length === 0 ? (
        <p className="text-gray-400 text-center">سبد خرید شما خالی است 🛒</p>
      ) : (
        <>
          <div className="space-y-4">
            {cartItems.map((item) => (
              <div
                key={item.cartId}
                className="flex items-center bg-gray-800 p-4 rounded-xl shadow-md hover:shadow-lg transition-all"
              >
                
                <div className="flex-1">
                  <h3 className="text-lg font-semibold">{item.name}</h3>
                  <p className="text-gray-400">{item.price.toLocaleString()} تومان</p>
                </div>
                <button
                  onClick={() => removeItem(item.objectid)}
                  className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition-all"
                >
                  حذف
                </button>

              </div>
            ))}
          </div>

          <div className="mt-8 border-t border-gray-700 pt-5 flex items-center justify-between">
            <p className="text-lg font-semibold">جمع کل:</p>
            <p className="text-xl font-bold text-green-400">{totalPrice.toLocaleString()} تومان</p>
          </div>

          <div className="mt-5 text-left">
            <button
              onClick={() => toast.info("درگاه پرداخت به‌زودی فعال می‌شود 💳")}
              className="bg-green-500 hover:bg-green-600 text-gray-900 font-semibold py-3 px-8 rounded-lg transition-all shadow-lg"
            >
              تسویه حساب
            </button>
          </div>
        </>
      )}
    </div>
  );
}
