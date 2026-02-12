import Link from "next/link";

export default function Home() {
  return (
    <div className="pt-16">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(212,168,83,0.15),transparent)]" />
        <div className="relative mx-auto max-w-6xl px-6 py-24 md:py-32">
          <p className="mb-4 text-sm font-medium uppercase tracking-widest text-amber-500/80">Lead Enrichment for Real Estate</p>
          <h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight md:text-6xl">
            Find Your Next Deal Before{" "}
            <span className="text-amber-500/90">Your Competition</span> Does
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-stone-400">
            Prospector AI enriches property leads with verified owner contact info, equity estimates, 
            and transaction history. Built for LA agents who close more deals.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/contact"
              className="rounded-lg bg-amber-500/90 px-6 py-3 font-medium text-[#0c0f14] hover:bg-amber-400 transition-colors"
            >
              Request a Demo
            </Link>
            <Link
              href="/#features"
              className="rounded-lg border border-stone-600 px-6 py-3 font-medium text-stone-300 hover:border-amber-500/50 hover:text-amber-400/90 transition-colors"
            >
              See How It Works
            </Link>
          </div>
          <div className="mt-16 flex items-center gap-8 text-sm text-stone-500">
            <span>Trusted by agents across Greater LA</span>
            <span className="text-stone-600">•</span>
            <span>Downtown • Santa Monica • Pasadena • Burbank</span>
          </div>
        </div>
      </section>

      {/* Social Proof Bar */}
      <section className="border-y border-[#1e293b]/50 bg-[#0a0d12] py-8">
        <div className="mx-auto max-w-6xl px-6">
          <p className="text-center text-sm text-stone-500 mb-6">Serving the Los Angeles metro area</p>
          <div className="grid grid-cols-2 gap-8 text-center md:grid-cols-4">
            <div>
              <p className="text-2xl font-bold text-amber-500/90">50K+</p>
              <p className="text-sm text-stone-500">Properties Enriched</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-amber-500/90">94%</p>
              <p className="text-sm text-stone-500">Contact Accuracy</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-amber-500/90">2.4x</p>
              <p className="text-sm text-stone-500">More Qualified Leads</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-amber-500/90">LA Focus</p>
              <p className="text-sm text-stone-500">Local Market Data</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-3xl font-bold md:text-4xl">Everything you need to prospect smarter</h2>
          <p className="mt-4 max-w-2xl text-stone-400">
            One platform. Verified data. Close more listings.
          </p>
          <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: "Owner Contact Enrichment",
                desc: "Get verified phone numbers and email addresses for property owners. Skip the skip-tracing guesswork.",
              },
              {
                title: "Equity & Valuation",
                desc: "See estimated equity, loan status, and property values at a glance. Target high-equity sellers.",
              },
              {
                title: "Transaction History",
                desc: "Access sale dates, purchase prices, and deed records. Know your prospect before you call.",
              },
              {
                title: "Prop 13 & Tax Data",
                desc: "California-specific property tax and assessment data for LA County and beyond.",
              },
              {
                title: "List & CSV Export",
                desc: "Export enriched leads to your CRM or download as CSV. Works with your existing workflow.",
              },
              {
                title: "Bulk Enrichment",
                desc: "Upload addresses in bulk and enrich hundreds of leads in minutes, not hours.",
              },
            ].map((f) => (
              <div
                key={f.title}
                className="rounded-xl border border-[#1e293b]/50 bg-[#151a22]/50 p-6 transition-colors hover:border-amber-500/20"
              >
                <h3 className="font-semibold text-amber-500/90">{f.title}</h3>
                <p className="mt-2 text-sm text-stone-400">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Use Case */}
      <section className="border-t border-[#1e293b]/50 py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="rounded-2xl border border-[#1e293b]/50 bg-gradient-to-br from-[#151a22] to-[#0c0f14] p-12 md:p-16">
            <h2 className="text-2xl font-bold md:text-3xl">Built for LA agents</h2>
            <p className="mt-4 max-w-2xl text-stone-400">
              Prospector AI is purpose-built for the Los Angeles market. From Koreatown to Culver City, 
              Venice to Eagle Rock—we cover ZIP codes across LA County with accurate, up-to-date property 
              and owner data so you can focus on closing, not searching.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <span className="rounded-full bg-amber-500/10 px-4 py-2 text-sm text-amber-400/90">90001–90089</span>
              <span className="rounded-full bg-amber-500/10 px-4 py-2 text-sm text-amber-400/90">90210</span>
              <span className="rounded-full bg-amber-500/10 px-4 py-2 text-sm text-amber-400/90">91101</span>
              <span className="rounded-full bg-amber-500/10 px-4 py-2 text-sm text-amber-400/90">+ More</span>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-24">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-3xl font-bold md:text-4xl">Simple, transparent pricing</h2>
          <p className="mt-4 max-w-2xl text-stone-400">
            Pay for what you use. No long-term contracts.
          </p>
          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {[
              {
                name: "Starter",
                price: "$149",
                period: "/mo",
                features: ["500 leads/mo", "Owner contact enrichment", "Equity estimates", "CSV export"],
              },
              {
                name: "Professional",
                price: "$349",
                period: "/mo",
                features: ["2,000 leads/mo", "Everything in Starter", "Transaction history", "Bulk upload", "CRM integration"],
                highlighted: true,
              },
              {
                name: "Enterprise",
                price: "Custom",
                period: "",
                features: ["Unlimited leads", "API access", "Custom integrations", "Dedicated support", "Team seats"],
              },
            ].map((p) => (
              <div
                key={p.name}
                className={`rounded-xl border p-6 ${
                  p.highlighted
                    ? "border-amber-500/50 bg-amber-500/5"
                    : "border-[#1e293b]/50 bg-[#151a22]/50"
                }`}
              >
                {p.highlighted && (
                  <span className="text-xs font-medium uppercase tracking-wider text-amber-500/90">Most Popular</span>
                )}
                <h3 className="mt-2 text-lg font-semibold">{p.name}</h3>
                <p className="mt-4">
                  <span className="text-3xl font-bold">{p.price}</span>
                  <span className="text-stone-500">{p.period}</span>
                </p>
                <ul className="mt-6 space-y-3">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-stone-400">
                      <span className="text-amber-500/80">✓</span> {f}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/contact"
                  className={`mt-8 block w-full rounded-lg py-3 text-center font-medium transition-colors ${
                    p.highlighted
                      ? "bg-amber-500/90 text-[#0c0f14] hover:bg-amber-400"
                      : "border border-stone-600 text-stone-300 hover:border-amber-500/50"
                  }`}
                >
                  Get Started
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-[#1e293b]/50 py-24">
        <div className="mx-auto max-w-6xl px-6 text-center">
          <h2 className="text-3xl font-bold md:text-4xl">Ready to fill your pipeline?</h2>
          <p className="mt-4 text-stone-400">
            Join real estate professionals across Los Angeles who use Prospector AI to find and close more deals.
          </p>
          <Link
            href="/contact"
            className="mt-8 inline-block rounded-lg bg-amber-500/90 px-8 py-4 font-medium text-[#0c0f14] hover:bg-amber-400 transition-colors"
          >
            Request a Demo
          </Link>
        </div>
      </section>
    </div>
  );
}
