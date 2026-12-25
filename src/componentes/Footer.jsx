
import React from "react";
import { Link } from "react-router-dom";
import "../css/Footer.css";

function Footer() {

  return (

    <footer className="footer">

      <div className="contenido-footer">


        <div className="footer-logo">

          <img src="dist/images/logo-dina.png" alt="Logo odontológico" />

          <div>
            <h2>Dra. Dina Luz Camargo</h2>
            <p>Armonización orofacial</p>
          </div>

        </div>


        <div className="footer-direccion">

          <span>⌖</span>

          <p>
            Cl. 37 #43-91
            <br />
            Nte. Centro Histórico
            <br />
            Barranquilla, Atlántico
          </p>

        </div>


        <div className="footer-redes">

          <Link to="/contactanos">
            Agenda tu cita ↗
          </Link>

          <div className="iconos-footer">

            <a href="https://www.facebook.com/dinaluzca" target="_blank" rel="noreferrer">
              <img src="/icons/facebook.svg" alt="Facebook" />
            </a>

            <a href="https://www.instagram.com/dra.dinaluzcamargorodriguez/" target="_blank" rel="noreferrer">
              <img src="/icons/instagram.svg" alt="Instagram" />
            </a>

            <a href="https://wa.me/3245945151" target="_blank" rel="noreferrer">
              <img src="/icons/whatsapp.svg" alt="WhatsApp" />
            </a>

          </div>

        </div>

      </div>

      <div className="linea-footer"></div>

    </footer>

  );

}

export default Footer;
