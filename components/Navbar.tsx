"use client";

import React from "react";
import { Settings, Mail, Bell, LogOut } from "lucide-react";

const Navbar = () => {
  return (
    <nav className="flex items-center justify-between mb-8">
      <div className="flex items-center gap-12">
        <div className="flex items-center gap-2 font-bold text-xl">
          <div className="bg-[#00a86b] p-1 rounded text-white text-xs">N</div>
          NevBank
        </div>
        <div className="flex gap-8 text-sm font-medium text-slate-500">
          <span className="text-black border-b-2 border-black pb-1 cursor-pointer">
            My account
          </span>
          <span className="hover:text-black cursor-pointer">Transactions</span>
          <span className="hover:text-black cursor-pointer">Cards</span>
          <span className="hover:text-black cursor-pointer">Offers</span>
          <span className="hover:text-black cursor-pointer">Investments</span>
        </div>
      </div>
      <div className="flex items-center gap-6">
        <Settings size={20} className="text-slate-400 cursor-pointer" />
        <Mail size={20} className="text-slate-400 cursor-pointer" />
        <div className="relative">
          <Bell size={20} className="text-slate-400 cursor-pointer" />
          <span className="absolute -top-1 -right-1 bg-red-500 w-2 h-2 rounded-full border-2 border-white"></span>
        </div>
        <span className="font-semibold text-sm ml-4">Dorothy Watkins</span>
        <LogOut size={20} className="text-slate-400 cursor-pointer" />
      </div>
    </nav>
  );
};

export default Navbar;
