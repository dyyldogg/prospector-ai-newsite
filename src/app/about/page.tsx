export default function About() {
  return (
    <div className="pt-24 pb-24">
      <div className="mx-auto max-w-3xl px-6">
        <h1 className="text-4xl font-bold">About Prospector AI</h1>
        <p className="mt-4 text-lg text-stone-400">
          AI-powered lead enrichment for real estate professionals.
        </p>

        <div className="mt-12 space-y-8 text-stone-300">
          <section>
            <h2 className="text-xl font-semibold text-amber-500/90">Our Mission</h2>
            <p className="mt-3 leading-relaxed">
              Prospector AI was founded to solve a simple problem: real estate agents spend too much time 
              chasing outdated leads and not enough time closing deals. We combine public records, property 
              data, and AI verification to give agents in Los Angeles and beyond the cleanest, most actionable 
              lead enrichment available.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-amber-500/90">What We Do</h2>
            <p className="mt-3 leading-relaxed">
              We offer prospecting and lead enrichment software for real estate agents. Our platform 
              provides owner contact information, equity estimates, transaction history, and property 
              details—all verified and updated regularly. Agents use Prospector AI to build targeted 
              lists of motivated sellers, reduce skip-tracing costs, and increase conversion rates.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-amber-500/90">Our Location</h2>
            <p className="mt-3 leading-relaxed">
              Prospector AI is headquartered in downtown Los Angeles at 555 W 5th St, Suite 3400, 
              Los Angeles, CA 90013. We serve real estate professionals throughout the Greater Los 
              Angeles area, including LA County, Orange County, and the Inland Empire.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-amber-500/90">Contact Us</h2>
            <p className="mt-3 leading-relaxed">
              For questions about our services or to schedule a demo, reach out at{" "}
              <a href="mailto:contact@prospector-ai.com" className="text-amber-500/90 hover:underline">
                contact@prospector-ai.com
              </a>
              . You can also visit our{" "}
              <a href="/contact" className="text-amber-500/90 hover:underline">
                Contact page
              </a>{" "}
              for more ways to get in touch.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
