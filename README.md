# Eval_U3A_Astorga - Landing Page Centro de Negocios Santiago

Proyecto académico correspondiente a la Evaluación Sumativa Unidad 3. La solución actualiza una landing page para el Centro de Negocios Santiago de SERCOTEC usando React, Vite, Bootstrap, componentes reutilizables y consumo de datos mediante API/CMS simulado.

## Integrantes
- Kathleen Macaya
- Ivan Astorga
- Brian Varas

## Tecnologías utilizadas
- React
- Vite
- Bootstrap 5
- Bootstrap Icons
- Axios
- JSON Server
- Git y GitHub

## Estructura del proyecto
```text
src/
├── components/
│   ├── Navbar.jsx
│   ├── ServiceCard.jsx
│   ├── TestimonialCarousel.jsx
│   ├── ContactForm.jsx
│   └── FAQ.jsx
├── pages/
│   └── Home.jsx
├── services/
│   └── api.js
├── data/
│   └── localData.json
├── App.jsx
├── main.jsx
└── styles.css
```

## Instalación
```bash
npm install
npm run dev
```

## Ejecutar API/CMS simulado
En una segunda terminal:
```bash
npm run api
```
La API queda disponible en:
```text
http://localhost:3001
```

## Endpoints
- `/nosotros`
- `/servicios`
- `/faq`
- `/testimonios`

## Uso de componentes
### ServiceCard
Componente reutilizable que recibe un servicio con imagen, título y descripción. El botón completa automáticamente el campo servicio del formulario.

```jsx
<ServiceCard servicio={servicio} onContact={handleContact} />
```

### TestimonialCarousel
Carrusel responsive de testimonios con controles accesibles.

```jsx
<TestimonialCarousel testimonios={testimonios} />
```

### ContactForm
Formulario con validación de cliente, campo antirobot, mensajes de error y campo de servicio desplegable. El listado del desplegable se alimenta desde los mismos servicios cargados por la API/CMS simulado.

```jsx
<ContactForm selectedService={selectedService} servicios={servicios} />
```

## Gestión colaborativa con Git
Ramas sugeridas:
```text
main
develop
feature/navbar
feature/services
feature/contact-form
feature/api-content
feature/documentation
```

Commits sugeridos:
```text
feat: create reusable service card component
feat: add testimonial carousel
feat: implement API data consumption
feat: add contact form validations
fix: improve accessibility labels
```

## Buenas prácticas
Ver archivo:
```text
docs/BUENAS_PRACTICAS.md
```

## Retrospectiva
Ver archivo:
```text
docs/RETROSPECTIVA.md
```

## Seguridad del formulario
La solución incluye validación del lado del cliente, campo antirobot y estructura preparada para validación del servidor. En producción se recomienda conectar el formulario a un backend y usar reCAPTCHA o hCaptcha.

## Optimización
- Imágenes con `loading="lazy"`.
- Componentes reutilizables.
- Build con Vite.
- Diseño responsive.
