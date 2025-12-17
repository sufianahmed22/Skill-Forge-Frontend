// src/pages/SubscriptionBilling.jsx
import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import OrderSummary from "../components/payment/OrderSummary";
import PaymentForm from "../components/payment/PaymentForm";

// Example subscription plans
const subscriptionPlans = {
  personal: {
    name: "Personal Plan",
    price: 11.0,
    originalPrice: 15.0,
    description: "For individuals — access all courses",
    features: [
      "Access to 26,000+ top courses",
      "Certification prep",
      "Goal-focused recommendations",
      "AI-powered coding exercises",
    ],
  },
  team: {
    name: "Team Plan",
    price: 30.0,
    originalPrice: 40.0,
    description: "For small teams — 2 to 20 people",
    features: [
      "Access to 13,000+ top courses",
      "Certification prep",
      "Analytics and adoption reports",
      "AI-powered coding exercises",
    ],
  },
  enterprise: {
    name: "Enterprise Plan",
    price: "Contact Sales",
    originalPrice: "—",
    description: "For large organizations — 20+ people",
    features: [
      "Access to 30,000+ top courses",
      "Dedicated customer success team",
      "Customizable content & tech training",
      "Advanced analytics and insights",
    ],
  },
};

const SubscriptionBilling = () => {
  // Example: selecting personal plan for now
  const plan = subscriptionPlans.personal;

  return (
    <>
      <Header />
      <div className="min-h-screen bg-black text-white px-6 py-12">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Billing Section */}
          <div className="md:col-span-2">
            <h2 className="text-4xl font-bold text-white mb-6">
              Complete Your Subscription
            </h2>

            {/* Plan Details */}
            <div className="mb-8">
              <h3 className="text-lg font-medium text-purple-400 mb-2">
                You are subscribing to:
              </h3>
              <p className="text-white text-xl font-bold">{plan.name}</p>
              <p className="text-purple-300 mt-1">{plan.description}</p>
            </div>

            {/* Country Dropdown */}
            <div className="mb-8">
              <label className="block text-sm font-medium text-purple-300 mb-2">
                Country
              </label>
              <select className="w-full px-4 py-2 bg-gray-900 border border-purple-700 rounded text-white">
                <option>Pakistan</option>
                <option>USA</option>
                <option>UK</option>
              </select>
            </div>

            {/* Payment Form */}
            <PaymentForm />

            {/* Plan Features */}
            <div className="mt-12 bg-gradient-to-br from-[#0f0f2f] via-[#1a1a40] to-[#0c0c1f] border border-purple-500 rounded-2xl overflow-hidden shadow-[0_0_20px_rgba(168,85,247,0.3)] hover:shadow-[0_0_35px_rgba(168,85,247,0.5)] transition-transform duration-300 py-6 px-4">
              <h3 className="text-lg font-semibold text-white mb-4">Plan Features</h3>
              <ul className="text-purple-200 space-y-2">
                {plan.features.map((feature, i) => (
                  <li key={i}>✅ {feature}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Order Summary */}
          <OrderSummary originalPrice={plan.originalPrice} finalPrice={plan.price} />
        </div>
      </div>
      <Footer />
    </>
  );
};

export default SubscriptionBilling;
