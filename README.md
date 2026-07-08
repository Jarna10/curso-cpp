# Curso Interactivo de C++

Sitio web estático orientado a ejercicios de C++ para publicar en GitHub Pages.

## Estructura

```text
/
├── index.html
├── css/
│   └── estilos.css
├── js/
│   └── app.js
├── ejercicios/
│   └── saludo.html
├── codigos/
│   └── saludo.cpp
└── README.md
```

## Publicar en GitHub Pages

1. Sube estos archivos al repositorio.
2. En GitHub, abre **Settings > Pages**.
3. En **Build and deployment**, selecciona:
   - **Source:** `Deploy from a branch`
   - **Branch:** `main` (o la rama que uses) y carpeta `/ (root)`.
4. Guarda los cambios y espera la URL pública del sitio.

## Agregar nuevos ejercicios

1. Crea un nuevo archivo HTML dentro de `ejercicios/` (por ejemplo: `suma.html`).
2. Crea el código C++ correspondiente dentro de `codigos/` (por ejemplo: `suma.cpp`).
3. En la página del ejercicio, define en `<body>` el atributo `data-codigo-path` con la ruta del `.cpp`.
4. Agrega un enlace al nuevo ejercicio desde `index.html`.

## Dónde se almacenan los archivos `.cpp`

Todos los archivos fuente C++ de los ejercicios se guardan en la carpeta `codigos/`.
