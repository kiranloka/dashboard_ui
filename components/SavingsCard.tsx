import React from "react";
import { ArrowRight } from "lucide-react";

const SavingsCard = () => {
  return (
    <div className="col-span-7 bg-white p-8 rounded-3xl shadow-sm border border-slate-100 flex justify-between items-center">
      <div>
        <p className="text-xs text-slate-400 mb-4">Main account</p>
        <h2 className="text-xl font-bold mb-1">NevBank Savings Account</h2>
        <p className="text-slate-400 text-sm flex items-center gap-2">
          88 1240 7793 7644 3667 0002 9448{" "}
          <ArrowRight size={14} className="text-[#00a86b]" />
        </p>
        <div className="flex gap-3 mt-8">
          <button className="bg-[#006b54] text-white px-6 py-3 rounded-xl font-medium text-sm">
            Transfer money
          </button>
          <button className="bg-slate-50 text-slate-600 px-6 py-3 rounded-xl font-medium text-sm border border-slate-100">
            Link accounts
          </button>
        </div>
      </div>
      <div className="text-right">
        <p className="text-xs text-slate-400 mb-2">Available funds</p>
        <p className="text-4xl font-bold">
          68.789<span className="text-2xl">,56 $</span>
        </p>
      </div>
    </div>
  );
};

export default SavingsCard;
