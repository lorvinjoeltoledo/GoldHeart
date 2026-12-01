import ContactForm from "@/components/ContactForm";

export default function Contact() {
  return (
    <section id="contact" className="scroll-mt-20 border-t border-rule py-24 md:py-36">
      <div className="shell grid gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <h2 className="type-display max-w-[12ch] text-plaster">Get a free quote</h2>
          <p className="measure mt-6 text-lg text-sand">
            Tell us what you&apos;re planning. We&apos;ll reply within 24 hours
            to set up a free consultation and a detailed quote.
          </p>

          <dl className="mt-12 border-t border-rule">
            <div className="grid gap-1 border-b border-rule py-4 sm:grid-cols-[6rem_1fr] sm:gap-4">
              <dt className="text-dust">Email</dt>
              <dd>
                <a href="mailto:info@goldheartconstruction.com" className="link-quiet">
                  info@goldheartconstruction.com
                </a>
              </dd>
            </div>
            <div className="grid gap-1 border-b border-rule py-4 sm:grid-cols-[6rem_1fr] sm:gap-4">
              <dt className="text-dust">Hours</dt>
              <dd className="text-plaster">Monday to Friday, 9am to 5pm</dd>
            </div>
          </dl>
        </div>

        <div className="lg:col-span-7">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
