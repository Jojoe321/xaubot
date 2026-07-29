"use client";

import React, { useEffect, useRef, memo } from "react";

interface TradingViewSingleQuoteProps {
  symbol?: string;
  theme?: "dark" | "light";
}

function TradingViewSingleQuoteComponent({
  symbol = "OANDA:XAUUSD",
  theme = "dark",
}: TradingViewSingleQuoteProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    containerRef.current.innerHTML = "";

    const widgetContainer = document.createElement("div");
    widgetContainer.className = "tradingview-widget-container__widget";

    const script = document.createElement("script");
    script.src = "https://s3.tradingview.com/external-embedding/embed-widget-single-quote.js";
    script.type = "text/javascript";
    script.async = true;
    script.innerHTML = JSON.stringify({
      symbol: symbol,
      width: "100%",
      isTransparent: true,
      colorTheme: theme,
      locale: "en",
    });

    containerRef.current.appendChild(widgetContainer);
    containerRef.current.appendChild(script);

    return () => {
      if (containerRef.current) {
        containerRef.current.innerHTML = "";
      }
    };
  }, [symbol, theme]);

  return (
    <div ref={containerRef} className="tradingview-widget-container min-w-[200px]" />
  );
}

export const TradingViewSingleQuote = memo(TradingViewSingleQuoteComponent);
