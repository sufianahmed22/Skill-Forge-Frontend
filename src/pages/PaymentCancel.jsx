// src/pages/PaymentCancel.jsx
import React from "react";
import { Link } from "react-router-dom";
import { XCircle } from "lucide-react";
import Header from "../components/Header";
import Seo from "../components/Seo";
import Footer from "../components/Footer";

const PaymentCancel = () => (
  <>
    <Seo title="Checkout cancelled" path="/payment/cancel" noIndex />
    <Header />
    <div className="min-h-screen bg-ink text-spark flex items-center justify-center px-6">
      <div className="max-w-lg w-full text-center bg-gradient-to-br from-panel to-panel-raised border border-line rounded-2xl p-10 shadow-[0_0_25px_rgba(138,63,252,0.25)]">
        <XCircle className="w-14 h-14 mx-auto mb-4 text-red-400" />
        <h1 className="text-2xl font-bold text-spark mb-2">Checkout cancelled</h1>
        <p className="text-steel mb-6">
          No charge was made. You can try again whenever you're ready.
        </p>
        <Link
          to="/courses"
          className="inline-block bg-ember-core hover:bg-ember-core-dim px-6 py-3 rounded-lg font-bold transition"
        >
          Back to courses
        </Link>
      </div>
    </div>
    <Footer />
  </>
);

export default PaymentCancel;
