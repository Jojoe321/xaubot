"""
Detect Swing High and Swing Low from Stored Candles
====================================================
Input: Stored Candles (Parquet / Database / CSV)
Engine: SMC Engine (smartmoneyconcepts.smc.swing_highs_lows)
Output: Swing High & Swing Low points ONLY.
"""

import sys
import pandas as pd
import numpy as np
from pathlib import Path

# Add project root to sys.path to access smartmoneyconcepts
PROJECT_ROOT = Path(__file__).parent.parent.parent
sys.path.insert(0, str(PROJECT_ROOT))

try:
    from smartmoneyconcepts import smc
    HAS_SMC = True
except ImportError:
    HAS_SMC = False


def load_stored_candles() -> pd.DataFrame:
    """Load stored candles from training_data.parquet or generate sample OHLC candles."""
    parquet_path = PROJECT_ROOT / "xaubot-ai" / "data" / "training_data.parquet"
    
    if parquet_path.exists():
        try:
            df = pd.read_parquet(parquet_path)
            # Ensure standard OHLC columns exist
            cols = {c: c.lower() for c in df.columns}
            df = df.rename(columns=cols)
            if all(col in df.columns for col in ["open", "high", "low", "close"]):
                print(f"[OK] Loaded {len(df)} stored candles from {parquet_path.name}")
                return df.head(100) # Use 100 candles for clean output
        except Exception as e:
            print(f"[INFO] Parquet load notice: {e}")

    # Fallback / Sample stored candles generator
    np.random.seed(42)
    dates = pd.date_range("2026-07-29 00:00", periods=50, freq="15min")
    price = 2380.0
    records = []

    for dt in dates:
        move = np.random.normal(0, 1.8)
        open_p = price
        close_p = open_p + move
        high_p = max(open_p, close_p) + abs(np.random.normal(0.5, 0.5))
        low_p = min(open_p, close_p) - abs(np.random.normal(0.5, 0.5))
        price = close_p

        records.append({
            "date": dt,
            "open": round(open_p, 2),
            "high": round(high_p, 2),
            "low": round(low_p, 2),
            "close": round(close_p, 2),
        })

    df = pd.DataFrame(records)
    print(f"[OK] Generated {len(df)} sample stored candles.")
    return df


def detect_swing_highs_lows(df: pd.DataFrame, swing_length: int = 5):
    """SMC Engine: Detect Swing Highs and Swing Lows."""
    print("\n-------------------------------------------------------")
    print(f"  SMC Engine: Swing High & Swing Low Detection (Length={swing_length})")
    print("-------------------------------------------------------\n")

    if HAS_SMC:
        # Use smartmoneyconcepts package
        res = smc.swing_highs_lows(df, swing_length=swing_length)
        df["HighLow"] = res["HighLow"]
        df["Level"] = res["Level"]
    else:
        # Vectorized SMC Swing High/Low calculation fallback
        highs = df["high"].values
        lows = df["low"].values
        n = len(df)

        swing_hl = np.full(n, np.nan)
        levels = np.full(n, np.nan)

        for i in range(swing_length, n - swing_length):
            left_highs = highs[i - swing_length : i]
            right_highs = highs[i + 1 : i + swing_length + 1]
            if highs[i] > left_highs.max() and highs[i] > right_highs.max():
                swing_hl[i] = 1
                levels[i] = highs[i]

            left_lows = lows[i - swing_length : i]
            right_lows = lows[i + 1 : i + swing_length + 1]
            if lows[i] < left_lows.min() and lows[i] < right_lows.min():
                swing_hl[i] = -1
                levels[i] = lows[i]

        df["HighLow"] = swing_hl
        df["Level"] = levels

    # Filter detected points ONLY
    swings = df.dropna(subset=["HighLow"]).copy()

    swings["Type"] = swings["HighLow"].map({1: "SWING HIGH", -1: "SWING LOW"})
    
    print(f"{'INDEX':<8} | {'TIME / DATE':<20} | {'SWING TYPE':<12} | {'PRICE LEVEL':<12}")
    print("-" * 62)

    for idx, row in swings.iterrows():
        time_label = str(row.get("date", idx))
        print(f"{idx:<8} | {time_label:<20} | {row['Type']:<12} | ${row['Level']:<11.2f}")

    print("\nSummary:")
    high_count = (swings["HighLow"] == 1).sum()
    low_count = (swings["HighLow"] == -1).sum()
    print(f"Total Swing Highs detected: {high_count}")
    print(f"Total Swing Lows detected:  {low_count}")
    print("-------------------------------------------------------\n")


def main():
    df = load_stored_candles()
    detect_swing_highs_lows(df, swing_length=5)


if __name__ == "__main__":
    main()
