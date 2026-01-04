// src/App.js
import React from "react";
import { usePoolSelection } from "./hooks/usePoolSelection";
import { usePoolData } from "./hooks/usePoolData";
import { PoolSelector } from "./components/PoolSelector";
import { TimeframeSelector } from "./components/TimeframeSelector";
import { ResultsTable } from "./components/ResultsTable";

function App() {
  const {
    timeframe,
    setTimeframe,
    poolKey,
    setPoolKey,
    pool,
  } = usePoolSelection();

  const { rows, total, loading, fetchPoolData, setRows, setTotal } = usePoolData();

  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
      <h1>📊 Uniswap v3 Analytics — Pool Fee Tier 1%</h1>

      <div style={{ marginBottom: "20px" }}>
        <TimeframeSelector
          timeframe={timeframe}
          setTimeframe={(val) => {
            setTimeframe(val);
            setRows([]);   // 👈 limpia tabla
            setTotal(0);   // 👈 limpia total
          }}
        />
        <PoolSelector
          poolKey={poolKey}
          setPoolKey={(val) => {
            setPoolKey(val);
            setRows([]);   // 👈 limpia tabla
            setTotal(0);   // 👈 limpia total
          }}
        />

        <button
          onClick={() => fetchPoolData(poolKey, timeframe)}
          style={{
            marginLeft: "20px",
            padding: "5px 15px",
            backgroundColor: "#007bff",
            color: "white",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
          }}
        >
          Consultar
        </button>
      </div>

      {loading && <p>Cargando datos...</p>}

      {!loading && rows.length > 0 && (
        <>
          <h2>
            {pool.name} ({pool.id}) | Timeframe: {timeframe}
          </h2>
          <ResultsTable rows={rows} timeframe={timeframe} />
          <p>
            <b>Total en {timeframe}:</b> {total.toFixed(2)}
          </p>
        </>
      )}

      {!loading && rows.length === 0 && (
        <p>⚠️ No hay datos disponibles para este pool/timeframe.</p>
      )}
    </div>
  );
}

export default App;



