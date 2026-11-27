# GeoGebra PINCEL · Evaluación 01 + 02 — Demostraciones Constructivas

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
│   │   ├── teoremas.js      # 25 teoremas constructivos interactivos paso a paso (Capítulos 5 al 9) + catálogo de capítulos 5–13
│   │   ├── evaluacion01.js  # Evaluación Constructiva 01: 40 retos (E1–E40, 8 por capítulo, Caps. 5–9)
│   │   └── evaluacion02.js  # Evaluación Constructiva 02: 120 retos nuevos (E41–E160, Caps. 5–13), sin duplicar la 01
│   ├── pincel.js            # Capa HTML5 Canvas Pincel sobre GeoGebra con persistencia y exportación combinada
│   ├── geogebraManager.js   # Applet GeoGebra Geometría + motor de verificación constructiva independiente de nombres
│   └── app.js               # Controlador de vistas, calificación y exportación (PDF/CSV/JSON)
└── lib/
    └── katex/               # Renderizado matemático local (funciona sin conexión para fórmulas)
```

## Funcionalidades principales

1. **Evaluación Constructiva (160 retos — 1600 pts / escala 0.0 a 5.0):**
   - **Evaluación 01 (E1–E40):** 8 retos por capítulo de los Caps. 5–9 (elementos básicos, congruencia, desigualdades, paralelismo y cuadriláteros).
   - **Evaluación 02 (E41–E160):** 120 retos adicionales sobre construcciones geométricas, redactados desde los capítulos fuente del libro y verificados para no repetir ningún teorema/proposición ya evaluado:
     - Cap. 5 (§1 Elementos básicos): E41–E52 · Cap. 6 (§2 Congruencia): E53–E64 · Cap. 7 (§3 Desigualdades): E65–E74 · Cap. 8 (§4 Paralelismo): E75–E86 · Cap. 9 (§5 Cuadriláteros): E87–E100.
     - Cap. 10 (§6 Circunferencia): E101–E120 · Cap. 11 (§7 Semejanza): E121–E132 · Cap. 12 (§8 Áreas): E133–E142 · Cap. 13 (§9 Lugares geométricos y puntos notables): E143–E160.
   - **Parte A — Construcción en GeoGebra (5 pts/reto):** verificación geométrica automática independiente del nombre de los objetos construidos por el estudiante, con lista de sub-objetivos. El motor resuelve objetivos exactos: puntos medios, pies de altura, bisectrices, paralelas/perpendiculares, reflexiones, intersecciones de rectas y de circunferencias, puntos de tangencia, divisiones en razón dada, rotaciones y los puntos notables (circuncentro, incentro, baricentro, ortocentro).
   - **Parte B — Demostración Lógica (5 pts/reto):** selección del método según la Tabla 2.1 (`CON`, `EXU`, `AS`, `DIR`, `CR`, `RA`, `CAS`, `BIC`, `CEJ`, `IND`) y completado de justificaciones en la tabla en dos columnas (`Afirmación | Justificación`), fiel a las demostraciones del libro.
   - Soporta modalidad **Práctica guiada** (pistas, construcción guía y retroalimentación inmediata) y **Examen evaluativo**.
   - **Clasificación con pestañas y subpestañas:** filtro por capítulo (pestañas `Cap. 5` a `Cap. 13`) y, dentro de cada capítulo, subpestañas por tema (p. ej. *Tangentes*, *Ángulos inscritos*, *Ortocentro, baricentro y recta de Euler*); la tarjeta de cada reto muestra su etiqueta de tema.
   - **Calidad verificada:** los 120 retos de la Evaluación 02 fueron auditados con un simulador de GeoGebra (mini-intérprete de comandos en Node) que ejecuta cada construcción guía y confirma que supera sus propios checks (226/226), además de aserciones geométricas sobre cada figura de hipótesis (puntos sobre la circunferencia, isósceles, ángulos rectos, puntos medios, proporciones).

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
