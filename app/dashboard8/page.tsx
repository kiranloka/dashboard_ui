"use client";

import React from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { ChartContainer, ChartTooltipContent } from "@/components/ui/chart";
import {
  BarChart,
  Bar,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";

const COLORS = {
  primary: "#6667AB",
  primaryLight: "#8888C7",
  primaryDark: "#4D4D8A",
  success: "#22C55E",
  destructive: "#EF4444",
  muted: "#F5F5F5",
  border: "#E5E5E5",
};

const chartConfig = {
  revenue: { label: "Revenue", color: COLORS.primary },
  orders: { label: "Orders", color: COLORS.primaryLight },
  products: { label: "Products", color: COLORS.primaryDark },
};

const revenueData = [
  { month: "Jan", revenue: 42000, orders: 120 },
  { month: "Feb", revenue: 38000, orders: 98 },
  { month: "Mar", revenue: 55000, orders: 145 },
  { month: "Apr", revenue: 48000, orders: 125 },
  { month: "May", revenue: 62000, orders: 168 },
  { month: "Jun", revenue: 58000, orders: 152 },
];

const weeklyData = [
  { day: "Mon", revenue: 8500 },
  { day: "Tue", revenue: 9200 },
  { day: "Wed", revenue: 10800 },
  { day: "Thu", revenue: 11500 },
  { day: "Fri", revenue: 13200 },
  { day: "Sat", revenue: 7800 },
  { day: "Sun", revenue: 5400 },
];

const categoryData = [
  { name: "Electronics", value: 35, color: COLORS.primary },
  { name: "Clothing", value: 28, color: COLORS.primaryLight },
  { name: "Home & Garden", value: 18, color: "#A5A8D4" },
  { name: "Sports", value: 12, color: "#C4C7E8" },
  { name: "Other", value: 7, color: "#E3E5F2" },
];

const topProducts = [
  { name: "Wireless Headphones", sales: 1248, revenue: 62400, trend: "+12%" },
  { name: "Smart Watch Pro", sales: 986, revenue: 98600, trend: "+8%" },
  { name: "Laptop Stand", sales: 756, revenue: 22680, trend: "+5%" },
  { name: "USB-C Hub", sales: 645, revenue: 19350, trend: "-2%" },
  { name: "Mechanical Keyboard", sales: 523, revenue: 36610, trend: "+15%" },
];

const recentOrders = [
  { id: "ORD-7829", customer: "Sarah Mitchell", amount: 249.99, status: "Delivered" },
  { id: "ORD-7830", customer: "James Wilson", amount: 189.5, status: "Shipped" },
  { id: "ORD-7831", customer: "Emily Chen", amount: 89.99, status: "Processing" },
  { id: "ORD-7832", customer: "Michael Brown", amount: 459.0, status: "Pending" },
  { id: "ORD-7833", customer: "Lisa Anderson", amount: 129.99, status: "Delivered" },
];

const customerMetrics = [
  { label: "Total Customers", value: "12,847", change: "+8.2%" },
  { label: "Active Now", value: "1,284", change: "+3.5%" },
  { label: "New This Month", value: "892", change: "+12.1%" },
  { label: "Retention Rate", value: "94.2%", change: "+2.3%" },
];

const paymentMethods = [
  { method: "Credit Card", percentage: 45, amount: 125000 },
  { method: "PayPal", percentage: 28, amount: 78000 },
  { method: "Bank Transfer", percentage: 18, amount: 50000 },
  { method: "Other", percentage: 9, amount: 25000 },
];

const inventoryAlerts = [
  { product: "Wireless Earbuds", status: "Low Stock", count: 12 },
  { product: "Phone Case", status: "Out of Stock", count: 0 },
  { product: "Screen Protector", status: "Low Stock", count: 8 },
  { product: "Charging Cable", status: "In Stock", count: 245 },
];

const notifications = [
  { text: "New order received from Sarah M.", time: "2 min ago" },
  { text: "Low stock alert: Wireless Earbuds", time: "15 min ago" },
  { text: "Payment received: $1,249.99", time: "1 hour ago" },
  { text: "Shipment delivered to James W.", time: "2 hours ago" },
];

const quickActions = [
  { label: "Add Product", icon: "+" },
  { label: "View Orders", icon: "📦" },
  { label: "Generate Report", icon: "📊" },
  { label: "Send Notification", icon: "🔔" },
];

const statusStyles: Record<string, { bg: string; text: string }> = {
  Delivered: { bg: "bg-green-50", text: "text-green-600" },
  Shipped: { bg: "bg-blue-50", text: "text-blue-600" },
  Processing: { bg: "bg-yellow-50", text: "text-yellow-600" },
  Pending: { bg: "bg-gray-50", text: "text-gray-600" },
};

export default function SalesDashboard() {
  return (
    <div className="min-h-screen bg-[#FAFAFA]">
      <div className="mx-auto max-w-[1600px] px-6 py-8">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">Sales Dashboard</h1>
            <p className="mt-1 text-sm text-gray-500">Track your sales performance and metrics</p>
          </div>
          <div className="flex items-center gap-3">
            <select className="h-10 rounded-lg border border-gray-200 bg-white px-4 text-sm text-gray-700">
              <option>Last 7 days</option>
              <option>Last 30 days</option>
              <option>Last 90 days</option>
            </select>
            <button className="h-10 rounded-lg bg-[#6667AB] px-5 text-sm font-medium text-white transition-colors hover:bg-[#5557A0]">
              Export Report
            </button>
          </div>
        </div>

        <div className="grid grid-cols-12 gap-6">
          {/* Overview Metrics - Full Width */}
          <div className="col-span-12">
            <div className="grid grid-cols-4 gap-6">
              {[
                { label: "Total Revenue", value: "$284,500", change: "+12.5%", positive: true },
                { label: "Total Orders", value: "1,842", change: "+8.3%", positive: true },
                { label: "Avg. Order Value", value: "$154.47", change: "+4.2%", positive: true },
                { label: "Conversion Rate", value: "3.24%", change: "-0.8%", positive: false },
              ].map((metric, i) => (
                <Card key={i} className="p-6">
                  <CardContent className="p-0">
                    <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">{metric.label}</p>
                    <p className="mt-2 text-2xl font-bold text-gray-900">{metric.value}</p>
                    <div className={`mt-2 inline-flex items-center gap-1 text-xs font-medium ${metric.positive ? "text-green-600" : "text-red-500"}`}>
                      <span>{metric.change}</span>
                      <span className="text-gray-400">vs last period</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Revenue Trend Chart */}
          <div className="col-span-8">
            <Card className="p-6">
              <CardHeader className="px-0 pb-4">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-base font-semibold text-gray-900">Revenue Trend</CardTitle>
                    <CardDescription className="mt-1 text-sm text-gray-500">Monthly revenue over the past 6 months</CardDescription>
                  </div>
                  <div className="flex gap-4 text-xs">
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-2 rounded-full bg-[#6667AB]" />
                      <span className="text-gray-500">Revenue</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-2 rounded-full bg-[#8888C7]" />
                      <span className="text-gray-500">Orders</span>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="px-0">
                <ChartContainer config={chartConfig} className="h-[280px] w-full">
                  <AreaChart data={revenueData}>
                    <defs>
                      <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#6667AB" stopOpacity={0.15}/>
                        <stop offset="95%" stopColor="#6667AB" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E5E5E5" vertical={false} />
                    <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "#9CA3AF" }} dy={10} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "#9CA3AF" }} tickFormatter={(v) => `$${v/1000}k`} />
                    <ChartTooltipContent />
                    <Area type="monotone" dataKey="revenue" stroke="#6667AB" strokeWidth={2} fill="url(#colorRevenue)" dot={{ fill: "#6667AB", strokeWidth: 0, r: 4 }} activeDot={{ r: 6, fill: "#6667AB" }} />
                  </AreaChart>
                </ChartContainer>
              </CardContent>
            </Card>
          </div>

          {/* Top Products */}
          <div className="col-span-4">
            <Card className="p-6">
              <CardHeader className="px-0 pb-4">
                <CardTitle className="text-base font-semibold text-gray-900">Top Products</CardTitle>
                <CardDescription className="mt-1 text-sm text-gray-500">Best selling products this month</CardDescription>
              </CardHeader>
              <CardContent className="px-0">
                <div className="space-y-4">
                  {topProducts.map((product, i) => (
                    <div key={i} className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gray-100 text-xs font-medium text-gray-600">
                          {i + 1}
                        </div>
                        <div>
                          <p className="text-sm font-medium text-gray-900">{product.name}</p>
                          <p className="text-xs text-gray-500">{product.sales.toLocaleString()} sales</p>
                        </div>
                      </div>
                      <span className={`text-xs font-medium ${product.trend.startsWith("+") ? "text-green-600" : "text-red-500"}`}>
                        {product.trend}
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sales by Category - Pie Chart */}
          <div className="col-span-4">
            <Card className="p-6">
              <CardHeader className="px-0 pb-4">
                <CardTitle className="text-base font-semibold text-gray-900">Sales by Category</CardTitle>
                <CardDescription className="mt-1 text-sm text-gray-500">Distribution of sales by category</CardDescription>
              </CardHeader>
              <CardContent>
                <ChartContainer config={chartConfig} className="h-[200px] w-full">
                  <PieChart>
                    <Pie data={categoryData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} dataKey="value" strokeWidth={0}>
                      {categoryData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <ChartTooltipContent />
                  </PieChart>
                </ChartContainer>
                <div className="mt-4 grid grid-cols-2 gap-2">
                  {categoryData.map((cat, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <div className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: cat.color }} />
                      <span className="text-xs text-gray-600">{cat.name}</span>
                      <span className="ml-auto text-xs font-medium text-gray-900">{cat.value}%</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Order Status */}
          <div className="col-span-4">
            <Card className="p-6">
              <CardHeader className="px-0 pb-4">
                <CardTitle className="text-base font-semibold text-gray-900">Order Status</CardTitle>
                <CardDescription className="mt-1 text-sm text-gray-500">Current order pipeline</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { status: "Pending", count: 24, color: "bg-gray-400" },
                    { status: "Processing", count: 18, color: "bg-yellow-400" },
                    { status: "Shipped", count: 42, color: "bg-blue-400" },
                    { status: "Delivered", count: 156, color: "bg-green-400" },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className={`h-2.5 w-2.5 rounded-full ${item.color}`} />
                        <span className="text-sm text-gray-700">{item.status}</span>
                      </div>
                      <span className="text-sm font-semibold text-gray-900">{item.count}</span>
                    </div>
                  ))}
                </div>
                <Separator className="my-4 bg-gray-100" />
                <div className="flex justify-between text-xs text-gray-500">
                  <span>Total Orders</span>
                  <span className="font-semibold text-gray-900">240</span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Weekly Revenue */}
          <div className="col-span-4">
            <Card className="p-6">
              <CardHeader className="px-0 pb-4">
                <CardTitle className="text-base font-semibold text-gray-900">Weekly Revenue</CardTitle>
                <CardDescription className="mt-1 text-sm text-gray-500">Revenue by day this week</CardDescription>
              </CardHeader>
              <CardContent className="px-0">
                <ChartContainer config={chartConfig} className="h-[200px] w-full">
                  <BarChart data={weeklyData} barCategoryGap="30%">
                    <CartesianGrid strokeDasharray="3 3" stroke="#E5E5E5" vertical={false} />
                    <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: "#9CA3AF" }} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: "#9CA3AF" }} tickFormatter={(v) => `$${v/1000}k`} />
                    <ChartTooltipContent formatter={(value) => [`$${Number(value).toLocaleString()}`, "Revenue"]} />
                    <Bar dataKey="revenue" fill="#6667AB" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ChartContainer>
              </CardContent>
            </Card>
          </div>

          {/* Recent Orders */}
          <div className="col-span-8">
            <Card className="p-6">
              <CardHeader className="px-0 pb-4">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-base font-semibold text-gray-900">Recent Orders</CardTitle>
                    <CardDescription className="mt-1 text-sm text-gray-500">Latest customer orders</CardDescription>
                  </div>
                  <button className="text-xs font-medium text-[#6667AB] hover:text-[#5557A0]">View All</button>
                </div>
              </CardHeader>
              <CardContent className="px-0">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-100">
                      <th className="pb-3 text-left text-xs font-medium text-gray-500">Order ID</th>
                      <th className="pb-3 text-left text-xs font-medium text-gray-500">Customer</th>
                      <th className="pb-3 text-left text-xs font-medium text-gray-500">Amount</th>
                      <th className="pb-3 text-left text-xs font-medium text-gray-500">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentOrders.map((order, i) => (
                      <tr key={i} className="border-b border-gray-50 last:border-0">
                        <td className="py-3 text-sm font-medium text-gray-900">{order.id}</td>
                        <td className="py-3 text-sm text-gray-600">{order.customer}</td>
                        <td className="py-3 text-sm font-medium text-gray-900">${order.amount.toFixed(2)}</td>
                        <td className="py-3">
                          <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${statusStyles[order.status].bg} ${statusStyles[order.status].text}`}>
                            {order.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </CardContent>
            </Card>
          </div>

          {/* Customer Metrics */}
          <div className="col-span-4">
            <Card className="p-6">
              <CardHeader className="px-0 pb-4">
                <CardTitle className="text-base font-semibold text-gray-900">Customer Metrics</CardTitle>
                <CardDescription className="mt-1 text-sm text-gray-500">Customer engagement data</CardDescription>
              </CardHeader>
              <CardContent className="px-0">
                <div className="grid grid-cols-2 gap-4">
                  {customerMetrics.map((metric, i) => (
                    <div key={i} className="rounded-lg bg-gray-50 p-3">
                      <p className="text-xs text-gray-500">{metric.label}</p>
                      <p className="mt-1 text-lg font-bold text-gray-900">{metric.value}</p>
                      <p className={`mt-1 text-xs font-medium ${metric.change.startsWith("+") ? "text-green-600" : "text-red-500"}`}>
                        {metric.change}
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Payment Methods */}
          <div className="col-span-4">
            <Card className="p-6">
              <CardHeader className="px-0 pb-4">
                <CardTitle className="text-base font-semibold text-gray-900">Payment Methods</CardTitle>
                <CardDescription className="mt-1 text-sm text-gray-500">Transaction distribution</CardDescription>
              </CardHeader>
              <CardContent className="px-0">
                <div className="space-y-3">
                  {paymentMethods.map((method, i) => (
                    <div key={i} className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="h-8 w-8 items-center justify-center rounded-lg bg-gray-100 flex">
                          <span className="text-xs font-medium text-gray-600">{method.method.charAt(0)}</span>
                        </div>
                        <span className="text-sm text-gray-700">{method.method}</span>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium text-gray-900">{method.percentage}%</p>
                        <p className="text-xs text-gray-500">${(method.amount / 1000).toFixed(0)}k</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Inventory Alerts */}
          <div className="col-span-4">
            <Card className="p-6">
              <CardHeader className="px-0 pb-4">
                <CardTitle className="text-base font-semibold text-gray-900">Inventory Alerts</CardTitle>
                <CardDescription className="mt-1 text-sm text-gray-500">Stock level warnings</CardDescription>
              </CardHeader>
              <CardContent className="px-0">
                <div className="space-y-3">
                  {inventoryAlerts.map((item, i) => (
                    <div key={i} className="flex items-center justify-between rounded-lg bg-gray-50 p-3">
                      <div>
                        <p className="text-sm font-medium text-gray-900">{item.product}</p>
                        <p className="text-xs text-gray-500">{item.count} units</p>
                      </div>
                      <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${
                        item.status === "Out of Stock" ? "bg-red-50 text-red-600" :
                        item.status === "Low Stock" ? "bg-yellow-50 text-yellow-600" :
                        "bg-green-50 text-green-600"
                      }`}>
                        {item.status}
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Quick Actions */}
          <div className="col-span-4">
            <Card className="p-6">
              <CardHeader className="px-0 pb-4">
                <CardTitle className="text-base font-semibold text-gray-900">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="px-0">
                <div className="grid grid-cols-2 gap-3">
                  {quickActions.map((action, i) => (
                    <button
                      key={i}
                      className="flex flex-col items-center justify-center rounded-lg border border-gray-200 bg-white p-4 text-center transition-all hover:border-[#6667AB] hover:bg-gray-50"
                    >
                      <span className="text-xl">{action.icon}</span>
                      <span className="mt-2 text-xs font-medium text-gray-700">{action.label}</span>
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Notifications */}
          <div className="col-span-12">
            <Card className="p-6">
              <CardHeader className="px-0 pb-4">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-base font-semibold text-gray-900">Notifications</CardTitle>
                  <button className="text-xs font-medium text-[#6667AB] hover:text-[#5557A0]">Mark all as read</button>
                </div>
              </CardHeader>
              <CardContent className="px-0">
                <div className="flex gap-6">
                  {notifications.map((notif, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <div className="mt-1 h-2 w-2 rounded-full bg-[#6667AB]" />
                      <div>
                        <p className="text-sm text-gray-700">{notif.text}</p>
                        <p className="mt-1 text-xs text-gray-400">{notif.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
