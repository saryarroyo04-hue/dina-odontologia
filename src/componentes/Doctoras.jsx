import "../css/Doctoras.css";

function Doctoras() {

  return (
    <div className="seccion-doctores">


      <div className="titulo-doctores">

        <p>EXPERTAS EN CUIDAR TU SONRISA</p>

        <h1>
          Conoce a <span>nuestras doctoras</span>
        </h1>

      </div>

      
      <div className="tarjeta-doctora">

        <img src="/images/dra-dina-luz.jpeg" alt="Dra. Dina Luz Camargo" />

        <div className="informacion-doctora">

          <p className="subtitulo-doctora">
            CONOCE A TU ESPECIALISTA
          </p>

          <h2>Dra. Dina Luz Camargo Rodríguez</h2>

          <h3>
            Especialista en odontología, ortodoncia
            y armonización orofacial
          </h3>

          <p className="texto-doctora">
            Combinando tecnología de última generación con un profundo
            sentido estético, transformo sonrisas, devolviendo la confianza
            y elevando la calidad de vida de cada paciente.
          </p>

          <div className="lista-doctora">

            <p>✓ Ortodoncia</p>
            <p>✓ Odontopediatría</p>
            <p>✓ Endodoncia</p>
            <p>✓ Periodoncia</p>
            <p>✓ Cirugía oral y maxilofacial</p>
            <p>✓ Diseño de sonrisa</p>
            <p>✓ Rehabilitación oral</p>

          </div>

        </div>

        <div className="frase-doctora">
          <h2>
            Tu sonrisa,
            <br />
            nuestra prioridad
          </h2>
          <span>⌒</span>
        </div>

      </div>

      <div className="tarjeta-doctora">

        <img src="/images/dina-retrato-2.jpeg" alt="Dra. Alejandra Ramos" />

        <div className="informacion-doctora">

          <p className="subtitulo-doctora">
            CONOCE A TU ESPECIALISTA
          </p>

          <h2>Dra. Alejandra Ramos</h2>

          <h3>
            Especialista en odontología estética
            y rehabilitación oral
          </h3>

          <p className="texto-doctora">
            Combinando tecnología de última generación con un profundo
            sentido estético, transformo sonrisas, devolviendo la confianza
            y elevando la calidad de vida de cada paciente.
          </p>

          <div className="lista-doctora">

            <p>✓ Diseño de sonrisa</p>
            <p>✓ Armonización orofacial</p>
            <p>✓ Odontología estética</p>
            <p>✓ Rehabilitación oral</p>

          </div>

        </div>

        <div className="frase-doctora">
          <h2>
            Tu sonrisa,
            <br />
            nuestra prioridad
          </h2>
          <span>⌒</span>
        </div>

      </div>

    </div>
  );

}

export default Doctoras;
