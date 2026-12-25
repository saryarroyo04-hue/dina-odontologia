
import React from "react";
import "../css/Citas.css";

function Cita() {

    return (

        <section id="Citas">


        <div className="seccion-cita">

            <div className="contenedor-cita">

                <div className="formulario-cita">

                    <div className="titulo-cita">

                        <span>▦</span>

                        <div>
                            <h2>Solicita tu cita</h2>
                            <p>Completa el formulario y nos pondremos en contacto contigo.</p>
                        </div>

                    </div>

                    <form onSubmit={(e) => e.preventDefault()}>

                        <div className="campos-cita">

                            <input
                                type="text"
                                placeholder="♙  Nombre completo"
                                required
                            />

                            <input
                                type="tel"
                                placeholder="♧  Número de teléfono"
                                required
                            />

                            <input
                                type="email"
                                placeholder="✉  Correo electrónico"
                                required
                            />

                            <input
                                type="date"
                                required
                            />

                        </div>

                        <button type="submit">
                            ➤ ENVIAR SOLICITUD
                        </button>

                    </form>

                    <p className="aviso-cita">
                        Al enviar, autorizas que te contactemos para coordinar tu valoración.
                    </p>

                </div>

                <div className="mapa-cita">

                    <iframe
                        src="https://www.google.com/maps/embed?pb=!4v1798212239591!6m8!1m7!1smVyDhQWXKqPNTbwpMa9lBQ!2m2!1d10.98210348806383!2d-74.78012162112468!3f263.64!4f-5.280000000000001!5f1.1121669710853213"
                        title="Ubicación del consultorio"
                        loading="lazy"
                        allowFullScreen
                    ></iframe>

                    <a
                        href="https://maps.app.goo.gl/71M6KUKXPyDsSWYk6"
                        target="_blank"
                        rel="noreferrer"
                    >
                        VER INDICACIONES ↗
                    </a>

                </div>

            </div>

        </div>

        </section>

    );

}

export default Cita;
