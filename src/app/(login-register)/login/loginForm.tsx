"use client";

import { Formik, Form, Field, ErrorMessage } from "formik";
import { useRouter } from "next/navigation";
import { toast, ToastContainer } from "react-toastify";
import * as Yup from "yup";
import Cookies from "universal-cookie";
import 'react-toastify/dist/ReactToastify.css';

export default function LoginForm() {
  const router = useRouter();
  const cookies = new Cookies();

  // اعتبارسنجی فرم با Yup
  const LoginFormInput = Yup.object({
    email: Yup.string()
      .email("ایمیل معتبر وارد کنید")
      .required("ایمیل الزامی است"),
    password: Yup.string().min(5, "حداقل 5 کاراکتر")
  });

  // هندل ارسال فرم
  const submitHandler = async (values: { email: string; password: string }) => {
  try {
    // گرفتن لیست کاربران از Mock API
    const res = await fetch("https://68c8c24eceef5a150f623f87.mockapi.io/users");
    const users = await res.json();

    // بررسی اینکه آیا ایمیل و پسورد وارد شده با کاربری در API مطابقت داره
    const user = users.find(
      (u: any) => u.email === values.email && u.password === values.password
    );

    if (!user) {
      toast.error("ایمیل یا پسورد اشتباه است!");
      return; // بدون ساخت کوکی
    }

    // ✅ ایجاد کوکی فقط اگر کاربر واقعی بود
    cookies.set("Token", user.id, { path: "/", maxAge: 60 * 60 * 24 }); // 1 روز

    toast.success("با موفقیت وارد شدید!");
    setTimeout(() => {
      window.location.href = "/";
    }, 500);
  } catch (err) {
    toast.error("مشکلی پیش آمد");
  }
};


  const MyTextInput = ({ label, ...props }: any) => (
    <div className="flex flex-col">
      <label className="text-white mb-1">{label}</label>
      <Field
        {...props}
        className="p-3 rounded-lg bg-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
      />
      <ErrorMessage
        name={props.name}
        component="div"
        className="text-red-500 text-sm mt-1"
      />
    </div>
  );

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12">
      <div className="bg-gray-800 p-8 rounded-2xl shadow-2xl w-full max-w-md border border-gray-700">
        <h1 className="text-white text-3xl font-extrabold mb-8 text-center">
          ورود
        </h1>
        <Formik
          initialValues={{ email: "", password: "" }}
          validationSchema={LoginFormInput}
          onSubmit={submitHandler}
        >
          <Form className="space-y-6">
            <MyTextInput
              label="ایمیل"
              name="email"
              placeholder="jojo@gmail.com"
              type="email"
            />
            <MyTextInput
              label="پسورد"
              name="password"
              placeholder="حداقل 5 کاراکتر"
              type="password"
            />
            <button
              type="submit"
              className="w-full bg-blue-500 hover:bg-blue-400 text-gray-900 font-medium py-3 rounded-lg transition duration-300"
            >
              ورود
            </button>
          </Form>
        </Formik>
        <ToastContainer position="top-right" autoClose={3000} />
      </div>
    </div>
  );
}
