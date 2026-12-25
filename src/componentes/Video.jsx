import "../css/Video.css";

function Video() {

  return (
    <div className="seccion-video">

      <div className="video-contenedor">

        <video controls>
          <source src="/videos/WhatsApp Video 2026-11-26 at 3.32.57 PM.mp4" type="video/mp4" />
          Tu navegador no puede reproducir este video.
        </video>

      </div>

    </div>
  );

}

export default Video;
