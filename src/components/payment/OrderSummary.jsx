//components/payment/OrderSummary.jsx

import React from "react";

const OrderSummary = ({ course, price, discount = 0 }) => {
  const finalPrice = price - discount;

  return (
    <div className="bg-gradient-to-br from-panel to-panel-raised text-spark rounded-2xl p-6 shadow-lg border border-line">
      <h2 className="text-xl font-bold mb-4 text-ember-hot">Order Summary</h2>

      <div className="space-y-3">
        <div className="flex justify-between">
          <span className="text-steel">Course</span>
          <span className="font-medium">{course}</span>
        </div>

        <div className="flex justify-between">
          <span className="text-steel">Price</span>
          <span>${price}</span>
        </div>

        {discount > 0 && (
          <div className="flex justify-between text-green-400">
            <span>Discount</span>
            <span>- ${discount}</span>
          </div>
        )}

        <div className="border-t border-line pt-3 flex justify-between text-lg font-semibold text-steel">
          <span>Total</span>
          <span>${finalPrice}</span>
        </div>
      </div>
    </div>
  );
};

export default OrderSummary;
