import { Link } from "react-router-dom";
import React from "react";
import "../css/Funciones.css";

function Funciones() {

  return (
    <section id="Funciones">


      <div className="procedimientos">


        <div className="titulo-procedimientos">

          <p>ATENCIÓN ODONTOLÓGICA</p>

          <h1>
            Nuestros <span>procedimientos</span>
          </h1>

          <div className="linea-dorada"></div>

        </div>


        <div className="contenedor-tarjetas">

          <div className="tarjeta">

            <div className="tarjeta-superior">
              <p>ESPECIALIDAD</p>
              <span>01</span>
            </div>

            <h2>Ortodoncia</h2>

            <p className="descripcion-tarjeta">
              La ortodoncia es la especialidad de la odontología que se encarga
              de corregir la posición de los dientes y los problemas de mordida.
              Su objetivo es lograr una sonrisa alineada, mejorar la función al
              masticar y favorecer la salud bucal. Para ello, utiliza tratamientos
              como brackets, alineadores transparentes y otros aparatos dentales.
            </p>

            <Link to="/procedimientos/ortodoncia">
              Ver información completa →
            </Link>

          </div>

          <div className="tarjeta">

            <div className="tarjeta-superior">
              <p>ESPECIALIDAD</p>
              <span>02</span>
            </div>

            <h2>Odontopediatría</h2>

            <p className="descripcion-tarjeta">
              La odontopediatría es la especialidad encargada del cuidado de la
              salud oral de los bebés, niños y adolescentes. Se enfoca en prevenir,
              diagnosticar y tratar problemas dentales desde temprana edad,
              enseñando buenos hábitos de higiene oral. También ayuda a que los
              niños desarrollen una relación positiva con el cuidado dental y
              pierdan el miedo de asistir al odontólogo.
            </p>

            <Link to="/procedimientos/odontopediatria">
              Ver información completa →
            </Link>

          </div>

          <div className="tarjeta">

            <div className="tarjeta-superior">
              <p>ESPECIALIDAD</p>
              <span>03</span>
            </div>

            <h2>Endodoncia</h2>

            <p className="descripcion-tarjeta">
              La endodoncia es el tratamiento que permite conservar los dientes
              naturales cuando presentan daños profundos, infecciones o
              inflamación en su interior. Consiste en retirar el tejido pulpar
              afectado, limpiar y desinfectar los conductos de la raíz y sellarlos
              para evitar nuevas infecciones. Es conocido comúnmente como
              tratamiento de conducto y ayuda a aliviar el dolor y evitar la
              pérdida del diente.
            </p>

            <Link to="/procedimientos/endodoncia">
              Ver información completa →
            </Link>

          </div>

          <div className="tarjeta">

            <div className="tarjeta-superior">
              <p>ESPECIALIDAD</p>
              <span>04</span>
            </div>

            <h2>Periodoncia</h2>

            <p className="descripcion-tarjeta">
              La periodoncia es la especialidad que se dedica a prevenir,
              diagnosticar y tratar las enfermedades que afectan las encías y
              los tejidos que sostienen los dientes. Entre los problemas más
              comunes se encuentran la gingivitis y la periodontitis, que pueden
              provocar inflamación, sangrado y pérdida dental si no se tratan a
              tiempo. Su objetivo es mantener las encías sanas y conservar los
              dientes en buen estado.
            </p>

            <Link to="/procedimientos/periodoncia">
              Ver información completa →
            </Link>

          </div>

          <div className="tarjeta">

            <div className="tarjeta-superior">
              <p>ESPECIALIDAD</p>
              <span>05</span>
            </div>

            <h2>Cirugía oral y maxilofacial</h2>

            <p className="descripcion-tarjeta">
              Es la especialidad encargada de diagnosticar y tratar problemas
              que requieren intervenciones quirúrgicas en la boca, los dientes,
              los maxilares y algunas estructuras del rostro. Incluye
              procedimientos como la extracción de muelas del juicio,
              extracción de dientes retenidos, tratamiento de quistes y
              corrección de alteraciones en los maxilares. Su propósito es
              recuperar la salud, funcionalidad y bienestar del paciente.
            </p>

            <Link to="/procedimientos/cirugia">
              Ver información completa →
            </Link>

          </div>

          <div className="tarjeta">

            <div className="tarjeta-superior">
              <p>ESPECIALIDAD</p>
              <span>06</span>
            </div>

            <h2>Diseño de sonrisa</h2>

            <p className="descripcion-tarjeta">
              El diseño de sonrisa es un conjunto de procedimientos
              odontológicos estéticos que buscan mejorar la apariencia de los
              dientes y lograr una sonrisa armoniosa y natural. Se pueden
              realizar tratamientos como blanqueamiento dental, carillas,
              resinas y correcciones en la forma o tamaño de los dientes.
              Cada diseño se adapta a las características y necesidades del
              paciente, teniendo en cuenta su rostro, labios y sonrisa.
            </p>

            <Link to="/procedimientos/diseño">
              Ver información completa →
            </Link>

          </div>

          <div className="tarjeta tarjeta-grande">

            <div className="tarjeta-superior">
              <p>ESPECIALIDAD</p>
              <span>07</span>
            </div>

            <h2>Rehabilitación oral</h2>

            <p className="descripcion-tarjeta">
              La rehabilitación oral es la especialidad que busca recuperar la
              función, estética y salud de la boca cuando existen dientes dañados,
              desgastados o ausentes. Mediante tratamientos como coronas,
              prótesis dentales, puentes e implantes, permite mejorar la capacidad
              de masticar, hablar y sonreír. Su objetivo es devolverle al paciente
              la comodidad, seguridad y calidad de vida, procurando conservar
              las estructuras dentales naturales siempre que sea posible.
            </p>

            <Link to="/procedimientos/rehabilitacion">
              Ver información completa →
            </Link>

          </div>

        </div>

      </div>
    </section>
  );

}

export default Funciones;
