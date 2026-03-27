"use client";

import React from "react";
import { ArrowRight } from "lucide-react";
import { PieChart as RePie, Pie, Cell, ResponsiveContainer } from "recharts";

const ExpensesChart = () => {
  const chartData = [
    { name: "Other", value: 15, color: "#94a3b8" },
    { name: "Bills", value: 20, color: "#818cf8" },
    { name: "Entertainment", value: 35, color: "#f87171" },
    { name: "Health", value: 10, color: "#38bdf8" },
    { name: "Education", value: 10, color: "#fbbf24" },
    { name: "Clothes", value: 10, color: "#fca5a5" },
  ];

  return (
    <div className="col-span-5 bg-white p-8 rounded-3xl shadow-sm">
      <div className="flex justify-between items-center mb-8">
        <h3 className="font-bold text-lg">All expenses</h3>
        <div className="bg-[#00a86b] p-1 rounded-lg text-white">
          <ArrowRight size={18} />
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-10">
        <div>
          <p className="text-[10px] text-slate-400 mb-1">daily</p>
          <p className="font-bold text-sm">275,40 $</p>
        </div>
        <div>
          <p className="text-[10px] text-slate-400 mb-1">weekly</p>
          <p className="font-bold text-sm">1.420,65 $</p>
        </div>
        <div>
          <p className="text-[10px] text-slate-400 mb-1">monthly</p>
          <p className="font-bold text-sm">8.200,00 $</p>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div className="h-102 w-102 relative">
          <ResponsiveContainer width="100%" height="100%">
            <RePie>
              <Pie
                data={chartData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={100}
                outerRadius={140}
                stroke="transparent"
              >
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
            </RePie>
          </ResponsiveContainer>

          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <p className="text-[10px] text-red-400 font-bold">Entertainment</p>
            <p className="text-xl font-bold">8.400 $</p>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          {chartData.map((item, i) => (
            <div
              key={i}
              className="flex items-center gap-2 text-[16px] text-slate-400"
            >
              <div
                className="w-4 h-2 text-2xl rounded-sm"
                style={{ backgroundColor: item.color }}
              />
              {item.name}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ExpensesChart;
