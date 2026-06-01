# Guía de buenas prácticas del framework

## Convenciones de nomenclatura
- Componentes en PascalCase: `ServiceCard.jsx`, `ContactForm.jsx`.
- Funciones y variables en camelCase: `handleSubmit`, `selectedService`.
- Archivos de servicios en minúscula: `api.js`.

## Estructura de archivos
- `components/`: componentes reutilizables.
- `pages/`: vistas principales.
- `services/`: consumo de API.
- `data/`: respaldo local de datos.
- `docs/`: documentación del proyecto.

## Accesibilidad
- Usar etiquetas `label` asociadas a inputs.
- Agregar `alt` descriptivo en imágenes.
- Mantener contraste adecuado.
- Permitir navegación por teclado.
- Usar `aria-label` en botones de carrusel y menú.

## Usabilidad
- Formularios simples y con mensajes de error claros.
- Botones visibles y textos comprensibles.
- Diseño responsive para móvil y escritorio.
- Secciones ordenadas: inicio, nosotros, servicios, testimonios, FAQ y contacto.

## Seguridad
- Validación del lado del cliente.
- Validación del lado del servidor como medida obligatoria en producción.
- Campo antirobot simulado; en producción se recomienda Google reCAPTCHA o hCaptcha.
- No exponer claves privadas en el frontend.

## Rendimiento
- Imágenes con `loading="lazy"`.
- Uso de componentes reutilizables para evitar duplicación.
- Build optimizado con Vite.

## Mejora aplicada al formulario
- El campo `servicio` se implementa como lista desplegable (`select`) para evitar errores de escritura.
- Las opciones del desplegable se alimentan desde los servicios cargados por la API/CMS simulado.
- El botón “Contáctanos” de cada tarjeta mantiene la selección automática del servicio en el formulario.
