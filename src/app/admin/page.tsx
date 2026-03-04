"use client";
import { useMemo } from "react";
import { useBookingsStore } from "@/lib/store/bookings.store";
import { useVesselsStore } from "@/lib/store/vessels.store";
import { KpiCard } from "@/components/admin/KpiCard";
import { RevenueChart } from "@/components/admin/RevenueChart";
import { OccupancyChart } from "@/components/admin/OccupancyChart";
import { DollarSign, Ship, TrendingUp, BarChart3 } from "lucide-react";
import { formatCurrency } from "@/lib/utils/format";
import { differenceInDays, format, parseISO, subMonths, startOfMonth, endOfMonth, isWithinInterval } from "date-fns";

export default function AdminDashboardPage() {
  const bookings = useBookingsStore((s) => s.bookings);
  const vessels = useVesselsStore((s) => s.vessels);

  const stats = useMemo(() => {
    const paid = bookings.filter((b) => b.payment_status === "PAID");
    const totalRevenue = paid.reduce((sum, b) => sum + b.total_price, 0);
    const activeBookings = bookings.filter((b) => b.status === "CONFIRMED").length;

    const meaningful = bookings.filter((b) => b.status !== "DRAFT");
    const converted = bookings.filter((b) => b.status === "CONFIRMED" || b.status === "COMPLETED");
    const conversionRate = meaningful.length > 0 ? (converted.length / meaningful.length) * 100 : 0;

    const avgValue = paid.length > 0 ? totalRevenue / paid.length : 0;

    return { totalRevenue, activeBookings, conversionRate, avgValue };
  }, [bookings]);

  const revenueByMonth = useMemo(() => {
    const now = new Date();
    const months: { month: string; revenue: number }[] = [];
    for (let i = 11; i >= 0; i--) {
      const d = subMonths(now, i);
      const start = startOfMonth(d);
      const end = endOfMonth(d);
      const label = format(d, "MMM yy");
      const revenue = bookings
        .filter(
          (b) =>
            b.payment_status === "PAID" &&
            isWithinInterval(parseISO(b.created_at), { start, end })
        )
        .reduce((sum, b) => sum + b.total_price, 0);
      months.push({ month: label, revenue });
    }
    return months;
  }, [bookings]);

  const occupancyPerVessel = useMemo(() => {
    return vessels.map((v) => {
      const vBookings = bookings.filter(
        (b) => b.vessel_id === v.id && b.status !== "CANCELLED"
      );
      const days = vBookings.reduce((sum, b) => {
        const d = differenceInDays(parseISO(b.end_datetime), parseISO(b.start_datetime));
        return sum + Math.max(d, 1);
      }, 0);
      return { vessel: v.name, days };
    });
  }, [bookings, vessels]);

  const revenuePerVessel = useMemo(() => {
    return vessels.map((v) => {
      const revenue = bookings
        .filter((b) => b.vessel_id === v.id && b.payment_status === "PAID")
        .reduce((sum, b) => sum + b.total_price, 0);
      return { vessel: v.name, days: revenue };
    });
  }, [bookings, vessels]);

  return (
    <div className="space-y-6 max-w-7xl">
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <KpiCard
          label="Total Revenue"
          value={formatCurrency(stats.totalRevenue)}
          subtitle={`${bookings.filter((b) => b.payment_status === "PAID").length} paid bookings`}
          icon={DollarSign}
          trend="up"
        />
        <KpiCard
          label="Active Bookings"
          value={String(stats.activeBookings)}
          subtitle="Currently confirmed"
          icon={Ship}
          trend="neutral"
        />
        <KpiCard
          label="Conversion Rate"
          value={`${stats.conversionRate.toFixed(1)}%`}
          subtitle="Confirmed + completed / total"
          icon={TrendingUp}
          trend={stats.conversionRate > 50 ? "up" : "down"}
        />
        <KpiCard
          label="Avg Booking Value"
          value={formatCurrency(stats.avgValue)}
          subtitle="Per paid booking"
          icon={BarChart3}
          trend="neutral"
        />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <RevenueChart data={revenueByMonth} />
        <OccupancyChart data={occupancyPerVessel} />
      </div>

      <OccupancyChart
        data={revenuePerVessel}
        title="Revenue per Vessel"
        barLabel="Revenue"
        formatValue={(v) => `€${(v / 1000).toFixed(0)}k`}
      />
    </div>
  );
}
