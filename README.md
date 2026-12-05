# Nexora / Dev Studio

Portal de proyectos estático, adaptado de la estructura conceptual de `Plantilla FanBase.zip` (Ichiruki): encabezado, hero, tarjetas y páginas secundarias.

## Uso

Abre `index.html` para ver la estructura visual. Para que los módulos ES funcionen de manera fiable, utiliza un servidor HTTP local (por ejemplo, la extensión Live Server de VS Code o `python -m http.server 8000`) y visita `http://localhost:8000`.

No requiere npm, Node.js, compilación ni dependencias externas.

## Personalización

1. **Marca:** reemplaza `NEXORA`, `Nexora` y `Dev Studio` en los tres HTML y en el README. Ajusta el monograma `N`.
2. **Proyectos:** edita `js/projects.js`. Cada entrada tiene nombre, categoría, descripción, etiquetas, icono, color, destacado, estado, `demoUrl` y `repoUrl`.
3. **Enlaces:** `demoUrl` y `repoUrl` empiezan en `null` para evitar enlaces inventados. Pon las URL reales cuando publiques las apps.
4. **GitHub:** cambia los enlaces `https://github.com/` en los HTML por tu perfil real.
5. **Colores:** cambia las variables CSS en `css/styles.css`.

## Publicación en GitHub Pages

Sube el contenido de esta carpeta a la raíz de tu repositorio. En GitHub, ve a **Settings → Pages → Build and deployment → Deploy from a branch**, selecciona `main` y `/ (root)` y guarda. Usa la URL que GitHub Pages muestre cuando termine el despliegue.

Los enlaces internos son relativos, por lo que funcionan tanto en un sitio de usuario (`usuario.github.io`) como en un sitio de proyecto (`usuario.github.io/repositorio/`).

## Estructura

- `index.html`: inicio y destacados.
- `proyectos.html`: catálogo con buscador y filtros.
- `sobre-mi.html`: presentación del estudio.
- `css/styles.css`: estilos y diseño adaptable.
- `js/projects.js`: datos editables.
- `js/main.js`: renderizado, navegación móvil y filtros.

## Notas

Los nombres y estados son configurables. No se han incluido imágenes ni logotipos con derechos de terceros. La marca Nexora es un nombre provisional, no una comprobación de disponibilidad comercial.
