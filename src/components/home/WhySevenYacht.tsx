"use client";
import Link from "next/link";

export function WhySevenYacht() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left column */}
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-muted font-medium mb-6">
              Effortless &middot; Adventurous &middot; Premium
            </p>
            <h2 className="text-4xl md:text-5xl font-semibold text-black leading-tight mb-8">
              We offer a seamless boat rental experience designed for freedom, comfort, and discovery.
            </h2>
            <Link
              href="/fleet"
              className="inline-flex items-center justify-center bg-black text-white font-medium text-sm px-7 py-3 rounded-full hover:bg-gray-900 transition-colors mb-12"
            >
              About Us
            </Link>
            <p className="text-muted text-base leading-relaxed max-w-lg">
              Seven Yacht is more than just a boat rental service — it&apos;s your gateway to
              unforgettable experiences on the water. We started with a simple mission: to make
              boating accessible, stylish, and stress-free. Today, we help adventurers, families,
              and explorers of all kinds create memories that last a lifetime.
            </p>
          </div>

          {/* Right column — image */}
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1505118380757-91f5f5632de0?w=900&q=80"
              alt="Sailing boat on calm waters"
              className="w-full aspect-[4/5] object-cover rounded-xl"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent rounded-b-xl px-6 py-8">
              <p className="text-white/90 text-sm leading-relaxed text-center max-w-md mx-auto">
                Our passionate boating team is dedicated to safety, comfort, and service.
                Wherever the water calls, Seven Yacht is here to help.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
