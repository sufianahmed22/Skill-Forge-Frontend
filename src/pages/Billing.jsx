// pages/Billing.jsx
import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import OrderSummary from "../components/payment/OrderSummary";
import PaymentForm from "../components/payment/PaymentForm";
import API from "../api";
import { useDispatch, useSelector } from "react-redux";
import { purchaseCourse, resetPaymentState } from "../redux/slices/paymentSlice";

const Billing = () => {
  const { category } = useParams(); // course _id
  const courseId = category;
  const navigate = useNavigate();
  const dispatch = useDispatch(); // ✅ Add this line
  const user = useSelector((state) => state.auth.currentUser); // Get current user from Redux

  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchCourse = async () => {
      if (!courseId) {
        setError("Invalid course ID");
        setLoading(false);
        return;
      }
      try {
        const res = await API.get(`/courses/${courseId}`).then(res => setCourse(res.data));
        setCourse(res.data);
      } catch (err) {
        console.error(err);
        setError(err?.response?.data?.message || "Course not found");
      } finally {
        setLoading(false);
      }
    };
    fetchCourse();
  }, [courseId]);

  const handlePay = async ({ cardNumber, expiry, cvc }) => {
    if (!user) {
      alert("Please log in to complete purchase");
      navigate("/login");
      return;
    }
  
    dispatch(purchaseCourse({ courseId, cardNumber, expiry, cvc }))
      .unwrap()
      .then(() => {
        alert("✅ Payment successful! Redirecting to dashboard...");
        navigate(`/student/${encodeURIComponent(course.title)}`);
      })
      .catch((err) => {
        alert("❌ Payment failed: " + err);
      });
  };

  if (loading) {
    return (
      <>
        <Header />
        <div className="min-h-screen bg-black text-white flex items-center justify-center">
          <p className="text-2xl">Loading billing details...</p>
        </div>
        <Footer />
      </>
    );
  }

  if (error || !course) {
    return (
      <>
        <Header />
        <div className="min-h-screen bg-black text-white flex items-center justify-center">
          <h1 className="text-2xl text-red-500">{error}</h1>
        </div>
        <Footer />
      </>
    );
  }

  const { title, originalPrice, finalPrice, image } = course;
  const discount = originalPrice - finalPrice;

  return (
    <>
      <Header />
      <div className="min-h-screen bg-black text-white px-6 py-12">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Left Column */}
          <div className="md:col-span-2 space-y-8">
            <h2 className="text-4xl font-bold text-white mb-6">Complete Your Purchase</h2>

            <div className="mb-8">
              <h3 className="text-lg font-medium text-purple-400 mb-2">You are purchasing:</h3>
              <p className="text-white text-xl font-bold">{title}</p>
            </div>

            

            <PaymentForm onPay={handlePay} />

            {/* Order Details Below Payment */}
            <div className="mt-8 bg-gray-900 border border-purple-700 rounded-xl p-4 flex items-center gap-4">
              <img
                src={image}
                alt={title}
                className="w-20 h-20 object-cover rounded-lg border border-purple-500"
              />
              <div className="flex-1">
                <p className="text-white font-semibold text-lg">{title}</p>
                <p className="text-purple-300 text-md">
                  Price: ${finalPrice}{" "}
                  {discount > 0 && (
                    <span className="line-through text-gray-500 ml-2">${originalPrice}</span>
                  )}
                </p>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="md:col-span-1 sticky top-20">
            <OrderSummary course={title} price={originalPrice} discount={discount} />
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Billing;