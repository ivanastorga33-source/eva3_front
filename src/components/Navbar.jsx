export default function Navbar(){
  return <nav className="navbar navbar-expand-lg navbar-dark bg-sercotec sticky-top shadow-sm" aria-label="Navegación principal">
    <div className="container">
      <a className="navbar-brand fw-bold" href="#inicio">Centro de Negocios Santiago</a>
      <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#menu" aria-controls="menu" aria-expanded="false" aria-label="Abrir menú"><span className="navbar-toggler-icon"></span></button>
      <div className="collapse navbar-collapse" id="menu">
        <ul className="navbar-nav ms-auto gap-lg-2">
          <li className="nav-item"><a className="nav-link" href="#nosotros">Nosotros</a></li>
          <li className="nav-item"><a className="nav-link" href="#servicios">Servicios</a></li>
          <li className="nav-item"><a className="nav-link" href="#testimonios">Testimonios</a></li>
          <li className="nav-item"><a className="nav-link" href="#faq">Preguntas frecuentes</a></li>
          <li className="nav-item"><a className="btn btn-warning ms-lg-2" href="#contacto">Contáctanos</a></li>
        </ul>
      </div>
    </div>
  </nav>;
}
