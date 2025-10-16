"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Cookies from "universal-cookie";
import CartPage from "./cart"; // کامپوننت واقعی سبد خرید

export default function Cart() {
  const router = useRouter();
  const cookies = new Cookies();

  useEffect(() => {
    const token = cookies.get("Token");
    if (!token) {
      // اگر توکن وجود نداشت، ریدایرکت به صفحه register
      router.replace("/register");
    }
  }, [cookies, router]);

  return (
    <>
      <CartPage />
    </>
  );
}
