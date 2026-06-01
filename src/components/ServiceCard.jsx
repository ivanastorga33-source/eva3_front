export default function ServiceCard({ servicio, onContact }){
  return <article className="card service-card h-100 border-0 shadow-sm">
    <img src={servicio.imagen} className="card-img-top service-img" alt={`Imagen referencial de ${servicio.titulo}`} loading="lazy" />
    <div className="card-body d-flex flex-column">
      <h3 className="h5 card-title text-sercotec">{servicio.titulo}</h3>
      <p className="card-text flex-grow-1">{servicio.descripcion}</p>
      <button className="btn btn-success mt-2" onClick={() => onContact(servicio.titulo)} aria-label={`Contactar por el servicio ${servicio.titulo}`}>Contáctanos</button>
    </div>
  </article>;
}
