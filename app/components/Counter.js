"use client";

import { useState } from "react";

export default function Counter({ step, buttonColor, label }) {
  const [count, setCount] = useState(0);

  function handleClick() {
    let newCount = count + step;
    if (newCount > 10) {
      newCount = 0; // reset to 0 when value exceeds 10
    }
    setCount(newCount);
  }

  return (
    <div style={{ margin: "1rem", padding: "1rem", border: "1px solid #ccc" }}>
      <h3>{label}</h3>
      <p>Current count: {count}</p>
      <button
        onClick={handleClick}
        style={{
          backgroundColor: buttonColor,
          color: "white",
          padding: "0.5rem 1rem",
          border: "none",
          cursor: "pointer",
          borderRadius: "4px",
        }}
      >
        +{step}
      </button>
    </div>
  );
}

