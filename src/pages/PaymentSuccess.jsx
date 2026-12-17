// src/pages/PaymentSuccess.jsx
import React, { useEffect, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { CheckCircle2, Loader2 } from "lucide-react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import API from "../api";
import { fetchCurrentUser } from "../redux/slices/authSlice";
import Seo from "../components/Seo";

// Stripe redirects here after a successful Checkout. The webhook is the
// real source of truth for granting access (it can arrive slightly before
// or after this redirect), so this page polls briefly for the session to
// show as paid and refreshes the logged-in user to pick up the change.
const PaymentSuccess = () => {
  const [searchParams] = useSearchParams();
  const sessionId = searchParams.get("session_id");
  const dispatch = useDispatch();

  const [status, setStatus] = useState("checking"); // checking | paid | pending | error
  const [type, setType] = useState(null);

  useEffect(() => {
    if (!sessionId) {
      setStatus("error");
      return;
    }

    let cancelled = false;
    let attempts = 0;

    const poll = async () => {
      attempts += 1;
      try {
        const res = await API.get(`/payment/session/${sessionId}`);
        if (cancelled) return;

        setType(res.data.type);

        if (res.data.status === "paid" || res.data.status === "no_payment_required") {
          setStatus("paid");
          dispatch(fetchCurrentUser());
          return;
        }

        if (attempts < 6) {
          setTimeout(poll, 1500);
        } else {
          setStatus("pending");
        }
      } catch {
        if (!cancelled) setStatus("error");
      }
    };

    poll();
    return () => {
      cancelled = true;
    };
  }, [sessionId, dispatch]);

  return (
    <>
      <Seo title="Payment confirmation" path="/payment/success" noIndex />
      <Header />
      <div className="min-h-screen bg-ink text-spark flex items-center justify-center px-6">
        <div className="max-w-lg w-full text-center bg-gradient-to-br from-panel to-panel-raised border border-line rounded-2xl p-10 shadow-[0_0_25px_rgba(138,63,252,0.25)]">
          {status === "checking" && (
            <>
              <Loader2 className="w-12 h-12 mx-auto mb-4 animate-spin text-ember-hot" />
              <h1 className="text-2xl font-bold text-spark mb-2">Confirming your payment...</h1>
              <p className="text-steel">This only takes a moment.</p>
            </>
          )}

          {status === "paid" && (
            <>
              <CheckCircle2 className="w-14 h-14 mx-auto mb-4 text-green-400" />
              <h1 className="text-2xl font-bold text-spark mb-2">Payment successful!</h1>
              <p className="text-steel mb-6">
                {type === "subscription"
                  ? "Your subscription is now active."
                  : "Your course has been added to your account."}
              </p>
              <Link
                to={type === "subscription" ? "/courses" : "/"}
                className="inline-block bg-ember-core hover:bg-ember-core-dim px-6 py-3 rounded-lg font-bold transition"
              >
                {type === "subscription" ? "Browse courses" : "Go to dashboard"}
              </Link>
            </>
          )}

          {status === "pending" && (
            <>
              <h1 className="text-2xl font-bold text-spark mb-2">Almost there</h1>
              <p className="text-steel mb-6">
                Stripe is still finalizing your payment. This page will update automatically
                once it's confirmed — you can also check back in a minute.
              </p>
              <Link to="/" className="underline text-steel">
                Back to home
              </Link>
            </>
          )}

          {status === "error" && (
            <>
              <h1 className="text-2xl font-bold mb-2 text-ember-hot">Something went wrong</h1>
              <p className="text-steel mb-6">
                We couldn't confirm this checkout session. If you were charged, contact support
                and we'll sort it out.
              </p>
              <Link to="/" className="underline text-steel">
                Back to home
              </Link>
            </>
          )}
        </div>
      </div>
      <Footer />
    </>
  );
};

export default PaymentSuccess;
