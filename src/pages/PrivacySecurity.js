import React from "react";
import { Link } from "react-router-dom";

// Security & Privacy page component for ShubhGreetings
// Tailwind classes used for styling. No site header included (per request).

const SecurityPrivacy = () => {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 p-6">
      <main className="max-w-4xl mx-auto bg-white shadow-lg rounded-2xl p-8">
        {/* Top section with site name and title */}
        <div className="mb-8">
          <div className="w-full flex justify-center mt-0">
            <h1
              className="text-5xl font-bold text-center py-4 my-4  decoration-[#0A524C] underline-offset-4"
              style={{
                fontFamily: "'Great Vibes', cursive",
                color: "#0A524C",
                textShadow: "2px 2px 4px rgba(0,0,0,0.2)",
              }}
            >
              <Link to="/" style={{ color: "#0A524C", textDecoration: "none" }}>
                ShubhGreetings
              </Link>
            </h1>

          </div>

          <hr className="border-2 border-white/30 my-2" />

          <h2 className="mt-2 text-3xl font-extrabold leading-tight">Security & Privacy</h2>
          <p className="mt-3 text-gray-600">Our commitment to protecting your data and privacy.</p>
        </div>

        {/* Data security section */}
        <section className="mb-8">
          <h3 className="text-xl font-semibold mb-3">Data security</h3>
          <ul className="list-disc list-inside space-y-2 text-gray-700">
            <li>
              <strong>Data center:</strong> ShubhGreetings' applications and databases are hosted on a
              trusted cloud provider in regional data centers.
            </li>
            <li>
              <strong>Backups enabled:</strong> Automated backups are taken regularly and encrypted at
              rest to protect against accidental loss.
            </li>
            <li>
              <strong>Data erasure:</strong> Customers are controllers of their data and can request
              deletion or export in accordance with our retention policies.
            </li>
            <li>
              <strong>Encryption at rest:</strong> Customer data is encrypted at rest using industry
              standard algorithms (for example, AES-256) where supported by the hosting provider.
            </li>
            <li>
              <strong>Encryption in transit:</strong> All data transmitted between users and our
              services is encrypted using TLS 1.2 or greater.
            </li>
            <li>
              <strong>Minimal connected data:</strong> We apply principles of minimal processing and
              extract only aggregated results needed to deliver our services.
            </li>
            <li>
              <strong>Physical security:</strong> We rely on cloud provider physical security controls
              for data center protection.
            </li>
          </ul>
        </section>

        {/* Application security */}
        <section className="mb-8">
          <h3 className="text-xl font-semibold mb-3">Application security</h3>
          <ul className="list-disc list-inside space-y-2 text-gray-700">
            <li>
              <strong>Secure development lifecycle:</strong> Security is integrated into development
              with code reviews, dependency scanning, and automated tests.
            </li>
            <li>
              <strong>Authentication & authorization:</strong> We support strong password policies and
              multi-factor authentication where applicable. Role-based access controls limit data
              access.
            </li>
            <li>
              <strong>Vulnerability management:</strong> Regular vulnerability scans and timely patching
              reduce exposure to known risks.
            </li>
            <li>
              <strong>Logging & monitoring:</strong> Systems emit security and audit logs to detect and
              investigate incidents.
            </li>
          </ul>
        </section>

        {/* Privacy & compliance */}
        <section className="mb-8">
          <h3 className="text-xl font-semibold mb-3">Privacy & compliance</h3>
          <ul className="list-disc list-inside space-y-2 text-gray-700">
            <li>
              <strong>Privacy by design:</strong> We design features to minimize data collection and
              preserve user privacy.
            </li>
            <li>
              <strong>Data subject rights:</strong> Users may request access, correction, export, or
              deletion of their personal data according to our Privacy Policy.
            </li>
            <li>
              <strong>Third-party processors:</strong> We only work with processors that meet our
              security and privacy requirements and sign appropriate data processing agreements.
            </li>
            <li>
              <strong>Legal compliance:</strong> We comply with applicable laws and regulations
              governing data protection and privacy.
            </li>
          </ul>
        </section>

        {/* Contact / Policies */}
              <section className="pt-6 border-t mt-6">
                  <p className="text-gray-600">Questions about security or privacy?{" "}
                    <Link to="/contact" className="text-indigo-600 underline">
                        Contact us
                    </Link>
                </p>

        </section>
      </main>
    </div>
  );
};

export default SecurityPrivacy;