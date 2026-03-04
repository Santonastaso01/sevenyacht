"use client";
import { useState, useEffect } from "react";
import { useConfigStore } from "@/lib/store/config.store";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { showToast } from "@/components/ui/Toaster";
import type { SystemConfig } from "@/lib/types";

export function ConfigPanel() {
  const config = useConfigStore((s) => s.config);
  const updateConfig = useConfigStore((s) => s.updateConfig);
  const resetConfig = useConfigStore((s) => s.resetConfig);

  const [form, setForm] = useState<SystemConfig>(config);

  useEffect(() => {
    setForm(config);
  }, [config]);

  function handleChange(key: keyof SystemConfig, value: string | number) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function handleSave(e: React.FormEvent) {
    e.preventDefault();
    updateConfig(form);
    showToast("Configuration saved", "success");
  }

  function handleReset() {
    if (confirm("Reset configuration to defaults?")) {
      resetConfig();
      showToast("Configuration reset to defaults", "success");
    }
  }

  function handleResetAllData() {
    if (confirm("Reset ALL data (vessels, pricing, add-ons, bookings, config) to seed values? This clears all your changes.")) {
      window.location.reload();
    }
  }

  return (
    <form onSubmit={handleSave} className="space-y-6 max-w-2xl">
      <div className="bg-surface border border-border rounded-lg p-6 space-y-5">
        <h3 className="text-lg font-semibold text-black">Booking Settings</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Input
            label="Deposit (%)"
            type="number"
            value={String(form.deposit_percentage)}
            onChange={(e) => handleChange("deposit_percentage", Number(e.target.value))}
            min={0}
            max={100}
          />
          <Input
            label="Buffer (hours)"
            type="number"
            value={String(form.buffer_hours)}
            onChange={(e) => handleChange("buffer_hours", Number(e.target.value))}
            min={0}
          />
          <Input
            label="Skipper Fee (€/day)"
            type="number"
            value={String(form.skipper_fee_per_day)}
            onChange={(e) => handleChange("skipper_fee_per_day", Number(e.target.value))}
            min={0}
          />
        </div>
        <Input
          label="Currency"
          value={form.currency}
          onChange={(e) => handleChange("currency", e.target.value)}
        />
      </div>

      <div className="bg-surface border border-border rounded-lg p-6 space-y-5">
        <h3 className="text-lg font-semibold text-black">Company Details</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="Company Name"
            value={form.company_name}
            onChange={(e) => handleChange("company_name", e.target.value)}
          />
          <Input
            label="Contact Email"
            type="email"
            value={form.contact_email}
            onChange={(e) => handleChange("contact_email", e.target.value)}
          />
          <Input
            label="WhatsApp Number"
            value={form.whatsapp_number}
            onChange={(e) => handleChange("whatsapp_number", e.target.value)}
          />
          <Input
            label="Address"
            value={form.company_address}
            onChange={(e) => handleChange("company_address", e.target.value)}
          />
        </div>
      </div>

      <div className="flex gap-3">
        <Button type="submit">Save Configuration</Button>
        <Button type="button" variant="outline" onClick={handleReset}>Reset to Defaults</Button>
      </div>

      <div className="border-t border-border pt-6 mt-6">
        <h3 className="text-lg font-semibold text-black mb-2">Danger Zone</h3>
        <p className="text-muted text-sm mb-4">
          Reset all application data (vessels, pricing, add-ons, bookings) back to seed values. This erases all changes.
        </p>
        <Button type="button" variant="danger" onClick={handleResetAllData}>
          Reset All Data to Seed
        </Button>
      </div>
    </form>
  );
}
