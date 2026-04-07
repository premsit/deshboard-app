"use client";

import { AnimatePresence, motion, type Variants } from "framer-motion";
import {
  ArrowDownRight,
  ArrowUpRight,
  BarChart3,
  LayoutDashboard,
  Menu,
  Search,
  Settings,
  ShoppingCart,
  Users,
  X,
} from "lucide-react";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip } from "recharts";
import { useEffect, useEffectEvent, useState } from "react";

type NavItem = {
  label: string;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  active?: boolean;
};

type StatCardData = {
  title: string;
  value: string;
  delta: string;
  trend: "up" | "down";
  lineColor: string;
  fillColor: string;
  points: Array<{ value: number }>;
};

type SalesPoint = {
  day: string;
  revenue: number;
  orders: number;
};

type Order = {
  customer: string;
  product: string;
  amount: string;
  status: "Success" | "Pending";
};

const navigation: NavItem[] = [
  { label: "แดชบอร์ด", icon: LayoutDashboard, active: true },
  { label: "วิเคราะห์", icon: BarChart3 },
  { label: "คำสั่งซื้อ", icon: ShoppingCart },
  { label: "ลูกค้า", icon: Users },
  { label: "ตั้งค่า", icon: Settings },
];

const statCards: StatCardData[] = [
  {
    title: "Total Revenue",
    value: "$128,430",
    delta: "+12.4%",
    trend: "up",
    lineColor: "#22d3ee",
    fillColor: "rgba(34, 211, 238, 0.18)",
    points: [{ value: 16 }, { value: 20 }, { value: 18 }, { value: 26 }, { value: 24 }, { value: 30 }, { value: 34 }],
  },
  {
    title: "Active Users",
    value: "8,492",
    delta: "+8.1%",
    trend: "up",
    lineColor: "#60a5fa",
    fillColor: "rgba(96, 165, 250, 0.18)",
    points: [{ value: 12 }, { value: 14 }, { value: 19 }, { value: 18 }, { value: 24 }, { value: 26 }, { value: 29 }],
  },
  {
    title: "New Orders",
    value: "1,204",
    delta: "+5.6%",
    trend: "up",
    lineColor: "#34d399",
    fillColor: "rgba(52, 211, 153, 0.18)",
    points: [{ value: 8 }, { value: 13 }, { value: 11 }, { value: 17 }, { value: 20 }, { value: 24 }, { value: 23 }],
  },
  {
    title: "Success Rate",
    value: "98.4%",
    delta: "-0.8%",
    trend: "down",
    lineColor: "#fbbf24",
    fillColor: "rgba(251, 191, 36, 0.18)",
    points: [{ value: 24 }, { value: 22 }, { value: 23 }, { value: 21 }, { value: 19 }, { value: 20 }, { value: 18 }],
  },
];

const salesData: SalesPoint[] = [
  { day: "Mon", revenue: 12200, orders: 280 },
  { day: "Tue", revenue: 16800, orders: 340 },
  { day: "Wed", revenue: 14100, orders: 305 },
  { day: "Thu", revenue: 19500, orders: 412 },
  { day: "Fri", revenue: 21400, orders: 468 },
  { day: "Sat", revenue: 18600, orders: 390 },
  { day: "Sun", revenue: 23900, orders: 522 },
];

const recentOrders: Order[] = [
  { customer: "Ariana Foster", product: "Pro Plan Annual", amount: "$320.00", status: "Success" },
  { customer: "Leo Martinez", product: "AI Analytics Add-on", amount: "$149.00", status: "Pending" },
  { customer: "Nina Patel", product: "Starter Team License", amount: "$89.00", status: "Success" },
  { customer: "Marcus Chen", product: "Growth Suite", amount: "$540.00", status: "Success" },
  { customer: "Sofia Bennett", product: "Premium Support", amount: "$210.00", status: "Pending" },
];

const easeOut = [0.22, 1, 0.36, 1] as const;

const containerMotion: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: easeOut,
      staggerChildren: 0.08,
    },
  },
};

const itemMotion: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: easeOut } },
};

function Sidebar({ mobileOpen, onClose }: { mobileOpen: boolean; onClose: () => void }) {
  return (
    <>
      <AnimatePresence>
        {mobileOpen ? (
          <motion.button
            aria-label="Close sidebar backdrop"
            className="fixed inset-0 z-30 bg-slate-950/70 backdrop-blur-sm lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
        ) : null}
      </AnimatePresence>

      <aside className="relative hidden w-[284px] shrink-0 lg:block">
        <SidebarPanel />
      </aside>

      <AnimatePresence>
        {mobileOpen ? (
          <motion.aside
            className="fixed inset-y-0 left-0 z-40 w-[284px] lg:hidden"
            initial={{ x: -320, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -320, opacity: 0 }}
            transition={{ duration: 0.32, ease: "easeOut" }}
          >
            <SidebarPanel onClose={onClose} />
          </motion.aside>
        ) : null}
      </AnimatePresence>
    </>
  );
}

function SidebarPanel({ onClose }: { onClose?: () => void }) {
  return (
    <div className="glass-panel hide-scrollbar flex h-full flex-col overflow-y-auto rounded-none border-y-0 border-l-0 border-r border-r-white/10 bg-slate-900/95 px-5 py-6 lg:rounded-r-[2rem] lg:border-y lg:border-l lg:border-r-white/12">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <p className="font-display text-xs uppercase tracking-[0.4em] text-cyan-300/75">Command</p>
          <h1 className="mt-2 font-display text-2xl font-semibold text-white">แดชบอร์ดหลัก</h1>
        </div>
        {onClose ? (
          <button
            type="button"
            onClick={onClose}
            className="rounded-2xl border border-white/10 bg-white/5 p-2 text-slate-200 transition hover:bg-white/10"
          >
            <X className="size-5" />
          </button>
        ) : null}
      </div>

      <div className="mb-8 rounded-3xl border border-white/10 bg-white/5 p-4">
        <div className="flex items-center gap-3">
          <div className="soft-ring flex size-11 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-500 text-slate-950">
            <LayoutDashboard className="size-5" />
          </div>
          <div>
            <p className="text-sm font-semibold text-white">Northstar Commerce</p>
            <p className="text-xs text-slate-400">ภาพรวมสำหรับผู้บริหาร</p>
          </div>
        </div>
      </div>

      <nav className="space-y-2">
        {navigation.map(({ label, icon: Icon, active }) => (
          <button
            key={label}
            type="button"
            className={`flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left transition ${
              active
                ? "bg-gradient-to-r from-cyan-400/18 via-blue-500/16 to-cyan-300/10 text-white shadow-[0_12px_32px_rgba(14,165,233,0.16)]"
                : "text-slate-300 hover:bg-white/6 hover:text-white"
            }`}
          >
            <Icon className={`size-5 ${active ? "text-cyan-300" : "text-slate-500"}`} />
            <span className="text-sm font-medium">{label}</span>
          </button>
        ))}
      </nav>

      <div className="mt-auto rounded-3xl border border-cyan-400/20 bg-gradient-to-br from-cyan-400/12 via-slate-900 to-blue-500/14 p-5">
        <p className="text-sm font-semibold text-white">สรุปประจำสัปดาห์</p>
        <p className="mt-2 text-sm leading-6 text-slate-300">
          รายได้เติบโต 18% ในสัปดาห์นี้ พร้อมอัตราการกลับมาซื้อซ้ำที่ดีขึ้นในกลุ่มลูกค้ามูลค่าสูง
        </p>
      </div>
    </div>
  );
}

function TopBar({ onMenuClick }: { onMenuClick: () => void }) {
  return (
    <div className="glass-panel flex items-center justify-between rounded-[1.75rem] px-4 py-4 sm:px-6">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onMenuClick}
          className="rounded-2xl border border-white/10 bg-white/5 p-2.5 text-slate-100 transition hover:bg-white/10 lg:hidden"
        >
          <Menu className="size-5" />
        </button>
        <div>
          <p className="text-sm text-slate-400">ยินดีต้อนรับกลับ</p>
          <h2 className="font-display text-2xl font-semibold tracking-tight text-white">ภาพรวมธุรกิจ</h2>
        </div>
      </div>

      <div className="hidden items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-slate-400 md:flex">
        <Search className="size-4" />
        <span className="text-sm">ค้นหาสถิติ คำสั่งซื้อ หรือลูกค้า...</span>
      </div>
    </div>
  );
}

function StatsGrid({ mounted }: { mounted: boolean }) {
  return (
    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
      {statCards.map((card, index) => (
        <motion.article
          key={card.title}
          variants={itemMotion}
          className="glass-panel rounded-[1.75rem] p-5"
          transition={{ delay: index * 0.04 }}
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm text-slate-400">{card.title}</p>
              <p className="mt-3 font-display text-[1.85rem] font-semibold tracking-tight text-white">{card.value}</p>
            </div>
            <span
              className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold ${
                card.trend === "up"
                  ? "bg-emerald-400/15 text-emerald-300"
                  : "bg-amber-400/15 text-amber-200"
              }`}
            >
              {card.trend === "up" ? <ArrowUpRight className="size-3.5" /> : <ArrowDownRight className="size-3.5" />}
              {card.delta}
            </span>
          </div>

          <div className="mt-5 h-16">
            {mounted ? (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={card.points}>
                  <defs>
                    <linearGradient id={`spark-${card.title}`} x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor={card.fillColor.replace("0.18", "0.5")} />
                      <stop offset="100%" stopColor="rgba(15, 23, 42, 0)" />
                    </linearGradient>
                  </defs>
                  <Tooltip cursor={false} contentStyle={{ display: "none" }} />
                  <Area
                    type="monotone"
                    dataKey="value"
                    stroke={card.lineColor}
                    strokeWidth={2.5}
                    fill={`url(#spark-${card.title})`}
                  />
                </AreaChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full w-full rounded-2xl bg-white/5" />
            )}
          </div>
        </motion.article>
      ))}
    </div>
  );
}

function SalesChart({ mounted }: { mounted: boolean }) {
  return (
    <motion.section variants={itemMotion} className="glass-panel rounded-[2rem] p-5 sm:p-6">
      <div className="flex flex-col gap-4 border-b border-white/10 pb-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm text-cyan-300/85">Last 7 Days</p>
          <h3 className="mt-2 font-display text-2xl font-semibold text-white">Sales Performance</h3>
          <p className="mt-2 text-sm text-slate-400">Daily revenue trend with mock sales data for the current week.</p>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:flex">
          <MetricPill label="Revenue" value="$126.5K" accent="cyan" />
          <MetricPill label="Orders" value="2,717" accent="emerald" />
        </div>
      </div>

      <div className="mt-6 h-[320px] w-full">
        {mounted ? (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={salesData} margin={{ top: 16, right: 12, left: -18, bottom: 0 }}>
              <defs>
                <linearGradient id="sales-fill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="rgba(34, 211, 238, 0.45)" />
                  <stop offset="100%" stopColor="rgba(34, 211, 238, 0)" />
                </linearGradient>
              </defs>
              <CartesianGrid vertical={false} stroke="rgba(148,163,184,0.12)" />
              <Tooltip
                contentStyle={{
                  background: "rgba(15, 23, 42, 0.96)",
                  border: "1px solid rgba(148, 163, 184, 0.18)",
                  borderRadius: "18px",
                  color: "#e2e8f0",
                }}
                formatter={(value, name) => {
                  const numericValue = typeof value === "number" ? value : Number(value ?? 0);

                  return name === "revenue"
                    ? [`$${numericValue.toLocaleString()}`, "Revenue"]
                    : [numericValue.toLocaleString(), "Orders"];
                }}
                labelStyle={{ color: "#cbd5e1" }}
              />
              <Area
                type="monotone"
                dataKey="revenue"
                stroke="#22d3ee"
                strokeWidth={3}
                fill="url(#sales-fill)"
                activeDot={{ r: 6, fill: "#22d3ee", stroke: "#082f49", strokeWidth: 3 }}
              />
            </AreaChart>
          </ResponsiveContainer>
        ) : (
          <div className="h-full w-full rounded-[1.5rem] bg-white/5" />
        )}
      </div>
    </motion.section>
  );
}

function MetricPill({ label, value, accent }: { label: string; value: string; accent: "cyan" | "emerald" }) {
  return (
    <div
      className={`rounded-2xl border px-4 py-3 ${
        accent === "cyan"
          ? "border-cyan-400/20 bg-cyan-400/10"
          : "border-emerald-400/20 bg-emerald-400/10"
      }`}
    >
      <p className="text-xs uppercase tracking-[0.24em] text-slate-400">{label}</p>
      <p className="mt-2 text-base font-semibold text-white">{value}</p>
    </div>
  );
}

function RecentOrdersTable() {
  return (
    <motion.section variants={itemMotion} className="glass-panel rounded-[2rem] p-5 sm:p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-cyan-300/85">Orders Queue</p>
          <h3 className="mt-2 font-display text-2xl font-semibold text-white">Recent Orders</h3>
        </div>
        <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300">Updated 5m ago</span>
      </div>

      <div className="mt-6 overflow-hidden rounded-[1.5rem] border border-white/10">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-white/10">
            <thead className="bg-white/5">
              <tr className="text-left text-sm text-slate-400">
                <th className="px-5 py-4 font-medium">Customer</th>
                <th className="px-5 py-4 font-medium">Product</th>
                <th className="px-5 py-4 font-medium">Amount</th>
                <th className="px-5 py-4 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {recentOrders.map((order) => (
                <tr key={`${order.customer}-${order.product}`} className="bg-slate-950/10 text-sm text-slate-200">
                  <td className="px-5 py-4 font-medium text-white">{order.customer}</td>
                  <td className="px-5 py-4 text-slate-300">{order.product}</td>
                  <td className="px-5 py-4 text-slate-200">{order.amount}</td>
                  <td className="px-5 py-4">
                    <StatusBadge status={order.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </motion.section>
  );
}

function StatusBadge({ status }: { status: Order["status"] }) {
  return (
    <span
      className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
        status === "Success"
          ? "bg-emerald-400/15 text-emerald-300"
          : "bg-amber-400/15 text-amber-200"
      }`}
    >
      {status}
    </span>
  );
}

export function DashboardShell() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const markMounted = useEffectEvent(() => {
    setMounted(true);
  });

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      markMounted();
    });

    return () => window.cancelAnimationFrame(frame);
  }, []);

  return (
    <div className="dashboard-grid min-h-screen">
      <div className="mx-auto flex min-h-screen w-full max-w-[1600px] gap-0 px-0 lg:px-6">
        <Sidebar mobileOpen={mobileOpen} onClose={() => setMobileOpen(false)} />

        <motion.main
          className="flex-1 px-4 py-4 sm:px-6 sm:py-6 lg:px-0 lg:py-6"
          variants={containerMotion}
          initial="hidden"
          animate="show"
        >
          <div className="space-y-5">
            <motion.div variants={itemMotion}>
              <TopBar onMenuClick={() => setMobileOpen(true)} />
            </motion.div>

            <StatsGrid mounted={mounted} />
            <SalesChart mounted={mounted} />
            <RecentOrdersTable />
          </div>
        </motion.main>
      </div>
    </div>
  );
}
