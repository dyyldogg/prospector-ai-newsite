export default function Contact() {
  return (
    <div className="pt-24 pb-24">
      <div className="mx-auto max-w-3xl px-6">
        <h1 className="text-4xl font-bold">Contact Us</h1>
        <p className="mt-4 text-lg text-stone-400">
          Get in touch with the Prospector AI team. We typically respond within 24 hours.
        </p>

        <div className="mt-12 grid gap-12 md:grid-cols-2">
          <div className="rounded-xl border border-[#1e293b]/50 bg-[#151a22]/50 p-6">
            <h2 className="text-lg font-semibold text-amber-500/90">Business Address</h2>
            <address className="mt-4 not-italic text-stone-400">
              Prospector AI<br />
              555 W 5th St, Suite 3400<br />
              Los Angeles, CA 90013
            </address>
          </div>

          <div className="rounded-xl border border-[#1e293b]/50 bg-[#151a22]/50 p-6">
            <h2 className="text-lg font-semibold text-amber-500/90">Email</h2>
            <p className="mt-4">
              <a
                href="mailto:contact@prospector-ai.com"
                className="text-amber-500/90 hover:underline"
              >
                contact@prospector-ai.com
              </a>
            </p>
            <p className="mt-2 text-sm text-stone-500">
              For sales inquiries, support, and general questions
            </p>
          </div>
        </div>

        <div className="mt-12 rounded-xl border border-[#1e293b]/50 bg-[#151a22]/50 p-6">
          <h2 className="text-lg font-semibold text-amber-500/90">Phone</h2>
          <p className="mt-4 text-stone-400">
            Call us for a demo or to discuss your prospecting needs. Our team is available 
            Monday through Friday, 9am–6pm PT.
          </p>
          <p className="mt-4">
            <a
              href="tel:+18005551234"
              className="text-xl font-medium text-amber-500/90 hover:underline"
            >
              (800) 555-1234
            </a>
          </p>
        </div>

        <div className="mt-12">
          <h2 className="text-lg font-semibold text-amber-500/90">Request a Demo</h2>
          <p className="mt-2 text-stone-400">
            Interested in seeing Prospector AI in action? Email us at{" "}
            <a href="mailto:contact@prospector-ai.com" className="text-amber-500/90 hover:underline">
              contact@prospector-ai.com
            </a>{" "}
            with &quot;Demo Request&quot; in the subject line, and we&apos;ll schedule a walkthrough of our 
            lead enrichment platform.
          </p>
        </div>
      </div>
    </div>
  );
}
