"use client";
import { useState } from "react";

export default function Home() {
  const [result, setResult] = useState(null);

  const handle = async () => {
    const res = await fetch("/api/predict");
    const data = await res.json();
    setResult(data);
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>🔮 ToolVIPMB</h1>

      <button onClick={handle}>Dự đoán</button>

      {result && (
        <>
          <p>3 số: {result.top3.join(", ")}</p>
          <p>3 số 3 chữ số: {result.top3_3digit.join(", ")}</p>
          <p>10 số: {result.top10.join(", ")}</p>
          <p>4 số: {result.top4digit.join(", ")}</p>
        </>
      )}
    </div>
  );
}
