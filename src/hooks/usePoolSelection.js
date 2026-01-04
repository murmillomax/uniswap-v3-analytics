// src/hooks/usePoolSelection.js
import { useState } from "react";
import { POOLS } from "../data/pools";
import { TIMEFRAMES } from "../data/timeframes";

export function usePoolSelection() {
  const [timeframe, setTimeframe] = useState("day");
  const [poolKey, setPoolKey] = useState("LUNC_WETH");

  // Validaciones mínimas
  const isValidTimeframe = TIMEFRAMES[timeframe] !== undefined;
  const pool = POOLS[poolKey] || POOLS.LUNC_WETH;

  return {
    timeframe,
    setTimeframe,
    poolKey,
    setPoolKey,
    pool,
    isValidTimeframe,
  };
}
