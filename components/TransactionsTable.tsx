import React from "react";
import { ArrowRight } from "lucide-react";

const TransactionsTable = () => {
  const transactions = [
    {
      name: "Starbucks",
      type: "Card payment",
      cat: "Food & Drink",
      price: "- 15.00 $",
      color: "#38bdf8", // sky-400-ish
    },
    {
      name: "Zara",
      type: "Card payment",
      cat: "Clothes",
      price: "- 260.40 $",
      color: "#f87171", // red-400
    },
    {
      name: "Spotify",
      type: "Subscription",
      cat: "Entertainment",
      price: "- 10.00 $",
      color: "#a78bfa", // violet-400-ish
    },
    {
      name: "Amazon",
      type: "Card payment",
      cat: "Shopping",
      price: "- 89.99 $",
      color: "#fbbf24", // amber-400
    },
    {
      name: "Uber",
      type: "Card payment",
      cat: "Transport",
      price: "- 12.80 $",
      color: "#34d399", // emerald-400 (Tailwind v3 hex) [web:60]
    },
    {
      name: "Netflix",
      type: "Subscription",
      cat: "Entertainment",
      price: "- 7.99 $",
      color: "#fb7185", // rose-400-ish
    },
    {
      name: "Airbnb",
      type: "Card payment",
      cat: "Travel",
      price: "- 152.00 $",
      color: "#60a5fa", // blue-400-ish
    },
    {
      name: "Microsoft",
      type: "Transfer",
      cat: "Salary",
      price: "+ 9,500.00 $",
      color: "#34d399",
      pos: true,
    },
  ];

  return (
    <div className="col-span-7 bg-white p-8 rounded-3xl shadow-sm">
      <div className="flex justify-between items-center mb-8">
        <h3 className="font-bold text-lg">Latest transactions</h3>
        <div className="bg-[#00a86b] p-1 rounded-lg text-white">
          <ArrowRight size={18} />
        </div>
      </div>

      <table className="w-full text-sm">
        <tbody>
          {transactions.map((tx, i) => (
            <tr key={i} className="border-b border-slate-50 last:border-0">
              <td className="py-4 font-bold text-xs w-16 text-slate-400">
                Today
              </td>

              <td className="py-4 font-semibold">{tx.name}</td>

              <td className="py-4 text-slate-400 text-xs">{tx.type}</td>

              <td className="py-4">
                <div className="flex items-center gap-2">
                  <div
                    className="w-2 h-2 rounded-full border border-slate-100"
                    style={{
                      backgroundColor: tx.color,
                      boxShadow: `0 0 10px ${tx.color}, 0 0 5px ${tx.color}`,
                    }}
                  />
                  <span
                    className="text-xs font-medium"
                    style={{ color: tx.color }}
                  >
                    {tx.cat}
                  </span>
                </div>
              </td>

              <td
                className={`py-4 text-right font-bold ${
                  tx.pos ? "text-emerald-500" : ""
                }`}
              >
                {tx.price}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <button className="w-full text-center text-slate-400 text-xs mt-6 font-semibold flex items-center justify-center gap-2">
        See more <ArrowRight size={14} className="text-[#00a86b]" />
      </button>
    </div>
  );
};

export default TransactionsTable;
