import { useState } from "react";

export default function Sumadora() {
  const [a, setA] = useState(0);
  const [b, setB] = useState(0);

  return (
    <div style={{ textAlign: "center" }}>
      <h1>Sumadora</h1>
      <input type="number" onChange={e => setA(+e.target.value)} placeholder="Número 1" />
      <input type="number" onChange={e => setB(+e.target.value)} placeholder="Número 2" />
      <h2>Resultado: {a + b}</h2>
    </div>
  );
}
