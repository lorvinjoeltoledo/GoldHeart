import Image from "next/image";

const rooms = [
  {
    title: "Kitchens",
    detail: "Cabinets, countertops, backsplash tile, and paint.",
    image: "/images/kitchen.jpg",
    alt: "White kitchen with a quartz-topped island, stainless range, and gray subway tile backsplash",
  },
  {
    title: "Bathrooms",
    detail: "Showers, tile and stone, vanity tops, and paint.",
    image: "/images/bath.jpg",
    alt: "Primary bathroom with large-format marble tile, a glass shower, and a floating wood vanity",
  },
  {
    title: "Outdoor living",
    detail: "Patios and walkways.",
    image: "/images/outdoor.jpg",
    alt: "Covered patio with a slatted pergola, masonry barbecue, and teak dining furniture",
  },
];

export default function Gallery() {
  const [feature, ...rest] = rooms;

  return (
    <section id="work" className="scroll-mt-20 border-t border-rule py-24 md:py-36">
      <div className="shell">
        <div className="mb-12 grid gap-6 md:mb-16 lg:grid-cols-12 lg:gap-10">
          <h2 className="type-h2 text-plaster lg:col-span-5">
            Kitchens, baths, and outdoor spaces
          </h2>
          <p className="measure text-lg text-sand lg:col-span-6 lg:col-start-7 lg:self-end">
            Most of our work happens in these three rooms. Here&apos;s what each
            one usually involves.
          </p>
        </div>

        <div className="grid gap-x-6 gap-y-12 lg:grid-cols-12">
          <figure className="lg:col-span-7">
            <div className="relative aspect-[4/3] overflow-hidden bg-ink-raised">
              <Image
                src={feature.image}
                alt={feature.alt}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 58vw"
              />
            </div>
            <figcaption className="mt-5">
              <h3 className="type-h3 text-plaster">{feature.title}</h3>
              <p className="mt-1 text-sand">{feature.detail}</p>
            </figcaption>
          </figure>

          <div className="grid gap-12 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1 lg:gap-10">
            {rest.map((room) => (
              <figure key={room.title}>
                <div className="relative aspect-[3/2] overflow-hidden bg-ink-raised">
                  <Image
                    src={room.image}
                    alt={room.alt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 40vw"
                  />
                </div>
                <figcaption className="mt-5">
                  <h3 className="type-h3 text-plaster">{room.title}</h3>
                  <p className="mt-1 text-sand">{room.detail}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
