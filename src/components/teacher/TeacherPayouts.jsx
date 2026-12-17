import React, { useEffect, useState, useCallback } from "react";
import { FaWallet, FaCheckCircle, FaExclamationCircle } from "react-icons/fa";
import { loadConnectAndInitialize } from "@stripe/connect-js";
import {
  ConnectComponentsProvider,
  ConnectAccountOnboarding,
  ConnectNotificationBanner,
} from "@stripe/react-connect-js";
import API from "../../api";

// Lets a teacher connect (or finish connecting) a Stripe account so their
// course sales can pay out to them directly. This is the EMBEDDED
// onboarding flow (Connect.js) — the teacher never leaves the site.
// Status comes from GET /api/payment/connect/status, which reflects what
// the v2.core.account.updated thin-event webhook has recorded — see
// Backend/controllers/paymentController.js.
const TeacherPayouts = () => {
  const [status, setStatus] = useState(null); // { hasAccount, onboarded }
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [connectInstance, setConnectInstance] = useState(null);
  const [onboardingDone, setOnboardingDone] = useState(false);

  const loadStatus = async () => {
    try {
      const res = await API.get("/payment/connect/status");
      setStatus(res.data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load payout status");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadStatus();
  }, []);

  // The component fetches a fresh client secret itself whenever it needs
  // one (first mount, and again if a session expires mid-onboarding) —
  // this callback is what it calls to get one.
  const fetchClientSecret = useCallback(async () => {
    const res = await API.post("/payment/connect/account-session");
    return res.data.clientSecret;
  }, []);

  const handleConnect = async () => {
    setError("");
    try {
      const publishableKey = import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY;
      if (!publishableKey) {
        setError("Payouts aren't configured yet (missing Stripe publishable key).");
        return;
      }
      const instance = loadConnectAndInitialize({
        publishableKey,
        fetchClientSecret,
        appearance: {
          overlays: "dialog",
          variables: { colorPrimary: "#ff6a3d" },
        },
      });
      setConnectInstance(instance);
    } catch (err) {
      setError(err.message || "Failed to start payout onboarding");
    }
  };

  const handleOnboardingExit = () => {
    setOnboardingDone(true);
    setConnectInstance(null);
    loadStatus();
  };

  return (
    <div className="bg-panel text-spark max-w-2xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8 text-center">Payouts</h1>

      <div className="bg-gradient-to-br from-panel-raised to-panel border border-ember-core/40 rounded-3xl p-8 shadow-lg space-y-6">
        <div className="flex items-center gap-4">
          <FaWallet className="text-3xl text-ember-hot" />
          <div>
            <h2 className="font-semibold text-lg">Stripe payout account</h2>
            <p className="text-steel text-sm">
              Your share of each course sale is paid out here. The platform keeps a
              commission and the rest settles directly to this account.
            </p>
          </div>
        </div>

        {loading ? (
          <p className="text-steel">Checking status…</p>
        ) : status?.onboarded ? (
          <div className="flex items-center gap-2 text-green-400 font-medium">
            <FaCheckCircle /> Payouts are set up — your courses can be purchased.
          </div>
        ) : connectInstance ? (
          <div className="bg-panel rounded-xl overflow-hidden">
            <ConnectComponentsProvider connectInstance={connectInstance}>
              <ConnectNotificationBanner />
              <ConnectAccountOnboarding onExit={handleOnboardingExit} />
            </ConnectComponentsProvider>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-amber-400 font-medium">
              <FaExclamationCircle />
              {onboardingDone
                ? "Almost there — pick up where you left off to finish onboarding."
                : status?.hasAccount
                ? "Almost there — finish onboarding to start selling."
                : "Not set up yet — your courses can't be purchased until you do this."}
            </div>
            <button
              onClick={handleConnect}
              className="px-6 py-3 rounded-lg font-semibold transition-colors bg-ember-core hover:bg-ember-core-dim text-spark"
            >
              {status?.hasAccount ? "Continue payout setup" : "Set up payouts with Stripe"}
            </button>
          </div>
        )}

        {error && <p className="text-ember-hot text-sm">{error}</p>}
      </div>
    </div>
  );
};

export default TeacherPayouts;
