import React from "react";
import LegalPageLayout from "../components/LegalPageLayout";

const RefundPolicy = () => (
  <LegalPageLayout
    title="Refund Policy"
    description="How refunds work for course purchases and subscriptions on Skill Forge."
    path="/refund-policy"
    lastUpdated="December 2026"
  >
    <p>
      We want you to feel good about what you buy. Here's how refunds work for the two
      ways you can pay on Skill Forge.
    </p>

    <h2>Single-course purchases</h2>
    <p>
      If a course isn't what you expected, contact us within 7 days of purchase and we'll
      review it on a case-by-case basis — for example, if you've completed only a small
      part of the course. We can't offer a refund once a course has been substantially
      completed or its final project submitted.
    </p>

    <h2>Subscriptions</h2>
    <p>
      You can cancel your subscription at any time from your billing settings — cancelling
      stops future renewal, but you keep access for the rest of the period you already paid
      for. We don't prorate or refund the current billing period, except where required by
      law.
    </p>

    <h2>How refunds are issued</h2>
    <p>
      Approved refunds are returned to the original payment method through Stripe and
      typically appear within 5–10 business days, depending on your bank.
    </p>

    <h2>A course that gets removed</h2>
    <p>
      If a course you purchased is later taken down from the catalog, you keep the access
      you already have — removal only affects new purchases, not students already enrolled.
    </p>

    <h2>Requesting a refund</h2>
    <p>
      Email us with your account email and the course or subscription in question at{" "}
      <a href="mailto:support@skillforge.example">support@skillforge.example</a>, and we'll
      get back to you.
    </p>
  </LegalPageLayout>
);

export default RefundPolicy;
