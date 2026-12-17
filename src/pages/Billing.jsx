// pages/Billing.jsx
import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import OrderSummary from "../components/payment/OrderSummary";
import API from "../api";
import { useDispatch, useSelector } from "react-redux";
import { startCourseCheckout, resetPaymentState } from "../redux/slices/paymentSlice";
import { ShieldCheck } from "lucide-react";
import Seo from "../components/Seo";

const Billing = () => {
  const { category } = useParams(); // course _id
  const courseId = category;
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.currentUser);
  const { loading } = useSelector((state) => state.payment);

  const [course, setCourse] = useState(null);
  const [pageLoading, setPageLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchCourse = async () => {
      if (!courseId) {
        setError("Invalid course ID");
        setPageLoading(false);
        return;
      }
      try {
        const res = await API.get(`/courses/${courseId}`);
        setCourse(res.data);
      } catch (err) {
        console.error(err);
        setError(err?.response?.data?.message || "Course not found");
      } finally {
        setPageLoading(false);
      }
    };
    fetchCourse();
    return () => dispatch(resetPaymentState());
  }, [courseId, dispatch]);

  const handleCheckout = async () => {
    if (!user) {
      alert("Please log in to complete purchase");
      navigate("/login");
      return;
    }

    dispatch(startCourseCheckout({ courseId }))
      .unwrap()
      .then(({ url }) => {
        window.location.href = url; // off to Stripe's hosted checkout page
      })
      .catch((err) => {
        alert("❌ Could not start checkout: " + err);
      });
  };

  if (pageLoading) {
    return (
      <>
        <Seo title="Checkout" path={`/billing/${courseId}`} noIndex />
        <Header />
        <div className="min-h-screen bg-ink text-spark flex items-center justify-center">
          <p className="text-2xl">Loading billing details...</p>
        </div>
        <Footer />
      </>
    );
  }

  if (error || !course) {
    return (
      <>
        <Seo title="Checkout" path={`/billing/${courseId}`} noIndex />
        <Header />
        <div className="min-h-screen bg-ink text-spark flex items-center justify-center">
          <h1 className="text-2xl text-ember-hot">{error}</h1>
        </div>
        <Footer />
      </>
    );
  }

  const { title, originalPrice, finalPrice, image } = course;
  const discount = (originalPrice || 0) - (finalPrice || 0);
  const alreadyPurchased = user?.purchasedCourses?.includes(courseId);

  return (
    <>
      <Seo title={`Checkout — ${title}`} path={`/billing/${courseId}`} noIndex />
      <Header />
      <div className="min-h-screen bg-ink text-spark px-6 py-12">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Left Column */}
          <div className="md:col-span-2 space-y-8">
            <h2 className="text-4xl font-bold text-spark mb-6">Complete Your Purchase</h2>

            <div className="mb-8">
              <h3 className="text-lg font-medium text-ember-hot mb-2">You are purchasing:</h3>
              <p className="text-spark text-xl font-bold">{title}</p>
            </div>

            <div className="bg-panel border border-line rounded-xl p-4 flex items-center gap-4">
              <img
                src={image}
                alt={title}
                loading="lazy"
                decoding="async"
                className="w-20 h-20 object-cover rounded-lg border border-line"
              />
              <div className="flex-1">
                <p className="text-spark font-semibold text-lg">{title}</p>
                <p className="text-steel text-md">
                  Price: ${finalPrice}{" "}
                  {discount > 0 && (
                    <span className="line-through text-steel-dim ml-2">${originalPrice}</span>
                  )}
                </p>
              </div>
            </div>

            {alreadyPurchased ? (
              <div className="bg-green-900/30 border border-green-500 rounded-xl p-4 text-green-300">
                You already own this course.{" "}
                <button
                  className="underline text-green-200"
                  onClick={() => navigate(`/student/${encodeURIComponent(title)}`)}
                >
                  Go to course
                </button>
              </div>
            ) : (
              <button
                onClick={handleCheckout}
                disabled={loading}
                className={`w-full font-bold py-4 rounded-lg transition flex items-center justify-center gap-2 ${
                  loading ? "bg-panel-raised cursor-not-allowed" : "bg-ember-core hover:bg-ember-core-dim"
                }`}
              >
                {loading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Redirecting to secure checkout...
                  </>
                ) : (
                  <>
                    <ShieldCheck size={20} /> Proceed to Secure Checkout
                  </>
                )}
              </button>
            )}

            <p className="text-sm text-steel-dim text-center">
              You'll be taken to Stripe's secure payment page. Card details are entered
              there and never pass through our servers.
            </p>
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
