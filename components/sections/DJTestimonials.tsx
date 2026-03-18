import { TESTIMONIALS } from "@/data/testimonials";

function QuoteIcon() {
  return (
    <svg
      width="32"
      height="24"
      viewBox="0 0 32 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M0 24V14.4C0 6.4 4.8 1.6 14.4 0l1.6 3.2C10.667 4.267 8 7.2 8 12h6V24H0zm18 0V14.4C18 6.4 22.8 1.6 32.4 0L34 3.2C28.667 4.267 26 7.2 26 12h6V24H18z"
        fill="currentColor"
      />
    </svg>
  );
}

function Avatar({ initials }: { initials: string }) {
  return (
    <div className="w-12 h-12 rounded-full bg-vusion-gray-700 border border-white/10 flex items-center justify-center shrink-0">
      <span className="font-monument text-sm uppercase text-white/70">
        {initials}
      </span>
    </div>
  );
}

export default function DJTestimonials() {
  return (
    <section className="bg-vusion-black py-24 lg:py-32">
      <div className="container-vusion">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="label-overline mb-3">Trusted By</p>
          <h2 className="font-monument text-4xl sm:text-5xl uppercase text-white">
            The Ones Who Know
          </h2>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {TESTIMONIALS.map((t) => (
            <article
              key={t.id}
              className="bg-vusion-gray-900 rounded-[20px] p-8 lg:p-10 flex flex-col"
            >
              {/* Quote icon */}
              <div className="text-vusion-red/30 mb-6">
                <QuoteIcon />
              </div>

              {/* Quote text */}
              <blockquote className="font-machina text-white/75 text-base leading-relaxed flex-1">
                "{t.quote}"
              </blockquote>

              {/* Author */}
              <div className="flex items-center gap-4 mt-8 pt-6 border-t border-white/8">
                <Avatar initials={t.initials} />
                <div>
                  <p className="font-monument text-sm uppercase tracking-[0.06em] text-white">
                    {t.name}
                  </p>
                  <p className="font-machina text-xs text-white/40 mt-0.5">
                    {t.role}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
