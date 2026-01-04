// src/components/ResultsTable.js
import React from "react";

export function ResultsTable({ rows, timeframe }) {
  return (
    <table border="1" cellPadding="5" style={{ borderCollapse: "collapse" }}>
      <thead>
        <tr>
          <th>Fecha UTC</th>
          <th>Volumen USD</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((d, i) => {
          const timestamp = d[timeframe === "hour" ? "periodStartUnix" : "date"];
          if (!timestamp) return null;
          return (
            <tr key={i}>
              <td>{new Date(timestamp * 1000).toISOString()}</td>
              <td>{Number.parseFloat(d.volumeUSD).toFixed(2)}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
