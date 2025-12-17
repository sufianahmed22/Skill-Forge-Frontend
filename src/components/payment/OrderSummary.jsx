//components/payment/OrderSummary.jsx

import React from "react";

const OrderSummary = ({ course, price, discount = 0 }) => {
  const finalPrice = price - discount;

  return (
    <div className="bg-gradient-to-br from-[#0f0f2f] via-[#1a1a40] to-[#0c0c1f] text-white rounded-2xl p-6 shadow-lg border border-purple-500">
      <h2 className="text-xl font-bold mb-4 text-purple-400">Order Summary</h2>

      <div className="space-y-3">
        <div className="flex justify-between">
          <span className="text-gray-300">Course</span>
          <span className="font-medium">{course}</span>
        </div>

        <div className="flex justify-between">
          <span className="text-gray-300">Price</span>
          <span>${price}</span>
        </div>

        {discount > 0 && (
          <div className="flex justify-between text-green-400">
            <span>Discount</span>
            <span>- ${discount}</span>
          </div>
        )}

        <div className="border-t border-gray-700 pt-3 flex justify-between text-lg font-semibold text-purple-300">
          <span>Total</span>
          <span>${finalPrice}</span>
        </div>
      </div>
    </div>
  );
};

export default OrderSummary;
