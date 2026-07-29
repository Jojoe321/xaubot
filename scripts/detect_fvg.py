"""
Detect Fair Value Gaps (FVG) from Stored Candles
=================================================
Input: Stored Candles (Parquet / Database / CSV)
Engine: SMC Engine (smartmoneyconcepts.smc.fvg)
Output: Bullish & Bearish Fair Value Gaps (Top, Bottom, Mitigation Index) ONLY.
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
    np.random.seed(303)
    dates = pd.date_range("2026-07-29 00:00", periods=100, freq="15min")
    price = 2380.0
    records = []

    for dt in dates:
        move = np.random.normal(0, 3.0)
        open_p = price
        close_p = open_p + move
        high_p = max(open_p, close_p) + abs(np.random.normal(1.0, 0.5))
        low_p = min(open_p, close_p) - abs(np.random.normal(1.0, 0.5))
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


def detect_fvg(df: pd.DataFrame):
    """SMC Engine: Detect Fair Value Gaps (FVG)."""
    print("\n-------------------------------------------------------")
    print(f"  SMC Engine: Fair Value Gap (FVG) Detection")
    print("-------------------------------------------------------\n")

    if HAS_SMC:
        res = smc.fvg(df, join_consecutive=False)
        df["FVG"] = res["FVG"]
        df["Top"] = res["Top"]
        df["Bottom"] = res["Bottom"]
        df["MitigatedIndex"] = res["MitigatedIndex"]
    else:
        df["FVG"] = np.nan
        df["Top"] = np.nan
        df["Bottom"] = np.nan
        df["MitigatedIndex"] = np.nan

    # Filter detected FVGs ONLY
    fvgs = df[df["FVG"].notna() & (df["FVG"] != 0)].copy()

    if fvgs.empty:
        print("No Fair Value Gaps detected in the selected candle dataset.")
        return

    print(f"{'INDEX':<8} | {'FVG TYPE':<12} | {'GAP RANGE (BOTTOM - TOP)':<28} | {'GAP PIPS':<10} | {'STATUS'}")
    print("-" * 75)

    bull_count = 0
    bear_count = 0

    for idx, row in fvgs.iterrows():
        fvg_type = "BULLISH FVG" if row["FVG"] == 1 else "BEARISH FVG"
        if row["FVG"] == 1:
            bull_count += 1
        else:
            bear_count += 1

        bottom_val = min(row['Bottom'], row['Top'])
        top_val = max(row['Bottom'], row['Top'])
        gap_pips = round(abs(top_val - bottom_val) * 10.0, 1)

        range_str = f"${bottom_val:.2f} - ${top_val:.2f}"
        mit_idx = int(row["MitigatedIndex"]) if not np.isnan(row["MitigatedIndex"]) and row["MitigatedIndex"] > 0 else 0
        status_str = f"FILLED at Index #{mit_idx}" if mit_idx > 0 else "OPEN / ACTIVE"

        print(f"{idx:<8} | {fvg_type:<12} | {range_str:<28} | {gap_pips:<10} | {status_str}")

    print("\nSummary:")
    print(f"Total Bullish FVGs: {bull_count}")
    print(f"Total Bearish FVGs: {bear_count}")
    print("-------------------------------------------------------\n")


def main():
    df = load_stored_candles()
    detect_fvg(df)


if __name__ == "__main__":
    main()
