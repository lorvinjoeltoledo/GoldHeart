const services = [
  {
    title: "Tile & stone",
    detail: "Flooring, backsplashes, and showers.",
  },
  {
    title: "Drywall",
    detail: "Installation, repair, and texture.",
  },
  {
    title: "Painting",
    detail: "Interior, exterior, and cabinets.",
  },
  {
    title: "Carpentry",
    detail: "Custom trim, cabinets, and framing.",
  },
  {
    title: "Countertops",
    detail: "Granite, quartz, and marble.",
  },
  {
    title: "Hardscapes",
    detail: "Patios, walkways, and other outdoor work.",
  },
];

export default function Services() {
  return (
    <section id="services" className="scroll-mt-20 py-24 md:py-36">
      <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <h2 className="type-h2 text-plaster lg:sticky lg:top-28">What we do</h2>
        </div>

        <div className="lg:col-span-8">
          <p className="measure mb-10 text-lg text-sand">
            Most remodels combine a few of these. Hire us for a full kitchen or
            bathroom, or for a single piece of one.
          </p>

          <ul className="border-t border-rule">
            {services.map((service) => (
              <li
                key={service.title}
                className="grid gap-2 border-b border-rule py-6 md:grid-cols-[minmax(0,15rem)_1fr] md:gap-8 md:py-7"
              >
                <h3 className="type-h3 text-plaster">{service.title}</h3>
                <p className="text-sand">{service.detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
