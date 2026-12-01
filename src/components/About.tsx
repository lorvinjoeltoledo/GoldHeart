const facts = [
  { term: "Based in", value: "West Palm Beach, Florida" },
  { term: "In business since", value: "2014" },
  { term: "Projects completed", value: "500+" },
  { term: "Licensing", value: "Licensed and insured" },
  { term: "Quotes", value: "Free, with a reply within 24 hours" },
];

export default function About() {
  return (
    <section id="about" className="scroll-mt-20 border-t border-rule bg-ink-raised py-24 md:py-36">
      <div className="shell grid gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-6">
          <h2 className="type-h2 text-plaster">About Gold Heart</h2>
          <div className="measure mt-8 space-y-5 text-lg text-sand">
            <p>
              Gold Heart Construction started in West Palm Beach in 2014. We
              remodel kitchens, bathrooms, and outdoor spaces across the
              county, and do the tile, drywall, paint, carpentry, countertop,
              and hardscape work that goes into them.
            </p>
            <p>
              Ask for a quote and we&apos;ll set up a free consultation to talk
              through the project, then send you a detailed quote. No
              obligation.
            </p>
          </div>
        </div>

        <dl className="self-end border-t border-rule lg:col-span-5 lg:col-start-8">
          {facts.map((fact) => (
            <div
              key={fact.term}
              className="grid grid-cols-[minmax(0,11rem)_1fr] gap-4 border-b border-rule py-4"
            >
              <dt className="text-dust">{fact.term}</dt>
              <dd className="text-plaster">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
