import React from "react";
import LegalPageLayout from "../components/LegalPageLayout";

const Terms = () => (
  <LegalPageLayout
    title="Terms of Service"
    description="The terms that apply to using Skill Forge as a student, teacher, or visitor."
    path="/terms"
    lastUpdated="December 2026"
  >
    <p>
      These terms apply to anyone using Skill Forge — browsing courses, enrolling as a
      student, or teaching as an instructor. Creating an account means you agree to them.
    </p>

    <h2>Accounts</h2>
    <p>
      You're responsible for the accuracy of the information on your account and for
      keeping your password secure. One person, one account — don't share logins or
      register under someone else's name.
    </p>

    <h2>As a student</h2>
    <p>
      Buying a course or subscribing gives you access to that content for your own
      learning. Course materials, videos, and labs are for your personal use — not for
      redistribution, resale, or public posting.
    </p>

    <h2>As a teacher</h2>
    <p>
      You keep ownership of the courses you create. By publishing a course on Skill Forge,
      you're responsible for its content being accurate, original (or properly licensed),
      and not infringing anyone else's rights. You set your own pricing. Skill Forge takes
      a commission on each course sale (disclosed in your teacher dashboard) and pays out
      the remainder to your connected Stripe account.
    </p>
    <p>
      Skill Forge can remove a course from the public catalog, with a reason given to you,
      if it violates these terms or raises a serious quality or safety concern. Removal
      doesn't erase your ownership of the course or your past earnings from it.
    </p>

    <h2>Payments and refunds</h2>
    <p>
      Payments are processed by Stripe. See our{" "}
      <a href="/refund-policy">Refund Policy</a> for how refunds are handled.
    </p>

    <h2>Acceptable use</h2>
    <p>You agree not to:</p>
    <ul>
      <li>Attempt to access another user's account or data</li>
      <li>Upload malicious code or content that infringes someone else's rights</li>
      <li>Use the platform to harass, defraud, or mislead others</li>
      <li>Circumvent payment to access paid content</li>
    </ul>

    <h2>Termination</h2>
    <p>
      We may suspend or terminate an account that violates these terms. You can close your
      own account at any time by contacting us.
    </p>

    <h2>Disclaimer</h2>
    <p>
      Skill Forge is provided "as is." We work to keep the platform reliable, but we don't
      guarantee uninterrupted access or that every course will meet your expectations.
    </p>

    <h2>Changes to these terms</h2>
    <p>
      If these terms change in a meaningful way, we'll update the date at the top of this
      page.
    </p>

    <h2>Contact</h2>
    <p>
      Questions about these terms? Reach out at{" "}
      <a href="mailto:legal@skillforge.example">legal@skillforge.example</a>.
    </p>
  </LegalPageLayout>
);

export default Terms;
