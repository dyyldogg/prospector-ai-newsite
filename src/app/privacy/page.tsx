export default function Privacy() {
  return (
    <div className="pt-24 pb-24">
      <div className="mx-auto max-w-3xl px-6">
        <h1 className="text-4xl font-bold">Privacy Policy</h1>
        <p className="mt-2 text-stone-500">Last updated: February 11, 2025</p>

        <div className="mt-12 space-y-8 text-stone-400 text-sm leading-relaxed">
          <section>
            <h2 className="text-lg font-semibold text-stone-200">1. Introduction</h2>
            <p className="mt-3">
              Prospector AI (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;) operates the website at prospector-ai.com and 
              provides lead enrichment services for real estate professionals. This Privacy Policy describes 
              how we collect, use, and protect your information when you use our services.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-stone-200">2. Information We Collect</h2>
            <p className="mt-3">
              We may collect information you provide directly, such as your name, email address, 
              phone number, company name, and billing information when you sign up for our services 
              or contact us. We also collect usage data and cookies when you visit our website.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-stone-200">3. How We Use Your Information</h2>
            <p className="mt-3">
              We use the information we collect to provide, maintain, and improve our services; to 
              process transactions; to communicate with you about your account; and to comply with 
              legal obligations.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-stone-200">4. Data Sharing</h2>
            <p className="mt-3">
              We do not sell your personal information. We may share information with service 
              providers who assist us in operating our business, and when required by law.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-stone-200">5. Data Security</h2>
            <p className="mt-3">
              We implement appropriate technical and organizational measures to protect your 
              personal information against unauthorized access, alteration, disclosure, or destruction.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-stone-200">6. Your Rights</h2>
            <p className="mt-3">
              Depending on your location, you may have rights to access, correct, or delete your 
              personal information. Contact us at contact@prospector-ai.com to exercise these rights.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-stone-200">7. Contact Us</h2>
            <p className="mt-3">
              For questions about this Privacy Policy, contact us at{" "}
              <a href="mailto:contact@prospector-ai.com" className="text-amber-500/90 hover:underline">
                contact@prospector-ai.com
              </a>
              , or write to us at Prospector AI, 555 W 5th St, Suite 3400, Los Angeles, CA 90013.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
