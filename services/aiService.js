const translations = {
  hi: {
    positiveImpact: "सकारात्मक प्रभाव",
    negativeImpact: "नकारात्मक प्रभाव",
    neutralImpact: "तटस्थ प्रभाव",
    whatMeans: "इसका क्या मतलब है?",
    whoAffected: "कौन प्रभावित है?",
    shouldCare: "क्या मुझे परवाह करनी चाहिए?",
    watchNext: "आगे क्या देखें?",
  },
  ta: {
    positiveImpact: "நேர்மறை தாக்கம்",
    negativeImpact: "எதிர்மறை தாக்கம்",
    neutralImpact: "நடுநிலை தாக்கம்",
    whatMeans: "இதன் அர்த்தம் என்ன?",
    whoAffected: "யார் பாதிக்கப்படுகிறார்கள்?",
    shouldCare: "நான் கவலைப்பட வேண்டுமா?",
    watchNext: "அடுத்து என்ன பார்க்க வேண்டும்?",
  },
  te: {
    positiveImpact: "సానుకూల ప్రభావం",
    negativeImpact: "ప్రతికూల ప్రభావం",
    neutralImpact: "తటస్థ ప్రభావం",
    whatMeans: "దీని అర్థం ఏమిటి?",
    whoAffected: "ఎవరు ప్రభావితమవుతారు?",
    shouldCare: "నేను పట్టించుకోవాలా?",
    watchNext: "తర్వాత ఏమి చూడాలి?",
  },
  bn: {
    positiveImpact: "ইতিবাচক প্রভাব",
    negativeImpact: "নেতিবাচক প্রভাব",
    neutralImpact: "নিরপেক্ষ প্রভাব",
    whatMeans: "এর মানে কী?",
    whoAffected: "কে প্রভাবিত হচ্ছে?",
    shouldCare: "আমার কি চিন্তা করা উচিত?",
    watchNext: "পরবর্তীতে কী দেখতে হবে?",
  },
};

const translatedSummaries = {
  hi: {
    "1": "भारतीय रिजर्व बैंक ने लगातार छठी बार रेपो दर 6.5% पर स्थिर रखी। खाद्य महंगाई अभी भी चिंता का विषय है। गृह ऋण की EMI में कोई बदलाव नहीं होगा।",
    "2": "जेप्टो ने 5 अरब डॉलर के मूल्यांकन पर 350 मिलियन डॉलर जुटाए। 2026 में IPO की योजना है। भारत में 10 मिनट डिलीवरी का बाजार तेजी से बढ़ रहा है।",
    "3": "सेंसेक्स पहली बार 80,000 के पार गया। विदेशी निवेशकों ने एक हफ्ते में 15,234 करोड़ रुपये लगाए। IT, बैंकिंग और ऑटो सेक्टर में तेजी रही।",
    "4": "भारत की GDP वृद्धि Q2 FY25 में 6.4% रही, जो अनुमान से कम है। विनिर्माण क्षेत्र कमजोर रहा। शहरी खपत में सुस्ती देखी गई।",
    "5": "टाटा मोटर्स ने FY25 में 1 लाख इलेक्ट्रिक वाहन बेचे। भारत के EV बाजार में 62% हिस्सेदारी। 2026 तक 10 नए EV मॉडल आएंगे।",
    "6": "SEBI ने F&O नियम कड़े किए। साप्ताहिक एक्सपायरी कम की गई। न्यूनतम कॉन्ट्रैक्ट साइज 5 लाख से बढ़ाकर 15 लाख किया गया।",
    "7": "OpenAI और Reliance Jio की साझेदारी। 45 करोड़ Jio यूजर्स को 12 भारतीय भाषाओं में ChatGPT मिलेगा। Reliance 1 अरब डॉलर AI में निवेश करेगी।",
    "8": "बजट 2025 में बुनियादी ढांचे पर 11 लाख करोड़ रुपये खर्च होंगे। सड़क, रेलवे और हरित ऊर्जा पर जोर। 50 लाख नौकरियां पैदा होने की उम्मीद।",
  },
  ta: {
    "1": "இந்திய ரிசர்வ் வங்கி ரெப்போ வட்டி விகிதத்தை 6.5% ஆக தொடர்ந்து ஆறாவது முறையாக மாற்றாமல் வைத்துள்ளது. உணவு விலை உயர்வு இன்னும் கவலையாக உள்ளது.",
    "2": "ஜெப்டோ நிறுவனம் 5 பில்லியன் டாலர் மதிப்பீட்டில் 350 மில்லியன் டாலர் திரட்டியது. 2026ல் பங்குச்சந்தையில் பட்டியலிட திட்டம்.",
    "3": "சென்செக்ஸ் முதல் முறையாக 80,000 புள்ளிகளை தாண்டியது. வெளிநாட்டு முதலீட்டாளர்கள் ஒரு வாரத்தில் 15,234 கோடி ரூபாய் முதலீடு செய்தனர்.",
    "4": "இந்தியாவின் GDP வளர்ச்சி Q2 FY25ல் 6.4% ஆக குறைந்தது. உற்பத்தி துறை பலவீனமாக உள்ளது.",
    "5": "டாடா மோட்டார்ஸ் FY25ல் 1 லட்சம் மின்சார வாகனங்களை விற்றது. இந்தியாவின் EV சந்தையில் 62% பங்கு.",
    "6": "செபி F&O விதிகளை கடுமையாக்கியது. வாராந்திர காலாவதி ஒப்பந்தங்கள் குறைக்கப்பட்டன.",
    "7": "OpenAI மற்றும் Reliance Jio கூட்டு. 45 கோடி Jio பயனர்களுக்கு 12 இந்திய மொழிகளில் ChatGPT கிடைக்கும்.",
    "8": "பட்ஜெட் 2025ல் உள்கட்டமைப்புக்கு 11 லட்சம் கோடி ரூபாய். சாலை, ரயில்வே மற்றும் பசுமை ஆற்றலுக்கு முன்னுரிமை.",
  },
  te: {
    "1": "రిజర్వ్ బ్యాంక్ ఆఫ్ ఇండియా రెపో రేటును 6.5%గా ఆరవసారి మార్పు లేకుండా ఉంచింది. ఆహార ద్రవ్యోల్బణం ఇంకా ఆందోళన కలిగిస్తోంది.",
    "2": "జెప్టో 5 బిలియన్ డాలర్ల విలువతో 350 మిలియన్ డాలర్లు సేకరించింది. 2026లో IPO ప్రణాళిక ఉంది.",
    "3": "సెన్సెక్స్ మొదటిసారి 80,000 పాయింట్లు దాటింది. విదేశీ పెట్టుబడిదారులు ఒక వారంలో 15,234 కోట్లు పెట్టుబడి పెట్టారు.",
    "4": "భారత GDP వృద్ధి Q2 FY25లో 6.4%కి తగ్గింది. తయారీ రంగం బలహీనంగా ఉంది.",
    "5": "టాటా మోటార్స్ FY25లో 1 లక్ష ఎలక్ట్రిక్ వాహనాలు విక్రయించింది. భారత EV మార్కెట్లో 62% వాటా.",
    "6": "సెబీ F&O నిబంధనలు కఠినతరం చేసింది. వారపు ఎక్స్‌పైరీ కాంట్రాక్టులు తగ్గించబడ్డాయి.",
    "7": "OpenAI మరియు Reliance Jio భాగస్వామ్యం. 45 కోట్ల Jio వినియోగదారులకు 12 భారతీయ భాషల్లో ChatGPT అందుబాటులో ఉంటుంది.",
    "8": "బడ్జెట్ 2025లో మౌలిక సదుపాయాలకు 11 లక్షల కోట్లు. రోడ్లు, రైల్వే మరియు పచ్చి శక్తికి ప్రాధాన్యత.",
  },
  bn: {
    "1": "রিজার্ভ ব্যাংক অফ ইন্ডিয়া ষষ্ঠবারের মতো রেপো রেট 6.5% অপরিবর্তিত রেখেছে। খাদ্য মূল্যস্ফীতি এখনও উদ্বেগের বিষয়।",
    "2": "জেপ্টো 5 বিলিয়ন ডলার মূল্যায়নে 350 মিলিয়ন ডলার সংগ্রহ করেছে। 2026 সালে আইপিও পরিকল্পনা রয়েছে।",
    "3": "সেনসেক্স প্রথমবারের মতো 80,000 পয়েন্ট অতিক্রম করেছে। বিদেশী বিনিয়োগকারীরা এক সপ্তাহে 15,234 কোটি টাকা বিনিয়োগ করেছে।",
    "4": "ভারতের জিডিপি প্রবৃদ্ধি Q2 FY25-এ 6.4%-এ নেমে এসেছে। উৎপাদন খাত দুর্বল রয়েছে।",
    "5": "টাটা মোটরস FY25-এ 1 লক্ষ ইলেকট্রিক গাড়ি বিক্রি করেছে। ভারতের EV বাজারে 62% অংশীদারিত্ব।",
    "6": "সেবি F&O নিয়ম কঠোর করেছে। সাপ্তাহিক মেয়াদোত্তীর্ণ চুক্তি কমানো হয়েছে।",
    "7": "OpenAI এবং Reliance Jio অংশীদারিত্ব। 45 কোটি Jio ব্যবহারকারী 12টি ভারতীয় ভাষায় ChatGPT পাবেন।",
    "8": "বাজেট 2025-এ অবকাঠামোতে 11 লক্ষ কোটি টাকা। রাস্তা, রেলওয়ে এবং সবুজ শক্তিতে অগ্রাধিকার।",
  },
};

function generateBriefing(articles, topic) {
  const titles = articles.map((a) => a.title).join(", ");
  return {
    topic,
    executiveSummary: `This briefing covers ${articles.length} key developments: ${titles}. The overall market sentiment is mixed with significant implications for investors and businesses.`,
    keyInsights: [
      `${articles[0]?.sector || "Market"} sector shows significant activity with multiple catalysts at play`,
      `Regulatory environment is evolving — watch for policy changes in the next 30-60 days`,
      `Institutional investor behavior suggests cautious optimism for Q1 FY26`,
      `Technology and infrastructure themes dominate the current business landscape`,
    ],
    sectorImpact: articles.map((a) => ({
      sector: a.sector,
      impact: a.impact,
      summary: a.aiInsights?.whatDoesThisMean || a.summary,
    })),
    marketImplications: `Based on current developments, markets are likely to remain volatile in the short term. Key sectors to watch: ${[...new Set(articles.map((a) => a.sector))].join(", ")}.`,
    whyItMatters: `These developments collectively signal a pivotal moment for India's economy. The intersection of monetary policy, startup growth, and infrastructure investment creates both opportunities and risks for different stakeholder groups.`,
    followUpQuestions: [
      `How will RBI's rate decision affect startup funding costs?`,
      `Which sectors benefit most from the infrastructure budget push?`,
      `What does FII inflow mean for retail investors?`,
      `How does India's GDP slowdown compare to global peers?`,
    ],
  };
}

function generateVideoScript(article) {
  return {
    title: article.aiInsights?.simplifiedHeadline || article.title,
    duration: "2:30",
    script: `Welcome to ET AI News. Today's story: ${article.aiInsights?.simplifiedHeadline || article.title}.

${article.aiInsights?.whatDoesThisMean || article.summary}

Here's what you need to know: ${(article.aiInsights?.keyTakeaways || []).join(". ")}.

${article.aiInsights?.whoIsAffected || ""}

Looking ahead: ${article.aiInsights?.whatToWatchNext || "Stay tuned for more updates."}

This has been your AI-powered ET briefing. Stay informed, stay ahead.`,
    visualPoints: article.aiInsights?.keyTakeaways || [],
    narration: article.aiInsights?.whatDoesThisMean || article.summary,
  };
}

function generateChatResponse(question, article) {
  const q = question.toLowerCase();
  if (q.includes("impact") || q.includes("affect"))
    return `Based on this article, the key impacts are: ${article.aiInsights?.impactAnalysis?.individuals || "Multiple stakeholders are affected."} For businesses: ${article.aiInsights?.impactAnalysis?.businesses || "Significant business implications exist."}`;
  if (q.includes("invest") || q.includes("stock") || q.includes("market"))
    return `Market perspective: ${article.aiInsights?.impactAnalysis?.market || "Market implications are being assessed."} Key takeaway: ${article.aiInsights?.keyTakeaways?.[0] || "Monitor developments closely."}`;
  if (q.includes("why") || q.includes("matter"))
    return article.aiInsights?.whatDoesThisMean || "This development has significant implications for India's economic landscape.";
  if (q.includes("watch") || q.includes("next") || q.includes("future"))
    return `What to watch: ${article.aiInsights?.whatToWatchNext || "Monitor upcoming policy decisions and market reactions."}`;
  if (q.includes("who"))
    return article.aiInsights?.whoIsAffected || "Multiple stakeholders including investors, businesses, and consumers are affected.";
  return `Great question about "${article.title}". ${article.aiInsights?.whatDoesThisMean || article.summary} The key insight here is: ${article.aiInsights?.keyTakeaways?.[0] || "This is a developing story with significant implications."}`;
}

function translateArticle(article, lang) {
  if (lang === "en") return article;
  const t = translations[lang] || {};
  const summaries = translatedSummaries[lang] || {};
  return {
    ...article,
    summary: summaries[article.id] || article.summary,
    aiInsights: {
      ...article.aiInsights,
      impactLabel: t[`${article.impact}Impact`] || article.impact,
      uiLabels: t,
    },
  };
}

module.exports = { generateBriefing, generateVideoScript, generateChatResponse, translateArticle };
