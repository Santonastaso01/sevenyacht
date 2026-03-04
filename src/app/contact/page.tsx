"use client";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { MapPin, Phone, Mail } from "lucide-react";
import { showToast } from "@/components/ui/Toaster";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    guests: "",
    service: "",
    message: "",
  });
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    showToast("Message sent! We'll respond within 2 hours.", "success");
    setSent(true);
  }

  return (
    <div className="min-h-screen bg-white pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Left column */}
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-muted font-medium mb-4">
              Let&apos;s Set Sail Together
            </p>
            <h1 className="text-4xl md:text-5xl font-semibold text-black leading-tight mb-12">
              Contact us to begin your journey.
            </h1>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-surface border border-border flex items-center justify-center flex-shrink-0">
                  <MapPin size={16} className="text-muted" />
                </div>
                <div>
                  <p className="text-sm text-black font-medium">Porto Cervo Marina, molo M</p>
                  <p className="text-sm text-muted">07021 (SS), Sardinia, Italy</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-surface border border-border flex items-center justify-center flex-shrink-0">
                  <Phone size={16} className="text-muted" />
                </div>
                <a href="tel:+393479254653" className="text-sm text-black hover:text-muted transition-colors">
                  +39 347 925 4653
                </a>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-surface border border-border flex items-center justify-center flex-shrink-0">
                  <Mail size={16} className="text-muted" />
                </div>
                <a href="mailto:info@sevenyacht.it" className="text-sm text-black hover:text-muted transition-colors">
                  info@sevenyacht.it
                </a>
              </div>
            </div>
          </div>

          {/* Right column — form */}
          <div>
            {sent ? (
              <div className="bg-surface border border-border rounded-xl p-12 text-center">
                <h2 className="text-2xl font-semibold text-black mb-3">Message Sent</h2>
                <p className="text-muted text-sm mb-6">We&apos;ll get back to you as soon as possible.</p>
                <Button variant="outline" onClick={() => setSent(false)}>
                  Send Another
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <Input
                    label="Name*"
                    placeholder="Anna"
                    value={form.name}
                    onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                    required
                  />
                  <Input
                    label="Phone"
                    placeholder="+1 234 657 9834"
                    value={form.phone}
                    onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <Input
                    label="Email*"
                    type="email"
                    placeholder="mail@example.com"
                    value={form.email}
                    onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                    required
                  />
                  <Input
                    label="Number of guests"
                    placeholder="Up to 20"
                    value={form.guests}
                    onChange={(e) => setForm((f) => ({ ...f, guests: e.target.value }))}
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm text-muted font-medium">Service</label>
                  <select
                    value={form.service}
                    onChange={(e) => setForm((f) => ({ ...f, service: e.target.value }))}
                    className="bg-white border border-border text-black rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-black transition-colors appearance-none"
                  >
                    <option value="">Select one...</option>
                    <option value="boat-rental">Boat Rental</option>
                    <option value="yacht-charter">Yacht Charter</option>
                    <option value="boat-tour">Boat Tour</option>
                    <option value="taxi-boat">Taxi Boat</option>
                    <option value="seabob">SeaBob</option>
                  </select>
                </div>
                <Button type="submit" className="w-full justify-center" size="lg">
                  Submit
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
