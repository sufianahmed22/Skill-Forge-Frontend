import React from "react";
import { useSelector } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import { ShoppingBag, ArrowRight } from "lucide-react";

const CourseSidebar = ({ decodedCategory, courseId, finalPrice, originalPrice }) => {
  const navigate = useNavigate();

  const user = useSelector((state) => state.auth.currentUser);
  const purchasedCourses = user?.purchasedCourses || [];
  const isPurchased = purchasedCourses.includes(courseId);
  const isSubscriber =
    user?.subscriptionStatus === "active" || user?.subscriptionStatus === "trialing";
  const hasAccess = isPurchased || isSubscriber;

  const hasDiscount = originalPrice > finalPrice;

  return (
    <div className="lg:col-span-4">
      <div className="sticky top-20 bg-panel border border-line rounded-2xl overflow-hidden">
        <div className="p-6">
          {hasAccess ? (
            <>
              <h3 className="text-lg font-medium text-spark mb-2">You have access</h3>
              <p className="text-sm text-steel mb-6">
                {isPurchased ? "You own this course." : "Included in your all-access subscription."}
              </p>
              <button
                onClick={() => navigate(`/student/${encodeURIComponent(decodedCategory)}`)}
                className="w-full bg-ember-core hover:bg-ember-core-dim text-spark py-3.5 rounded-lg font-medium flex items-center justify-center gap-2 transition-colors"
              >
                Go to dashboard <ArrowRight size={16} />
              </button>
            </>
          ) : (
            <>
              <div className="flex items-baseline gap-2 mb-1">
                <span className="font-mono text-3xl text-spark">${finalPrice}</span>
                {hasDiscount && (
                  <span className="text-steel-dim line-through text-sm">${originalPrice}</span>
                )}
              </div>
              <p className="text-sm text-steel-dim mb-6">One-time purchase, lifetime access</p>

              <Link to={`/billing/${courseId}`}>
                <button className="w-full bg-ember-core hover:bg-ember-core-dim text-spark py-3.5 rounded-lg font-medium flex items-center justify-center gap-2 transition-colors mb-3">
                  <ShoppingBag size={16} /> Buy this course
                </button>
              </Link>

              <div className="flex items-center gap-3 text-steel-dim text-xs my-4">
                <div className="flex-1 h-px bg-line" />
                <span>or</span>
                <div className="flex-1 h-px bg-line" />
              </div>

              <Link
                to="/pricing"
                className="block text-center text-sm text-steel hover:text-spark border border-line hover:border-steel-dim rounded-lg py-3 transition-colors"
              >
                Get this + every course with all-access
              </Link>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default CourseSidebar;
