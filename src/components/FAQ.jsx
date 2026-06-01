export default function FAQ({ preguntas }){
  return <div className="accordion" id="accordionFAQ">
    {preguntas.map((item, index)=>(
      <div className="accordion-item" key={item.id}>
        <h3 className="accordion-header">
          <button className={`accordion-button ${index!==0?'collapsed':''}`} type="button" data-bs-toggle="collapse" data-bs-target={`#faq${item.id}`} aria-expanded={index===0} aria-controls={`faq${item.id}`}>{item.pregunta}</button>
        </h3>
        <div id={`faq${item.id}`} className={`accordion-collapse collapse ${index===0?'show':''}`} data-bs-parent="#accordionFAQ">
          <div className="accordion-body">{item.respuesta}</div>
        </div>
      </div>
    ))}
  </div>;
}
