"use client";

import { useState, useEffect, useCallback } from "react";
import { 
  MOCK_ORDER_BLOCKS, 
  MOCK_FVGS, 
  MOCK_LIQUIDITY_POOLS, 
  SMCOrderBlock, 
  SMCFairValueGap, 
  SMCLiquidityPool 
} from "@/data/smc-signals-data";

export function useSMCAutomation(currentPrice: number) {
  const [orderBlocks, setOrderBlocks] = useState<SMCOrderBlock[]>(MOCK_ORDER_BLOCKS);
  const [fvgs, setFvgs] = useState<SMCFairValueGap[]>(MOCK_FVGS);
  const [liquidityPools, setLiquidityPools] = useState<SMCLiquidityPool[]>(MOCK_LIQUIDITY_POOLS);
  const [recentEvents, setRecentEvents] = useState<string[]>([]);

  const evaluateAutomatedLevels = useCallback((price: number) => {
    const timeStr = new Date().toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }) + " WIB";

    // 1. Automated Liquidity Pool Sweep Detector
    setLiquidityPools((prevPools) =>
      prevPools.map((pool) => {
        if (pool.swept) return pool;

        let isSwept = false;
        if (pool.type === "SELL_SIDE" && price <= pool.price) {
          isSwept = true;
        } else if (pool.type === "BUY_SIDE" && price >= pool.price) {
          isSwept = true;
        }

        if (isSwept) {
          setRecentEvents((prev) => [
            `⚡ Automated Sweep: ${pool.label} (${pool.type}) reached at $${price.toFixed(2)} [${timeStr}]`,
            ...prev.slice(0, 4),
          ]);
          return {
            ...pool,
            swept: true,
            sweptTime: timeStr,
          };
        }
        return pool;
      })
    );

    // 2. Automated Order Block Mitigation & Touch Tracker
    setOrderBlocks((prevOBs) =>
      prevOBs.map((ob) => {
        if (ob.status === "MITIGATED") return ob;

        const isInsideRange = price >= ob.low && price <= ob.high;
        if (isInsideRange) {
          const newStatus = ob.type === "BULLISH_OB" && price < ob.mid
            ? "MITIGATED"
            : ob.type === "BEARISH_OB" && price > ob.mid
            ? "MITIGATED"
            : "TESTED";

          return {
            ...ob,
            status: newStatus,
            touchCount: ob.touchCount + 1,
          };
        }
        return ob;
      })
    );

    // 3. Automated Fair Value Gap (FVG) Dynamic Fill Engine
    setFvgs((prevFVGs) =>
      prevFVGs.map((fvg) => {
        if (fvg.status === "FILLED") return fvg;

        const totalGap = fvg.top - fvg.bottom;
        if (totalGap <= 0) return fvg;

        let fillPct = 0;
        if (fvg.type === "BULLISH_FVG") {
          if (price <= fvg.bottom) fillPct = 100;
          else if (price < fvg.top) {
            fillPct = Math.round(((fvg.top - price) / totalGap) * 100);
          }
        } else {
          if (price >= fvg.top) fillPct = 100;
          else if (price > fvg.bottom) {
            fillPct = Math.round(((price - fvg.bottom) / totalGap) * 100);
          }
        }

        const newFill = Math.max(fvg.filledPercent, fillPct);
        const newStatus = newFill >= 100 ? "FILLED" : newFill > 0 ? "PARTIAL_FILL" : fvg.status;

        return {
          ...fvg,
          filledPercent: newFill,
          status: newStatus,
        };
      })
    );
  }, []);

  useEffect(() => {
    if (currentPrice > 0) {
      evaluateAutomatedLevels(currentPrice);
    }
  }, [currentPrice, evaluateAutomatedLevels]);

  return {
    orderBlocks,
    fvgs,
    liquidityPools,
    recentEvents,
  };
}
