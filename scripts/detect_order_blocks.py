"""
Detect Order Blocks (Bullish & Bearish OBs) from Stored Candles
================================================================
Input: Stored Candles (Parquet / Database / CSV)
Engine: SMC Engine (smartmoneyconcepts.smc.swing_highs_lows + smartmoneyconcepts.smc.ob)
Output: Order Block levels, ranges, volume strength, and mitigation status ONLY.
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
    np.random.seed(202)
    dates = pd.date_range("2026-07-29 00:00", periods=100, freq="15min")
    price = 2380.0
    records = []

    for dt in dates:
        move = np.random.normal(0, 2.2)
        open_p = price
        close_p = open_p + move
        high_p = max(open_p, close_p) + abs(np.random.normal(0.6, 0.4))
        low_p = min(open_p, close_p) - abs(np.random.normal(0.6, 0.4))
        volume_val = np.random.randint(100, 1000)
        price = close_p

        records.append({
            "date": dt,
            "open": round(open_p, 2),
            "high": round(high_p, 2),
            "low": round(low_p, 2),
            "close": round(close_p, 2),
            "volume": volume_val,
        })

    df = pd.DataFrame(records)
    print(f"[OK] Generated {len(df)} sample stored candles.")
    return df


def detect_order_blocks(df: pd.DataFrame, swing_length: int = 5):
    """SMC Engine: Detect Bullish & Bearish Order Blocks."""
    print("\n-------------------------------------------------------")
    print(f"  SMC Engine: Order Block (OB) Detection")
    print("-------------------------------------------------------\n")

    if HAS_SMC:
        # First compute swing highs and lows
        swings = smc.swing_highs_lows(df, swing_length=swing_length)
        # Compute Order Blocks
        res = smc.ob(df, swings, close_mitigation=False)
        df["OB"] = res["OB"]
        df["Top"] = res["Top"]
        df["Bottom"] = res["Bottom"]
        df["OBVolume"] = res.get("OBVolume", 0)
        df["Percentage"] = res.get("Percentage", 0)
        df["MitigatedIndex"] = res.get("MitigatedIndex", 0)
    else:
        # Fallback empty structure
        df["OB"] = 0
        df["Top"] = np.nan
        df["Bottom"] = np.nan
        df["OBVolume"] = 0
        df["Percentage"] = 0
        df["MitigatedIndex"] = 0

    # Filter detected Order Blocks ONLY
    obs = df[df["OB"].notna() & (df["OB"] != 0)].copy()

    if obs.empty:
        print("No Order Blocks detected in the selected candle dataset.")
        return

    print(f"{'INDEX':<8} | {'OB TYPE':<12} | {'PRICE RANGE (BOTTOM - TOP)':<28} | {'VOLUME':<10} | {'STATUS'}")
    print("-" * 75)

    bull_count = 0
    bear_count = 0

    for idx, row in obs.iterrows():
        ob_type = "BULLISH OB" if row["OB"] == 1 else "BEARISH OB"
        if row["OB"] == 1:
            bull_count += 1
        else:
            bear_count += 1

        range_str = f"${row['Bottom']:.2f} - ${row['Top']:.2f}"
        vol_str = f"{int(row['OBVolume'])}" if not np.isnan(row["OBVolume"]) else "N/A"
        mit_idx = int(row["MitigatedIndex"]) if not np.isnan(row["MitigatedIndex"]) and row["MitigatedIndex"] > 0 else 0
        status_str = f"MITIGATED at Index #{mit_idx}" if mit_idx > 0 else "FRESH / ACTIVE"

        print(f"{idx:<8} | {ob_type:<12} | {range_str:<28} | {vol_str:<10} | {status_str}")

    print("\nSummary:")
    print(f"Total Bullish Order Blocks: {bull_count}")
    print(f"Total Bearish Order Blocks: {bear_count}")
    print("-------------------------------------------------------\n")


def main():
    df = load_stored_candles()
    detect_order_blocks(df, swing_length=5)


if __name__ == "__main__":
    main()
