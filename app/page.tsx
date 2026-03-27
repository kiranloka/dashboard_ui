"use client";

import React from "react";
import Navbar from "@/components/Navbar";
import SavingsCard from "@/components/SavingsCard";
import StandingOrdersBanner from "@/components/StandingOrdersBanner";
import LinkedBankCard from "@/components/LinkedBankCard";
import TransactionsTable from "@/components/TransactionsTable";
import ExpensesChart from "@/components/ExpensesChart";

const Dashboard = () => {
  const linkedBanks = [
    {name:"Santander", image:"/SAN-8a4d0f73-1.png"},
    {name:"CityBank", image:"/Citi.svg.png"},
    {name:"Deutsche Bank", image:"/Deutsche.png"},
    {name:"Credit Agricole", image:"/ca.png"},
  ];

  return (
    <div className="min-h-screen bg-[#f3f4f9] p-8 font-sans text-slate-700">
      <Navbar />

      <div className="grid grid-cols-12 gap-6">
        <SavingsCard />
        <StandingOrdersBanner />

        {linkedBanks.map((bank, i) => (
          <LinkedBankCard key={i} bank={bank.name} logoUrl={bank.image} />
        ))}

        <TransactionsTable />
        <ExpensesChart />
      </div>
    </div>
  );
};

export default Dashboard;
