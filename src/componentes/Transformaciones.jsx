import "../css/Transformaciones.css";

function Transformaciones() {

  return (
    <section className="transformaciones">

      <div className="titulo-transformaciones">

        <p>SONRISAS REALES, HISTORIAS REALES</p>

        <h1>
          Transformaciones
          <br />
          <span>que hablan por sí solas</span>
        </h1>

      </div>

      <div className="videos">

        <div className="video">
          <video controls>
            <source src="videos/WhatsApp Video 2026-11-26 at 4.26.44 PM.mp4" type="video/mp4" />
          </video>
        </div>

        <div className="video">
          <video controls>
            <source src="videos/WhatsApp Video 2026-11-26 at 4.37.29 PM.mp4" type="video/mp4" />
          </video>
        </div>

        <div className="video">
          <video controls>
            <source src="videos/WhatsApp Video 2026-11-27 at 12.02.22 PM.mp4" type="video/mp4" />
          </video>
        </div>

      </div>

    </section>
  );

}

export default Transformaciones;
