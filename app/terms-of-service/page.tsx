import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service | meSothing",
  description:
    "Terms and conditions for using the meSothing website, property information and enquiry services.",
  alternates: { canonical: "/terms-of-service" },
};

export default function TermsOfServicePage() {
  return (
    <main className="wrap rise max-w-4xl py-12 sm:py-16">
      <p className="text-xs font-semibold uppercase tracking-[.25em] text-gold">
        meSothing · Legal
      </p>
      <h1 className="mt-3 text-3xl font-semibold sm:text-5xl">Terms of Service</h1>
      <p className="mt-3 text-sm text-neutral-400">
        Last updated: 31 December 2026
      </p>

      <div className="mt-8 space-y-7 text-sm leading-7 text-neutral-300 sm:text-base">
        <section>
          <h2 className="text-xl font-semibold text-white">1. About these terms</h2>
          <p className="mt-2">
            These Terms of Service apply when you visit or use the meSothing
            website, including its property listings, information pages,
            calculators and enquiry features (the “Services”). By using the
            Services, you agree to these terms. If you do not agree, please do
            not use the Services.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-white">2. What meSothing provides</h2>
          <p className="mt-2">
            meSothing provides property-related information and a way to send
            enquiries or request assistance with property details and site
            visits. The role of meSothing in relation to a particular property
            or project may vary. Unless a separate written agreement says
            otherwise, the website itself is an information and enquiry
            platform; it is not a sale deed, allotment letter, booking
            confirmation, loan approval or guarantee that a property is
            available.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-white">3. Property information and independent verification</h2>
          <p className="mt-2">
            Property descriptions, photographs, maps, sizes, prices, approvals,
            amenities, availability, distances, development plans and other
            details may be provided by property owners, developers or other
            sources and may change. We aim to keep information useful and
            current, but do not guarantee that every item is complete, accurate
            or up to date.
          </p>
          <p className="mt-2">
            Before paying money or making a decision, independently verify the
            property's title, ownership, boundaries, land use, approvals,
            applicable RERA registration, taxes, charges, payment terms and
            all project documents with the relevant authorities and qualified
            professionals. Do not rely only on website content or verbal
            statements.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-white">4. No investment or legal guarantee</h2>
          <p className="mt-2">
            Website content, calculators, examples and estimates are for
            general information only. They are not financial, legal, tax or
            investment advice. Property values, rental income, loan eligibility,
            returns and future development are not guaranteed. Actual results
            may differ. Please obtain independent professional advice before
            making a financial or legal commitment.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-white">5. Enquiries and communication</h2>
          <p className="mt-2">
            When you submit an enquiry, you confirm that the contact details
            and information you provide are accurate and that you are
            authorised to share them. You agree that meSothing may use those
            details to respond to your enquiry and communicate with you about
            the property or service requested. Sending an enquiry does not
            create a purchase, brokerage or other binding transaction.
          </p>
          <p className="mt-2">
            Our handling of personal information is explained in our{" "}
            <a className="text-gold underline underline-offset-4" href="/privacy-policy.html">
              Privacy Policy
            </a>.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-white">6. User accounts and login</h2>
          <p className="mt-2">
            Some features require you to create or sign in to a meSothing
            account. You must provide accurate information, use an email
            address you are authorised to access, and complete any email
            verification required for your account. You are responsible for
            keeping your sign-in credentials and devices secure and for
            activity carried out through your account. Notify us promptly if
            you believe your account has been accessed without permission.
          </p>
          <p className="mt-2">
            You must not share, sell or transfer your account, impersonate
            another person, attempt to access another user's account, bypass
            authentication or misuse password-reset or verification features.
            You may stop using your account at any time and may request
            account or personal-data deletion through the process described
            in our Privacy Policy, subject to applicable legal requirements
            and information we are permitted or required to retain.
          </p>
          <p className="mt-2">
            We may restrict, suspend or terminate account access where
            reasonably necessary to protect users or the Services, investigate
            suspected fraud or unauthorised activity, address a breach of
            these terms, or comply with law. Where appropriate and legally
            permitted, we will provide notice.
          </p>
          <p className="mt-2">
            Email and Google sign-in are provided through third-party
            authentication services. Your use of Google sign-in is also
            subject to Google's applicable terms and privacy policy. Our
            handling of account information is described in the{" "}
            <a className="text-gold underline underline-offset-4" href="/privacy-policy.html">
              Privacy Policy
            </a>.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-white">7. Acceptable use</h2>
          <p className="mt-2">
            You must not misuse the Services, submit false or misleading
            enquiries, impersonate another person, interfere with the website,
            attempt unauthorised access, introduce malicious code, or use
            website content in a way that violates another person's rights or
            applicable law.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-white">8. Third-party services and links</h2>
          <p className="mt-2">
            The website may link to third-party websites, maps, messaging
            services or other tools. Those services are controlled by their
            respective providers and may have separate terms and privacy
            policies. We are not responsible for their content, availability
            or practices.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-white">9. Website content and intellectual property</h2>
          <p className="mt-2">
            Unless otherwise stated, the website's branding, text, design and
            original materials belong to meSothing or are used with permission.
            You may use the Services for personal, lawful purposes. You must
            not copy, republish, commercially exploit or modify protected
            content without permission, except where applicable law allows it.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-white">10. Availability and limitation</h2>
          <p className="mt-2">
            We may update, suspend or discontinue any part of the Services.
            To the extent permitted by applicable law, meSothing is not liable
            for indirect or consequential loss arising from use of, or
            inability to use, the website or reliance on third-party property
            information. Nothing in these terms excludes liability that cannot
            lawfully be excluded.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-white">11. Changes to these terms</h2>
          <p className="mt-2">
            We may revise these terms when the Services or applicable
            requirements change. The updated version will be published on
            this page with a revised “Last updated” date. Continued use of the
            Services after an update means you accept the revised terms.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-white">12. Governing law and contact</h2>
          <p className="mt-2">
            These terms are governed by the laws of India. Subject to
            applicable law, courts in Jaipur, Rajasthan, India will have
            jurisdiction over disputes relating to these terms.
          </p>
          <p className="mt-2">
            For questions about these terms, contact meSothing on WhatsApp at{" "}
            <a
              className="text-gold underline underline-offset-4"
              href="https://wa.me/919950646443"
              target="_blank"
              rel="noopener noreferrer"
            >
              +91 99506 46443
            </a>.
          </p>
        </section>
      </div>
    </main>
  );
}
