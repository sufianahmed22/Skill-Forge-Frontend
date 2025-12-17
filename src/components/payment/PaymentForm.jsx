import React, { useState } from "react";

const PaymentForm = ({ onPay }) => {
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvc, setCvc] = useState("");
  const [loading, setLoading] = useState(false);

  // Luhn Algorithm for card validation
  const validateCardNumber = (number) => {
    const clean = number.replace(/\s+/g, "");
    let sum = 0;
    let shouldDouble = false;

    for (let i = clean.length - 1; i >= 0; i--) {
      let digit = parseInt(clean[i]);

      if (shouldDouble) {
        digit *= 2;
        if (digit > 9) digit -= 9;
      }

      sum += digit;
      shouldDouble = !shouldDouble;
    }

    return sum % 10 === 0;
  };

  const validateExpiry = (value) => {
    if (!/^\d{2}\/\d{2}$/.test(value)) return false;

    const [month, year] = value.split("/").map(Number);
    const currentYear = Number(String(new Date().getFullYear()).slice(2));
    const currentMonth = new Date().getMonth() + 1;

    if (month < 1 || month > 12) return false;
    if (year < currentYear) return false;
    if (year === currentYear && month < currentMonth) return false;

    return true;
  };

  const validateCVC = (value) => /^\d{3,4}$/.test(value);

  const handleSubmit = async (e) => {
    e.preventDefault();

    // FRONTEND VALIDATION
    if (!validateCardNumber(cardNumber)) {
      alert("❌ Invalid card number");
      return;
    }
    if (!validateExpiry(expiry)) {
      alert("❌ Invalid expiry date. Format: MM/YY");
      return;
    }
    if (!validateCVC(cvc)) {
      alert("❌ Invalid CVC");
      return;
    }

    setLoading(true);

    try {
      await onPay({ cardNumber, expiry, cvc });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-gradient-to-br from-[#1a1a40] via-[#0f0f2f] to-[#0c0c1f] text-white rounded-2xl p-6 shadow-lg border border-purple-500 space-y-4"
    >
      <h2 className="text-xl font-bold mb-4 text-purple-400">Payment Details</h2>

      <div>
        <label className="block text-sm text-gray-300 mb-1">Card Number</label>
        <input
          type="text"
          placeholder="1234 5678 9012 3456"
          value={cardNumber}
          onChange={(e) => setCardNumber(e.target.value)}
          className="w-full p-3 rounded-lg bg-gray-900 border border-gray-700 focus:border-purple-400 outline-none"
          required
        />
      </div>

      <div className="flex gap-4">
        <div className="flex-1">
          <label className="block text-sm text-gray-300 mb-1">Expiry</label>
          <input
            type="text"
            placeholder="MM/YY"
            value={expiry}
            onChange={(e) => setExpiry(e.target.value)}
            className="w-full p-3 rounded-lg bg-gray-900 border border-gray-700 focus:border-purple-400 outline-none"
            required
          />
        </div>

        <div className="flex-1">
          <label className="block text-sm text-gray-300 mb-1">CVC</label>
          <input
            type="text"
            placeholder="123"
            value={cvc}
            onChange={(e) => setCvc(e.target.value)}
            className="w-full p-3 rounded-lg bg-gray-900 border border-gray-700 focus:border-purple-400 outline-none"
            required
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={loading}
        className={`w-full font-bold py-3 rounded-lg transition 
          ${loading ? "bg-purple-900 cursor-not-allowed" : "bg-purple-600 hover:bg-purple-700"}
        `}
      >
        {loading ? (
          <div className="flex items-center justify-center gap-2">
            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            Processing...
          </div>
        ) : (
          "Pay Now"
        )}
      </button>
    </form>
  );
};

export default PaymentForm;
