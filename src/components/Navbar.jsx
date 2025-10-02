import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav style={{ padding: 10, background: "#333" }}>
      <Link to="/" style={{ margin: 10, color: "white" }}>Inicio</Link>
      <Link to="/sumadora" style={{ margin: 10, color: "white" }}>Sumadora</Link>
      <Link to="/NumeroLetras" style={{ margin: 10, color: "white" }}>Traductor</Link>
      <Link to="/multiplicar" style={{ margin: 10, color: "white" }}>Multiplicar</Link>
      <Link to="/experiencia" style={{ margin: 10, color: "white" }}>Experiencia</Link>
    </nav>
  );
}
