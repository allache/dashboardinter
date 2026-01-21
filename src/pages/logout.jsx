import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Logout = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // مثال: محاكاة تسجيل الخروج
    setTimeout(() => {
      alert("تم تسجيل الخروج!");
      navigate("/"); // إعادة التوجيه للصفحة الرئيسية
    }, 500);
  }, [navigate]);

  return (
    <div>
      <h1 className="text-3xl font-bold mb-4">تسجيل الخروج</h1>
      <p>جاري تسجيل الخروج...</p>
    </div>
  );
};

export default Logout;
