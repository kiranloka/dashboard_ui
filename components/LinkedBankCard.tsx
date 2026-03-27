import React from "react";
import { MoreVertical } from "lucide-react";
import Image from "next/image";

interface LinkedBankCardProps {
  bank: string;
  logoUrl: string;
}

const LinkedBankCard = ({ bank, logoUrl }: LinkedBankCardProps) => {
  return (
    <div className="col-span-3 bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
      <div className="flex justify-between items-start mb-6">
        <span className="font-bold text-sm">{bank}</span>
        <div className="w-10 h-10  rounded-2xl  flex items-center justify-center overflow-hidden   relative">
          <Image
            src={logoUrl || "/placeholder.png"}
            alt={`${bank} Logo`}
            fill
            className="object-contain p-1.5"
          />
        </div>
      </div>
      <p className="text-[10px] text-slate-400 mb-2">88 **** 9448</p>
      <div className="flex justify-between items-end">
        <p className="font-bold">
          12.220<span className="text-xs">,65 $</span>
        </p>
        <MoreVertical size={16} className="text-slate-300" />
      </div>
    </div>
  );
};

export default LinkedBankCard;
