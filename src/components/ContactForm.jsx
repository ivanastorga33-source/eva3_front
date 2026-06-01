import { useEffect, useState } from 'react';

export default function ContactForm({ selectedService, servicios = [] }){
  const initialForm = { nombre:'', correo:'', servicio:'', mensaje:'', acepta:false, captcha:'' };
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  useEffect(()=>{
    if(selectedService){
      setForm(prev=>({...prev, servicio:selectedService}));
    }
  },[selectedService]);

  function validate(){
    const newErrors = {};
    if(form.nombre.trim().length < 3) newErrors.nombre = 'Ingrese un nombre válido.';
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.correo)) newErrors.correo = 'Ingrese un correo válido.';
    if(!form.servicio) newErrors.servicio = 'Seleccione un servicio.';
    if(form.mensaje.trim().length < 10) newErrors.mensaje = 'El mensaje debe tener al menos 10 caracteres.';
    if(!form.acepta) newErrors.acepta = 'Debe aceptar el uso de sus datos para contacto.';
    if(form.captcha.trim() !== '7') newErrors.captcha = 'Respuesta antirobot incorrecta.';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  function handleChange(event){
    const { name, value, type, checked } = event.target;
    setForm(prev=>({...prev, [name]: type === 'checkbox' ? checked : value}));
  }

  function handleSubmit(event){
    event.preventDefault();
    setSent(false);
    if(!validate()) return;
    console.log('Formulario validado para enviar al servidor:', form);
    setSent(true);
    setForm(initialForm);
  }

  return <form className="card border-0 shadow-sm p-4" onSubmit={handleSubmit} noValidate>
    {sent && <div className="alert alert-success" role="alert">Solicitud registrada correctamente. Te contactaremos pronto.</div>}
    <div className="row g-3">
      <div className="col-md-6">
        <label className="form-label" htmlFor="nombre">Nombre</label>
        <input id="nombre" name="nombre" className={`form-control ${errors.nombre?'is-invalid':''}`} value={form.nombre} onChange={handleChange} />
        <div className="invalid-feedback">{errors.nombre}</div>
      </div>

      <div className="col-md-6">
        <label className="form-label" htmlFor="correo">Correo electrónico</label>
        <input id="correo" name="correo" type="email" className={`form-control ${errors.correo?'is-invalid':''}`} value={form.correo} onChange={handleChange} />
        <div className="invalid-feedback">{errors.correo}</div>
      </div>

      <div className="col-12">
        <label className="form-label" htmlFor="servicio">Servicio</label>
        <select
          id="servicio"
          name="servicio"
          className={`form-select ${errors.servicio?'is-invalid':''}`}
          value={form.servicio}
          onChange={handleChange}
          aria-describedby="servicioAyuda"
          required
        >
          <option value="">Seleccione un servicio</option>
          {servicios.map(servicio=>(
            <option key={servicio.id} value={servicio.titulo}>{servicio.titulo}</option>
          ))}
        </select>
        <div id="servicioAyuda" className="form-text">
          Puedes elegir un servicio manualmente o presionar “Contáctanos” desde una tarjeta para seleccionarlo automáticamente.
        </div>
        <div className="invalid-feedback">{errors.servicio}</div>
      </div>

      <div className="col-12">
        <label className="form-label" htmlFor="mensaje">Mensaje</label>
        <textarea id="mensaje" name="mensaje" rows="4" className={`form-control ${errors.mensaje?'is-invalid':''}`} value={form.mensaje} onChange={handleChange}></textarea>
        <div className="invalid-feedback">{errors.mensaje}</div>
      </div>

      <div className="col-md-6">
        <label className="form-label" htmlFor="captcha">Antirobot: ¿cuánto es 3 + 4?</label>
        <input id="captcha" name="captcha" className={`form-control ${errors.captcha?'is-invalid':''}`} value={form.captcha} onChange={handleChange} />
        <div className="invalid-feedback">{errors.captcha}</div>
      </div>

      <div className="col-12">
        <div className="form-check">
          <input id="acepta" name="acepta" type="checkbox" className={`form-check-input ${errors.acepta?'is-invalid':''}`} checked={form.acepta} onChange={handleChange}/>
          <label className="form-check-label" htmlFor="acepta">Acepto ser contactada/o por el Centro de Negocios Santiago.</label>
          <div className="invalid-feedback">{errors.acepta}</div>
        </div>
      </div>

      <div className="col-12">
        <button className="btn btn-success btn-lg" type="submit">Enviar solicitud</button>
      </div>
    </div>
  </form>;
}
