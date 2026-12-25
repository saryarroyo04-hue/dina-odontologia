import React from "react";
import { Link } from "react-router-dom";
import "../css/Hero.css";


function Hero() {

  return (
    <div className="hero">


      <div className="hero-texto">

        <p className="subtitulo">
          ODONTOLOGÍA ESTÉTICA · BARRANQUILLA
        </p>

        <h1>
          TU SONRISA,
          <span>NUESTRA</span>
          <span>PRIORIDAD.</span>
        </h1>

        <p className="descripcion">
          Transforma tu sonrisa con un enfoque estético,
          seguro y personalizado.
        </p>

        <a href="#Citas" className="boton-hero">
           AGENDA TU CITA 
        </a>

       
        <div className="servicios">

          <div className="servicio">
            <div className="icono">♧</div>
            <p>Estética<br />dental</p>
          </div>

          <div className="servicio">
            <div className="icono">♙</div>
            <p>Implantes<br />dentales</p>
          </div>

          <div className="servicio">
            <div className="icono">⌒</div>
            <p>Diseño de<br />sonrisa</p>
          </div>

          <div className="servicio">
            <div className="icono">✧</div>
            <p>Armonización<br />orofacial</p>
          </div>

        </div>

      </div>

      </div>

  );

}

export default Hero;
