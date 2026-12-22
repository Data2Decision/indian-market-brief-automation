// =========================================================================
// INSTITUTIONAL INDIA MARKET BRIEF (v4) — COMPLETE SINGLE FILE
// Copy & Replace everything in Code.gs
// =========================================================================

const RECIPIENTS = [
  Session.getActiveUser().getEmail(),
  "mahak99agarwal@gmail.com",
  "chiragmishra.505@gmail.com"
];

const INDIA_BENCHMARKS = {
  "Nifty 50": "^NSEI",
  "Sensex": "^BSESN",
  "Bank Nifty": "^NSEBANK",
  "Nifty Midcap 100": "NIFTY_MIDCAP_100.NS",
  "Nifty Smallcap 100": "^CNXSC",
  "India VIX": "^INDIAVIX"
};

const GLOBAL_EQUITIES = {
  "S&P 500 (US)": "^GSPC",
  "Nasdaq 100 (US)": "^NDX",
  "Dow Jones (US)": "^DJI",
  "FTSE 100 (UK)": "^FTSE",
  "DAX (Germany)": "^GDAXI",
  "Nikkei 225 (Japan)": "^N225",
  "Hang Seng (HK)": "^HSI",
  "KOSPI (Korea)": "^KS11"
};

const CROSS_ASSET_MACRO = {
  "Brent Crude ($/bbl)": "BZ=F",
  "Gold Futures ($/oz)": "GC=F",
  "Silver Futures ($/oz)": "SI=F",
  "Copper ($/lb)": "HG=F",
  "US 10Y Yield (%)": "^TNX",
  "Dollar Index (DXY)": "DX-Y.NYB",
  "USD/INR": "INR=X"
};

// ALL major NSE Sectors
const NSE_SECTORS = {
  "Nifty Auto": "^CNXAUTO",
  "Nifty Bank": "^NSEBANK",
  "Nifty Pvt Bank": "NIFTY_PVT_BANK.NS",
  "Nifty PSU Bank": "^CNXPSUBANK",
  "Nifty Fin Service": "^CNXFIN",
  "Nifty IT": "^CNXIT",
  "Nifty Pharma": "^CNXPHARMA",
  "Nifty Metal": "^CNXMETAL",
  "Nifty FMCG": "^CNXFMCG",
  "Nifty Realty": "^CNXREALTY",
  "Nifty Energy": "^CNXENERGY",
  "Nifty Infra": "^CNXINFRA",
  "Nifty Media": "^CNXMEDIA"
};

// Liquid bellwethers per sector for Top/Bottom Stock Drill-Down
const SECTOR_STOCKS = {
  "Nifty Auto": ["M&M.NS", "MARUTI.NS", "HEROMOTOCO.NS", "BAJAJ-AUTO.NS", "EICHERMOT.NS", "TVSMOTOR.NS"],
  "Nifty Bank": ["HDFCBANK.NS", "ICICIBANK.NS", "SBIN.NS", "KOTAKBANK.NS", "AXISBANK.NS", "INDUSINDBK.NS"],
  "Nifty Pvt Bank": ["HDFCBANK.NS", "ICICIBANK.NS", "KOTAKBANK.NS", "AXISBANK.NS", "INDUSINDBK.NS", "FEDERALBNK.NS"],
  "Nifty PSU Bank": ["SBIN.NS", "BANKBARODA.NS", "PNB.NS", "CANBK.NS", "UNIONBANK.NS", "INDIANB.NS"],
  "Nifty Fin Service": ["BAJFINANCE.NS", "BAJAJFINSV.NS", "HDFCBANK.NS", "ICICIBANK.NS", "JIOFIN.NS", "SHRIRAMFIN.NS"],
  "Nifty IT": ["TCS.NS", "INFY.NS", "HCLTECH.NS", "WIPRO.NS", "TECHM.NS", "PERSISTENT.NS"],
  "Nifty Pharma": ["SUNPHARMA.NS", "DRREDDY.NS", "CIPLA.NS", "DIVISLAB.NS", "LUPIN.NS", "AUROPHARMA.NS"],
  "Nifty Metal": ["TATASTEEL.NS", "JSWSTEEL.NS", "HINDALCO.NS", "VEDL.NS", "NMDC.NS", "JINDALSTEL.NS"],
  "Nifty FMCG": ["ITC.NS", "HINDUNILVR.NS", "NESTLEIND.NS", "BRITANNIA.NS", "TATACONSUM.NS", "VBL.NS"],
  "Nifty Realty": ["DLF.NS", "GODREJPROP.NS", "OBEROIRLTY.NS", "PRESTIGE.NS", "LODHA.NS", "PHOENIXLTD.NS"],
  "Nifty Energy": ["RELIANCE.NS", "ONGC.NS", "NTPC.NS", "POWERGRID.NS", "COALINDIA.NS", "BPCL.NS"],
  "Nifty Infra": ["LT.NS", "ULTRACEMCO.NS", "ADANIPORTS.NS", "GRASIM.NS", "SIEMENS.NS", "AMBUJACEM.NS"],
  "Nifty Media": ["ZEEL.NS", "SUNTV.NS", "PVRINOX.NS", "NETWORK18.NS", "NAZARA.NS"]
};

const RSS_FEEDS = [
  "https://economictimes.indiatimes.com/markets/rssfeeds/1977021501.cms",
  "https://www.livemint.com/rss/markets",
  "https://news.google.com/rss/search?q=India+stock+market+OR+RBI+OR+FII+OR+US+Fed+when:1d&hl=en-IN&gl=IN&ceid=IN:en",
  "https://news.google.com/rss/search?q=NSE+earnings+OR+block+deal+OR+dividend+OR+NCD+OR+order+win+when:1d&hl=en-IN&gl=IN&ceid=IN:en"
];

const GOOGLE_NEWS_RSS_BASE = "https://news.google.com/rss/search";
const GOOGLE_NEWS_RSS_PARAM = "q";

const BLOCK_WORDS = [
  "how many do you know", "most consistent returns", "multibagger",
  "beyond the ipo buzz", "lakh crore in", "5 stocks", "10 stocks",
  "stocks to buy", "picks", "should you buy", "quiz", "mutual fund in",
  "how to invest", "retirement", "personal finance"
];

const MENTAL_MODELS = [
  {
    concept: "1. Loss Aversion & Cut-Loss Discipline",
    trap: "Losses hurt roughly twice as much as equivalent gains feel good. This pushes traders to cut winning positions too early to lock in relief, while holding losing trades in hope of getting back to breakeven.",
    rule: "Define your invalidation level before entry and execute the stop mechanically—never move a stop-loss further away once capital is at risk.",
    question: "Which current position am I holding only because I refuse to realize the loss, rather than because the thesis is still intact?"
  },
  {
    concept: "2. Second-Order Thinking",
    trap: "Reacting to first-order headlines (e.g., 'rate cut = bullish') without pricing in what the market already expects or what downstream effects follow.",
    rule: "Ask 'and then what?' twice: price action moves on the delta between consensus expectations and reality, not on raw news.",
    question: "For next week's biggest macro or earnings catalyst, what outcome is already priced in—and where is the asymmetric surprise?"
  },
  {
    concept: "3. Anchoring Bias in Entry Prices",
    trap: "Fixing your valuation or exit decisions on your purchase price or a recent 52-week high, even though the market has zero awareness of your cost basis.",
    rule: "Evaluate every holding each week as if you had 100% cash today: if you would not buy it at the current market price, trim or exit.",
    question: "If my portfolio were liquidated to cash tonight, which positions would I genuinely re-buy at Monday's opening price?"
  },
  {
    concept: "4. Kelly Criterion & Position Sizing",
    trap: "Sizing high-conviction ideas and marginal setups identically, or over-betting a single theme so one adverse gap wipes out weeks of steady compounding.",
    rule: "Size positions inversely to volatility and proportionally to edge; risk a fixed fraction of equity per trade so no single loss impairs decision-making.",
    question: "If my largest position gaps 5% against me on Monday morning, is the drawdown within my pre-planned risk budget?"
  },
  {
    concept: "5. Base Rates vs Storytelling",
    trap: "Falling for compelling turnaround narratives or 'this time is different' themes while ignoring historical base rates for sector margins, valuations, and earnings revisions.",
    rule: "Anchor every thesis on historical base rates first, and demand hard fundamental or price-volume evidence before betting on an outlier.",
    question: "Where am I paying a premium for a good story despite weak base-rate odds or deteriorating earnings momentum?"
  },
  {
    concept: "6. Confirmation Bias in F&O/Equity",
    trap: "Seeking out research notes, social commentary, and chart timeframes that validate your existing bias while dismissing contradictory price action or breadth.",
    rule: "Write down the strongest bear case (or bull case if short) before increasing exposure, and track the exact metric that would prove you wrong.",
    question: "What piece of market evidence from this past week contradicts my primary view—and have I given it fair weight?"
  },
  {
    concept: "7. Volatility vs Permanent Capital Loss",
    trap: "Confusing routine mark-to-market fluctuations with structural impairment—or worse, treating illiquid, leveraged balance sheets as 'safe' simply because they moved quietly.",
    rule: "Distinguish temporary price drawdown in quality compounders from permanent capital loss driven by leverage, governance risk, or broken economics.",
    question: "In my current book, where am I mistaking low recent volatility for low structural risk?"
  },
  {
    concept: "8. Recency Bias at Market Tops/Bottoms",
    trap: "Extrapolating the last 4–6 weeks of trend indefinitely—becoming maximally bullish after extended rallies and maximally fearful after sharp sell-offs.",
    rule: "Scale out into euphoria when breadth narrows and valuations stretch; build watchlists during panic when forced selling creates mispricings.",
    question: "Am I projecting the past month's sector winners forward without checking how stretched they are relative to historical norms?"
  },
  {
    concept: "9. Mean Reversion vs Trend Persistence",
    trap: "Applying a mean-reversion playbook to a structural breakout (shorting leaders too early) or chasing an extended move right as momentum exhausts.",
    rule: "Match the tactic to the regime: respect institutional momentum in early-stage breakouts, and fade extremes only when volume and leadership confirm exhaustion.",
    question: "Which sector on my watchlist is genuinely trending with institutional accumulation versus merely snapping back from oversold levels?"
  },
  {
    concept: "10. Process vs Outcome Thinking",
    trap: "Judging a trade's quality solely by its P&L—rewarding sloppy risk-taking that got lucky, or abandoning a sound process after a string of normal losing trades.",
    rule: "Separate execution quality from short-term P&L variance; review adherence to entry, sizing, and exit rules independently of whether a trade made money.",
    question: "What was my best-executed trade this week regardless of P&L, and where did I break my own rules even if I got paid?"
  },
  {
    concept: "11. Liquidity & Crowded Trades",
    trap: "Entering consensus mid-cap or small-cap trades where everyone shares the same thesis, forgetting that exit doors shrink dramatically when sentiment turns.",
    rule: "Factor average daily traded value and positioning crowding into position sizing—never let an illiquid winner become an untradeable trap.",
    question: "If institutional flows reverse in my highest-beta holdings, how many trading days would it take me to exit cleanly?"
  },
  {
    concept: "12. Mr. Market & Emotional Detachment",
    trap: "Treating daily screen ticks as a verdict on your intelligence or self-worth, leading to overtrading, revenge trades, and decision fatigue.",
    rule: "Treat Mr. Market as a moody counterparty offering daily quotes—you are under no obligation to trade unless price and probability are heavily in your favor.",
    question: "How can I structure next week's screen time so I act only on pre-defined setups rather than intraday noise?"
  }
];

// --- ENTRY POINTS ---
function sendPreMarketBrief() {
  const day = Number(Utilities.formatDate(new Date(), "Asia/Kolkata", "u"));
  if (day === 6) {
    sendSaturdayWeeklyReview();
    return;
  }
  if (day === 7) {
    sendSundayPsychologyBrief();
    return;
  }
  sendBrief("pre");
}

function sendPostMarketBrief() {
  if (isWeekend()) return;
  sendBrief("post");
}

// Run manually anytime (bypasses weekend check)
function testNow() {
  sendBrief("pre");
}

function testSaturday() {
  sendSaturdayWeeklyReview();
}

function testSunday() {
  sendSundayPsychologyBrief();
}

function isWeekend() {
  const day = Number(Utilities.formatDate(new Date(), "Asia/Kolkata", "u"));
  return day >= 6;
}

// =========================================================================
// NIFTY 50 PIVOT LEVELS
// =========================================================================
function fetchMarketBreadthAndPivots() {
  let pivotHtml = "";
  try {
    const url = "https://query1.finance.yahoo.com/v8/finance/chart/%5ENSEI?range=10d&interval=1d";
    const json = JSON.parse(UrlFetchApp.fetch(url, { muteHttpExceptions: true }).getContentText());
    const q = json.chart.result[0].indicators.quote[0];
    const valid = [];
    for (let i = 0; i < q.close.length; i++) {
      if (q.high[i] && q.low[i] && q.close[i]) {
        valid.push({ h: q.high[i], l: q.low[i], c: q.close[i] });
      }
    }
    if (valid.length) {
      const d = valid[valid.length - 1];
      const p = (d.h + d.l + d.c) / 3;
      const r1 = 2 * p - d.l;
      const s1 = 2 * p - d.h;
      const r2 = p + (d.h - d.l);
      const s2 = p - (d.h - d.l);

      pivotHtml = `
        <table style="border-collapse:collapse;width:100%;font-size:11.5px;text-align:center;">
          <tr style="background:#f1f5f9;color:#334155;">
            <th style="padding:5px;border:1px solid #e2e8f0;">S2 Support</th>
            <th style="padding:5px;border:1px solid #e2e8f0;">S1 Support</th>
            <th style="padding:5px;border:1px solid #e2e8f0;background:#e2e8f0;">Nifty Pivot (P)</th>
            <th style="padding:5px;border:1px solid #e2e8f0;">R1 Resistance</th>
            <th style="padding:5px;border:1px solid #e2e8f0;">R2 Resistance</th>
          </tr>
          <tr style="font-weight:700;">
            <td style="padding:6px;border:1px solid #e2e8f0;color:#991b1b;">${s2.toFixed(0)}</td>
            <td style="padding:6px;border:1px solid #e2e8f0;color:#b91c1c;">${s1.toFixed(0)}</td>
            <td style="padding:6px;border:1px solid #e2e8f0;background:#f8fafc;color:#0f172a;">${p.toFixed(0)}</td>
            <td style="padding:6px;border:1px solid #e2e8f0;color:#15803d;">${r1.toFixed(0)}</td>
            <td style="padding:6px;border:1px solid #e2e8f0;color:#166534;">${r2.toFixed(0)}</td>
          </tr>
        </table>`;
    }
  } catch (e) {
    Logger.log("Pivot calc error: " + e);
  }

  return pivotHtml;
}

// --- CORE BUILDER ---
function sendBrief(mode) {
  const dateStr = Utilities.formatDate(new Date(), "Asia/Kolkata", "dd MMM yyyy");
  const timeStr = Utilities.formatDate(new Date(), "Asia/Kolkata", "hh:mm a");
  const isPre = mode === "pre";
  const subject = isPre
    ? `[DESK BRIEF] India Pre-Market — ${dateStr}`
    : `[DESK BRIEF] India Post-Market — ${dateStr}`;

  const t1Start = Date.now();
  const indiaRows = fetchMultiTF(INDIA_BENCHMARKS);
  const globalRows = fetchMultiTF(GLOBAL_EQUITIES);
  const macroRows = fetchMultiTF(CROSS_ASSET_MACRO);
  const sectorRows = fetchMultiTF(NSE_SECTORS);
  Logger.log(`1. Yahoo fetchMultiTF (benchmarks/global/macro/sectors): ${((Date.now() - t1Start) / 1000).toFixed(2)}s`);

  const nifty = indiaRows.find(r => r.name === "Nifty 50");
  const nifty1D = nifty ? nifty.d1 : 0;
  sectorRows.forEach(s => { s.alpha = s.d1 - nifty1D; });
  sectorRows.sort((a, b) => b.d1 - a.d1);

  const top3Sectors = sectorRows.slice(0, 3);
  const bot3Sectors = sectorRows.slice(-3).reverse();

  const t2Start = Date.now();
  const sectorStockMap = {};
  top3Sectors.concat(bot3Sectors).forEach(sec => {
    const tickers = SECTOR_STOCKS[sec.name];
    if (!tickers) return;
    tickers.forEach(t => { sectorStockMap[t.replace(".NS", "")] = t; });
  });
  const allSectorStocks = fetchMultiTF(sectorStockMap);
  Logger.log(`2. Stock drill-down fetchMultiTF: ${((Date.now() - t2Start) / 1000).toFixed(2)}s`);

  const sectorStockByName = {};
  allSectorStocks.forEach(s => { sectorStockByName[s.name] = s; });

  const leadMoversHtml = buildSectorMoversHtml(top3Sectors, "top", sectorStockByName);
  const lagMoversHtml = buildSectorMoversHtml(bot3Sectors, "bottom", sectorStockByName);

  const regime = computeRegime(indiaRows, globalRows, macroRows);
  const insightsHtml = buildInsightsHtml(nifty, indiaRows, macroRows, sectorRows);

  const t3Start = Date.now();
  const newsBuckets = fetchCategorizedNews();
  Logger.log(`3. fetchCategorizedNews(): ${((Date.now() - t3Start) / 1000).toFixed(2)}s`);

  // Nifty 50 Pivot Levels
  const t4Start = Date.now();
  const breadthPivotsHtml = fetchMarketBreadthAndPivots();
  Logger.log(`4. fetchMarketBreadthAndPivots(): ${((Date.now() - t4Start) / 1000).toFixed(2)}s`);

  const indiaBenchmarksSection = (num) => `
      ${sectionHeader(`${num}. India Benchmarks & Broader Market Matrix`)}
      ${buildMatrixTable(indiaRows, false)}

      ${sectionHeader(isPre ? "Today's Nifty 50 Intraday Levels (S2–R2)" : "Tomorrow's Nifty 50 Key Levels (S2–R2)")}
      ${breadthPivotsHtml}`;

  const globalEquitiesSection = (num) => `
      ${sectionHeader(isPre ? `${num}. Global Equities Overnight` : `${num}. Global Equities`)}
      ${buildMatrixTable(globalRows, false)}`;

  const crossAssetMacroSection = (num) => `
      ${sectionHeader(`${num}. Cross-Asset Macro (Commodities, Yields & FX)`)}
      ${buildMatrixTable(macroRows, false)}`;

  const sectorRotationSection = (num) => `
      ${sectionHeader(`${num}. Complete NSE Sector Rotation Leaderboard (All 13 Sectors)`)}
      ${buildMatrixTable(sectorRows, true)}`;

  const stockDriversSection = (num) => `
      ${sectionHeader(`${num}. Bellwether Stock Drivers & Drags (with 20D Volume Ratio)`)}
      <div style="font-size:11.5px;font-weight:700;color:#065f46;margin:6px 0 4px;">LEADING SECTORS — TOP 2 DRIVERS</div>
      ${leadMoversHtml}
      <div style="font-size:11.5px;font-weight:700;color:#991b1b;margin:10px 0 4px;">LAGGING SECTORS — BOTTOM 2 DRAGS</div>
      ${lagMoversHtml}`;

  const orderedSectionsHtml = isPre
    ? [
        globalEquitiesSection(1),
        crossAssetMacroSection(2),
        indiaBenchmarksSection(3),
        sectorRotationSection(4),
        stockDriversSection(5)
      ].join("")
    : [
        indiaBenchmarksSection(1),
        sectorRotationSection(2),
        stockDriversSection(3),
        globalEquitiesSection(4),
        crossAssetMacroSection(5)
      ].join("");

  const htmlBody = `
  <div style="font-family:'Segoe UI',Arial,sans-serif;color:#111827;max-width:760px;margin:auto;background:#ffffff;border:1px solid #d1d5db;border-radius:6px;overflow:hidden;">

    <!-- HEADER BAR -->
    <div style="background:#0f172a;color:#f8fafc;padding:16px 20px;">
      <div style="font-size:11px;letter-spacing:1.2px;color:#94a3b8;text-transform:uppercase;">Institutional Equity & Macro Desk • ${isPre ? "Morning Pre-Open" : "Closing Summary"}</div>
      <h1 style="margin:4px 0 2px;font-size:20px;font-weight:700;letter-spacing:0.3px;">${subject.replace("[DESK BRIEF] ", "")}</h1>
      <div style="font-size:11.5px;color:#cbd5e1;">Generated at ${timeStr} IST &nbsp;|&nbsp; Market Regime:
        <span style="background:${regime.bg};color:${regime.fg};padding:2px 8px;border-radius:10px;font-weight:bold;margin-left:4px;">${regime.label} (${regime.score > 0 ? "+" : ""}${regime.score})</span>
      </div>
    </div>

    <div style="padding:18px 20px;">

      <!-- DESK TAKEAWAYS -->
      <div style="background:#f8fafc;border-left:4px solid #0f172a;padding:10px 14px;margin-bottom:18px;font-size:12.5px;line-height:1.55;">
        <div style="font-weight:700;text-transform:uppercase;font-size:11px;color:#334155;letter-spacing:0.5px;margin-bottom:4px;">Morning Desk Note — "So What?"</div>
        ${insightsHtml}
      </div>

      ${orderedSectionsHtml}

      <!-- 6. CATEGORIZED NEWS DESKS -->
      ${sectionHeader("6. Filtered Catalyst Wire (De-Duplicated)")}
      ${buildNewsBucketHtml("Global Macro, Rates & Central Banks", newsBuckets.macro)}
      ${buildNewsBucketHtml("Corporate Catalysts, Deals & Earnings", newsBuckets.corp)}
      ${buildNewsBucketHtml("Commodities, FX & Other Market Flow", newsBuckets.other)}

      <div style="font-size:10.5px;color:#6b7280;border-top:1px solid #e5e7eb;padding-top:10px;margin-top:20px;">
        <b>Methodology:</b> Regime score blends US Tech, Asian cues, Brent crude, DXY, US 10Y yield & India VIX. Alpha = Sector 1D % minus Nifty 50 1D %. Vol Ratio = latest day volume ÷ 20-day average volume. Sources: Yahoo Finance, NSE India, ET Markets, Livemint, Google News RSS.
      </div>
    </div>
  </div>`;

  const validRecipients = RECIPIENTS.filter(Boolean);
  const mailOptions = {
    to: validRecipients[0],
    subject: subject,
    htmlBody: htmlBody
  };
  if (validRecipients.length > 1) {
    mailOptions.bcc = validRecipients.slice(1).join(",");
  }
  MailApp.sendEmail(mailOptions);
}

// =========================================================================
// WEEKEND EDITIONS
// =========================================================================

/**
 * Sends the Saturday Weekly Equity & Sector Scorecard email.
 */
function sendSaturdayWeeklyReview() {
  const dateStr = Utilities.formatDate(new Date(), "Asia/Kolkata", "dd MMM yyyy");
  const timeStr = Utilities.formatDate(new Date(), "Asia/Kolkata", "hh:mm a");
  const subject = `[WEEKEND DESK] Weekly Equity & Sector Scorecard — ${dateStr}`;

  const indiaRows = fetchMultiTF(INDIA_BENCHMARKS);
  const sectorRows = fetchMultiTF(NSE_SECTORS);

  const combined = indiaRows
    .map(r => Object.assign({}, r, { group: "Benchmark" }))
    .concat(sectorRows.map(r => Object.assign({}, r, { group: "NSE Sector" })));

  const sortedBy5D = combined.slice().sort((a, b) => b.d5 - a.d5);
  const sortedBy52W = combined.slice().sort((a, b) => b.fromHigh - a.fromHigh);

  const longFormReads = fetchGoogleNewsRss(
    "equity+market+outlook+OR+valuation+OR+macro+essay+OR+central+bank+when:7d",
    8
  );

  const readsHtml = longFormReads.length
    ? `<ul style="font-size:12.5px;line-height:1.55;padding-left:18px;margin:8px 0;">
        ${longFormReads.map(n => `<li style="margin-bottom:5px;"><a href="${n.link}" style="color:#1e3a8a;text-decoration:none;font-weight:500;">${n.title}</a></li>`).join("")}
       </ul>`
    : `<p style="font-size:12px;color:#6b7280;">No curated reads available right now.</p>`;

  const htmlBody = `
  <div style="font-family:'Segoe UI',Arial,sans-serif;color:#111827;max-width:760px;margin:auto;background:#ffffff;border:1px solid #d1d5db;border-radius:6px;overflow:hidden;">

    <!-- HEADER BAR -->
    <div style="background:#0f172a;color:#f8fafc;padding:16px 20px;">
      <div style="font-size:11px;letter-spacing:1.2px;color:#94a3b8;text-transform:uppercase;">Institutional Equity & Macro Desk • Saturday Weekly Review</div>
      <h1 style="margin:4px 0 2px;font-size:20px;font-weight:700;letter-spacing:0.3px;">Weekly Equity & Sector Scorecard — ${dateStr}</h1>
      <div style="font-size:11.5px;color:#cbd5e1;">Generated at ${timeStr} IST &nbsp;|&nbsp; Multi-Day Institutional Momentum & Structural Breadth</div>
    </div>

    <div style="padding:18px 20px;">
      ${sectionHeader("1. Weekly Trend Leaders & Laggards (Sorted by 5D %)")}
      <div style="font-size:11.5px;color:#475569;margin-bottom:6px;">Tracks 5-day institutional momentum vs single-session noise across India Benchmarks & all 13 NSE Sectors.</div>
      ${buildWeeklyScorecardTable(sortedBy5D)}

      ${sectionHeader("2. Structural Breadth: Distance from 52-Week High (Closest First)")}
      <div style="font-size:11.5px;color:#475569;margin-bottom:6px;">Identifies indices and sectors holding near highs versus those in deeper structural drawdowns.</div>
      ${buildWeeklyScorecardTable(sortedBy52W)}

      ${sectionHeader("3. Top Long-Form Equity & Macro Reads (Past 7 Days)")}
      ${readsHtml}

      <div style="font-size:10.5px;color:#6b7280;border-top:1px solid #e5e7eb;padding-top:10px;margin-top:20px;">
        <b>Methodology:</b> 5D % = 5-session return, 1M % = 21-session return, vs 52W H = % distance from 1-year closing high. Sources: Yahoo Finance, Google News RSS.
      </div>
    </div>
  </div>`;

  const validRecipients = RECIPIENTS.filter(Boolean);
  const mailOptions = {
    to: validRecipients[0],
    subject: subject,
    htmlBody: htmlBody
  };
  if (validRecipients.length > 1) {
    mailOptions.bcc = validRecipients.slice(1).join(",");
  }
  MailApp.sendEmail(mailOptions);
  console.log(`Sent Saturday Weekly Review to ${validRecipients.join(", ")}`);
}

/**
 * Sends the Sunday Market Psychology & Mental Models brief with rotating essay and week-ahead catalysts.
 */
function sendSundayPsychologyBrief() {
  const now = new Date();
  const dateStr = Utilities.formatDate(now, "Asia/Kolkata", "dd MMM yyyy");
  const timeStr = Utilities.formatDate(now, "Asia/Kolkata", "hh:mm a");
  const weekNum = Number(Utilities.formatDate(now, "Asia/Kolkata", "w"));
  const model = MENTAL_MODELS[(weekNum - 1) % MENTAL_MODELS.length];
  const subject = `[SUNDAY READ] Market Psychology & Mental Models — ${dateStr}`;

  const weekAheadNews = fetchGoogleNewsRss(
    "India+market+week+ahead+OR+US+Fed+next+week+OR+RBI+OR+CPI+when:3d",
    8
  );

  const catalystHtml = weekAheadNews.length
    ? `<ul style="font-size:12.5px;line-height:1.55;padding-left:18px;margin:8px 0;">
        ${weekAheadNews.map(n => `<li style="margin-bottom:5px;"><a href="${n.link}" style="color:#1e3a8a;text-decoration:none;font-weight:500;">${n.title}</a></li>`).join("")}
       </ul>`
    : `<p style="font-size:12px;color:#6b7280;">No week-ahead catalyst headlines available right now.</p>`;

  const htmlBody = `
  <div style="font-family:'Segoe UI',Arial,sans-serif;color:#111827;max-width:760px;margin:auto;background:#ffffff;border:1px solid #d1d5db;border-radius:6px;overflow:hidden;">

    <!-- HEADER BAR -->
    <div style="background:#0f172a;color:#f8fafc;padding:16px 20px;">
      <div style="font-size:11px;letter-spacing:1.2px;color:#94a3b8;text-transform:uppercase;">Institutional Equity & Macro Desk • Sunday Preparation</div>
      <h1 style="margin:4px 0 2px;font-size:20px;font-weight:700;letter-spacing:0.3px;">Market Psychology & Mental Models — ${dateStr}</h1>
      <div style="font-size:11.5px;color:#cbd5e1;">Generated at ${timeStr} IST &nbsp;|&nbsp; Week ${weekNum} Rotation (${((weekNum - 1) % MENTAL_MODELS.length) + 1} of ${MENTAL_MODELS.length})</div>
    </div>

    <div style="padding:18px 20px;">
      ${sectionHeader("1. This Week's Mental Model")}
      <div style="background:#f8fafc;border:1px solid #e2e8f0;border-left:4px solid #0f172a;border-radius:4px;padding:14px 16px;font-size:13px;line-height:1.6;">
        <div style="font-size:16px;font-weight:700;color:#0f172a;margin-bottom:10px;">${model.concept}</div>

        <div style="margin-bottom:10px;">
          <div style="font-size:11px;font-weight:700;color:#991b1b;text-transform:uppercase;letter-spacing:0.5px;">The Behavioral Trap</div>
          <div style="color:#1e293b;">${model.trap}</div>
        </div>

        <div style="margin-bottom:10px;">
          <div style="font-size:11px;font-weight:700;color:#065f46;text-transform:uppercase;letter-spacing:0.5px;">The 1% Institutional Rule</div>
          <div style="color:#1e293b;">${model.rule}</div>
        </div>

        <div style="background:#ffffff;border:1px solid #cbd5e1;border-radius:4px;padding:10px 12px;">
          <div style="font-size:11px;font-weight:700;color:#1e3a8a;text-transform:uppercase;letter-spacing:0.5px;">One Actionable Question for Next Week</div>
          <div style="color:#0f172a;font-weight:600;margin-top:2px;">${model.question}</div>
        </div>
      </div>

      ${sectionHeader("2. 3-Point Sunday Trader Self-Audit (Before Monday's Open)")}
      <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:4px;padding:12px 16px;font-size:12.5px;line-height:1.6;color:#1e293b;">
        <div style="margin-bottom:6px;">&#9744; <b>Risk & Exposure Check:</b> Are all open positions sized within my maximum per-trade and portfolio drawdown limits ahead of Monday's open?</div>
        <div style="margin-bottom:6px;">&#9744; <b>Invalidation Clarity:</b> Does every active holding and watchlist setup have a hard price invalidation level written down before 9:15 AM IST?</div>
        <div>&#9744; <b>Catalyst Awareness:</b> Have I marked key macro prints, RBI/Fed events, and earnings dates so I am never surprised by scheduled event volatility?</div>
      </div>

      ${sectionHeader("3. Week-Ahead Macro & Earnings Catalyst Wire")}
      ${catalystHtml}

      <div style="font-size:10.5px;color:#6b7280;border-top:1px solid #e5e7eb;padding-top:10px;margin-top:20px;">
        <b>Rotation Schedule:</b> Mental models rotate weekly across 12 institutional frameworks without repeating until the full cycle completes. Source: Google News RSS.
      </div>
    </div>
  </div>`;

  const validRecipients = RECIPIENTS.filter(Boolean);
  const mailOptions = {
    to: validRecipients[0],
    subject: subject,
    htmlBody: htmlBody
  };
  if (validRecipients.length > 1) {
    mailOptions.bcc = validRecipients.slice(1).join(",");
  }
  MailApp.sendEmail(mailOptions);
  console.log(`Sent Sunday Psychology Brief to ${validRecipients.join(", ")}`);
}

/**
 * Fetches and filters a Google News RSS search feed, removing duplicates and clickbait.
 * @param {string} query URL-encoded Google News search query.
 * @param {number} maxItems Maximum number of items to return.
 * @returns {Array<{title: string, link: string}>}
 */
function fetchGoogleNewsRss(query, maxItems) {
  const url = GOOGLE_NEWS_RSS_BASE + "?" + GOOGLE_NEWS_RSS_PARAM + "=" + query + "&hl=en-IN&gl=IN&ceid=IN:en";
  const seen = new Set();
  const results = [];

  try {
    const res = UrlFetchApp.fetch(url, { muteHttpExceptions: true });
    if (res.getResponseCode() !== 200) {
      console.warn(`Google News RSS returned status ${res.getResponseCode()}`);
      return [];
    }
    const xml = res.getContentText();
    const items = XmlService.parse(xml).getRootElement().getChild("channel").getChildren("item");

    for (let i = 0; i < items.length && results.length < maxItems; i++) {
      const title = (items[i].getChildText("title") || "").trim();
      const link = items[i].getChildText("link") || "#";
      const cleanKey = title.toLowerCase().replace(/\s*-\s*[^-]+$/, "").replace(/[^a-z0-9]/g, "").slice(0, 48);
      if (!title || seen.has(cleanKey)) continue;
      if (BLOCK_WORDS.some(w => title.toLowerCase().includes(w))) continue;
      seen.add(cleanKey);
      results.push({ title, link });
    }
  } catch (e) {
    console.error(`fetchGoogleNewsRss error: ${e}`);
  }

  return results;
}

function buildWeeklyScorecardTable(rows) {
  if (!rows.length) return "<p style='font-size:12px;color:#6b7280;'>Data unavailable.</p>";
  let html = `<table style="border-collapse:collapse;width:100%;font-size:11.5px;">`;
  html += `<tr style="background:#f1f5f9;color:#334155;text-align:right;">
    <th style="padding:5px 6px;border:1px solid #e2e8f0;text-align:left;">Asset</th>
    <th style="padding:5px 6px;border:1px solid #e2e8f0;text-align:left;">Category</th>
    <th style="padding:5px 6px;border:1px solid #e2e8f0;">Last</th>
    <th style="padding:5px 6px;border:1px solid #e2e8f0;">5D %</th>
    <th style="padding:5px 6px;border:1px solid #e2e8f0;">1M %</th>
    <th style="padding:5px 6px;border:1px solid #e2e8f0;">vs 52W H</th>
  </tr>`;

  rows.forEach(r => {
    html += `<tr style="text-align:right;">
      <td style="padding:5px 6px;border:1px solid #e2e8f0;text-align:left;font-weight:600;color:#1e293b;">${r.name}</td>
      <td style="padding:5px 6px;border:1px solid #e2e8f0;text-align:left;color:#64748b;font-size:10.5px;">${r.group}</td>
      <td style="padding:5px 6px;border:1px solid #e2e8f0;">${r.last.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
      ${heatCell(r.d5)}
      ${heatCell(r.m1)}
      ${heatCell(r.fromHigh)}
    </tr>`;
  });
  html += "</table>";
  return html;
}

// --- MULTI-TIMEFRAME FETCH ---
function fetchMultiTF(tickerMap) {
  const entries = Object.entries(tickerMap);
  if (!entries.length) return [];

  const requests = entries.map(([, symbol]) => ({
    url: 'https://query1.finance.yahoo.com/v8/finance/chart/' + encodeURIComponent(symbol) + '?range=1y&interval=1d',
    muteHttpExceptions: true
  }));

  let responses;
  try {
    responses = UrlFetchApp.fetchAll(requests);
  } catch (e) {
    Logger.log(`Batch fetch error: ${e}`);
    return [];
  }

  const results = [];
  responses.forEach((res, idx) => {
    const [name, symbol] = entries[idx];
    try {
      const json = JSON.parse(res.getContentText());
      if (!json.chart || !json.chart.result || !json.chart.result[0]) return;
      const q = json.chart.result[0].indicators.quote[0];

      const closes = [];
      const vols = [];
      for (let i = 0; i < q.close.length; i++) {
        if (q.close[i] !== null && q.close[i] !== undefined) {
          closes.push(q.close[i]);
          vols.push(q.volume && q.volume[i] ? q.volume[i] : 0);
        }
      }
      if (closes.length < 2) return;

      const last = closes[closes.length - 1];
      const d1 = pct(last, closes[closes.length - 2]);
      const d5 = closes.length >= 6 ? pct(last, closes[closes.length - 6]) : 0;
      const m1 = closes.length >= 22 ? pct(last, closes[closes.length - 22]) : 0;
      const high52 = Math.max(...closes);
      const fromHigh = pct(last, high52);

      let volRatio = null;
      if (vols.length >= 21 && vols[vols.length - 1] > 0) {
        const lastVol = vols[vols.length - 1];
        const avg20 = vols.slice(-21, -1).reduce((a, b) => a + b, 0) / 20;
        if (avg20 > 0) volRatio = lastVol / avg20;
      }

      results.push({ name, last, d1, d5, m1, fromHigh, volRatio });
    } catch (e) {
      Logger.log(`Fetch error ${name} (${symbol}): ${e}`);
    }
  });
  return results;
}

// --- REGIME SCORE ---
function computeRegime(india, global, macro) {
  let score = 0;
  const ndx = global.find(r => r.name.includes("Nasdaq"));
  const spx = global.find(r => r.name.includes("S&P 500"));
  const brent = macro.find(r => r.name.includes("Brent"));
  const dxy = macro.find(r => r.name.includes("DXY"));
  const vix = india.find(r => r.name.includes("VIX"));

  if (spx && spx.d1 > 0.3) score += 1; else if (spx && spx.d1 < -0.3) score -= 1;
  if (ndx && ndx.d1 > 0.5) score += 1; else if (ndx && ndx.d1 < -0.5) score -= 1;
  if (brent && brent.d1 < -1.0) score += 1; else if (brent && brent.d1 > 1.5) score -= 1;
  if (dxy && dxy.d1 < -0.2) score += 1; else if (dxy && dxy.d1 > 0.3) score -= 1;
  if (vix && vix.last > 18) score -= 1; else if (vix && vix.last < 13) score += 1;

  if (score >= 2) return { label: "RISK-ON", score, bg: "#dcfce7", fg: "#166534" };
  if (score <= -2) return { label: "RISK-OFF", score, bg: "#fee2e2", fg: "#991b1b" };
  return { label: "MIXED / ROTATIONAL", score, bg: "#fef9c3", fg: "#854d0e" };
}

// --- AUTO DESK INSIGHTS ---
function buildInsightsHtml(nifty, india, macro, sectors) {
  const bullets = [];
  const brent = macro.find(r => r.name.includes("Brent"));
  const dxy = macro.find(r => r.name.includes("DXY"));
  const us10y = macro.find(r => r.name.includes("US 10Y"));
  const mid = india.find(r => r.name.includes("Midcap"));
  const top = sectors[0];
  const bot = sectors[sectors.length - 1];

  if (brent && Math.abs(brent.d1) >= 2) {
    bullets.push(brent.d1 < 0
      ? `<b>Crude Tailwind:</b> Brent fell <b>${fmt(brent.d1)}</b> to $${brent.last.toFixed(2)} — supportive for OMCs, paints, tyres, aviation & domestic margins.`
      : `<b>Crude Headwind:</b> Brent surged <b>${fmt(brent.d1)}</b> to $${brent.last.toFixed(2)} — inflation/margin watch for crude-sensitive sectors.`);
  }
  if (top && bot) {
    bullets.push(`<b>Rotation Spread:</b> Leading <b>${top.name}</b> (${fmt(top.d1)}) vs lagging <b>${bot.name}</b> (${fmt(bot.d1)}) = <b>${(top.d1 - bot.d1).toFixed(2)}%</b> dispersion.`);
  }
  if (nifty && mid) {
    bullets.push(mid.d1 > nifty.d1
      ? `<b>Broader Participation:</b> Midcap 100 (${fmt(mid.d1)}) outperformed Nifty 50 (${fmt(nifty.d1)}), signaling risk appetite beyond large-caps.`
      : `<b>Defensive Narrow Tape:</b> Nifty 50 (${fmt(nifty.d1)}) outpaced Midcap 100 (${fmt(mid.d1)}) — stay selective in small/midcaps.`);
  }
  if (us10y && dxy) {
    bullets.push(`<b>FX & Rates Context:</b> US 10Y at <b>${us10y.last.toFixed(2)}%</b> (${fmt(us10y.d1)}) and DXY at <b>${dxy.last.toFixed(2)}</b> (${fmt(dxy.d1)}).`);
  }
  return bullets.map(b => `<div style="margin-bottom:3px;">• ${b}</div>`).join("");
}

// --- SECTOR STOCK DRILL-DOWN ---
function buildSectorMoversHtml(sectors, dir, stockByName) {
  const rows = [];
  sectors.forEach(sec => {
    const tickers = SECTOR_STOCKS[sec.name];
    if (!tickers) return;
    const stocks = tickers
      .map(t => stockByName[t.replace(".NS", "")])
      .filter(Boolean);
    if (!stocks.length) return;

    stocks.sort((a, b) => dir === "top" ? b.d1 - a.d1 : a.d1 - b.d1);
    const items = stocks.slice(0, 2).map(s => {
      const col = s.d1 >= 0 ? "#065f46" : "#991b1b";
      const volTxt = s.volRatio ? ` • ${s.volRatio.toFixed(1)}× vol` : "";
      return `<b>${s.name}</b> <span style="color:${col};font-weight:700;">${fmt(s.d1)}</span> (₹${s.last.toFixed(1)}${volTxt})`;
    }).join(" &nbsp;&nbsp;|&nbsp;&nbsp; ");

    rows.push(`<div style="font-size:12px;padding:5px 8px;border-bottom:1px solid #f1f5f9;"><b>${sec.name}:</b> ${items}</div>`);
  });
  return `<div style="border:1px solid #e2e8f0;border-radius:4px;background:#f8fafc;">${rows.join("")}</div>`;
}

// --- CATEGORIZED & DE-DUPLICATED NEWS ---
function fetchCategorizedNews() {
  const seen = new Set();
  const buckets = { macro: [], corp: [], other: [] };

  const macroWords = ["rbi", "fed", "fomc", "cpi", "inflation", "gdp", "pmi", "yield", "tariff", "treasury", "rate cut", "rate pause", "wall street", "us market", "dollar", "rupee"];
  const corpWords = ["earnings", "results", "profit", "revenue", "dividend", "ncd", "qip", "block deal", "bulk deal", "order win", "acquisition", "merger", "sebi", "guidance", "ebitda", "buyback"];

  const requests = RSS_FEEDS.map(url => ({
    url: url,
    muteHttpExceptions: true
  }));

  let responses = [];
  try {
    responses = UrlFetchApp.fetchAll(requests);
  } catch (e) {
    Logger.log(`RSS batch error: ${e}`);
  }

  responses.forEach((res, idx) => {
    const url = RSS_FEEDS[idx];
    try {
      const xml = res.getContentText();
      const items = XmlService.parse(xml).getRootElement().getChild("channel").getChildren("item");
      items.slice(0, 18).forEach(item => {
        let title = (item.getChildText("title") || "").trim();
        const link = item.getChildText("link") || "#";
        const cleanKey = title.toLowerCase().replace(/\s*-\s*[^-]+$/, "").replace(/[^a-z0-9]/g, "").slice(0, 48);
        if (!title || seen.has(cleanKey)) return;
        if (BLOCK_WORDS.some(w => title.toLowerCase().includes(w))) return;
        seen.add(cleanKey);

        const lower = title.toLowerCase();
        if (macroWords.some(w => lower.includes(w))) buckets.macro.push({ title, link });
        else if (corpWords.some(w => lower.includes(w))) buckets.corp.push({ title, link });
        else buckets.other.push({ title, link });
      });
    } catch (e) {
      Logger.log(`RSS error ${url}: ${e}`);
    }
  });

  return {
    macro: buckets.macro.slice(0, 5),
    corp: buckets.corp.slice(0, 5),
    other: buckets.other.slice(0, 4)
  };
}

// --- HTML HELPERS ---
function sectionHeader(text) {
  return `<h3 style="margin:18px 0 6px;font-size:12.5px;color:#0f172a;text-transform:uppercase;letter-spacing:0.6px;border-bottom:2px solid #cbd5e1;padding-bottom:3px;">${text}</h3>`;
}

function buildMatrixTable(rows, showAlpha) {
  if (!rows.length) return "<p style='font-size:12px;color:#6b7280;'>Data unavailable.</p>";
  let html = `<table style="border-collapse:collapse;width:100%;font-size:11.5px;">`;
  html += `<tr style="background:#f1f5f9;color:#334155;text-align:right;">
    <th style="padding:5px 6px;border:1px solid #e2e8f0;text-align:left;">Asset</th>
    <th style="padding:5px 6px;border:1px solid #e2e8f0;">Last</th>
    <th style="padding:5px 6px;border:1px solid #e2e8f0;">1D %</th>
    <th style="padding:5px 6px;border:1px solid #e2e8f0;">5D %</th>
    <th style="padding:5px 6px;border:1px solid #e2e8f0;">1M %</th>
    <th style="padding:5px 6px;border:1px solid #e2e8f0;">vs 52W H</th>
    ${showAlpha ? '<th style="padding:5px 6px;border:1px solid #e2e8f0;">Alpha</th>' : ''}
  </tr>`;

  rows.forEach(r => {
    html += `<tr style="text-align:right;">
      <td style="padding:5px 6px;border:1px solid #e2e8f0;text-align:left;font-weight:600;color:#1e293b;">${r.name}</td>
      <td style="padding:5px 6px;border:1px solid #e2e8f0;">${r.last.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
      ${heatCell(r.d1)}
      ${heatCell(r.d5)}
      ${heatCell(r.m1)}
      <td style="padding:5px 6px;border:1px solid #e2e8f0;color:#475569;">${fmt(r.fromHigh)}</td>
      ${showAlpha ? heatCell(r.alpha) : ''}
    </tr>`;
  });
  html += "</table>";
  return html;
}

function heatCell(val) {
  let bg = "#ffffff", fg = "#334155";
  if (val >= 1.5) { bg = "#dcfce7"; fg = "#14532d"; }
  else if (val > 0) { bg = "#f0fdf4"; fg = "#166534"; }
  else if (val <= -1.5) { bg = "#fee2e2"; fg = "#7f1d1d"; }
  else if (val < 0) { bg = "#fef2f2"; fg = "#991b1b"; }
  return `<td style="padding:5px 6px;border:1px solid #e2e8f0;background:${bg};color:${fg};font-weight:700;">${fmt(val)}</td>`;
}

function buildNewsBucketHtml(title, items) {
  if (!items.length) return "";
  return `
    <div style="margin:8px 0;">
      <div style="font-size:11px;font-weight:700;color:#475569;text-transform:uppercase;margin-bottom:3px;">${title}</div>
      <ul style="font-size:12px;line-height:1.45;padding-left:16px;margin:0;">
        ${items.map(n => `<li style="margin-bottom:3px;"><a href="${n.link}" style="color:#1e3a8a;text-decoration:none;">${n.title}</a></li>`).join("")}
      </ul>
    </div>`;
}

function pct(cur, prev) { return ((cur - prev) / prev) * 100; }
function fmt(val) { return `${val >= 0 ? "+" : ""}${val.toFixed(2)}%`; }

// =========================================================================
// TRIGGER MANAGEMENT
// =========================================================================

// ⚠️ Deletes existing triggers for all brief handlers (sendPreMarketBrief, sendPostMarketBrief, sendSaturdayWeeklyReview, sendSundayPsychologyBrief) to avoid duplicate runs - verify you don't need any other schedules for them.
function setupDailyTriggers() {
  deleteAllBriefTriggers();

  ScriptApp.newTrigger("sendPreMarketBrief")
    .timeBased()
    .everyDays(1)
    .atHour(7)
    .inTimezone("Asia/Kolkata")
    .create();

  ScriptApp.newTrigger("sendPostMarketBrief")
    .timeBased()
    .everyDays(1)
    .atHour(18)
    .inTimezone("Asia/Kolkata")
    .create();

  console.log(
    "Created daily triggers (Asia/Kolkata): " +
    "1) sendPreMarketBrief at 7:00 AM IST (Mon-Fri Pre-Market, Sat Weekly Review, Sun Psychology Brief), " +
    "2) sendPostMarketBrief at 6:00 PM IST (Mon-Fri Post-Market; skips weekends)."
  );
}

// ⚠️ Deletes all existing triggers for sendPreMarketBrief, sendPostMarketBrief, sendSaturdayWeeklyReview, and sendSundayPsychologyBrief - verify you want to stop all scheduled brief emails.
function deleteAllBriefTriggers() {
  const handlers = new Set([
    "sendPreMarketBrief",
    "sendPostMarketBrief",
    "sendSaturdayWeeklyReview",
    "sendSundayPsychologyBrief"
  ]);
  let deletedCount = 0;

  ScriptApp.getProjectTriggers().forEach(trigger => {
    if (handlers.has(trigger.getHandlerFunction())) {
      ScriptApp.deleteTrigger(trigger);
      deletedCount++;
    }
  });

  console.log(`Deleted ${deletedCount} existing brief trigger(s).`);
}

// =========================================================================
// DIAGNOSTICS
// =========================================================================

/**
 * Runs a full diagnostic check on IST date/time, routing logic, user email/quota,
 * active triggers, function availability, and test email delivery.
 */
function runFullDiagnostic() {
  const now = new Date();
  const tz = "Asia/Kolkata";
  const dateStr = Utilities.formatDate(now, tz, "dd MMM yyyy");
  const dayNum = Number(Utilities.formatDate(now, tz, "u"));
  const dayName = Utilities.formatDate(now, tz, "EEEE");
  const timeStr = Utilities.formatDate(now, tz, "hh:mm:ss a z");

  Logger.log("=== 1. DATE & TIME (IST) ===");
  Logger.log("Date: " + dateStr + " | Day of Week: " + dayNum + " (" + dayName + ") | Time: " + timeStr);

  const weekend = isWeekend();
  let preTarget = 'sendBrief("pre")';
  if (dayNum === 6) preTarget = "sendSaturdayWeeklyReview()";
  else if (dayNum === 7) preTarget = "sendSundayPsychologyBrief()";
  const postTarget = weekend ? "NONE (skips weekends via isWeekend())" : 'sendBrief("post")';

  Logger.log("=== 2. WEEKEND & ROUTING CHECK ===");
  Logger.log("isWeekend(): " + weekend);
  Logger.log("sendPreMarketBrief() would execute: " + preTarget);
  Logger.log("sendPostMarketBrief() would execute: " + postTarget);

  const email = Session.getActiveUser().getEmail();
  const quota = MailApp.getRemainingDailyQuota();

  Logger.log("=== 3. USER & EMAIL QUOTA ===");
  Logger.log("Active User Email: " + (email || "(empty - check authorization/context)"));
  Logger.log("Remaining Daily Email Quota: " + quota);

  const triggers = ScriptApp.getProjectTriggers();
  Logger.log("=== 4. ACTIVE PROJECT TRIGGERS (" + triggers.length + ") ===");
  if (triggers.length === 0) {
    Logger.log("No active triggers found.");
  } else {
    triggers.forEach(function (t, i) {
      Logger.log(
        (i + 1) + ". Handler: " + t.getHandlerFunction() +
        " | EventType: " + t.getEventType() +
        " | Source: " + t.getTriggerSource()
      );
    });
  }

  Logger.log("=== 5. FUNCTION AVAILABILITY CHECK ===");
  Logger.log("sendBrief exists (callable): " + (typeof sendBrief === "function"));
  Logger.log("sendSaturdayWeeklyReview exists (callable): " + (typeof sendSaturdayWeeklyReview === "function"));
  Logger.log("sendSundayPsychologyBrief exists (callable): " + (typeof sendSundayPsychologyBrief === "function"));

  Logger.log("=== 6. TEST EMAIL SEND ===");
  if (!email) {
    Logger.log("SKIPPED: Cannot send test email because Session.getActiveUser().getEmail() returned empty.");
  } else {
    try {
      MailApp.sendEmail({
        to: email,
        subject: "[TEST] Indian Market Brief Diagnostic",
        body: "Diagnostic test email from Indian Market Brief.\n\n" +
              "Date (IST): " + dateStr + " (" + dayName + ", day=" + dayNum + ")\n" +
              "Time (IST): " + timeStr + "\n" +
              "isWeekend(): " + weekend + "\n" +
              "Pre-market target: " + preTarget + "\n" +
              "Post-market target: " + postTarget + "\n" +
              "Active triggers: " + triggers.length + "\n" +
              "Remaining daily quota before send: " + quota
      });
      Logger.log("SUCCESS: Diagnostic email sent to " + email);
    } catch (e) {
      Logger.log("ERROR sending diagnostic email: " + e);
    }
  }
}
