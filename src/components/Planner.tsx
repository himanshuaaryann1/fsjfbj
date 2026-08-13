import { useState, type FormEvent } from "react";
import { Reveal, SectionEyebrow } from "./Reveal";
import { site } from "../data/site";
import { img } from "../data/media";

export function Planner() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="planner" className="relative bg-ivory-deep px-5 py-20 sm:px-8 sm:py-28 lg:px-14">
      <div className="mx-auto grid max-w-[1500px] grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <Reveal>
            <SectionEyebrow>Begin Your Celebration</SectionEyebrow>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="font-display mt-5 max-w-lg text-balance text-4xl italic text-charcoal sm:text-5xl">
              Plan Your Celebration
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-6 max-w-md text-sm font-light leading-relaxed text-charcoal-soft">
              Share a few details about your celebration and our team will
              reach out to help you plan every part of your day at Madhu
              Mahal Resort.
            </p>
          </Reveal>

          <Reveal delay={0.3}>
            <div className="relative mt-10 hidden aspect-[4/3] w-full max-w-md overflow-hidden rounded-sm sm:block">
              <img
                src={img.corridorChandeliers}
                alt="Elegant corridor at Madhu Mahal Resort"
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.15} y={40}>
          <form
            onSubmit={handleSubmit}
            className="rounded-sm border border-champagne-dark bg-ivory p-6 shadow-[0_20px_60px_-25px_rgba(43,33,28,0.25)] sm:p-10"
          >
            {submitted ? (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <span className="font-display text-3xl italic text-wine">Thank You</span>
                <p className="mt-4 max-w-sm text-sm font-light text-charcoal-soft">
                  Your enquiry has been received. Our team at Madhu Mahal
                  Resort will contact you shortly to begin planning your
                  celebration.
                </p>
                <a
                  href={site.phoneHref}
                  className="mt-6 text-xs font-semibold uppercase tracking-widest-lux text-wine"
                >
                  Or Call {site.phone}
                </a>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <Field label="Your Name" name="name" placeholder="Enter your full name" />
                <Field
                  label="Phone Number"
                  name="phone"
                  type="tel"
                  placeholder="+91"
                />
                <SelectField
                  label="Event Type"
                  name="eventType"
                  options={["Wedding", "Reception", "Engagement", "Private Event"]}
                />
                <SelectField
                  label="Preferred Space"
                  name="space"
                  options={["The Grand Hall", "The Celebration Lawn", "The Banquet Space", "Not Sure Yet"]}
                />
                <Field label="Guest Count" name="guests" placeholder="e.g. 300 – 500" />
                <Field label="Preferred Date" name="date" type="date" />

                <div className="sm:col-span-2">
                  <button
                    type="submit"
                    className="w-full rounded-full bg-wine px-8 py-4 text-xs font-semibold uppercase tracking-widest-lux text-ivory transition-colors hover:bg-wine-dark"
                  >
                    Check Availability
                  </button>
                  <p className="mt-4 text-center text-xs font-light text-charcoal-soft">
                    Prefer to talk? Call us at{" "}
                    <a href={site.phoneHref} className="font-semibold text-wine">
                      {site.phone}
                    </a>
                  </p>
                </div>
              </div>
            )}
          </form>
        </Reveal>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
}) {
  return (
    <label className="flex flex-col gap-2">
      <span className="text-[0.65rem] font-semibold uppercase tracking-widest-lux text-charcoal-soft">
        {label}
      </span>
      <input
        required
        type={type}
        name={name}
        placeholder={placeholder}
        className="border-b border-champagne-dark bg-transparent pb-2 text-sm text-charcoal placeholder:text-charcoal-soft/50 focus:border-wine focus:outline-none"
      />
    </label>
  );
}

function SelectField({
  label,
  name,
  options,
}: {
  label: string;
  name: string;
  options: string[];
}) {
  return (
    <label className="flex flex-col gap-2">
      <span className="text-[0.65rem] font-semibold uppercase tracking-widest-lux text-charcoal-soft">
        {label}
      </span>
      <select
        required
        name={name}
        defaultValue=""
        className="border-b border-champagne-dark bg-transparent pb-2 text-sm text-charcoal focus:border-wine focus:outline-none"
      >
        <option value="" disabled>
          Select
        </option>
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
    </label>
  );
}
