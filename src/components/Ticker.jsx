const TICKERS = [
  { sym: "SENSEX", val: "80,182", chg: "+1.2%", up: true },
  { sym: "NIFTY 50", val: "24,320", chg: "+0.9%", up: true },
  { sym: "NIFTY BANK", val: "51,240", chg: "+0.6%", up: true },
  { sym: "USD/INR", val: "83.42", chg: "-0.1%", up: false },
  { sym: "GOLD", val: "₹62,450", chg: "+0.3%", up: true },
  { sym: "CRUDE OIL", val: "$78.2", chg: "-0.8%", up: false },
  { sym: "RELIANCE", val: "₹2,847", chg: "+1.4%", up: true },
  { sym: "TCS", val: "₹3,920", chg: "+0.7%", up: true },
  { sym: "HDFC BANK", val: "₹1,680", chg: "-0.2%", up: false },
  { sym: "INFOSYS", val: "₹1,542", chg: "+1.1%", up: true },
];

export default function Ticker() {
  return (
    <div className="bg-gray-950 border-b border-et-border py-2 overflow-hidden">
      <div className="ticker-wrap">
        <div className="ticker-move">
          {[...TICKERS, ...TICKERS].map((t, i) => (
            <span key={i} className="inline-flex items-center gap-2 mx-6 text-xs">
              <span className="text-gray-400 font-medium">{t.sym}</span>
              <span className="text-white font-semibold">{t.val}</span>
              <span className={t.up ? "text-emerald-400" : "text-red-400"}>{t.chg}</span>
              <span className="text-gray-700">|</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
