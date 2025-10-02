import { useState } from "react";

export default function Multiplicar() {
  const [num, setNum] = useState(0);

  return (
    <div style={{ textAlign: "center" }}>
      <h1>Tabla de Multiplicar</h1>
      <input type="number" onChange={e => setNum(+e.target.value)} placeholder="Número" />
      <ul>
        {[...Array(13).keys()].map(i => (
          <li key={i}>{num} x {i+1} = {num*(i+1)}</li>
        ))}
      </ul>
    </div>
  );
}
