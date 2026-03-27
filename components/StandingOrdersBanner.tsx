import React from "react";
import { Calendar } from "lucide-react";
import Image from "next/image";

const StandingOrdersBanner = () => {
  return (
    <div className="col-span-5 bg-[#006b54] rounded-3xl p-8 text-white relative overflow-hidden">
      <div className="relative z-10 w-2/3">
        <h3 className="text-lg font-bold mb-2">Define standing orders</h3>
        <p className="text-xs text-emerald-100 opacity-80 leading-relaxed mb-6">
          We help you remember about recurring payments for the fixed price.
          Define once and bank will take care.
        </p>
        <button className="bg-white text-[#006b54] px-6 py-2.5 rounded-xl font-bold text-sm">
          Define standing order
        </button>
      </div>
      <div className="absolute right-8 top-1/2 -translate-y-1/2 opacity-90">
        <div className="bg-white p-4 rounded-2xl shadow-xl">
          <Image
            src={"/calender2.png"}
            alt="Calender"
            width={100}
            height={100}
            className="object-contain"
          />
        </div>
      </div>
    </div>
  );
};

export default StandingOrdersBanner;
