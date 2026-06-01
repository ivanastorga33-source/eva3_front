import { useEffect, useState } from 'react';
import Navbar from '../components/Navbar.jsx';
import ServiceCard from '../components/ServiceCard.jsx';
import TestimonialCarousel from '../components/TestimonialCarousel.jsx';
import FAQ from '../components/FAQ.jsx';
import ContactForm from '../components/ContactForm.jsx';
import { getData } from '../services/api.js';

export default function Home(){
  const [nosotros, setNosotros] = useState([]);
  const [servicios, setServicios] = useState([]);
  const [faq, setFaq] = useState([]);
  const [testimonios, setTestimonios] = useState([]);
  const [selectedService, setSelectedService] = useState('');

  useEffect(()=>{
    async function loadContent(){
      setNosotros(await getData('nosotros'));
      setServicios(await getData('servicios'));
      setFaq(await getData('faq'));
      setTestimonios(await getData('testimonios'));
    }
    loadContent();
  },[]);

  function handleContact(service){
    setSelectedService(service);
    document.getElementById('contacto')?.scrollIntoView({behavior:'smooth'});
  }

  return <>
    <Navbar />
    <header id="inicio" className="hero-section text-white d-flex align-items-center">
      <div className="container py-5">
        <div className="col-lg-7">
          <span className="badge text-bg-warning mb-3">SERCOTEC</span>
          <h1 className="display-5 fw-bold">Impulsamos el crecimiento de emprendedores y pymes</h1>
          <p className="lead">Landing page actualizada para el Centro de Negocios Santiago, con servicios dinámicos, accesibilidad, usabilidad y formulario seguro.</p>
          <a href="#servicios" className="btn btn-warning btn-lg me-2">Ver servicios</a>
          <a href="#contacto" className="btn btn-outline-light btn-lg">Contactar</a>
        </div>
      </div>
    </header>

    <main>
      <section id="nosotros" className="section-padding">
        <div className="container">
          <div className="row align-items-center g-4">
            <div className="col-lg-6"><h2 className="section-title">Nosotros</h2>{nosotros.map(item=><div key={item.id}><h3 className="h4 text-sercotec">{item.titulo}</h3><p>{item.descripcion}</p><p className="fw-semibold">{item.mision}</p></div>)}</div>
            <div className="col-lg-6"><div className="info-card"><i className="bi bi-geo-alt-fill fs-1 text-sercotec" aria-hidden="true"></i><h3 className="h5 mt-3">Ubicación</h3><p>Manuel Rodríguez Sur 749, Santiago. Metro Toesca.</p><p><strong>Correo:</strong> centro.santiago@centrossercotec.cl</p></div></div>
          </div>
        </div>
      </section>

      <section id="servicios" className="section-padding bg-light">
        <div className="container">
          <div className="text-center mb-5"><h2 className="section-title">Servicios</h2><p>Tarjetas reutilizables administradas desde API/CMS.</p></div>
          <div className="row g-4">{servicios.map(servicio=><div className="col-md-6 col-lg-3" key={servicio.id}><ServiceCard servicio={servicio} onContact={handleContact}/></div>)}</div>
        </div>
      </section>

      <section id="testimonios" className="section-padding">
        <div className="container"><div className="text-center mb-4"><h2 className="section-title">Testimonios</h2><p>Experiencias de usuarios apoyados por el centro.</p></div><TestimonialCarousel testimonios={testimonios}/></div>
      </section>

      <section id="faq" className="section-padding bg-light">
        <div className="container"><div className="text-center mb-4"><h2 className="section-title">Preguntas frecuentes</h2><p>Contenido dinámico consumido desde API.</p></div><FAQ preguntas={faq}/></div>
      </section>

      <section id="contacto" className="section-padding">
        <div className="container"><div className="row justify-content-center"><div className="col-lg-8"><div className="text-center mb-4"><h2 className="section-title">Formulario de contacto</h2><p>Selecciona un servicio o completa tus datos para recibir orientación.</p></div><ContactForm selectedService={selectedService} servicios={servicios}/></div></div></div>
      </section>
    </main>

    <footer className="bg-sercotec text-white py-4"><div className="container text-center"><p className="mb-1">Centro de Negocios Santiago - SERCOTEC</p><small>Proyecto académico Evaluación Sumativa Unidad 3</small></div></footer>
  </>;
}
