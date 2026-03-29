const express = require("express");
const router = express.Router();
const news = require("../data/news.json");
const { generateBriefing, generateVideoScript, generateChatResponse } = require("../services/aiService");

router.post("/briefing", (req, res) => {
  const { articleIds, topic } = req.body;
  const articles = news.filter((n) => articleIds.includes(n.id));
  if (!articles.length) return res.status(400).json({ error: "No articles found" });
  res.json(generateBriefing(articles, topic || "Selected Topics"));
});

router.get("/video/:id", (req, res) => {
  const article = news.find((n) => n.id === req.params.id);
  if (!article) return res.status(404).json({ error: "Not found" });
  res.json(generateVideoScript(article));
});

router.post("/chat", (req, res) => {
  const { question, articleId } = req.body;
  const article = news.find((n) => n.id === articleId);
  if (!article) return res.status(404).json({ error: "Article not found" });
  res.json({ answer: generateChatResponse(question, article), articleTitle: article.title });
});

router.post("/global-chat", (req, res) => {
  const { question } = req.body;
  const q = question.toLowerCase().trim();

  // ── Market & Stocks ──
  if (q.includes("sensex") || q.includes("nifty") || (q.includes("market") && !q.includes("job"))) {
    return res.json({ answer: "📈 Markets Update:\n\nSensex crossed 80,000 for the first time — a historic milestone. FIIs pumped ₹15,234 crore in a single week, signalling strong foreign confidence in India.\n\n🔑 Key drivers:\n• IT sector up 2.1% on strong US demand\n• Banking stocks rallied on stable NPA outlook\n• Auto sector boosted by EV momentum\n\n⚠️ Watch out: P/E ratio at 24x is above historical average. Profit-booking possible near 80,500. Union Budget 2025 on Feb 1 is the next big trigger." });
  }

  // ── RBI / Interest Rates ──
  if (q.includes("rbi") || q.includes("repo rate") || q.includes("interest rate") || q.includes("emi") || q.includes("monetary policy")) {
    return res.json({ answer: "🏦 RBI Policy Update:\n\nRBI kept repo rate unchanged at 6.5% for the 6th consecutive time. Governor Shaktikanta Das cited persistent food inflation as the key reason.\n\n💡 What this means for you:\n• Home loan EMIs: No change — still high\n• FD returns: Stable at 7–8%\n• Business loans: Borrowing costs remain elevated\n\n📅 When will rates fall? If food inflation drops below 4% by February, a 25bps cut is likely in April 2025 MPC meeting." });
  }

  // ── Zepto / Quick Commerce ──
  if (q.includes("zepto") || q.includes("quick commerce") || q.includes("blinkit") || q.includes("instamart") || q.includes("10 min")) {
    return res.json({ answer: "🚀 Zepto & Quick Commerce:\n\nZepto raised $350M at a $5 Billion valuation — making it one of India's most valuable startups. Founded by 22-year-olds Aadit Palicha & Kaivalya Vohra.\n\n📊 Key numbers:\n• 700+ dark stores across 25 cities\n• Revenue: ₹4,454 crore in FY24 (140% growth)\n• Loss: ₹1,248 crore — still burning cash\n\n🎯 IPO planned for 2026. Competitors Blinkit (Zomato) and Swiggy Instamart are fighting back hard. The winner will be decided by who achieves profitability first." });
  }

  // ── Startup / Funding ──
  if (q.includes("startup") || q.includes("funding") || q.includes("unicorn") || q.includes("vc") || q.includes("venture")) {
    return res.json({ answer: "🦄 India Startup Ecosystem:\n\nIndia's startup funding is recovering strongly in 2025 after the 2023 winter.\n\n🔥 Hot sectors right now:\n• Quick Commerce (Zepto, Blinkit)\n• AI & SaaS (OpenAI-Jio deal is a game changer)\n• EV & Clean Tech\n• Fintech (UPI expansion globally)\n\n💰 Zepto's $350M raise at $5B shows investors are back. IPO pipeline for FY26 is strong — Zepto, PhysicsWallah, and others are preparing to list. India added 3 new unicorns in Q4 2024." });
  }

  // ── Budget / Infrastructure ──
  if (q.includes("budget") || q.includes("infrastructure") || q.includes("capex") || q.includes("nirmala") || q.includes("fiscal")) {
    return res.json({ answer: "🏗️ Union Budget 2025 Preview:\n\nBudget presentation: February 1, 2025. Expected record infrastructure outlay of ₹11 lakh crore — a 15% jump over last year.\n\n📦 Key allocations expected:\n• Roads & Highways: ₹3.5 lakh crore\n• Railways: ₹2.8 lakh crore\n• Green Energy: ₹2 lakh crore\n• Defence: ₹6+ lakh crore\n\n📈 Stocks to watch: L&T, Adani Enterprises, NTPC, UltraTech Cement, Tata Steel.\n\n⚠️ Risk: Fiscal deficit already at 5.1% of GDP. Higher borrowing may push bond yields up." });
  }

  // ── EV / Tata Motors ──
  if (q.includes("ev") || q.includes("electric vehicle") || q.includes("tata motors") || q.includes("nexon") || q.includes("fame")) {
    return res.json({ answer: "⚡ India EV Revolution:\n\nTata Motors sold 1,02,345 EVs in FY25 — a 78% jump YoY — capturing 62% of India's EV market.\n\n🚗 Top models:\n• Nexon EV: 45,000 units (bestseller)\n• Punch EV: 35,000 units (fastest growing)\n\n🔭 What's coming:\n• Harrier EV & Sierra EV launch in 2025\n• Maruti entering EV market mid-2025\n• Government FAME III subsidy expected\n\n💡 For investors: Tata Motors stock is a strong long-term EV play. For buyers: EV total cost of ownership is now 40% cheaper than petrol over 5 years." });
  }

  // ── AI / OpenAI / Jio ──
  if (q.includes("openai") || q.includes("chatgpt") || q.includes("jio") || q.includes("reliance ai") || q.includes("artificial intelligence")) {
    return res.json({ answer: "🤖 OpenAI × Reliance Jio Deal:\n\nIndia's biggest AI moment: OpenAI partnered with Reliance Jio to bring ChatGPT to 450 million Jio users in 12 Indian languages.\n\n💰 Reliance investing $1 billion in AI infrastructure.\n\n🌍 Impact:\n• AI in Hindi, Tamil, Telugu, Bengali, Marathi and more\n• Enterprise AI for Indian businesses\n• Jio AI phone expected in 2025\n\n⚠️ Concerns: Data sovereignty — 450M users' data going through OpenAI raises privacy questions. Indian AI startups like Sarvam AI face massive competition now." });
  }

  // ── GDP / Economy ──
  if (q.includes("gdp") || q.includes("economy") || q.includes("growth rate") || q.includes("recession") || q.includes("inflation")) {
    return res.json({ answer: "🌐 India Economy Snapshot:\n\nGDP growth slowed to 6.4% in Q2 FY25, below the 6.8% estimate. But India remains the world's fastest-growing major economy.\n\n📉 Why the slowdown?\n• Manufacturing grew only 2.2% (vs 14.3% last year)\n• Urban consumption weakest in 7 quarters\n• Government capex slowed pre-election\n\n📈 Bright spots:\n• Services sector strong at 7.1%\n• Exports recovering\n• FDI inflows up 18% YoY\n\n🎯 Full-year FY25 growth forecast: 6.8–7%. RBI may cut rates in April if inflation cooperates." });
  }

  // ── SEBI / F&O / Trading ──
  if (q.includes("sebi") || q.includes("f&o") || q.includes("futures") || q.includes("options") || q.includes("derivatives") || q.includes("trading")) {
    return res.json({ answer: "📋 SEBI F&O Rule Changes:\n\nSEBI tightened F&O rules effective April 2025 to protect retail investors. Key changes:\n\n🔄 What changed:\n• Weekly expiries: Reduced to 1 per exchange (Nifty on NSE, Sensex on BSE)\n• Minimum contract size: ₹5 lakh → ₹15 lakh\n• Upfront margin requirements increased\n\n📊 Why? SEBI data showed 93% of retail F&O traders lose money — average loss ₹1.1 lakh/year.\n\n💼 Impact on brokers: Zerodha, Angel One face 20–30% revenue drop. Long-term, this makes markets healthier." });
  }

  // ── Investment advice ──
  if (q.includes("invest") || q.includes("buy") || q.includes("portfolio") || q.includes("mutual fund") || q.includes("sip") || q.includes("stock")) {
    return res.json({ answer: "💼 Investment Insights (Not Financial Advice):\n\nBased on current news and market conditions:\n\n🟢 Sectors looking strong:\n• Infrastructure & Capital Goods (Budget tailwind)\n• EV & Auto (Tata Motors momentum)\n• IT (US demand recovery)\n• Banking (stable NPA, rate cut expected)\n\n🔴 Sectors to be cautious:\n• Discount Brokers (SEBI F&O rules hurt revenue)\n• Traditional Retail (Quick commerce pressure)\n\n📌 General wisdom: At Sensex 80,000, don't lump sum invest. Use SIP. Diversify across large-cap, mid-cap, and debt. Review portfolio before Budget 2025 on Feb 1." });
  }

  // ── What to watch / upcoming events ──
  if (q.includes("watch") || q.includes("upcoming") || q.includes("next") || q.includes("calendar") || q.includes("event")) {
    return res.json({ answer: "📅 Key Events to Watch:\n\n🗓️ February 1 — Union Budget 2025\nBiggest market event of the year. Watch for infra spend, tax changes, and fiscal deficit number.\n\n🗓️ February (mid) — Q3 FY25 Earnings\nTCS, Infosys, HDFC Bank, Reliance results. Will determine if the 80K rally is justified.\n\n🗓️ April 2025 — RBI MPC Meeting\nPossible first rate cut if inflation cools. Home loan EMIs may finally drop.\n\n🗓️2026 — Zepto IPO\nCould be India's biggest tech IPO since Zomato. Watch profitability progress.\n\n🗓️ Mid-2025 — Maruti EV Launch\nWill challenge Tata's 62% EV market dominance." });
  }

  // ── Explain / What is ──
  if (q.includes("what is") || q.includes("explain") || q.includes("meaning") || q.includes("define") || q.includes("how does")) {
    if (q.includes("repo rate")) return res.json({ answer: "📚 Repo Rate Explained:\n\nRepo rate is the interest rate at which RBI lends money to commercial banks. Currently 6.5%.\n\n🔗 How it affects you:\n• Higher repo rate → Banks borrow at higher cost → Home/car loan EMIs go up\n• Lower repo rate → Cheaper loans → More spending → Economic growth\n\nRBI uses repo rate as its main tool to control inflation. When inflation is high, RBI raises rates to cool spending. When growth slows, it cuts rates to stimulate the economy." });
    if (q.includes("fii") || q.includes("foreign investor")) return res.json({ answer: "📚 FII (Foreign Institutional Investor) Explained:\n\nFIIs are large foreign entities — pension funds, hedge funds, mutual funds — that invest in Indian stock markets.\n\n📊 Why they matter:\n• FIIs control ~20% of Indian market float\n• When FIIs buy → Markets go up, Rupee strengthens\n• When FIIs sell → Markets fall, Rupee weakens\n\nRecently: FIIs invested ₹15,234 crore in one week — a strong bullish signal for India." });
    if (q.includes("dark store")) return res.json({ answer: "📚 Dark Store Explained:\n\nA dark store is a small warehouse (not open to public) located in urban areas, used exclusively for fulfilling online orders.\n\n🏪 How quick commerce works:\n1. You order groceries on Zepto/Blinkit app\n2. Nearest dark store (within 2km) picks & packs your order\n3. Delivery partner delivers in 10 minutes\n\nZepto has 700+ dark stores across 25 cities. Each store stocks ~5,000 SKUs and serves a 2-3km radius." });
    return res.json({ answer: `📚 Let me explain that for you.\n\nYou asked: "${question}"\n\nBased on current ET news coverage, here's what's relevant:\n\n• India's economy is growing at 6.4% — slower than expected but still world's fastest major economy\n• Markets are at historic highs (Sensex 80,000) driven by FII inflows\n• RBI is holding rates steady at 6.5% to control inflation\n• Startup ecosystem is recovering with Zepto's $5B valuation leading the way\n• Budget 2025 on Feb 1 is the next big economic event\n\nAsk me something more specific — like "explain repo rate", "what is FII", or "how does quick commerce work"!` });
  }

  // ── Greeting ──
  if (q.includes("hello") || q.includes("hi") || q.includes("hey") || q === "help" || q.length < 5) {
    return res.json({ answer: "👋 Hello! I'm your ET AI Business Assistant.\n\nI can help you with:\n📈 Market updates (Sensex, Nifty, stocks)\n🏦 RBI & interest rate analysis\n🚀 Startup & funding news (Zepto, IPOs)\n🌐 Economy & GDP insights\n⚡ EV & technology trends\n🏗️ Budget 2025 preview\n📋 SEBI regulations\n\nJust ask me anything! For example:\n• \"What's happening with Sensex?\"\n• \"Should I invest now?\"\n• \"Explain the RBI rate decision\"\n• \"What to watch before Budget 2025?\"" });
  }

  // ── Fallback: search news data for relevant answer ──
  const keywords = q.split(" ").filter(w => w.length > 3);
  const matchedArticle = news.find(article =>
    keywords.some(kw =>
      article.title.toLowerCase().includes(kw) ||
      article.tags.some(t => t.includes(kw)) ||
      article.category.includes(kw)
    )
  );

  if (matchedArticle) {
    const ai = matchedArticle.aiInsights;
    return res.json({
      answer: `📰 Found relevant news: "${matchedArticle.title}"\n\n💡 What it means: ${ai.whatDoesThisMean}\n\n👥 Who's affected: ${ai.whoIsAffected}\n\n🎯 Should you care? ${ai.shouldICare}\n\n🔭 Watch next: ${ai.whatToWatchNext}`
    });
  }

  // ── Final fallback ──
  return res.json({
    answer: `🧠 ET AI here! I searched our knowledge base for "${question}" but need more context.\n\nTry asking about:\n• 📈 "Sensex today" or "market outlook"\n• 🏦 "RBI rate decision" or "home loan EMI"\n• 🚀 "Zepto funding" or "startup IPO"\n• 🌐 "India GDP" or "economy slowdown"\n• ⚡ "Tata EV sales" or "electric vehicles"\n• 🤖 "OpenAI Jio deal" or "AI in India"\n• 🏗️ "Budget 2025" or "infrastructure spending"\n• 📋 "SEBI F&O rules" or "stock trading"\n\nI'm trained on all 8 major ET stories. Ask me anything specific!`
  });
});

module.exports = router;
