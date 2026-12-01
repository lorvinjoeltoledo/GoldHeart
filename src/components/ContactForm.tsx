"use client";

import { useEffect, useRef, useState } from "react";

const EMAIL = "info@goldheartconstruction.com";

const serviceOptions = [
  "Kitchen remodel",
  "Bathroom remodel",
  "Tile & stone",
  "Drywall",
  "Painting",
  "Carpentry",
  "Countertops",
  "Hardscapes",
  "Demolition",
  "Something else",
];

const empty = { name: "", email: "", phone: "", service: "", address: "", message: "" };

const fieldClass =
  "mt-2 block w-full border border-field-edge bg-ink px-4 py-3 text-plaster placeholder:text-dust transition-colors focus:border-copper";

export default function ContactForm() {
  const [form, setForm] = useState(empty);
  const [opened, setOpened] = useState(false);
  const confirmRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (opened) confirmRef.current?.focus();
  }, [opened]);

  const update = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = `Quote request: ${form.service} (${form.name})`;
    const body = [
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      ...(form.phone ? [`Phone: ${form.phone}`] : []),
      `Project: ${form.service}`,
      ...(form.address ? [`Address: ${form.address}`] : []),
      "",
      form.message,
    ].join("\n");
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  };

  if (opened) {
    return (
      <div className="border border-rule bg-ink-raised p-8 md:p-12">
        <h3 ref={confirmRef} tabIndex={-1} className="type-h3 text-plaster focus:outline-none">
          Finish sending in your email app
        </h3>
        <p className="measure mt-4 text-sand" role="status">
          Your email app should have opened with your request filled in. Press
          send there and we&apos;ll reply within 24 hours.
        </p>
        <p className="measure mt-4 text-sand">
          Nothing opened? Email us directly at{" "}
          <a href={`mailto:${EMAIL}`} className="link-quiet">
            {EMAIL}
          </a>
          .
        </p>
        <button
          type="button"
          onClick={() => setOpened(false)}
          className="link-quiet mt-8 text-sand"
        >
          Back to the form
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="border border-rule bg-ink-raised p-6 md:p-10">
      <h3 className="type-h3 text-plaster">Tell us about the project</h3>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <label className="block">
          <span className="text-sand">Name</span>
          <input name="name" required autoComplete="name" value={form.name} onChange={update} className={fieldClass} />
        </label>

        <label className="block">
          <span className="text-sand">Email</span>
          <input type="email" name="email" required autoComplete="email" value={form.email} onChange={update} className={fieldClass} />
        </label>

        <label className="block">
          <span className="text-sand">
            Phone <span className="text-dust">(optional)</span>
          </span>
          <input type="tel" name="phone" autoComplete="tel" value={form.phone} onChange={update} className={fieldClass} />
        </label>

        <label className="block">
          <span className="text-sand">Type of project</span>
          <select name="service" required value={form.service} onChange={update} className={`${fieldClass} cursor-pointer`}>
            <option value="" disabled>
              Choose one
            </option>
            {serviceOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>

        <label className="block md:col-span-2">
          <span className="text-sand">
            Project address <span className="text-dust">(optional)</span>
          </span>
          <input name="address" autoComplete="street-address" value={form.address} onChange={update} className={fieldClass} />
        </label>

        <label className="block md:col-span-2">
          <span className="text-sand">What do you want done?</span>
          <textarea
            name="message"
            required
            rows={5}
            maxLength={1500}
            value={form.message}
            onChange={update}
            placeholder="Rooms involved, rough size, materials you have in mind, timing."
            className={`${fieldClass} resize-y`}
          />
        </label>
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
        <button type="submit" className="btn">
          Send quote request
        </button>
        <p className="text-sm text-dust">Opens your email app with everything filled in.</p>
      </div>
    </form>
  );
}
