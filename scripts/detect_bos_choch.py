"""
Detect BOS (Break of Structure) and CHOCH (Change of Character) from Stored Candles
====================================================================================
Input: Stored Candles (Parquet / Database / CSV)
Engine: SMC Engine (smartmoneyconcepts.smc.swing_highs_lows + smartmoneyconcepts.smc.bos_choch)
Output: Valid confirmed BOS & CHOCH structural events ONLY.
"""

import sys
import pandas as pd
import numpy as np
from pathlib import Path

# Add project root to sys.path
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
            cols = {c: c.lower() for c in df.columns}
            df = df.rename(columns=cols)
            if all(col in df.columns for col in ["open", "high", "low", "close"]):
                print(f"[OK] Loaded {len(df)} stored candles from {parquet_path.name}")
                return df.head(300)
        except Exception as e:
            print(f"[INFO] Parquet load notice: {e}")

    # Fallback stored candles generator
    np.random.seed(101)
    dates = pd.date_range("2026-07-29 00:00", periods=100, freq="15min")
    price = 2380.0
    records = []

    for dt in dates:
        move = np.random.normal(0, 2.5)
        open_p = price
        close_p = open_p + move
        high_p = max(open_p, close_p) + abs(np.random.normal(0.8, 0.4))
        low_p = min(open_p, close_p) - abs(np.random.normal(0.8, 0.4))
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


def detect_bos_choch(df: pd.DataFrame, swing_length: int = 5):
    """SMC Engine: Detect Break of Structure (BOS) and Change of Character (CHOCH)."""
    print("\n-------------------------------------------------------")
    print(f"  SMC Engine: Confirmed BOS & CHOCH Structural Events")
    print("-------------------------------------------------------\n")

    if HAS_SMC:
        # First compute swing highs and lows
        swings = smc.swing_highs_lows(df, swing_length=swing_length)
        # Compute BOS and CHOCH
        res = smc.bos_choch(df, swings, close_break=True)
        df["BOS"] = res["BOS"]
        df["CHOCH"] = res["CHOCH"]
        df["Level"] = res["Level"]
        df["BrokenIndex"] = res["BrokenIndex"]

    # Filter strictly for valid confirmed structural levels (Level not null & > 0)
    confirmed_bos = df[(df["BOS"] != 0) & (df["Level"].notna()) & (df["Level"] > 0)].copy()
    confirmed_choch = df[(df["CHOCH"] != 0) & (df["Level"].notna()) & (df["Level"] > 0)].copy()

    print(f"{'INDEX':<8} | {'EVENT TYPE':<12} | {'DIRECTION':<10} | {'BROKEN LEVEL':<14} | {'BROKEN AT CANDLE'}")
    print("-" * 68)

    for idx, row in confirmed_bos.iterrows():
        direction = "BULLISH" if row["BOS"] == 1 else "BEARISH"
        broken_idx = int(row["BrokenIndex"]) if not np.isnan(row["BrokenIndex"]) else "N/A"
        print(f"{idx:<8} | {'BOS':<12} | {direction:<10} | ${row['Level']:<13.2f} | Index #{broken_idx}")

    for idx, row in confirmed_choch.iterrows():
        direction = "BULLISH" if row["CHOCH"] == 1 else "BEARISH"
        broken_idx = int(row["BrokenIndex"]) if not np.isnan(row["BrokenIndex"]) else "N/A"
        print(f"{idx:<8} | {'CHOCH':<12} | {direction:<10} | ${row['Level']:<13.2f} | Index #{broken_idx}")

    print("\nSummary:")
    print(f"Confirmed BOS Events:   {len(confirmed_bos)}")
    print(f"Confirmed CHOCH Events: {len(confirmed_choch)}")
    print("-------------------------------------------------------\n")


def main():
    df = load_stored_candles()
    detect_bos_choch(df, swing_length=5)


if __name__ == "__main__":
    main()
