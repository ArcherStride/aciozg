// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import type { IgnoredTradesMap } from "@daemon/types.js";
import { IgnoredTradesStore } from "@daemon/services/ignored-trades-store.js";
import { DB_PATH } from "./paths.js";

export function readIgnoredTrades(): IgnoredTradesMap {
	return new IgnoredTradesStore(DB_PATH, () => {}).load();
}
