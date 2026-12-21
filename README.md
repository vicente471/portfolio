# Vicente Santos Varas — Portfolio académico y profesional

Sitio personal de investigación y desarrollo de software. Presenta líneas de investigación, docencia, formación académica, experiencia en I+D y proyectos de ingeniería.

## Desarrollo local

```sh
npm ci
npm run dev
npm run lint
npm run build
```

El contenido principal está en `src/App.jsx`. Los recursos existentes (fotografía, imágenes, CV y tesis) se conservan en `public/`.

## Mantenimiento académico

- Incorporar identificadores ORCID y perfiles bibliográficos cuando estén verificados.
- Añadir publicaciones con referencia completa, DOI y enlace al editor cuando corresponda.
- Distinguir manuscritos en preparación, artículos aceptados y publicaciones ya disponibles.
- Actualizar el CV PDF y el estado del programa doctoral cuando corresponda.

## Despliegue

El sitio utiliza Vite, React y Tailwind CSS. El comando existente `npm run deploy` genera y publica la versión estática; revisar los cambios y verificar el build antes de desplegar en el dominio configurado.
