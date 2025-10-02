import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Sumadora from "./pages/Sumadora";
import NumeroLetras from "./pages/NumeroLetras";
import Multiplicar from "./pages/Multiplicar";
import Experiencia from "./pages/Experiencia";

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/sumadora" element={<Sumadora />} />
        <Route path="/numero-letras" element={<NumeroLetras />} />
        <Route path="/multiplicar" element={<Multiplicar />} />
        <Route path="/experiencia" element={<Experiencia />} />
      </Routes>
    </BrowserRouter>
  );
}
