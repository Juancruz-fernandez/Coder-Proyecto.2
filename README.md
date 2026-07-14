# Elite Point Basketball Academy

Sitio web institucional para una academia de básquet ficticia. Proyecto final del curso de Desarrollo Web.

## Tecnologías Utilizadas

- **HTML5** - Estructura semántica
- **CSS3** - Estilos, Flexbox, Grid, Animaciones
- **Bootstrap 5** - Framework CSS responsive
- **SASS/SCSS** - Preprocesador de estilos
- **JavaScript** - Interactividad
- **Git/GitHub** - Control de versiones

## Estructura del Proyecto

```
elite-point-basketball/
├── index.html
├── pages/
│   ├── nosotros.html
│   ├── programas.html
│   ├── instalaciones.html
│   └── contacto.html
├── scss/
│   ├── style.scss
│   ├── _variables.scss
│   ├── _mixins.scss
│   ├── _header.scss
│   ├── _footer.scss
│   ├── _home.scss
│   ├── _nosotros.scss
│   ├── _programas.scss
│   ├── _instalaciones.scss
│   └── _contacto.scss
├── css/
│   └── style.css
├── assets/
│   └── img/
├── js/
│   └── main.js
└── README.md
```

## Funcionalidades

- Diseño 100% Responsive (Mobile First)
- Navbar fija con efecto de scroll
- Animaciones CSS (hover, transiciones, transforms)
- Flexbox para layouts de tarjetas
- CSS Grid para galerías
- Bootstrap personalizado
- Variables y Mixins SCSS
- SEO básico implementado
- Formulario de contacto
- Botón "Volver arriba"

## Desarrollo SASS

### Variables
Colores, tipografías, espaciados y breakpoints definidos en `_variables.scss`.

### Mixins
- `flex-center`, `flex-between` - Flexbox utilities
- `btn-primary`, `btn-outline` - Botones reutilizables
- `card-base`, `card-dark` - Tarjetas base
- `section-padding`, `section-dark` - Secciones
- `respond-to` - Media queries responsivas

### Partials
Cada página tiene su archivo SCSS parcial importado en `style.scss`.

## Instalación

### Requisitos
- [Node.js](https://nodejs.org/) (para compilar SASS)
- [Git](https://git-scm.com/)

### Pasos

1. Clonar el repositorio:
```bash
git clone https://github.com/tu-usuario/elite-point-basketball.git
```

2. Instalar SASS:
```bash
npm install -g sass
```

3. Compilar SCSS:
```bash
sass scss/style.scss css/style.css --watch
```

4. Abrir `index.html` en el navegador.

## Despliegue

### Netlify
1. Crear cuenta en [Netlify](https://www.netlify.com/)
2. Conectar repositorio de GitHub
3. Configurar build command: `sass scss/style.scss css/style.css`
4. Directorio de publicación: `/` (raíz)

### Vercel
1. Crear cuenta en [Vercel](https://vercel.com/)
2. Importar repositorio de GitHub
3. Framework preset: Otro
4. Build command: `sass scss/style.scss css/style.css`
5. Output directory: `/`

## Commits Sugeridos

1. `feat: estructura inicial del proyecto`
2. `feat: maquetación HTML de todas las páginas`
3. `style: estilos CSS con Flexbox y Grid`
4. `feat: integración de Bootstrap 5`
5. `feat: migración a SASS/SCSS`
6. `style: diseño responsive mobile first`
7. `feat: animaciones CSS y transiciones`
8. `feat: SEO básico y meta tags`
9. `fix: optimización y ajustes finales`

## Autor

Elite Point Basketball Academy - Proyecto Académico 2026

## Licencia

Este es un proyecto académico. No tiene licencia de uso comercial.
