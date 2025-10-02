import { useState } from "react";

function numeroALetras(num) {
  const unidades = ["", "uno", "dos", "tres", "cuatro", "cinco", "seis", "siete", "ocho", "nueve"];
  const decenas = ["", "diez", "veinte", "treinta", "cuarenta", "cincuenta", 
                   "sesenta", "setenta", "ochenta", "noventa"];
  if (num <= 9) return unidades[num];
  if (num <= 99) {
    let d = Math.floor(num / 10);
    let u = num % 10;
    return decenas[d] + (u ? " y " + unidades[u] : "");
  }
  if (num === 100) return "cien";
  if (num < 200) return "ciento " + numeroALetras(num - 100);
  if (num === 1000) return "mil";
  return "Número fuera de rango";
}

export default function NumeroLetras() {
  const [num, setNum] = useState("");

  return (
    <div style={{ textAlign: "center" }}>
      <h1>Traductor de Números a Letras</h1>
      <input type="number" value={num} onChange={e => setNum(e.target.value)} placeholder="1-1000" />
      <h2>{num ? numeroALetras(Number(num)) : ""}</h2>
    </div>
  );
}
