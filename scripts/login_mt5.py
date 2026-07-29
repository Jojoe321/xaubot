"""
MetaTrader 5 Login & Connection Test Script
===========================================
Initializes MT5 terminal connection and logs into account.
"""

import os
import sys
import argparse
from pathlib import Path
from dotenv import load_dotenv

PROJECT_ROOT = Path(__file__).parent.parent
sys.path.insert(0, str(PROJECT_ROOT))
load_dotenv(PROJECT_ROOT / ".env")

try:
    import MetaTrader5 as mt5
    HAS_MT5 = True
except ImportError:
    HAS_MT5 = False


def login_to_mt5(login_id: int | None = None, password: str | None = None, server: str | None = None):
    print("\n=======================================================")
    print("        METATRADER 5 TERMINAL LOGIN MANAGER            ")
    print("=======================================================\n")

    if not HAS_MT5:
        print("[FAIL] MetaTrader5 Python package is not installed.")
        print("Install via: pip install MetaTrader5")
        return False

    # Initialize MT5 terminal
    if not mt5.initialize():
        error_code, error_msg = mt5.last_error()
        print(f"[FAIL] MT5 initialize() failed: Code {error_code} - {error_msg}")
        print("Ensure the MetaTrader 5 terminal application is installed and running on your Windows system.")
        return False

    terminal_info = mt5.terminal_info()
    if terminal_info:
        print(f"[OK] MT5 Terminal Version: {mt5.version()}")
        print(f"[OK] Terminal Path: {terminal_info.path}")
        print(f"[OK] Terminal Connected: {terminal_info.connected}")

    # Use environment variables if not provided
    login_id = login_id or int(os.getenv("MT5_LOGIN", "10011920836"))
    password = password or os.getenv("MT5_PASSWORD", "demo1234")
    server = server or os.getenv("MT5_SERVER", "MetaQuotes-Demo")

    print(f"\n[INFO] Attempting MT5 login for Account #{login_id} on Server '{server}'...")

    authorized = mt5.login(login=login_id, password=password, server=server)

    if authorized:
        acc_info = mt5.account_info()
        print(f"\n[SUCCESS] Successfully logged into MetaTrader 5!")
        print("-------------------------------------------------------")
        print(f" Account Number: {acc_info.login}")
        print(f" Account Name:   {acc_info.name}")
        print(f" Broker Server:  {acc_info.server}")
        print(f" Currency:       {acc_info.currency}")
        print(f" Leverage:       1:{acc_info.leverage}")
        print(f" Balance:        ${acc_info.balance:,.2f}")
        print(f" Equity:         ${acc_info.equity:,.2f}")
        print(f" Free Margin:    ${acc_info.margin_free:,.2f}")
        print("-------------------------------------------------------\n")
        return True
    else:
        error_code, error_msg = mt5.last_error()
        print(f"\n[FAIL] MT5 Login Authorization Failed! Error {error_code}: {error_msg}")
        print("Please verify your MT5 Account Number, Password, and Server Name.")
        return False


def main():
    parser = argparse.ArgumentParser(description="MetaTrader 5 Login Script")
    parser.add_argument("--login", type=int, help="MT5 Account Number")
    parser.add_argument("--password", type=str, help="MT5 Account Password")
    parser.add_argument("--server", type=str, help="MT5 Broker Server Name")
    args = parser.parse_args()

    login_to_mt5(login_id=args.login, password=args.password, server=args.server)


if __name__ == "__main__":
    main()
