# GeoGebra PINCEL · Evaluación 01 — Demostraciones Constructivas

Aplicación web interactiva (HTML, CSS y JavaScript puro) para el estudio y la evaluación de **demostraciones constructivas en geometría euclidiana plana**, basada fielmente en el libro:

> *Demostraciones en geometría euclidiana con los métodos de la lógica* — Proyecto Yam Lecum (`libro_demostraciones_geometria.pdf`).

## Estructura del proyecto

```text
Geogebra_PINCEL_evaluacion_01/
├── index.html               # Interfaz principal de la aplicación
├── css/
│   └── styles.css           # Diseño académico, barra Pincel, tablas dos columnas e impresión PDF
├── js/
│   ├── data/
│   │   ├── axiomas.js       # Parte I (Caps. 1–4): 11 Axiomas (I1–P), Definiciones, Reglas de inferencia, Tabla 2.1 y Protocolo Yam Lecum
│   │   ├── teoremas.js      # 25 teoremas constructivos interactivos paso a paso (Capítulos 5 al 9)
│   │   └── evaluacion01.js  # Evaluación Constructiva 01: 40 retos (8 por capítulo)
│   ├── pincel.js            # Capa HTML5 Canvas Pincel sobre GeoGebra con persistencia y exportación combinada
│   ├── geogebraManager.js   # Applet GeoGebra Geometría + motor de verificación constructiva independiente de nombres
│   └── app.js               # Controlador de vistas, calificación y exportación (PDF/CSV/JSON)
└── lib/
    └── katex/               # Renderizado matemático local (funciona sin conexión para fórmulas)
```

## Funcionalidades principales

1. **Evaluación Constructiva 01 (40 retos — 400 pts / escala 0.0 a 5.0):**
   - Cubre los 5 capítulos geométricos del libro con filtro por capítulo (8 retos por capítulo): Cap. 5 (`E1, E2, E11, E12, E21–E24`), Cap. 6 (`E3, E4, E13, E14, E25–E28`), Cap. 7 (`E5, E6, E15, E16, E29–E32`), Cap. 8 (`E7, E8, E17, E18, E33–E36`) y Cap. 9 (`E9, E10, E19, E20, E37–E40`).
   - **Parte A — Construcción en GeoGebra (5 pts/reto):** verificación geométrica automática independiente del nombre de los objetos construidos por el estudiante, con lista de sub-objetivos.
   - **Parte B — Demostración Lógica (5 pts/reto):** selección del método según la Tabla 2.1 (`CON`, `EXU`, `AS`, etc.) y completado de justificaciones en la tabla en dos columnas (`Afirmación | Justificación`).
   - Soporta modalidad **Práctica guiada** (pistas, construcción guía y retroalimentación inmediata) y **Examen evaluativo**.

2. **Capa PINCEL sobre GeoGebra:**
   - Alternancia instantánea entre **Modo Construir (GeoGebra)** (`Alt+G`) y **Modo Pincel (Anotar)** (`Alt+P`).
   - Herramientas: pincel libre, resaltador translúcido de ángulos/regiones, línea auxiliar punteada, flecha de inferencia, circunferencia/arco y borrador exclusivo de la capa Pincel.
   - Paleta semántica (rojo tesis, azul hipótesis, verde auxiliar, ámbar ángulos, violeta triángulos), deshacer/rehacer (`Ctrl+Z`/`Ctrl+Y`), persistencia independiente por reto/teorema y **captura PNG combinada (GeoGebra + Pincel)**.

3. **Laboratorio del Libro (25 teoremas constructivos):**
   - Reproducción paso a paso de cada teorema en GeoGebra sincronizada con la tabla de demostración en dos columnas (5–6 teoremas por capítulo, desde `T1.5` hasta `T5.33`).
   - Métricas vivas que se actualizan en tiempo real al arrastrar los puntos base (Paso 5 del Protocolo Yam Lecum: simulación y verificación).

4. **Base Citable y Reporte de Resultados:**
   - Panel lateral rápido **«Axiomas (I1–P)»** accesible en cualquier momento.
   - Pantalla de **Resultados** con nota final, desglose por reto, miniaturas de evidencia GeoGebra+Pincel y exportación a **PDF (Imprimir)**, **CSV** y **JSON**.

## Cómo abrir la aplicación

Puede abrir `index.html` directamente en un navegador moderno (Chrome, Edge, Firefox) o servir la carpeta localmente:

```bash
cd Geogebra_PINCEL_evaluacion_01
python3 -m http.server 8080
# Abrir http://localhost:8080
```

> Nota: la carga de GeoGebra requiere conexión a internet (`https://www.geogebra.org/apps/deployggb.js`). El renderizado matemático KaTeX y la capa Pincel son 100% locales.
