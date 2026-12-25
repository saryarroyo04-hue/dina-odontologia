import { useParams, Link } from "react-router-dom";
import "../css/Procedimiento.css";

function Procedimiento() {

    const { nombre } = useParams();

    const procedimientos = {

        ortodoncia: {
            titulo: "Ortodoncia",
            descripcion: "La ortodoncia es la especialidad de la odontología que se encarga de corregir la posición de los dientes y los problemas de mordida. Su objetivo es lograr una sonrisa alineada, mejorar la función al masticar y favorecer la salud bucal. Para ello, utiliza tratamientos como brackets, alineadores transparentes y otros aparatos dentales."
        },

        odontopediatria: {
            titulo: "Odontopediatría",
            descripcion: "La odontopediatría es la especialidad encargada del cuidado de la salud oral de los bebés, niños y adolescentes. Se enfoca en prevenir, diagnosticar y tratar problemas dentales desde temprana edad, enseñando buenos hábitos de higiene oral. También ayuda a que los niños desarrollen una relación positiva con el cuidado dental y pierdan el miedo de asistir al odontólogo."
        },
        endodoncia: {
            titulo: "Endodoncia",
            descripcion: "La endodoncia es el tratamiento que permite conservar los dientes naturales cuando presentan daños profundos, infecciones o inflamación en su interior. Consiste en retirar el tejido pulpar afectado, limpiar y desinfectar los conductos de la raíz y sellarlos para evitar nuevas infecciones. Es conocido comúnmente como tratamiento de conducto y ayuda a aliviar el dolor y evitar la pérdida del diente."
        },

        periodoncia: {
            titulo: "Periodoncia",
            descripcion: "La periodoncia es la especialidad que se dedica a prevenir, diagnosticar y tratar las enfermedades que afectan las encías y los tejidos que sostienen los dientes. Entre los problemas más comunes se encuentran la gingivitis y la periodontitis, que pueden provocar inflamación, sangrado y pérdida dental si no se tratan a tiempo. Su objetivo es mantener las encías sanas y conservar los dientes en buen estado."
        },

        cirugia: {
            titulo: "Cirugía oral y maxilofacial",
            descripcion: "La cirugía oral y maxilofacial es la especialidad encargada de diagnosticar y tratar problemas que requieren intervenciones quirúrgicas en la boca, los dientes, los maxilares y algunas estructuras del rostro."
        },

        diseño: {
            titulo: "Diseño de sonrisa",
            descripcion: "El diseño de sonrisa es el proceso mediante el cual se planifica y se ejecuta la mejora estética de la sonrisa, considerando factores como la alineación de los dientes, la forma y el color de los mismos, así como la proporción con el resto de la cara."
        },

        rehabilitacion: {
            titulo: "Rehabilitación oral",
            descripcion: "La rehabilitación oral es el proceso mediante el cual se restauran la función y la apariencia de los dientes dañados o perdidos, utilizando prótesis, puentes o implantes dentales."
        }

    };

    const procedimiento = procedimientos[nombre];

    if (!procedimiento) {
        return <h1>Procedimiento no encontrado</h1>;
    }

    return (

        <section className="detalle-procedimiento">

            <div className="informacion-procedimiento">

                <p>ODONTOLOGÍA · PROCEDIMIENTOS</p>

                <h1>{procedimiento.titulo}</h1>

                <div className="linea-detalle"></div>

                <h2>¿En qué consiste?</h2>

                <p>{procedimiento.descripcion}</p>

            </div>

            <div className="contacto-procedimiento">

                <span>01</span>

                <h2>¿Quieres conocer más?</h2>

                <p>
                    Escríbenos y nuestro equipo podrá brindarte
                    información sobre este procedimiento y ayudarte
                    a coordinar una cita.
                </p>

                <a href="https://wa.me/3245945151">
                    CONSULTAR POR WHATSAPP →
                </a>



            </div>

        </section>

    );

}

export default Procedimiento;
