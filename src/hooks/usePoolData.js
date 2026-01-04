// src/hooks/usePoolData.js
import { useState } from "react";
import { POOLS } from "../data/pools";
import { TIMEFRAMES } from "../data/timeframes";

const SUBGRAPH_URL = process.env.REACT_APP_SUBGRAPH_URL;

export function usePoolData() {
  const [rows, setRows] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);

  const fetchPoolData = async (poolKey, timeframe) => {
    setLoading(true);
    const now = Math.floor(Date.now() / 1000);
    const pool = POOLS[poolKey];
    const entity = timeframe === "hour" ? "poolHourData" : "poolDayData";
    const field = timeframe === "hour" ? "periodStartUnix" : "date";
    const fromTimestamp = now - TIMEFRAMES[timeframe];

    const query = `
    {
      pool(id: "${pool.id.toLowerCase()}") {
        ${entity}(
          where: { ${field}_gte: ${fromTimestamp} }
          orderBy: ${field}
          orderDirection: asc
          first: 1000
        ) {
          ${field}
          volumeUSD
        }
      }
    }`;

    try {
      const response = await fetch(SUBGRAPH_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query }),
      });
      const data = await response.json();

      const resultRows = data?.data?.pool?.[entity] || [];
      setRows(resultRows);
      setTotal(
        resultRows.reduce((sum, d) => sum + Number.parseFloat(d.volumeUSD), 0)
      );
    } catch (err) {
      console.error("Error en la consulta:", err);
      setRows([]);
      setTotal(0);
    } finally {
      setLoading(false);
    }
  };

  return { rows, total, loading, fetchPoolData, setRows, setTotal };
}
