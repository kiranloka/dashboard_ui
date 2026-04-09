"use client";

import React, { useState } from "react";
import {
  LayoutGrid,
  Truck,
  DollarSign,
  MapPin,
  Settings,
  Bell,
  HelpCircle,
  Search,
  Plus,
  ChevronRight,
  Download,
  Filter,
  Anchor,
  Plane,
  MoreHorizontal,
  Activity,
  ArrowUp,
  ArrowDown,
  Package,
} from "lucide-react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  ComposedChart,
  Area,
} from "recharts";

// --- MOCK DATA: OVERVIEW (LOGISTICS) ---
const velocityData = [
  { day: "DAY 01", actual: 400, planned: 450 },
  { day: "DAY 07", actual: 300, planned: 420 },
  { day: "DAY 14", actual: 550, planned: 500 },
  { day: "DAY 21", actual: 600, planned: 480 },
  { day: "DAY 30", actual: 700, planned: 680 },
];

const freightLog = [
  {
    id: "EL-94281-A",
    dest: "Singapore (SIN-04)",
    lat: "1.3521",
    lon: "103.8198",
    status: "IN_TRANSIT",
    time: "2023.10.24 08:00",
    type: "sea",
  },
  {
    id: "EL-48202-B",
    dest: "London (LHR-T5)",
    lat: "51.4700",
    lon: "-0.4543",
    status: "DELIVERED",
    time: "2023.10.21 14:22",
    type: "air",
  },
  {
    id: "EL-11394-C",
    dest: "Rotterdam (NET-42)",
    lat: "51.9225",
    lon: "4.4792",
    status: "DELAY_CRIT",
    time: "2023.10.28 23:59",
    type: "land",
  },
];

// --- MOCK DATA: REVENUE (SALES & PIPELINE) ---
const pipelineData = [
  { name: "Jan", generated: 45, won: 60 },
  { name: "Feb", generated: 55, won: 85 },
  { name: "Mar", generated: 20, won: 45 },
  { name: "Apr", generated: 50, won: 15 },
  { name: "May", generated: 65, won: 75 },
];

const volumeData = Array.from({ length: 20 }, (_, i) => ({
  day: i * 10,
  trend: 40 + Math.random() * 30 + (i > 10 ? 20 : 0),
  stages: Math.random() > 0.6 ? Math.random() * 20 : 0,
}));

const cycleData = [
  { stage: "Lead", start: 10, duration: 40, changed: 20 },
  { stage: "Sent", start: 15, duration: 45, changed: 25 },
  { stage: "Won", start: 20, duration: 50, changed: 30 },
  { stage: "Lost", start: 35, duration: 25, changed: 15 },
  { stage: "Book", start: 30, duration: 40, changed: 20 },
];

export default function KineticArchitectDashboard() {
  const [activeTab, setActiveTab] = useState("overview");

  // --- UI Helpers ---
  const StatusBadge = ({ status }) => {
    const styles = {
      IN_TRANSIT: "bg-indigo-50/50 text-indigo-600 border-indigo-100",
      DELIVERED: "bg-emerald-50/50 text-emerald-600 border-emerald-100",
      DELAY_CRIT: "bg-rose-50/50 text-rose-600 border-rose-100",
    };
    return (
      <span
        className={`px-2 py-0.5 text-[10px] font-bold rounded-full border ${styles[status]}`}
      >
        {status.replace("_", " ")}
      </span>
    );
  };

  const CardHeader = ({ title }) => (
    <div className="flex justify-between items-center mb-4">
      <h3 className="text-xs font-bold text-slate-800 uppercase tracking-tight">{title}</h3>
      <button className="p-1 text-slate-400 hover:bg-slate-50 hover:text-slate-600 rounded-md border border-slate-100 transition-colors">
        <MoreHorizontal className="w-3.5 h-3.5" />
      </button>
    </div>
  );

  // --- View: OVERVIEW (Screen 1) ---
  const renderOverview = () => (
    <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-500">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-xl font-extrabold text-slate-900 tracking-tight">
            Global Operations Node
          </h1>
          <p className="text-slate-400 text-[11px] font-medium mt-0.5">
            Predictive telemetry for the FreightForge network.
          </p>
        </div>
        <div className="flex space-x-2">
          <button className="px-3 py-1.5 bg-white border border-slate-200 text-slate-600 rounded-lg text-xs font-semibold hover:bg-slate-50 transition-colors shadow-sm">
            Telemetry Export
          </button>
          <button className="px-3 py-1.5 bg-[#7571c6] text-white rounded-lg text-xs font-semibold hover:bg-[#635fbd] transition-all shadow-sm hover:shadow-indigo-100">
            Resync Network
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-4 gap-3">
        <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-[0_2px_12px_rgba(0,0,0,0.03)] hover:shadow-md transition-shadow">
          <p className="text-[9px] font-bold text-slate-400 tracking-wider uppercase mb-1">
            Total Shipments
          </p>
          <div className="flex items-baseline space-x-1.5">
            <h2 className="text-2xl font-black text-slate-900 tracking-tight">12,842</h2>
            <span className="text-[10px] font-bold text-emerald-500 bg-emerald-50 px-1 rounded">+14%</span>
          </div>
          <div className="mt-3 flex h-1 w-full rounded-full overflow-hidden bg-slate-50">
            <div className="bg-[#7571c6] w-[65%]"></div>
            <div className="bg-pink-300 w-[25%]"></div>
            <div className="bg-slate-200 w-[10%]"></div>
          </div>
          <div className="flex justify-between mt-2 text-[9px] text-slate-400 font-bold">
            <span className="flex items-center">
              <span className="w-1.5 h-1.5 rounded-full bg-[#7571c6] mr-1"></span>
              SEA
            </span>
            <span className="flex items-center">
              <span className="w-1.5 h-1.5 rounded-full bg-pink-300 mr-1"></span>
              AIR
            </span>
            <span className="flex items-center">
              <span className="w-1.5 h-1.5 rounded-full bg-slate-200 mr-1"></span>
              LAND
            </span>
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-[0_2px_12px_rgba(0,0,0,0.03)] relative overflow-hidden hover:shadow-md transition-shadow">
          <p className="text-[9px] font-bold text-slate-400 tracking-wider uppercase mb-1">
            Revenue (M-T-D)
          </p>
          <div className="flex items-baseline space-x-1.5">
            <h2 className="text-2xl font-black text-slate-900 tracking-tight">$4.2M</h2>
            <span className="text-[10px] font-bold text-emerald-500 bg-emerald-50 px-1 rounded">+8.1%</span>
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-10 opacity-30">
            <svg viewBox="0 0 100 30" className="w-full h-full" preserveAspectRatio="none">
              <path d="M0,30 L0,20 L20,25 L40,10 L60,15 L80,5 L100,10 L100,30 Z" fill="#7571c6" />
            </svg>
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-[0_2px_12px_rgba(0,0,0,0.03)] hover:shadow-md transition-shadow">
          <p className="text-[9px] font-bold text-slate-400 tracking-wider uppercase mb-1">
            Active Pipeline
          </p>
          <div className="flex items-baseline space-x-1.5">
            <h2 className="text-2xl font-black text-slate-900 tracking-tight">1,502</h2>
            <span className="text-[10px] font-bold text-slate-400">NODES</span>
          </div>
          <div className="mt-3 flex justify-between text-[9px] text-slate-800 font-bold mb-1">
            <span className="opacity-50">LOAD</span>
            <span className="text-[#7571c6]">84%</span>
          </div>
          <div className="h-1 w-full bg-slate-50 rounded-full overflow-hidden">
            <div className="bg-[#47447a] w-[84%] h-full"></div>
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-[0_2px_12px_rgba(0,0,0,0.03)] hover:shadow-md transition-shadow">
          <p className="text-[9px] font-bold text-slate-400 tracking-wider uppercase mb-1">
            SLA Compliance
          </p>
          <div className="flex items-baseline space-x-1.5">
            <h2 className="text-2xl font-black text-slate-900 tracking-tight">98.4%</h2>
            <span className="text-[10px] font-bold text-[#7571c6] bg-indigo-50 px-1 rounded">OPT</span>
          </div>
          <div className="mt-3 flex space-x-1">
            {[80, 60, 90, 70, 100, 85, 95, 60].map((h, i) => (
              <div
                key={i}
                className="flex-1 bg-indigo-50 rounded-sm h-4 flex items-end transition-all duration-300 hover:bg-indigo-100 cursor-pointer"
              >
                <div
                  className="w-full bg-[#7571c6] rounded-sm"
                  style={{ height: `${h}%` }}
                ></div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* --- Charts Grid --- */}
      <div className="grid grid-cols-3 gap-4">
        {/* Pipeline Chart */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-[0_2px_12px_rgba(0,0,0,0.03)] p-4">
          <CardHeader title="Pipeline" />
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={pipelineData}
                margin={{ top: 0, right: 0, left: -30, bottom: 0 }}
              >
                <XAxis
                  dataKey="name"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 9, fill: "#94a3b8", fontWeight: 600 }}
                  dy={5}
                />
                <Tooltip
                  cursor={{ fill: "#f8fafc" }}
                  contentStyle={{
                    borderRadius: "12px",
                    border: "none",
                    boxShadow: "0 10px 15px -3px rgb(0 0 0 / 0.1)",
                    fontSize: "10px",
                  }}
                />
                <Bar
                  dataKey="generated"
                  name="Generated"
                  fill="#a7f3d0"
                  radius={[3, 3, 3, 3]}
                  barSize={12}
                />
                <Bar
                  dataKey="won"
                  name="Won"
                  fill="#10b981"
                  radius={[3, 3, 3, 3]}
                  barSize={12}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Deal Volume by Stages Chart */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-[0_2px_12px_rgba(0,0,0,0.03)] p-4">
          <CardHeader title="Deal volume" />
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart
                data={volumeData}
                margin={{ top: 0, right: 0, left: -20, bottom: 0 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#f8fafc"
                />
                <XAxis
                  dataKey="day"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 9, fill: "#94a3b8", fontWeight: 600 }}
                  dy={5}
                />
                <Tooltip
                  contentStyle={{
                    borderRadius: "12px",
                    border: "none",
                    boxShadow: "0 10px 15px -3px rgb(0 0 0 / 0.1)",
                    fontSize: "10px",
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="trend"
                  fill="#fff7ed"
                  stroke="#fb923c"
                  strokeWidth={1.5}
                  dot={false}
                />
                <Bar
                  dataKey="stages"
                  fill="#fed7aa"
                  barSize={4}
                  radius={[2, 2, 0, 0]}
                />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Average Sales Cycle Chart */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-[0_2px_12px_rgba(0,0,0,0.03)] p-4">
          <CardHeader title="Sales Cycle" />
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={cycleData}
                layout="vertical"
                margin={{ top: 0, right: 5, left: -30, bottom: 0 }}
              >
                <XAxis type="number" hide />
                <YAxis
                  dataKey="stage"
                  type="category"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 9, fill: "#94a3b8", fontWeight: 600 }}
                />
                <Tooltip
                  cursor={{ fill: "#f8fafc" }}
                  contentStyle={{
                    borderRadius: "12px",
                    border: "none",
                    boxShadow: "0 10px 15px -3px rgb(0 0 0 / 0.1)",
                    fontSize: "10px",
                  }}
                />
                <Bar dataKey="start" stackId="a" fill="transparent" barSize={14} />
                <Bar dataKey="changed" stackId="a" fill="#3b82f6" radius={[6, 0, 0, 6]} />
                <Bar dataKey="duration" stackId="a" fill="#93c5fd" radius={[0, 6, 6, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Middle Section: Charts */}
      <div className="grid grid-cols-3 gap-4">
        <div className="col-span-2 bg-white p-5 rounded-2xl border border-slate-100 shadow-[0_2px_12px_rgba(0,0,0,0.03)]">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h3 className="text-sm font-bold text-slate-800 tracking-tight">
                Shipment Velocity & Trend
              </h3>
              <p className="text-[10px] text-slate-400 font-medium mt-0.5">
                Planned vs Actual (30-day window)
              </p>
            </div>
            <div className="flex space-x-3 text-[9px] font-bold text-slate-400">
              <span className="flex items-center">
                <span className="w-1.5 h-1.5 rounded-full bg-[#7571c6] mr-1"></span>
                ACTUAL
              </span>
              <span className="flex items-center">
                <span className="w-1.5 h-1.5 rounded-full border border-slate-300 mr-1"></span>
                PLANNED
              </span>
            </div>
          </div>
          <div className="h-52">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={velocityData}
                margin={{ top: 5, right: 5, left: -30, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f8fafc" />
                <XAxis
                  dataKey="day"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 9, fill: "#94a3b8", fontWeight: 600 }}
                  dy={5}
                />
                <YAxis axisLine={false} tickLine={false} tick={false} />
                <Tooltip
                  cursor={{ stroke: "#f1f5f9", strokeWidth: 1 }}
                  contentStyle={{
                    borderRadius: "12px",
                    border: "none",
                    boxShadow: "0 10px 15px -3px rgb(0 0 0 / 0.1)",
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="planned"
                  stroke="#e2e8f0"
                  strokeWidth={1.5}
                  strokeDasharray="4 4"
                  dot={false}
                />
                <Line
                  type="monotone"
                  dataKey="actual"
                  stroke="#7571c6"
                  strokeWidth={2}
                  dot={{ r: 3, fill: "#7571c6", strokeWidth: 1.5, stroke: "white" }}
                  activeDot={{ r: 5 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="col-span-1 bg-white p-5 rounded-2xl border border-slate-100 shadow-[0_2px_12px_rgba(0,0,0,0.03)] flex flex-col">
          <h3 className="text-sm font-bold text-slate-800 tracking-tight">Corridor Efficiency</h3>
          <p className="text-[10px] text-slate-400 font-medium mt-0.5 mb-5">
            Transit Time vs Target (Days)
          </p>

          <div className="space-y-4 flex-1">
            {[
              { route: "Shanghai → LA", actual: 14.2, target: 12.0, color: "bg-[#7571c6]", width: "85%" },
              { route: "Rotterdam → NYC", actual: 10.5, target: 11.0, color: "bg-[#5b57a6]", width: "75%" },
              { route: "SIN → LHR", actual: 0.8, target: 1.0, color: "bg-pink-300", width: "90%" },
              { route: "SZX → HAM", actual: 22.1, target: 20.0, color: "bg-[#7571c6]", width: "95%" },
            ].map((item, idx) => (
              <div key={idx} className="group cursor-pointer">
                <div className="flex justify-between text-[10px] font-bold text-slate-600 mb-1.5 group-hover:text-[#7571c6] transition-colors">
                  <span>{item.route}</span>
                  <span className="text-[#7571c6]">
                    {item.actual} <span className="text-slate-300 font-medium">/ {item.target}</span>
                  </span>
                </div>
                <div className="h-1.5 w-full bg-slate-50 rounded-full relative overflow-hidden">
                  <div
                    className={`absolute top-0 left-0 h-full rounded-full ${item.color} group-hover:opacity-80 transition-opacity`}
                    style={{ width: item.width }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
          <button className="mt-4 w-full py-2 text-[10px] font-bold text-[#7571c6] flex items-center justify-center hover:bg-indigo-50 rounded-xl transition-colors">
            DETAILS <ChevronRight className="w-3.5 h-3.5 ml-1" />
          </button>
        </div>
      </div>

      {/* Table Section */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-[0_2px_12px_rgba(0,0,0,0.03)] overflow-hidden">
        <div className="px-5 py-3.5 border-b border-slate-50 flex justify-between items-center">
          <h3 className="text-[11px] font-bold text-slate-900 uppercase tracking-widest">
            Active Freight Log
          </h3>
          <div className="flex space-x-1.5">
            <button className="px-2.5 py-1 bg-white border border-slate-100 text-slate-500 rounded-lg text-[10px] font-bold hover:bg-slate-50 flex items-center shadow-sm">
              <Download className="w-3 h-3 mr-1" /> CSV
            </button>
            <button className="px-2.5 py-1 bg-white border border-slate-100 text-slate-500 rounded-lg text-[10px] font-bold hover:bg-slate-50 flex items-center shadow-sm">
              <Filter className="w-3 h-3 mr-1" /> MATRIX
            </button>
          </div>
        </div>
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50/30">
              <th className="py-2.5 px-5 text-[9px] font-bold text-slate-400 uppercase tracking-wider">ID</th>
              <th className="py-2.5 px-5 text-[9px] font-bold text-slate-400 uppercase tracking-wider">DESTINATION</th>
              <th className="py-2.5 px-5 text-[9px] font-bold text-slate-400 uppercase tracking-wider">STATE</th>
              <th className="py-2.5 px-5 text-[9px] font-bold text-slate-400 uppercase tracking-wider">TIMESTAMP</th>
              <th className="py-2.5 px-5 text-[9px] font-bold text-slate-400 uppercase tracking-wider text-right">ACTION</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {freightLog.map((row, idx) => (
              <tr key={idx} className="hover:bg-slate-50/50 transition-colors group cursor-pointer">
                <td className="py-2.5 px-5 text-[11px] font-bold text-[#7571c6]">{row.id}</td>
                <td className="py-2.5 px-5">
                  <div className="flex items-center">
                    <div className="w-6 h-6 rounded-lg bg-indigo-50/50 text-indigo-400 flex items-center justify-center mr-2.5 shrink-0">
                      {row.type === "sea" && <Anchor className="w-3.5 h-3.5" />}
                      {row.type === "air" && <Plane className="w-3.5 h-3.5" />}
                      {row.type === "land" && <Truck className="w-3.5 h-3.5 text-rose-300" />}
                    </div>
                    <div>
                      <p className="text-[11px] font-bold text-slate-700">{row.dest}</p>
                      <p className="text-[8px] text-slate-400 font-medium">Telemetry sync OK</p>
                    </div>
                  </div>
                </td>
                <td className="py-2.5 px-5"><StatusBadge status={row.status} /></td>
                <td className="py-2.5 px-5 text-[10px] text-slate-400 font-bold font-mono">{row.time}</td>
                <td className="py-2.5 px-5 text-right">
                  <button className="p-1 text-slate-300 hover:text-slate-600 transition-colors">
                    <MoreHorizontal className="w-3.5 h-3.5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  // --- View: REVENUE (Screen 2) ---
  const renderRevenue = () => (
    <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-500">
      <div>
        <h1 className="text-xl font-extrabold text-slate-900 tracking-tight">Revenue Analytics</h1>
        <p className="text-slate-400 text-[11px] font-medium mt-0.5">Financial pipeline telemetry.</p>
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-[0_2px_12px_rgba(0,0,0,0.03)] p-5 relative">
        <h2 className="text-xs font-bold text-slate-800 uppercase tracking-tight mb-5">Deal Stats</h2>
        <div className="grid grid-cols-5 divide-x divide-slate-50">
          {[
            { label: "Total deals", val: "12", sub: "2%", up: true },
            { label: "Win rate", val: "58%", sub: "8.3%", up: true },
            { label: "Total amount", val: "$589", sub: "5.7%", up: true },
            { label: "Total weight", val: "1,657", sub: "1.3%", up: true },
            { label: "Avg cycle", val: "0", sub: "0.05%", up: false },
          ].map((stat, i) => (
            <div key={i} className="px-4 first:pl-0 last:pr-0">
              <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">{stat.label}</p>
              <h3 className="text-xl font-black text-slate-900">{stat.val}</h3>
              <p className={`text-[10px] font-bold flex items-center mt-1 ${stat.up ? "text-emerald-500" : "text-rose-500"}`}>
                {stat.up ? <ArrowUp className="w-2.5 h-2.5 mr-0.5" /> : <ArrowDown className="w-2.5 h-2.5 mr-0.5" />}
                {stat.sub}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  // --- View: Simple Placeholders ---
  const renderPlaceholders = (title, desc) => (
    <div className="bg-white p-10 rounded-2xl border border-slate-100 shadow-[0_2px_12px_rgba(0,0,0,0.03)] h-[400px] flex flex-col items-center justify-center text-center animate-in fade-in duration-500">
      <div className="w-12 h-12 bg-indigo-50 text-indigo-400 rounded-2xl flex items-center justify-center mb-4">
        <Package className="w-6 h-6" />
      </div>
      <h2 className="text-lg font-extrabold text-slate-900 tracking-tight">{title}</h2>
      <p className="text-slate-400 text-xs mt-1.5 max-w-xs font-medium leading-relaxed">{desc}</p>
      <button className="mt-5 px-4 py-2 bg-[#7571c6] text-white rounded-xl text-xs font-bold hover:bg-[#635fbd] flex items-center shadow-sm hover:shadow-indigo-100 transition-all">
        <Plus className="w-3.5 h-3.5 mr-1.5" /> Add Record
      </button>
    </div>
  );

  // --- Main Layout Render ---
  return (
    <div className="flex h-screen bg-[#f8fafc] font-sans text-slate-900 selection:bg-indigo-100">
      {/* Sidebar */}
      <aside className="w-52 bg-white border-r border-slate-100 flex flex-col flex-shrink-0 relative z-10">
        <div className="p-6">
          <h1 className="text-sm font-black text-slate-900 tracking-tight">
            FREIGHT<span className="text-indigo-600">FORGE</span>
          </h1>
          <p className="text-[8px] font-bold text-slate-300 tracking-[0.2em] mt-0.5 uppercase">
            Logistics Intelligence
          </p>
        </div>

        <nav className="flex-1 px-3 py-2 space-y-1">
          {[
            { id: "overview", icon: LayoutGrid, label: "Overview" },
            { id: "revenue", icon: DollarSign, label: "Revenue" },
            { id: "shipments", icon: Truck, label: "Shipments" },
            { id: "tracking", icon: MapPin, label: "Tracking" },
            { id: "settings", icon: Settings, label: "Settings" },
          ].map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center px-3 py-2 text-[11px] font-bold rounded-xl transition-all ${
                  isActive
                    ? "bg-indigo-50 text-indigo-600"
                    : "text-slate-400 hover:bg-slate-50 hover:text-slate-600"
                }`}
              >
                <Icon className={`w-3.5 h-3.5 mr-2.5 ${isActive ? "text-indigo-600" : "text-slate-300"}`} />
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="p-3">
          <button className="w-full flex items-center justify-center py-2 bg-[#7571c6] text-white rounded-xl text-[11px] font-bold hover:bg-[#635fbd] transition-all shadow-sm hover:shadow-indigo-100">
            <Plus className="w-3.5 h-3.5 mr-1.5" /> New Load
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top Header */}
        <header className="h-14 bg-white/80 backdrop-blur-md border-b border-slate-100 flex items-center justify-between px-6 shrink-0 z-10">
          <div className="relative w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-300" />
            <input
              type="text"
              placeholder="Search telemetry..."
              className="w-full pl-9 pr-4 py-1.5 bg-slate-50 border-none rounded-xl text-[11px] font-medium focus:ring-2 focus:ring-indigo-500/10 text-slate-600 placeholder:text-slate-400"
            />
          </div>

          <div className="flex items-center space-x-5">
            <div className="flex items-center space-x-3 text-slate-300">
              <button className="hover:text-slate-400 transition-colors relative">
                <Bell className="w-4 h-4" />
                <span className="absolute -top-0.5 -right-0.5 w-1.5 h-1.5 bg-rose-500 rounded-full border border-white"></span>
              </button>
              <button className="hover:text-slate-400 transition-colors">
                <HelpCircle className="w-4 h-4" />
              </button>
            </div>

            <div className="w-px h-5 bg-slate-100"></div>

            <div className="flex items-center group cursor-pointer">
              <div className="text-right mr-2.5">
                <p className="text-[11px] font-bold text-slate-800 leading-none group-hover:text-indigo-600 transition-colors">
                  Alex Mercer
                </p>
                <p className="text-[8px] font-bold text-slate-400 uppercase tracking-tighter mt-0.5">
                  Chief Architect
                </p>
              </div>
              <div className="w-8 h-8 rounded-xl bg-slate-100 border-2 border-white shadow-sm overflow-hidden flex items-center justify-center transition-all group-hover:ring-2 ring-indigo-500/20">
                <img src="https://i.pravatar.cc/100?img=33" alt="Avatar" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </header>

        {/* Scrollable Main Canvas */}
        <main className="flex-1 overflow-y-auto p-5 pb-10 bg-[#f8fafc]">
          <div className="max-w-5xl mx-auto">
            {activeTab === "overview" && renderOverview()}
            {activeTab === "revenue" && renderRevenue()}
            {activeTab === "shipments" && renderPlaceholders("Shipments", "Manifest history and logistics routes.")}
            {activeTab === "tracking" && renderPlaceholders("Tracking", "Real-time global telemetry clusters.")}
            {activeTab === "settings" && renderPlaceholders("Settings", "Node preferences and API access.")}
          </div>
        </main>
      </div>
    </div>
  );
}
