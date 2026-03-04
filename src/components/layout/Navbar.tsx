"use client";
import Link from "next/link";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useBookingSessionStore } from "@/lib/store";
import { cn } from "@/lib/utils/cn";

const navLinksLeft = [
  { href: "/fleet", label: "Fleet" },
  { href: "/itineraries", label: "Boat Tour" },
  { href: "/faq", label: "FAQ" },
];

const navLinksRight = [
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const openWidget = useBookingSessionStore((s) => s.openWidget);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-white",
        isScrolled
          ? "shadow-[0_1px_0_0_#e6e6e6]"
          : "border-b border-border"
      )}
    >
      <nav className="max-w-7xl mx-auto px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Left nav links — desktop */}
        <div className="hidden md:flex items-center gap-7 flex-1">
          {navLinksLeft.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-sm text-black font-medium uppercase tracking-[0.08em] hover:text-muted transition-colors"
            >
              {l.label}
            </Link>
          ))}
        </div>

        {/* Center logo */}
        <Link href="/" className="flex items-center">
          <span className="text-xl font-bold tracking-wide uppercase">
            SEVENYACHT
          </span>
        </Link>

        {/* Right nav + CTA — desktop */}
        <div className="hidden md:flex items-center gap-7 flex-1 justify-end">
          {navLinksRight.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-sm text-black font-medium uppercase tracking-[0.08em] hover:text-muted transition-colors"
            >
              {l.label}
            </Link>
          ))}
          <Button size="sm" onClick={() => openWidget()}>
            Book A Boat
          </Button>
        </div>

        {/* Mobile menu button */}
        <button
          className="md:hidden text-black"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-border px-6 py-6 space-y-3">
          {[...navLinksLeft, ...navLinksRight].map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="block text-sm text-black font-medium uppercase tracking-wider py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              {l.label}
            </Link>
          ))}
          <Button className="w-full mt-4" onClick={() => { openWidget(); setIsMenuOpen(false); }}>
            Book A Boat
          </Button>
        </div>
      )}
    </header>
  );
}
