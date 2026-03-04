"use client";
import Link from "next/link";
import { useState } from "react";
import { showToast } from "@/components/ui/Toaster";

const companyLinks = [
  { href: "/fleet", label: "About" },
  { href: "/fleet", label: "Our Team" },
  { href: "/contact", label: "Our Services" },
];

const exploreLinks = [
  { href: "/itineraries", label: "Events" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contacts" },
];

const yachtLinks = [
  { href: "/fleet", label: "Fleet" },
  { href: "/itineraries", label: "Boat Tour" },
  { href: "/contact", label: "Contact" },
];

export function Footer() {
  const [email, setEmail] = useState("");

  function handleSubscribe(e: React.FormEvent) {
    e.preventDefault();
    if (email) {
      showToast("Subscribed successfully!", "success");
      setEmail("");
    }
  }

  return (
    <footer className="bg-black text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          {/* Brand + social */}
          <div className="md:col-span-2">
            <Link href="/" className="inline-block mb-6">
              <span className="text-lg font-bold tracking-wide uppercase">SEVENYACHT</span>
            </Link>
            <div className="flex items-center gap-4">
              <a
                href="https://www.instagram.com/seven_yacht_portocervo/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/50 hover:text-white transition-colors"
                aria-label="Instagram"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
              </a>
              <a
                href="https://www.facebook.com/sevenyacht/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/50 hover:text-white transition-colors"
                aria-label="Facebook"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              </a>
              <a
                href="https://wa.me/393479254653"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/50 hover:text-white transition-colors"
                aria-label="WhatsApp"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
              </a>
            </div>
          </div>

          {/* Newsletter */}
          <div className="md:col-span-5">
            <p className="text-xs uppercase tracking-[0.2em] text-white/50 font-medium mb-3">Stay in the flow</p>
            <h3 className="text-2xl font-semibold mb-6 leading-tight">
              Join our newsletter for tips,<br />offers, and new destinations.
            </h3>
            <form onSubmit={handleSubscribe} className="flex rounded-full border border-white/20 overflow-hidden max-w-md">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email"
                className="flex-1 bg-transparent text-white placeholder-white/40 px-5 py-3 text-sm focus:outline-none min-w-0"
                required
              />
              <button
                type="submit"
                className="bg-white text-black font-medium text-sm px-6 py-3 rounded-full hover:bg-gray-100 transition-colors flex-shrink-0"
              >
                Subscribe
              </button>
            </form>
          </div>

          {/* Company */}
          <div className="md:col-span-2">
            <p className="text-xs uppercase tracking-[0.15em] text-white/50 font-medium mb-4">Company</p>
            <ul className="space-y-3">
              {companyLinks.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="text-sm text-white/70 hover:text-white transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Explore */}
          <div className="md:col-span-1.5">
            <p className="text-xs uppercase tracking-[0.15em] text-white/50 font-medium mb-4">Explore</p>
            <ul className="space-y-3">
              {exploreLinks.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="text-sm text-white/70 hover:text-white transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Yachts */}
          <div className="md:col-span-1.5">
            <p className="text-xs uppercase tracking-[0.15em] text-white/50 font-medium mb-4">Yachts</p>
            <ul className="space-y-3">
              {yachtLinks.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="text-sm text-white/70 hover:text-white transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/30">
          <p>&copy; {new Date().getFullYear()} Seven Yacht. All Rights Reserved.</p>
          <p>Porto Cervo &middot; Costa Smeralda &middot; Sardinia</p>
        </div>
      </div>
    </footer>
  );
}
