// src/components/TimeframeSelector.js
import React from "react";
import { TIMEFRAMES } from "../data/timeframes";

export function TimeframeSelector({ timeframe, setTimeframe }) {
  return (
    <label>
      Timeframe:
      <select
        value={timeframe}
        onChange={e => setTimeframe(e.target.value)}
        style={{ marginLeft: "10px" }}
      >
        {Object.keys(TIMEFRAMES).map(tf => (
          <option key={tf} value={tf}>
            {tf}
          </option>
        ))}
      </select>
    </label>
  );
}
