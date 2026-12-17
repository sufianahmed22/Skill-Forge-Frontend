// src/pages/Pricing.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { CheckCircle2 } from "lucide-react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Seo from "../components/Seo";
import { startSubscriptionCheckout, openBillingPortal } from "../redux/slices/paymentSlice";

const plans = [
  {
    key: "monthly",
    name: "Personal Monthly",
    price: "$12",
    period: "/ month",
    description: "All-access, billed monthly — cancel anytime.",
    features: [
      "Access to every course on Skill Forge",
      "New courses added regularly",
      "Certificates of completion",
      "Cancel anytime",
    ],
  },
  {
    key: "annual",
    name: "Personal Annual",
    price: "$96",
    period: "/ year",
    badge: "Best value — save 33%",
    description: "Same all-access plan, billed yearly for less.",
    features: [
      "Everything in Monthly",
      "Works out to $8/month",
      "Priority support",
      "Cancel anytime",
    ],
  },
  {
    key: "enterprise",
    name: "Enterprise",
    price: "Contact Sales",
    period: "",
    description: "For teams and organizations — 20+ people.",
    features: [
      "Multiple seats, centralized billing",
      "Dedicated onboarding",
      "Custom content & reporting",
    ],
  },
];

const Pricing = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((state) => state.auth.currentUser);
  const { loading } = useSelector((state) => state.payment);

  const isActiveSubscriber =
    user?.subscriptionStatus === "active" || user?.subscriptionStatus === "trialing";

  const handleSubscribe = (planKey) => {
    if (!user) {
      alert("Please log in to subscribe");
      navigate("/login");
      return;
    }

    dispatch(startSubscriptionCheckout({ plan: planKey }))
      .unwrap()
      .then(({ url }) => {
        window.location.href = url;
      })
      .catch((err) => alert("❌ Could not start checkout: " + err));
  };

  const handleManageSubscription = () => {
    dispatch(openBillingPortal())
      .unwrap()
      .then(({ url }) => {
        window.location.href = url;
      })
      .catch((err) => alert("❌ Could not open billing portal: " + err));
  };

  return (
    <>
      <Seo
        title="Pricing"
        description="All-access subscription plans for Skill Forge — monthly or annual, cancel anytime, full access to every course."
        path="/pricing"
      />
      <Header />
      <div className="min-h-screen bg-ink text-spark px-6 py-16">
        <div className="max-w-6xl mx-auto text-center mb-12">
          <h1 className="text-4xl font-bold text-spark mb-3">All-Access Plans</h1>
          <p className="text-steel">
            Unlimited access to every course on Skill Forge, on a plan that fits you.
          </p>

          {isActiveSubscriber && (
            <div className="mt-6 inline-block bg-green-900/30 border border-green-500 rounded-xl px-6 py-3 text-green-300">
              You're on the {user.subscriptionPlan === "annual" ? "Annual" : "Monthly"} plan.{" "}
              <button onClick={handleManageSubscription} className="underline text-green-200">
                Manage subscription
              </button>
            </div>
          )}
        </div>

        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan) => (
            <div
              key={plan.key}
              className={`relative bg-gradient-to-br from-panel to-panel-raised border rounded-2xl p-6 shadow-lg transition ${
                plan.badge ? "border-ember-core/60 shadow-[0_0_25px_rgba(255,77,141,0.3)]" : "border-line"
              }`}
            >
              {plan.badge && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-ember-core text-xs font-semibold px-3 py-1 rounded-full">
                  {plan.badge}
                </span>
              )}
              <h3 className="text-xl font-bold text-spark mb-1">{plan.name}</h3>
              <p className="text-steel text-sm mb-4">{plan.description}</p>
              <div className="mb-6">
                <span className="text-3xl font-extrabold">{plan.price}</span>
                <span className="text-steel ml-1">{plan.period}</span>
              </div>

              <ul className="space-y-2 mb-8 text-sm text-steel">
                {plan.features.map((f, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <CheckCircle2 size={16} className="text-green-400 shrink-0" /> {f}
                  </li>
                ))}
              </ul>

              {plan.key === "enterprise" ? (
                <a
                  href="mailto:sales@skillforge.example"
                  className="block text-center w-full font-bold py-3 rounded-lg border border-line hover:bg-panel-raised/40 transition"
                >
                  Contact Sales
                </a>
              ) : isActiveSubscriber ? (
                <button
                  disabled
                  className="w-full font-bold py-3 rounded-lg bg-panel-raised cursor-not-allowed"
                >
                  {user.subscriptionPlan === plan.key ? "Current Plan" : "Already Subscribed"}
                </button>
              ) : (
                <button
                  onClick={() => handleSubscribe(plan.key)}
                  disabled={loading}
                  className={`w-full font-bold py-3 rounded-lg transition ${
                    loading ? "bg-panel-raised cursor-not-allowed" : "bg-ember-core hover:bg-ember-core-dim"
                  }`}
                >
                  {loading ? "Redirecting..." : "Subscribe"}
                </button>
              )}
            </div>
          ))}
        </div>

        <p className="text-center text-sm text-steel-dim mt-10">
          Payments are handled securely by Stripe — card details never pass through our servers.
        </p>
      </div>
      <Footer />
    </>
  );
};

export default Pricing;
