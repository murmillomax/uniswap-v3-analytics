// src/components/PoolSelector.js
import React from "react";
import { POOLS } from "../data/pools";

export function PoolSelector({ poolKey, setPoolKey }) {
  return (
    <label>
      Pool:
      <select
        value={poolKey}
        onChange={e => setPoolKey(e.target.value)}
        style={{ marginLeft: "10px" }}
      >
        {Object.keys(POOLS).map(pk => (
          <option key={pk} value={pk}>
            {POOLS[pk].name}
          </option>
        ))}
      </select>
    </label>
  );
}
