import React from "react";
import { Link } from "react-router-dom";
import "../css/Header.css";


function Header() {

  return (
    <div className="encabezado">

 
      <div className="logo">

        <img src="dist/images/logo-dina.png" alt="Logo odontológico" />

        <div className="nombre">
          <h1>Dra. Dina Luz Camargo Rodríguez</h1>
          <p>Armonización orofacial</p>
        </div>

      </div>

      <div className="redes">
      <a href="https://www.facebook.com/dinaluzca" target="_blank" rel="noopener noreferrer">
        <img src="/icons/facebook.svg" alt="Facebook" />
      </a>
      <a href="https://www.instagram.com/dra.dinaluzcamargorodriguez/" target="_blank" rel="noopener noreferrer">
        <img src="/icons/instagram.svg" alt="Instagram" />
      </a>
      <a href="https://wa.me/3245945151" target="_blank" rel="noopener noreferrer">
        <img src="/icons/whatsapp.svg" alt="WhatsApp" />
      </a>
      </div>

      <div className="agenda">
         <a href="#Citas">
        <button> AGENDA TU CITA</button>
        </a>
      </div>

    </div>
  );

}

export default Header;
