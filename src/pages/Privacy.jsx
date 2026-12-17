import React from "react";
import LegalPageLayout from "../components/LegalPageLayout";

const Privacy = () => (
  <LegalPageLayout
    title="Privacy Policy"
    description="What Skill Forge collects, why, and how it's stored."
    path="/privacy"
    lastUpdated="December 2026"
  >
    <p>
      This policy explains what information Skill Forge collects when you use the site,
      why, and how it's handled. It applies whether you're browsing as a visitor, enrolled
      as a student, teaching a course, or administering the platform.
    </p>

    <h2>Information we collect</h2>
    <p>When you create an account, we collect:</p>
    <ul>
      <li>Your name and email address</li>
      <li>A securely hashed password (we never store or can see your plain-text password)</li>
      <li>Your account role (student, teacher, or superadmin)</li>
    </ul>
    <p>As you use the platform, we also keep:</p>
    <ul>
      <li>Which courses you've purchased or completed, and your quiz/final-project scores</li>
      <li>For teachers, which courses you own and your payout account status</li>
      <li>Basic, anonymous page-view counts (which pages are visited and when) to understand
        site traffic — this is not tied to your account or any cookie or visitor identifier</li>
    </ul>

    <h2>Payments</h2>
    <p>
      Course purchases and subscriptions are processed by Stripe. We never see or store your
      card details — Stripe handles that directly. We keep a record of the purchase itself
      (what was bought, when, and for how much) so your account can reflect what you own.
      Teachers are paid out through Stripe Connect; Stripe, not Skill Forge, holds the
      financial and identity information needed for that payout.
    </p>

    <h2>Where things are stored</h2>
    <ul>
      <li>Account and course data lives in our MongoDB database.</li>
      <li>
        Images and videos you or a teacher uploads (course media, profile photos) are stored
        in Supabase Storage.
      </li>
      <li>Payments and payouts are handled by Stripe, as described above.</li>
    </ul>

    <h2>Cookies and local storage</h2>
    <p>
      We don't use tracking or advertising cookies. Your login session is kept in your
      browser's local storage as a token, not a cookie, and is only ever sent back to our
      own API to authenticate your requests.
    </p>

    <h2>Who can see your data</h2>
    <p>
      Your name and purchase history are visible to you and to platform administrators. A
      teacher can only see data for students enrolled in their own courses — never your
      account details or activity on anyone else's course.
    </p>

    <h2>Your choices</h2>
    <p>
      You can ask us to delete your account and associated personal data at any time by
      contacting us (see below). We'll keep the minimum records required for legal or
      financial reasons (such as completed payment records), where applicable.
    </p>

    <h2>Changes to this policy</h2>
    <p>
      If this policy changes in a meaningful way, we'll update the date at the top of this
      page.
    </p>

    <h2>Contact</h2>
    <p>
      Questions about this policy or your data? Reach out at{" "}
      <a href="mailto:privacy@skillforge.example">privacy@skillforge.example</a>.
    </p>
  </LegalPageLayout>
);

export default Privacy;
