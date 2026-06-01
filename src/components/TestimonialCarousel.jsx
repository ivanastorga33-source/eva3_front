export default function TestimonialCarousel({ testimonios }){
  if(!testimonios.length) return null;
  return <div id="carouselTestimonios" className="carousel slide" data-bs-ride="carousel" aria-label="Carrusel de testimonios">
    <div className="carousel-inner rounded-4 shadow-sm bg-light">
      {testimonios.map((item, index)=>(
        <div className={`carousel-item ${index===0?'active':''}`} key={item.id}>
          <div className="testimonial-box text-center mx-auto">
            <i className="bi bi-chat-quote fs-1 text-sercotec" aria-hidden="true"></i>
            <p className="lead mt-3">“{item.mensaje}”</p>
            <h3 className="h5 mb-0">{item.nombre}</h3>
            <small className="text-muted">{item.cargo}</small>
          </div>
        </div>
      ))}
    </div>
    <button className="carousel-control-prev" type="button" data-bs-target="#carouselTestimonios" data-bs-slide="prev" aria-label="Testimonio anterior"><span className="carousel-control-prev-icon bg-dark rounded-circle"></span></button>
    <button className="carousel-control-next" type="button" data-bs-target="#carouselTestimonios" data-bs-slide="next" aria-label="Testimonio siguiente"><span className="carousel-control-next-icon bg-dark rounded-circle"></span></button>
  </div>;
}
