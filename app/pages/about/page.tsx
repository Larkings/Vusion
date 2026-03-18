import type { Metadata } from "next";
import Button from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "About",
  description:
    "The story behind Vusion Audio — founded by Johnny Kelvin and Mink Peterson to bring professional-grade hearing protection and in-ear monitors to musicians worldwide.",
};

export default function AboutPage() {
  return (
    <div className="pt-8">
      {/* Hero */}
      <section className="container-vusion py-24">
        <div className="max-w-3xl">
          <p className="font-monument text-xs uppercase tracking-[0.25em] text-vusion-red mb-6">
            Our Story
          </p>
          <h1 className="font-monument text-5xl lg:text-7xl uppercase text-white leading-[0.95] mb-8 text-balance">
            Born on the
            <br />
            <span className="text-vusion-red">Stage</span>
          </h1>
          <p className="font-machina text-lg text-white/60 leading-relaxed max-w-2xl">
            Vusion Audio was built by artists, for artists. We know what it feels
            like to stand in front of a crowd with a bad monitor mix — the anxiety,
            the disorientation, the risk to your hearing. We built Vusion to fix that.
          </p>
        </div>
      </section>

      {/* Divider */}
      <div className="border-t border-white/10" />

      {/* Founders */}
      <section className="container-vusion py-24">
        <div className="grid md:grid-cols-2 gap-16">
          {/* Johnny Kelvin */}
          <div>
            <div className="aspect-[3/4] bg-vusion-gray-900 border border-white/5 mb-8 flex items-end p-6">
              {/* Replace with <Image /> when photo is available */}
              <div className="w-full">
                <div className="w-full h-full absolute inset-0 flex items-center justify-center">
                  <span className="font-monument text-xs uppercase tracking-widest text-white/10">
                    Photo
                  </span>
                </div>
              </div>
            </div>
            <p className="font-monument text-xs uppercase tracking-[0.2em] text-vusion-red mb-2">
              Co-Founder
            </p>
            <h2 className="font-monument text-3xl uppercase text-white mb-4">
              Johnny Kelvin
            </h2>
            <p className="font-machina text-white/60 text-sm leading-relaxed">
              With over 15 years behind the decks at festivals across Europe,
              Johnny experienced the effects of stage volume firsthand. His mission:
              create monitoring solutions that protect without compromising the
              listening experience that DJs rely on.
            </p>
          </div>

          {/* Mink Peterson */}
          <div>
            <div className="aspect-[3/4] bg-vusion-gray-900 border border-white/5 mb-8 flex items-end p-6">
              <div className="w-full">
                <div className="w-full h-full absolute inset-0 flex items-center justify-center">
                  <span className="font-monument text-xs uppercase tracking-widest text-white/10">
                    Photo
                  </span>
                </div>
              </div>
            </div>
            <p className="font-monument text-xs uppercase tracking-[0.2em] text-vusion-red mb-2">
              Co-Founder
            </p>
            <h2 className="font-monument text-3xl uppercase text-white mb-4">
              Mink Peterson
            </h2>
            <p className="font-machina text-white/60 text-sm leading-relaxed">
              Audio engineer turned entrepreneur. Mink brings the technical
              precision that defines every Vusion product — from driver design
              and acoustic tuning to the ADEL membrane technology powering
              our most advanced IEMs.
            </p>
          </div>
        </div>
      </section>

      {/* Mission statement */}
      <section className="bg-vusion-gray-900 border-y border-white/10 py-24">
        <div className="container-vusion text-center max-w-3xl mx-auto">
          <p className="font-monument text-xs uppercase tracking-[0.3em] text-vusion-red mb-6">
            Our Mission
          </p>
          <blockquote className="font-monument text-3xl lg:text-4xl uppercase text-white leading-[1.15] mb-8 text-balance">
            "Every professional deserves to protect their hearing without
            sacrificing the sound they love."
          </blockquote>
          <Button size="lg">Shop the Collection</Button>
        </div>
      </section>
    </div>
  );
}
