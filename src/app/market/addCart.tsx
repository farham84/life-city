'use client'

import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import Cookies from "universal-cookie";
import { v4 as uuidv4 } from 'uuid';

interface AddCartProps {
  car: {
    id: number
    name: string;
    price: number;
  };
}

export default function AddCart({ car }: AddCartProps) {
  const [currentUser, setCurrentUser] = useState<any>(null);
  const cookies = new Cookies();
  const userToken = cookies.get("Token"); // مثلا ایمیل
  const userId = currentUser?.id;

  useEffect(() => {
    const fetchCurrentUser = async () => {
      try {
        const res = await fetch(`https://68c8c24eceef5a150f623f87.mockapi.io/users`);
        const users = await res.json();
        const user = users.find((u: any) => u.id === decodeURIComponent(userToken));
        setCurrentUser(user);
      } catch (err) {
        console.error(err);
      }
    };

    fetchCurrentUser();
  }, [userToken]);

  const AddCartButton = async () => {
  if (!userId) return toast.error('کمی صبر کنید یا وارد اکانت خود شوید');

  try {
    const res = await fetch('https://68c8c24eceef5a150f623f87.mockapi.io/cartItems', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        cartId: uuidv4(),
        userid: Number(userId),
        id: car.id,
        name: car.name,
        price: Number(car.price)
      })
    });

    if (!res.ok) throw new Error('network');
    toast.success('محصول به سبد اضافه شد ✅');
  } catch (err) {
    console.error(err);
    toast.error('افزودن به سبد موفق نبود');
  }
};

  return (
    <div className="p-4 flex flex-col items-center w-full">
      <h3 className="text-white font-semibold text-lg">{car.name}</h3>
      <p className="text-gray-300 mb-3">{car.price.toLocaleString()} تومان</p>
      <button
        onClick={AddCartButton}
        className="w-full mt-auto bg-green-500 hover:bg-green-400 text-gray-900 font-semibold py-2 rounded-lg transition-all duration-300 shadow-lg hover:shadow-2xl"
      >
        افزودن به سبد
      </button>
    </div>
  );
}
