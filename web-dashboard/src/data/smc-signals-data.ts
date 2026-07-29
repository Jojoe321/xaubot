export interface SMCOrderBlock {
  id: string;
  type: "BULLISH_OB" | "BEARISH_OB";
  timeframe: "H4" | "H1" | "M15" | "M5";
  high: number;
  low: number;
  mid: number;
  status: "FRESH" | "TESTED" | "MITIGATED";
  touchCount: number;
  strength: "HIGH" | "MEDIUM" | "EXTREME";
  creationTime: string;
}

export interface SMCFairValueGap {
  id: string;
  type: "BULLISH_FVG" | "BEARISH_FVG";
  timeframe: "H4" | "H1" | "M15" | "M5";
  top: number;
  bottom: number;
  gapPips: number;
  filledPercent: number;
  status: "OPEN" | "PARTIAL_FILL" | "FILLED";
}

export interface SMCLiquidityPool {
  id: string;
  type: "BUY_SIDE" | "SELL_SIDE";
  label: "EQH" | "EQL" | "SWING_HIGH" | "SWING_LOW" | "ASIAN_HIGH" | "ASIAN_LOW";
  price: number;
  swept: boolean;
  sweptTime?: string;
  volumeCluster: "HIGH" | "MEDIUM" | "EXTREME";
}

export interface SMCStructureMarker {
  id: string;
  type: "BOS" | "CHOCH";
  direction: "BULLISH" | "BEARISH";
  timeframe: "H4" | "H1" | "M15";
  price: number;
  time: string;
}

export interface SMCSignal {
  id: string;
  symbol: "XAUUSD";
  type: "BUY_LIMIT" | "SELL_LIMIT" | "MARKET_BUY" | "MARKET_SELL";
  timeframe: "M15" | "H1";
  entryZone: { min: number; max: number; target: number };
  stopLoss: number;
  takeProfit1: number;
  takeProfit2: number;
  takeProfit3: number;
  riskReward: number; // e.g., 3.8 for 1:3.8
  confidence: number; // percentage 0-100
  status: "ACTIVE" | "PENDING" | "TP1_HIT" | "TP2_HIT" | "TP3_HIT" | "SL_HIT" | "CANCELED";
  orderBlockRef?: string;
  confluences: {
    h4TrendAligned: boolean;
    orderBlockTap: boolean;
    fvgFilled: boolean;
    liquiditySwept: boolean;
    chochConfirmed: boolean;
  };
  reasoning: string;
  createdAt: string;
  closedAt?: string;
  pipsResult?: number;
}

export interface SMCNotification {
  id: string;
  timestamp: string;
  type: "SIGNAL_ISSUED" | "TP_HIT" | "SL_HIT" | "LIQUIDITY_SWEPT" | "BOS_CHOCH";
  priority: "HIGH" | "MEDIUM" | "INFO";
  title: string;
  message: string;
  read: boolean;
  signalId?: string;
}

export const INITIAL_XAUUSD_PRICE = 4034.50;

export const MOCK_ORDER_BLOCKS: SMCOrderBlock[] = [
  {
    id: "ob_h4_bull_01",
    type: "BULLISH_OB",
    timeframe: "H4",
    high: 4018.40,
    low: 4012.10,
    mid: 4015.25,
    status: "FRESH",
    touchCount: 0,
    strength: "EXTREME",
    creationTime: "2026-07-29 02:00",
  },
  {
    id: "ob_h1_bull_02",
    type: "BULLISH_OB",
    timeframe: "H1",
    high: 4026.80,
    low: 4022.50,
    mid: 4024.65,
    status: "TESTED",
    touchCount: 1,
    strength: "HIGH",
    creationTime: "2026-07-29 07:00",
  },
  {
    id: "ob_m15_bear_01",
    type: "BEARISH_OB",
    timeframe: "M15",
    high: 4054.50,
    low: 4048.20,
    mid: 4051.35,
    status: "FRESH",
    touchCount: 0,
    strength: "HIGH",
    creationTime: "2026-07-28 16:30",
  },
  {
    id: "ob_h4_bear_02",
    type: "BEARISH_OB",
    timeframe: "H4",
    high: 4080.00,
    low: 4070.50,
    mid: 4075.25,
    status: "FRESH",
    touchCount: 0,
    strength: "EXTREME",
    creationTime: "2026-07-27 12:00",
  },
];

export const MOCK_FVGS: SMCFairValueGap[] = [
  {
    id: "fvg_m15_01",
    type: "BULLISH_FVG",
    timeframe: "M15",
    top: 4032.20,
    bottom: 4028.50,
    gapPips: 37,
    filledPercent: 20,
    status: "PARTIAL_FILL",
  },
  {
    id: "fvg_h1_01",
    type: "BULLISH_FVG",
    timeframe: "H1",
    top: 4016.00,
    bottom: 4008.50,
    gapPips: 75,
    filledPercent: 0,
    status: "OPEN",
  },
  {
    id: "fvg_m15_02",
    type: "BEARISH_FVG",
    timeframe: "M15",
    top: 4046.80,
    bottom: 4042.10,
    gapPips: 47,
    filledPercent: 0,
    status: "OPEN",
  },
];

export const MOCK_LIQUIDITY_POOLS: SMCLiquidityPool[] = [
  {
    id: "liq_01",
    type: "BUY_SIDE",
    label: "EQH",
    price: 4055.20,
    swept: false,
    volumeCluster: "EXTREME",
  },
  {
    id: "liq_02",
    type: "SELL_SIDE",
    label: "ASIAN_LOW",
    price: 4025.80,
    swept: true,
    sweptTime: "08:15 WIB",
    volumeCluster: "HIGH",
  },
  {
    id: "liq_03",
    type: "BUY_SIDE",
    label: "ASIAN_HIGH",
    price: 4045.50,
    swept: false,
    volumeCluster: "MEDIUM",
  },
  {
    id: "liq_04",
    type: "SELL_SIDE",
    label: "EQL",
    price: 4005.00,
    swept: true,
    sweptTime: "14:02 WIB",
    volumeCluster: "HIGH",
  },
];

export const MOCK_STRUCTURE_MARKERS: SMCStructureMarker[] = [
  {
    id: "str_01",
    type: "CHOCH",
    direction: "BULLISH",
    timeframe: "M15",
    price: 4031.20,
    time: "08:20",
  },
  {
    id: "str_02",
    type: "BOS",
    direction: "BULLISH",
    timeframe: "H1",
    price: 4028.00,
    time: "05:00",
  },
  {
    id: "str_03",
    type: "BOS",
    direction: "BEARISH",
    timeframe: "H4",
    price: 4005.00,
    time: "2026-07-25",
  },
];

export const MOCK_ACTIVE_SIGNALS: SMCSignal[] = [
  {
    id: "sig_xau_098",
    symbol: "XAUUSD",
    type: "BUY_LIMIT",
    timeframe: "M15",
    entryZone: { min: 4026.00, max: 4028.50, target: 4027.20 },
    stopLoss: 4020.80, // 64 pips risk
    takeProfit1: 4038.00, // +108 pips (1:1.7 RR)
    takeProfit2: 4050.00, // +228 pips (1:3.5 RR)
    takeProfit3: 4061.00, // +338 pips (1:5.2 RR)
    riskReward: 3.5,
    confidence: 94,
    status: "ACTIVE",
    orderBlockRef: "ob_h1_bull_02 (4026.80 - 4022.50)",
    confluences: {
      h4TrendAligned: true,
      orderBlockTap: true,
      fvgFilled: true,
      liquiditySwept: true,
      chochConfirmed: true,
    },
    reasoning: "Asian Low Liquidity Swept at 4025.80 into H1 Bullish OB with M15 Bullish CHoCH confirmation.",
    createdAt: "2026-07-29 08:30:15",
  },
  {
    id: "sig_xau_097",
    symbol: "XAUUSD",
    type: "SELL_LIMIT",
    timeframe: "H1",
    entryZone: { min: 4048.50, max: 4052.00, target: 4050.00 },
    stopLoss: 4057.50, // 75 pips risk
    takeProfit1: 4038.00, // +120 pips
    takeProfit2: 4028.00, // +220 pips (1:2.9 RR)
    takeProfit3: 4016.00, // +340 pips
    riskReward: 2.9,
    confidence: 88,
    status: "PENDING",
    orderBlockRef: "ob_m15_bear_01 (4054.50 - 4048.20)",
    confluences: {
      h4TrendAligned: false,
      orderBlockTap: true,
      fvgFilled: true,
      liquiditySwept: true,
      chochConfirmed: false,
    },
    reasoning: "Equal Highs (EQH) Liquidity Pool at 4055.20 target zone. Premium zone supply tap.",
    createdAt: "2026-07-29 07:15:00",
  },
];

export const MOCK_SIGNAL_HISTORY: SMCSignal[] = [
  {
    id: "sig_xau_096",
    symbol: "XAUUSD",
    type: "BUY_LIMIT",
    timeframe: "M15",
    entryZone: { min: 4018.00, max: 4020.50, target: 4019.20 },
    stopLoss: 4013.00,
    takeProfit1: 4028.00,
    takeProfit2: 4038.00,
    takeProfit3: 4048.00,
    riskReward: 3.0,
    confidence: 91,
    status: "TP2_HIT",
    orderBlockRef: "ob_h4_bull_01",
    confluences: {
      h4TrendAligned: true,
      orderBlockTap: true,
      fvgFilled: true,
      liquiditySwept: true,
      chochConfirmed: true,
    },
    reasoning: "H4 Bullish OB bounce with clean London open momentum.",
    createdAt: "2026-07-28 14:10:00",
    closedAt: "2026-07-28 18:45:00",
    pipsResult: 188,
  },
  {
    id: "sig_xau_095",
    symbol: "XAUUSD",
    type: "SELL_LIMIT",
    timeframe: "M15",
    entryZone: { min: 4045.00, max: 4047.00, target: 4046.00 },
    stopLoss: 4051.00,
    takeProfit1: 4036.00,
    takeProfit2: 4026.00,
    takeProfit3: 4015.00,
    riskReward: 4.0,
    confidence: 86,
    status: "TP3_HIT",
    orderBlockRef: "ob_m15_bear_01",
    confluences: {
      h4TrendAligned: true,
      orderBlockTap: true,
      fvgFilled: true,
      liquiditySwept: true,
      chochConfirmed: true,
    },
    reasoning: "NY Session Liquidity Sweep of Previous Day High.",
    createdAt: "2026-07-27 15:30:00",
    closedAt: "2026-07-27 21:00:00",
    pipsResult: 310,
  },
  {
    id: "sig_xau_094",
    symbol: "XAUUSD",
    type: "BUY_LIMIT",
    timeframe: "H1",
    entryZone: { min: 4005.00, max: 4008.00, target: 4006.50 },
    stopLoss: 4000.00,
    takeProfit1: 4018.00,
    takeProfit2: 4028.00,
    takeProfit3: 4040.00,
    riskReward: 3.3,
    confidence: 82,
    status: "SL_HIT",
    orderBlockRef: "ob_h1_bull_old",
    confluences: {
      h4TrendAligned: false,
      orderBlockTap: true,
      fvgFilled: false,
      liquiditySwept: true,
      chochConfirmed: false,
    },
    reasoning: "Attempted counter-trend bounce during high volatility CPI release.",
    createdAt: "2026-07-26 13:00:00",
    closedAt: "2026-07-26 13:45:00",
    pipsResult: -65,
  },
  {
    id: "sig_xau_093",
    symbol: "XAUUSD",
    type: "BUY_LIMIT",
    timeframe: "M15",
    entryZone: { min: 3992.00, max: 3995.00, target: 3993.50 },
    stopLoss: 3988.00,
    takeProfit1: 4004.00,
    takeProfit2: 4015.00,
    takeProfit3: 4030.00,
    riskReward: 3.9,
    confidence: 95,
    status: "TP3_HIT",
    orderBlockRef: "ob_daily_demand",
    confluences: {
      h4TrendAligned: true,
      orderBlockTap: true,
      fvgFilled: true,
      liquiditySwept: true,
      chochConfirmed: true,
    },
    reasoning: "Daily Demand Zone tap + London Session open sweep.",
    createdAt: "2026-07-25 09:00:00",
    closedAt: "2026-07-25 17:30:00",
    pipsResult: 365,
  },
  {
    id: "sig_xau_092",
    symbol: "XAUUSD",
    type: "SELL_LIMIT",
    timeframe: "M15",
    entryZone: { min: 4038.00, max: 4040.00, target: 4039.00 },
    stopLoss: 4044.00,
    takeProfit1: 4029.00,
    takeProfit2: 4020.00,
    takeProfit3: 4010.00,
    riskReward: 3.8,
    confidence: 90,
    status: "TP1_HIT",
    orderBlockRef: "ob_m15_supply",
    confluences: {
      h4TrendAligned: true,
      orderBlockTap: true,
      fvgFilled: true,
      liquiditySwept: false,
      chochConfirmed: true,
    },
    reasoning: "Asian Session high rejection into M15 bearish FVG fill.",
    createdAt: "2026-07-24 04:30:00",
    closedAt: "2026-07-24 08:15:00",
    pipsResult: 100,
  },
];

export const MOCK_NOTIFICATIONS: SMCNotification[] = [
  {
    id: "notif_01",
    timestamp: "10:24:12",
    type: "SIGNAL_ISSUED",
    priority: "HIGH",
    title: "New Signal: XAUUSD BUY LIMIT",
    message: "Entry Zone: 4026.00 - 4028.50 | SL: 4020.80 | TP1: 4038.00 | Confidence: 94%",
    read: false,
    signalId: "sig_xau_098",
  },
  {
    id: "notif_02",
    timestamp: "08:15:40",
    type: "LIQUIDITY_SWEPT",
    priority: "HIGH",
    title: "Asian Low Liquidity Swept!",
    message: "XAUUSD swept Asian Low at 4025.80 into H1 Bullish Order Block.",
    read: false,
  },
  {
    id: "notif_03",
    timestamp: "08:20:05",
    type: "BOS_CHOCH",
    priority: "MEDIUM",
    title: "Bullish CHoCH Confirmed (M15)",
    message: "Market structure shift upward confirmed above 4031.20 level.",
    read: true,
  },
  {
    id: "notif_04",
    timestamp: "2026-07-28 18:45:10",
    type: "TP_HIT",
    priority: "INFO",
    title: "TP2 Reached (+188 Pips)",
    message: "Signal #sig_xau_096 hit Take Profit 2 at 4038.00.",
    read: true,
    signalId: "sig_xau_096",
  },
];
