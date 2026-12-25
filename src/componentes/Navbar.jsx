import { useState } from "react";
import "../css/Navbar.css";

function Navbar() {

  const [menuAbierto, setMenuAbierto] = useState(false);

  return (
    <nav className="navbar">

      <button
        className="boton-menu"
        onClick={() => setMenuAbierto(!menuAbierto)}
      >
        ☰
      </button>

      <div className={menuAbierto ? "opciones-menu activo" : "opciones-menu"}>

        <a href="/" onClick={() => setMenuAbierto(false)}>
          INICIO
        </a>

        <a
          href="/#Funciones"
          onClick={() => setMenuAbierto(false)}
        >
          PROCEDIMIENTOS
        </a>

        <a href="https://wa.me/3245945151" onClick={() => setMenuAbierto(false)}>
          CONTÁCTANOS
        </a>

        <a href="/encuentranos" onClick={() => setMenuAbierto(false)}>
          ENCUÉNTRANOS
        </a>

        <a
          href="#Citas"
          className="boton-agenda-menu"
          onClick={() => setMenuAbierto(false)}
        >
          AGENDA TU CITA
        </a>

      </div>

    </nav>
  );
}

export default Navbar;
