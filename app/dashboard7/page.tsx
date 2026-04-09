"use client";

import { useState } from "react";
import {
  TrendingUp,
  TrendingDown,
  ShoppingCart,
  DollarSign,
  Users,
  Package,
  AlertTriangle,
  Bell,
  Plus,
  BarChart2,
  Settings,
  Megaphone,
  CreditCard,
  Star,
  Eye,
  ArrowUpRight,
  ArrowDownRight,
  CheckCircle2,
  Clock,
  Truck,
  RotateCcw,
} from "lucide-react";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  LineChart,
  Line,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { Badge } from "@/components/ui/badge";

// ─── DATA ────────────────────────────────────────────────────────────────────

const revenueData = [
  { day: "Mar 1", revenue: 42000, orders: 310 },
  { day: "Mar 4", revenue: 58000, orders: 389 },
  { day: "Mar 7", revenue: 51000, orders: 342 },
  { day: "Mar 10", revenue: 74000, orders: 501 },
  { day: "Mar 13", revenue: 67000, orders: 455 },
  { day: "Mar 16", revenue: 89000, orders: 612 },
  { day: "Mar 19", revenue: 94000, orders: 634 },
  { day: "Mar 22", revenue: 81000, orders: 578 },
  { day: "Mar 25", revenue: 110000, orders: 742 },
  { day: "Mar 27", revenue: 127000, orders: 869 },
];

const salesByCategory = [
  { name: "Electronics", value: 38, fill: "var(--color-electronics)" },
  { name: "Apparel", value: 24, fill: "var(--color-apparel)" },
  { name: "Home & Garden", value: 18, fill: "var(--color-home)" },
  { name: "Beauty", value: 12, fill: "var(--color-beauty)" },
  { name: "Sports", value: 8, fill: "var(--color-sports)" },
];

const paymentData = [
  { method: "Visa", value: 44, fill: "#6366f1" },
  { method: "Mastercard", value: 28, fill: "#8b5cf6" },
  { method: "PayPal", value: 16, fill: "#a78bfa" },
  { method: "Apple Pay", value: 8, fill: "#c4b5fd" },
  { method: "Other", value: 4, fill: "#ddd6fe" },
];

const weeklyBarData = [
  { day: "Mon", revenue: 21000 },
  { day: "Tue", revenue: 34000 },
  { day: "Wed", revenue: 29000 },
  { day: "Thu", revenue: 47000 },
  { day: "Fri", revenue: 58000 },
  { day: "Sat", revenue: 71000 },
  { day: "Sun", revenue: 52000 },
];

const topProducts = [
  { rank: 1, name: "AirPods Pro Max", category: "Electronics", revenue: "$48,210", units: 312, trend: "up", change: "+18%" },
  { rank: 2, name: "Nike Air Jordan 1", category: "Apparel", revenue: "$31,890", units: 218, trend: "up", change: "+12%" },
  { rank: 3, name: "Dyson V15 Vacuum", category: "Home & Garden", revenue: "$28,444", units: 97, trend: "up", change: "+9%" },
  { rank: 4, name: "OURA Ring Gen 3", category: "Electronics", revenue: "$22,100", units: 174, trend: "down", change: "-3%" },
  { rank: 5, name: "La Mer Face Cream", category: "Beauty", revenue: "$18,750", units: 250, trend: "up", change: "+21%" },
];

const recentOrders = [
  { id: "#ORD-7821", customer: "Sarah Mitchell", amount: "$284.00", status: "Delivered", time: "2 min ago" },
  { id: "#ORD-7820", customer: "James Kowalski", amount: "$1,240.00", status: "Shipped", time: "14 min ago" },
  { id: "#ORD-7819", customer: "Priya Sharma", amount: "$89.99", status: "Processing", time: "31 min ago" },
  { id: "#ORD-7818", customer: "Luca Ferretti", amount: "$462.00", status: "Pending", time: "1h ago" },
  { id: "#ORD-7817", customer: "Emma Chen", amount: "$158.50", status: "Delivered", time: "2h ago" },
  { id: "#ORD-7816", customer: "Carlos Rivera", amount: "$3,100.00", status: "Shipped", time: "3h ago" },
];

const inventoryAlerts = [
  { product: "AirPods Pro Max", sku: "APPM-001", stock: 4, threshold: 20, severity: "critical" },
  { product: "Dyson V15 Vacuum", sku: "DYV15-003", stock: 11, threshold: 25, severity: "warning" },
  { product: "Nike Air Jordan 1 Red Sz 10", sku: "NAJ1-R10", stock: 6, threshold: 15, severity: "critical" },
];

const notifications = [
  { type: "order", message: "12 new orders in the last hour", time: "5m", priority: "normal" },
  { type: "stock", message: "AirPods Pro Max critically low (4 left)", time: "12m", priority: "critical" },
  { type: "revenue", message: "Daily revenue target hit — 127% of goal!", time: "1h", priority: "success" },
  { type: "system", message: "Stripe webhook latency spike detected", time: "2h", priority: "warning" },
  { type: "review", message: "New 5-star review from Sarah Mitchell", time: "3h", priority: "normal" },
];

const sparklineData = [12, 18, 14, 22, 19, 28, 24, 31, 27, 38];

// ─── CHART CONFIGS ────────────────────────────────────────────────────────────

const revenueChartConfig = {
  revenue: { label: "Revenue", color: "hsl(252 100% 68%)" },
  orders: { label: "Orders", color: "hsl(282 78% 66%)" },
} satisfies ChartConfig;

const categoryChartConfig = {
  electronics: { label: "Electronics", color: "hsl(252 100% 68%)" },
  apparel: { label: "Apparel", color: "hsl(282 78% 66%)" },
  home: { label: "Home & Garden", color: "hsl(316 70% 60%)" },
  beauty: { label: "Beauty", color: "hsl(340 65% 60%)" },
  sports: { label: "Sports", color: "hsl(199 89% 60%)" },
} satisfies ChartConfig;

const barChartConfig = {
  revenue: { label: "Revenue", color: "hsl(252 100% 68%)" },
} satisfies ChartConfig;

// ─── HELPERS ─────────────────────────────────────────────────────────────────

const STATUS_META: Record<string, { color: string; icon: React.ElementType }> = {
  Delivered: { color: "text-emerald-400 bg-emerald-400/10", icon: CheckCircle2 },
  Shipped: { color: "text-violet-400 bg-violet-400/10", icon: Truck },
  Processing: { color: "text-amber-400 bg-amber-400/10", icon: Clock },
  Pending: { color: "text-slate-400 bg-slate-400/10", icon: RotateCcw },
};

const NOTIF_META: Record<string, { dot: string; borderColor: string; background: string }> = {
  critical: { dot: "bg-red-500", borderColor: "rgb(239 68 68 / 0.2)", background: "rgb(239 68 68 / 0.05)" },
  warning: { dot: "bg-amber-500", borderColor: "rgb(245 158 11 / 0.2)", background: "rgb(245 158 11 / 0.05)" },
  success: { dot: "bg-emerald-500", borderColor: "rgb(52 211 153 / 0.2)", background: "rgb(52 211 153 / 0.05)" },
  normal: { dot: "bg-violet-500", borderColor: "rgb(167 139 250 / 0.2)", background: "rgb(167 139 250 / 0.05)" },
};

function Sparkline({ data, positive = true }: { data: number[]; positive?: boolean }) {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;
  const h = 32;
  const w = 80;
  const pts = data
    .map((v, i) => `${(i / (data.length - 1)) * w},${h - ((v - min) / range) * h}`)
    .join(" ");
  const color = positive ? "#a78bfa" : "#f87171";
  return (
    <svg width={w} height={h} className="overflow-visible">
      <polyline
        fill="none"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={pts}
      />
      <defs>
        <linearGradient id={`sg-${positive}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity={0.3} />
          <stop offset="100%" stopColor={color} stopOpacity={0} />
        </linearGradient>
      </defs>
      <polygon
        fill={`url(#sg-${positive})`}
        points={`0,${h} ${pts} ${w},${h}`}
      />
    </svg>
  );
}

// ─── CUSTOM BAR SHAPE (evil charts gradient bars) ─────────────────────────────

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const GradientBar = (props: any) => {
  const { fill, x, y, width, height } = props as {
    fill: string; x: number; y: number; width: number; height: number;
  };
  return (
    <>
      <defs>
        <linearGradient id="gbar" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={fill} stopOpacity={0.9} />
          <stop offset="100%" stopColor={fill} stopOpacity={0.15} />
        </linearGradient>
      </defs>
      <rect x={x} y={y} width={width} height={height} fill="url(#gbar)" rx={4} />
      <rect x={x} y={y} width={width} height={2} fill={fill} rx={2} />
    </>
  );
};

// ─── MAIN PAGE ────────────────────────────────────────────────────────────────

export default function Dashboard7() {
  const [activeRange, setActiveRange] = useState<"daily" | "weekly" | "monthly">("daily");

  return (
    <div
      className="min-h-screen p-6"
      style={{
        background: "hsl(240 11% 6%)",
        fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
        color: "#e2e8f0",
      }}
    >
      {/* ── HEADER ── */}
      <header className="flex items-center justify-between mb-8">
        <div>
          <p className="text-xs font-medium tracking-widest uppercase text-slate-500 mb-1">
            Overview
          </p>
          <h1 className="text-2xl font-bold text-white">Sales Dashboard</h1>
          <p className="text-sm text-slate-400 mt-0.5">March 1–27, 2026</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            className="relative flex items-center justify-center w-10 h-10 rounded-xl border transition-colors"
            style={{ borderColor: "hsl(252 20% 20%)", background: "hsl(252 12% 12%)" }}
          >
            <Bell size={16} className="text-slate-300" />
            <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-violet-500" />
          </button>
          <button
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-white"
            style={{ background: "linear-gradient(135deg, hsl(252 100% 68%), hsl(282 78% 60%))" }}
          >
            <Plus size={15} />
            New Order
          </button>
        </div>
      </header>

      {/* ── TIER 1: KPI CARDS ── */}
      <div className="grid grid-cols-4 gap-4 mb-4">
        {[
          {
            label: "Total Revenue",
            value: "$2.41M",
            change: "+23.1%",
            positive: true,
            icon: DollarSign,
            sub: "vs last period",
          },
          {
            label: "Total Orders",
            value: "18,432",
            change: "+14.7%",
            positive: true,
            icon: ShoppingCart,
            sub: "vs last period",
          },
          {
            label: "Avg. Order Value",
            value: "$130.78",
            change: "+7.4%",
            positive: true,
            icon: BarChart2,
            sub: "vs last period",
          },
          {
            label: "Conversion Rate",
            value: "3.82%",
            change: "-0.3%",
            positive: false,
            icon: Users,
            sub: "vs last period",
          },
        ].map((kpi, i) => (
          <div
            key={i}
            className="rounded-2xl p-5 border transition-all hover:border-violet-500/30 hover:-translate-y-0.5"
            style={{
              background: "hsl(240 10% 10%)",
              borderColor: "hsl(240 10% 16%)",
            }}
          >
            <div className="flex items-start justify-between mb-3">
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center"
                style={{ background: "hsl(252 100% 68% / 0.12)" }}
              >
                <kpi.icon size={16} style={{ color: "hsl(252 100% 75%)" }} />
              </div>
              <span
                className="inline-flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full"
                style={{
                  background: kpi.positive ? "rgb(16 185 129 / 0.1)" : "rgb(248 113 113 / 0.1)",
                  color: kpi.positive ? "#34d399" : "#f87171",
                }}
              >
                {kpi.positive ? (
                  <TrendingUp size={11} />
                ) : (
                  <TrendingDown size={11} />
                )}
                {kpi.change}
              </span>
            </div>
            <div className="text-2xl font-bold text-white mb-0.5">{kpi.value}</div>
            <div className="text-xs text-slate-500 mb-3">{kpi.label}</div>
            <Sparkline data={sparklineData} positive={kpi.positive} />
          </div>
        ))}
      </div>

      {/* ── TIER 2: REVENUE CHART + TOP PRODUCTS ── */}
      <div className="grid grid-cols-3 gap-4 mb-4">
        {/* Revenue trend - 2/3 width */}
        <div
          className="col-span-2 rounded-2xl p-5 border"
          style={{ background: "hsl(240 10% 10%)", borderColor: "hsl(240 10% 16%)" }}
        >
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="text-sm font-semibold text-white">Revenue Trend</h2>
              <p className="text-xs text-slate-500 mt-0.5">Last 27 days</p>
            </div>
            <div className="flex rounded-lg overflow-hidden border" style={{ borderColor: "hsl(240 10% 18%)" }}>
              {(["daily", "weekly", "monthly"] as const).map((r) => (
                <button
                  key={r}
                  onClick={() => setActiveRange(r)}
                  className="px-3 py-1.5 text-xs font-medium capitalize transition-all"
                  style={{
                    background: activeRange === r ? "hsl(252 100% 68%)" : "hsl(240 10% 13%)",
                    color: activeRange === r ? "#fff" : "#94a3b8",
                  }}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>
          <ChartContainer config={revenueChartConfig} className="h-[220px] w-full">
            <AreaChart data={revenueData} margin={{ top: 5, right: 5, bottom: 5, left: -20 }}>
              <defs>
                <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(252 100% 68%)" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="hsl(252 100% 68%)" stopOpacity={0.02} />
                </linearGradient>
                <linearGradient id="ordGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(282 78% 66%)" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="hsl(282 78% 66%)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid vertical={false} stroke="hsl(240 10% 15%)" />
              <XAxis
                dataKey="day"
                tickLine={false}
                axisLine={false}
                tick={{ fill: "#64748b", fontSize: 11 }}
                tickMargin={8}
              />
              <YAxis
                tickLine={false}
                axisLine={false}
                tick={{ fill: "#64748b", fontSize: 11 }}
                tickFormatter={(v: number) => `$${(v / 1000).toFixed(0)}k`}
              />
              <ChartTooltip
                content={
                  <ChartTooltipContent
                    formatter={(value, name) => [
                      name === "revenue"
                        ? `$${Number(value).toLocaleString()}`
                        : value,
                      name === "revenue" ? "Revenue" : "Orders",
                    ]}
                  />
                }
              />
              <Area
                type="monotone"
                dataKey="orders"
                stroke="hsl(282 78% 66%)"
                strokeWidth={1.5}
                fill="url(#ordGrad)"
                dot={false}
              />
              <Area
                type="monotone"
                dataKey="revenue"
                stroke="hsl(252 100% 68%)"
                strokeWidth={2}
                fill="url(#revGrad)"
                dot={false}
              />
            </AreaChart>
          </ChartContainer>
        </div>

        {/* Top Products - 1/3 width */}
        <div
          className="rounded-2xl p-5 border flex flex-col"
          style={{ background: "hsl(240 10% 10%)", borderColor: "hsl(240 10% 16%)" }}
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-sm font-semibold text-white">Top Products</h2>
              <p className="text-xs text-slate-500 mt-0.5">By revenue</p>
            </div>
          </div>
          <div className="flex flex-col gap-3 flex-1">
            {topProducts.map((p) => (
              <div
                key={p.rank}
                className="flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-all hover:border-violet-500/25"
                style={{ background: "hsl(240 10% 13%)", border: "1px solid hsl(240 10% 18%)" }}
              >
                <span
                  className="text-xs font-bold w-5 h-5 rounded-md flex items-center justify-center shrink-0"
                  style={{
                    background: p.rank === 1 ? "hsl(252 100% 68% / 0.2)" : "hsl(240 10% 18%)",
                    color: p.rank === 1 ? "hsl(252 100% 75%)" : "#64748b",
                  }}
                >
                  {p.rank}
                </span>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold text-slate-200 truncate">{p.name}</p>
                  <p className="text-[10px] text-slate-500">{p.category}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs font-bold text-white">{p.revenue}</p>
                  <span
                    className="text-[10px] font-semibold"
                    style={{ color: p.trend === "up" ? "#34d399" : "#f87171" }}
                  >
                    {p.change}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── TIER 3: CATEGORY PIE + ORDER STATUS + RECENT ORDERS ── */}
      <div className="grid grid-cols-3 gap-4 mb-4">
        {/* Sales by Category (rounded pie — evil charts style) */}
        <div
          className="rounded-2xl p-5 border"
          style={{ background: "hsl(240 10% 10%)", borderColor: "hsl(240 10% 16%)" }}
        >
          <h2 className="text-sm font-semibold text-white mb-1">Sales by Category</h2>
          <p className="text-xs text-slate-500 mb-4">Revenue distribution</p>
          <ChartContainer config={categoryChartConfig} className="h-[180px] mx-auto">
            <PieChart>
              <ChartTooltip content={<ChartTooltipContent nameKey="name" />} />
              <Pie
                data={salesByCategory}
                innerRadius={45}
                outerRadius={75}
                dataKey="value"
                cornerRadius={6}
                paddingAngle={4}
              >
                {salesByCategory.map((entry, i) => (
                  <Cell key={i} fill={entry.fill} />
                ))}
              </Pie>
            </PieChart>
          </ChartContainer>
          <div className="mt-3 flex flex-col gap-1.5">
            {salesByCategory.map((cat, i) => (
              <div key={i} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{ background: cat.fill }}
                  />
                  <span className="text-slate-400">{cat.name}</span>
                </div>
                <span className="font-semibold text-slate-200">{cat.value}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* Order Status Pipeline */}
        <div
          className="rounded-2xl p-5 border"
          style={{ background: "hsl(240 10% 10%)", borderColor: "hsl(240 10% 16%)" }}
        >
          <h2 className="text-sm font-semibold text-white mb-1">Order Status</h2>
          <p className="text-xs text-slate-500 mb-4">Pipeline overview</p>
          {[
            { label: "Pending", count: 142, pct: 12, color: "#94a3b8", icon: RotateCcw },
            { label: "Processing", count: 381, pct: 32, color: "#fbbf24", icon: Clock },
            { label: "Shipped", count: 529, pct: 44, color: "#a78bfa", icon: Truck },
            { label: "Delivered", count: 142, pct: 12, color: "#34d399", icon: CheckCircle2 },
          ].map((s, i) => (
            <div key={i} className="mb-4 last:mb-0">
              <div className="flex items-center justify-between mb-1.5">
                <div className="flex items-center gap-2">
                  <s.icon size={13} style={{ color: s.color }} />
                  <span className="text-xs text-slate-300 font-medium">{s.label}</span>
                </div>
                <span className="text-xs font-bold" style={{ color: s.color }}>
                  {s.count.toLocaleString()}
                </span>
              </div>
              <div className="h-1.5 rounded-full overflow-hidden" style={{ background: "hsl(240 10% 16%)" }}>
                <div
                  className="h-full rounded-full transition-all duration-700"
                  style={{ width: `${s.pct}%`, background: s.color }}
                />
              </div>
            </div>
          ))}

          {/* Weekly bar mini chart */}
          <div className="mt-5 pt-4 border-t" style={{ borderColor: "hsl(240 10% 16%)" }}>
            <p className="text-[10px] text-slate-500 mb-2 uppercase tracking-wider">Weekly revenue</p>
            <ChartContainer config={barChartConfig} className="h-[80px] w-full">
              <BarChart data={weeklyBarData} margin={{ top: 0, right: 0, left: -30, bottom: 0 }}>
                <XAxis
                  dataKey="day"
                  tickLine={false}
                  axisLine={false}
                  tick={{ fill: "#475569", fontSize: 10 }}
                />
                <Tooltip
                  contentStyle={{
                    background: "hsl(240 10% 12%)",
                    border: "1px solid hsl(240 10% 20%)",
                    borderRadius: 8,
                    color: "#e2e8f0",
                    fontSize: 12,
                  }}
                  formatter={(v: unknown) => [`$${(Number(v) / 1000).toFixed(0)}k`, "Revenue"]}
                />
                <Bar
                  dataKey="revenue"
                  fill="hsl(252 100% 68%)"
                  // eslint-disable-next-line @typescript-eslint/no-explicit-any
                  shape={(p: any) => <GradientBar {...p} />}
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ChartContainer>
          </div>
        </div>

        {/* Recent Orders Table */}
        <div
          className="rounded-2xl p-5 border"
          style={{ background: "hsl(240 10% 10%)", borderColor: "hsl(240 10% 16%)" }}
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-sm font-semibold text-white">Recent Orders</h2>
              <p className="text-xs text-slate-500 mt-0.5">Live updates</p>
            </div>
            <span className="flex items-center gap-1.5 text-[10px] text-emerald-400">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Live
            </span>
          </div>
          <div className="flex flex-col gap-2">
            {recentOrders.map((order, i) => {
              const meta = STATUS_META[order.status];
              return (
                <div
                  key={i}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-xl cursor-pointer transition-all hover:border-violet-500/20"
                  style={{ background: "hsl(240 10% 13%)", border: "1px solid hsl(240 10% 17%)" }}
                >
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-slate-200">{order.id}</p>
                    <p className="text-[10px] text-slate-500 truncate">{order.customer}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-bold text-white">{order.amount}</p>
                    <p className="text-[10px] text-slate-600">{order.time}</p>
                  </div>
                  <span
                    className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${meta.color}`}
                  >
                    {order.status}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* ── TIER 4: CUSTOMER METRICS + PAYMENT METHODS + INVENTORY + QUICK ACTIONS + NOTIFICATIONS ── */}
      <div className="grid grid-cols-4 gap-4">
        {/* Customer Metrics */}
        <div
          className="rounded-2xl p-5 border"
          style={{ background: "hsl(240 10% 10%)", borderColor: "hsl(240 10% 16%)" }}
        >
          <h2 className="text-sm font-semibold text-white mb-4">Customer Metrics</h2>
          {[
            { label: "New Customers", value: "1,284", change: "+18%", positive: true },
            { label: "Returning Rate", value: "62.4%", change: "+4.2%", positive: true },
            { label: "Churn Rate", value: "8.1%", change: "-1.3%", positive: true },
            { label: "LTV (avg)", value: "$348", change: "+9.7%", positive: true },
          ].map((m, i) => (
            <div
              key={i}
              className="flex items-center justify-between py-2 border-b last:border-0"
              style={{ borderColor: "hsl(240 10% 15%)" }}
            >
              <span className="text-xs text-slate-400">{m.label}</span>
              <div className="flex items-center gap-2 text-right">
                <span className="text-xs font-bold text-white">{m.value}</span>
                <span
                  className="text-[10px] font-semibold"
                  style={{ color: m.positive ? "#34d399" : "#f87171" }}
                >
                  {m.change}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Payment Methods */}
        <div
          className="rounded-2xl p-5 border"
          style={{ background: "hsl(240 10% 10%)", borderColor: "hsl(240 10% 16%)" }}
        >
          <h2 className="text-sm font-semibold text-white mb-1">Payment Methods</h2>
          <p className="text-xs text-slate-500 mb-4">Transaction breakdown</p>
          <ChartContainer config={{} satisfies ChartConfig} className="h-[120px] mx-auto">
            <PieChart>
              <ChartTooltip
                contentStyle={{
                  background: "hsl(240 10% 12%)",
                  border: "1px solid hsl(240 10% 20%)",
                  borderRadius: 8,
                  color: "#e2e8f0",
                  fontSize: 12,
                }}
              />
              <Pie
                data={paymentData}
                innerRadius={35}
                outerRadius={55}
                dataKey="value"
                cornerRadius={4}
                paddingAngle={3}
              >
                {paymentData.map((entry, i) => (
                  <Cell key={i} fill={entry.fill} />
                ))}
              </Pie>
            </PieChart>
          </ChartContainer>
          <div className="mt-3 flex flex-col gap-1">
            {paymentData.map((p, i) => (
              <div key={i} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full" style={{ background: p.fill }} />
                  <span className="text-slate-400">{p.method}</span>
                </div>
                <span className="font-semibold text-slate-200">{p.value}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* Inventory Alerts */}
        <div
          className="rounded-2xl p-5 border"
          style={{ background: "hsl(240 10% 10%)", borderColor: "hsl(240 10% 16%)" }}
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-sm font-semibold text-white">Inventory Alerts</h2>
              <p className="text-xs text-slate-500 mt-0.5">Low stock warnings</p>
            </div>
            <span
              className="text-[10px] font-bold px-2 py-0.5 rounded-full"
              style={{ background: "rgb(239 68 68 / 0.1)", color: "#f87171" }}
            >
              {inventoryAlerts.length} alerts
            </span>
          </div>
          <div className="flex flex-col gap-2.5">
            {inventoryAlerts.map((item, i) => (
              <div
                key={i}
                className="p-3 rounded-xl border"
                style={{
                  background:
                    item.severity === "critical"
                      ? "rgb(239 68 68 / 0.05)"
                      : "rgb(245 158 11 / 0.05)",
                  borderColor:
                    item.severity === "critical"
                      ? "rgb(239 68 68 / 0.2)"
                      : "rgb(245 158 11 / 0.2)",
                }}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-slate-200 truncate">{item.product}</p>
                    <p className="text-[10px] text-slate-500">{item.sku}</p>
                  </div>
                  <AlertTriangle
                    size={13}
                    style={{ color: item.severity === "critical" ? "#f87171" : "#fbbf24", flexShrink: 0 }}
                  />
                </div>
                <div className="flex items-center justify-between mt-2">
                  <span
                    className="text-xs font-bold"
                    style={{ color: item.severity === "critical" ? "#f87171" : "#fbbf24" }}
                  >
                    {item.stock} left
                  </span>
                  <button
                    className="text-[10px] font-semibold px-2 py-0.5 rounded-md"
                    style={{ background: "hsl(252 100% 68% / 0.15)", color: "hsl(252 100% 75%)" }}
                  >
                    Reorder
                  </button>
                </div>
                <div className="mt-2 h-1 rounded-full overflow-hidden" style={{ background: "hsl(240 10% 18%)" }}>
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${(item.stock / item.threshold) * 100}%`,
                      background: item.severity === "critical" ? "#ef4444" : "#f59e0b",
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Notifications + Quick Actions stacked */}
        <div className="flex flex-col gap-4">
          {/* Quick Actions */}
          <div
            className="rounded-2xl p-4 border"
            style={{ background: "hsl(240 10% 10%)", borderColor: "hsl(240 10% 16%)" }}
          >
            <h2 className="text-sm font-semibold text-white mb-3">Quick Actions</h2>
            <div className="grid grid-cols-2 gap-2">
              {[
                { label: "Add Product", icon: Package, color: "#a78bfa" },
                { label: "Campaign", icon: Megaphone, color: "#34d399" },
                { label: "Report", icon: BarChart2, color: "#fbbf24" },
                { label: "Settings", icon: Settings, color: "#60a5fa" },
              ].map((a, i) => (
                <button
                  key={i}
                  className="flex flex-col items-center justify-center gap-1.5 p-3 rounded-xl border text-center transition-all hover:-translate-y-0.5 hover:border-violet-500/30"
                  style={{ background: "hsl(240 10% 13%)", borderColor: "hsl(240 10% 18%)" }}
                >
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center"
                    style={{ background: `${a.color}1a` }}
                  >
                    <a.icon size={15} style={{ color: a.color }} />
                  </div>
                  <span className="text-[10px] font-medium text-slate-300">{a.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Notifications */}
          <div
            className="rounded-2xl p-4 border flex-1"
            style={{ background: "hsl(240 10% 10%)", borderColor: "hsl(240 10% 16%)" }}
          >
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-sm font-semibold text-white">Notifications</h2>
              <span
                className="text-[10px] font-bold px-2 py-0.5 rounded-full"
                style={{ background: "hsl(252 100% 68% / 0.15)", color: "hsl(252 100% 75%)" }}
              >
                {notifications.length} new
              </span>
            </div>
            <div className="flex flex-col gap-2">
              {notifications.slice(0, 4).map((n, i) => {
                const meta = NOTIF_META[n.priority];
                return (
                  <div
                    key={i}
                    className="flex items-start gap-2 p-2.5 rounded-lg border text-xs"
                    style={{ borderColor: meta.borderColor, background: meta.background }}
                  >
                    <span className={`w-1.5 h-1.5 rounded-full mt-0.5 shrink-0 ${meta.dot}`} />
                    <div className="flex-1 min-w-0">
                      <p className="text-slate-300 text-[11px] leading-snug">{n.message}</p>
                      <p className="text-slate-600 text-[10px] mt-0.5">{n.time} ago</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
