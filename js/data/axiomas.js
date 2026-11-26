/*
 * Base lógica y axiomática extraída de:
 * "Demostraciones en geometría euclidiana con los métodos de la lógica"
 * (Proyecto Yam Lecum — libro_demostraciones_geometria.pdf, Capítulos 1 a 4).
 */
(function (root) {
    'use strict';

    const AXIOMAS = [
        {
            sigla: 'I1',
            nombre: 'Incidencia 1',
            enunciado: 'Por dos puntos distintos pasa una y solo una recta.',
            ejemplo: 'Si $A \\neq B$, existe una única recta $\\overleftrightarrow{AB}$.'
        },
        {
            sigla: 'I2',
            nombre: 'Incidencia 2',
            enunciado: 'Toda recta tiene al menos dos puntos; existen tres puntos no colineales.',
            ejemplo: 'Garantiza puntos auxiliares sobre una recta o fuera de ella.'
        },
        {
            sigla: 'R',
            nombre: 'Postulado de la regla',
            enunciado: 'Los puntos de una recta se corresponden biunívocamente con $\\mathbb{R}$ de modo que la distancia entre dos puntos es $|x_2 - x_1|$. Se puede elegir $A \\mapsto 0$ y otro punto $B$ con coordenada positiva.',
            ejemplo: 'Permite construir segmentos de longitud dada y hallar coordenadas del punto medio.'
        },
        {
            sigla: 'E',
            nombre: 'Estar entre',
            enunciado: '$A\\text{-}B\\text{-}C$ ($B$ está entre $A$ y $C$) si $A, B, C$ son colineales y distintos y $AB + BC = AC$. En coordenadas: $b$ está entre $a$ y $c$.',
            ejemplo: 'Adición de segmentos colineales y orden en la recta.'
        },
        {
            sigla: 'SP',
            nombre: 'Separación del plano',
            enunciado: 'Toda recta $\\ell$ divide al plano en dos semiplanos convexos: si $P$ y $Q$ están en lados opuestos, el segmento $\\overline{PQ}$ corta a $\\ell$.',
            ejemplo: 'Garantiza intersecciones entre segmentos y rectas (clave en reflexión y Pasch).'
        },
        {
            sigla: 'T',
            nombre: 'Postulado del transportador',
            enunciado: 'A cada ángulo corresponde una medida en $(0, 180)$. Dado un rayo $\\overrightarrow{AB}$ y un semiplano de borde $\\overleftrightarrow{AB}$, para cada $r \\in (0, 180)$ existe un único rayo $\\overrightarrow{AC}$ en ese semiplano con $m\\angle BAC = r$.',
            ejemplo: 'Permite copiar ángulos, construir bisectrices ($r/2$) y perpendiculares ($90^\\circ$).'
        },
        {
            sigla: 'TI',
            nombre: 'Medida e interior',
            enunciado: 'Si $C$ y $D$ están del mismo lado de $\\overleftrightarrow{AB}$, entonces $D$ está en el interior de $\\angle BAC$ si y solo si $m\\angle BAD < m\\angle BAC$.',
            ejemplo: 'Determina cuándo un rayo auxiliar cae dentro de un ángulo.'
        },
        {
            sigla: 'AA',
            nombre: 'Adición de ángulos',
            enunciado: 'Si $D$ está en el interior de $\\angle ABC$, entonces $m\\angle ABD + m\\angle DBC = m\\angle ABC$.',
            ejemplo: 'Descompone y suma ángulos adyacentes con interior disjunto.'
        },
        {
            sigla: 'PL',
            nombre: 'Par lineal',
            enunciado: 'Si dos ángulos forman un par lineal (comparten un lado y los otros dos son rayos opuestos), son suplementarios: sus medidas suman $180^\\circ$.',
            ejemplo: 'Si además son congruentes, cada uno mide $90^\\circ$ (ángulo recto).'
        },
        {
            sigla: 'LAL',
            nombre: 'Criterio Lado–Ángulo–Lado',
            enunciado: 'Si dos lados y el ángulo comprendido de un triángulo son congruentes con los de otro, los triángulos son congruentes.',
            ejemplo: 'Único criterio de congruencia aceptado como axioma; de él se demuestran ALA, LLL y LAA.'
        },
        {
            sigla: 'P',
            nombre: 'Postulado de Playfair (paralelas)',
            enunciado: 'Por un punto exterior a una recta pasa una y solo una paralela a ella.',
            ejemplo: 'Marca la frontera euclidiana: hace posible la suma $180^\\circ$, los recíprocos de alternos internos y las bases medias.'
        }
    ];

    const METODOS = [
        { sigla: 'CON', nombre: 'Constructiva y auxiliares', esquema: 'Trazar un objeto auxiliar y razonar sobre él', uso: 'Cuando faltan triángulos que comparar: prolongar medianas, reflejar puntos, trazar paralelas o diagonales.' },
        { sigla: 'EXU', nombre: 'Existencia y unicidad', esquema: 'Construir uno ($\\exists$); si hubiera dos, coinciden ($!$)', uso: 'Enunciados de tipo «existe uno y solo uno»: punto medio, bisectriz, perpendicular.' },
        { sigla: 'AS', nombre: 'Análisis y síntesis', esquema: 'Suponer resuelto, retroceder; luego construir y probar hacia delante', uso: 'Problemas de construcción geométrica y lugares geométricos.' },
        { sigla: 'DIR', nombre: 'Directa', esquema: 'Suponer $p$, encadenar inferencias hasta $q$', uso: 'La hipótesis da directamente el material para deducir la tesis.' },
        { sigla: 'CR', nombre: 'Contrarrecíproca', esquema: 'Suponer $\\neg q$, llegar a $\\neg p$', uso: 'Cuando la tesis es negación/desigualdad o $\\neg q$ aporta más estructura.' },
        { sigla: 'RA', nombre: 'Reducción al absurdo', esquema: 'Suponer $p \\land \\neg q$ y llegar a una contradicción', uso: 'Unicidad, «no se cortan», «no puede haber dos…», desigualdades estrictas.' },
        { sigla: 'CAS', nombre: 'Por casos', esquema: '$p \\equiv p_1 \\lor p_2 \\lor \\dots$, probar cada caso', uso: 'Figuras con varias posiciones posibles (dentro, sobre o fuera).' },
        { sigla: 'BIC', nombre: 'Doble implicación', esquema: 'Probar $p \\Rightarrow q$ y $q \\Rightarrow p$', uso: 'Caracterizaciones («si y solo si») y lugares geométricos.' },
        { sigla: 'CEJ', nombre: 'Contraejemplo', esquema: 'Exhibir un caso con $p$ verdadera y $q$ falsa', uso: 'Refutar un «para todo» o una recíproca falsa (p. ej. criterio LLA).' },
        { sigla: 'IND', nombre: 'Inducción matemática', esquema: 'Probar $P(n_0)$ y $P(k) \\Rightarrow P(k+1)$', uso: 'Resultados que dependen de $n$: suma de ángulos en polígonos de $n$ lados.' }
    ];

    const REGLAS_INFERENCIA = [
        { sigla: 'MP', nombre: 'Modus ponens', esquema: '$p \\Rightarrow q,\\; p \\vdash q$', uso: 'Aplicar un teorema cuya hipótesis se cumple.' },
        { sigla: 'MT', nombre: 'Modus tollens', esquema: '$p \\Rightarrow q,\\; \\neg q \\vdash \\neg p$', uso: 'Descartar una posibilidad.' },
        { sigla: 'SH', nombre: 'Silogismo hipotético', esquema: '$p \\Rightarrow q,\\; q \\Rightarrow r \\vdash p \\Rightarrow r$', uso: 'Encadenar teoremas sucesivos.' },
        { sigla: 'SD', nombre: 'Silogismo disyuntivo', esquema: '$p \\lor q,\\; \\neg p \\vdash q$', uso: 'Eliminar casos imposibles (p. ej. tricotomía).' },
        { sigla: 'S', nombre: 'Simplificación', esquema: '$p \\land q \\vdash p$', uso: 'Extraer una componente de la hipótesis.' },
        { sigla: 'C', nombre: 'Conjunción', esquema: '$p,\\; q \\vdash p \\land q$', uso: 'Reunir las tres condiciones de un criterio (LAL, ALA, LLL).' },
        { sigla: 'CAS', nombre: 'Prueba por casos', esquema: '$p \\lor q,\\; p \\Rightarrow r,\\; q \\Rightarrow r \\vdash r$', uso: 'Cubrir varias configuraciones geométricas.' },
        { sigla: 'SUS', nombre: 'Sustitución', esquema: '$a = b,\\; P(a) \\vdash P(b)$', uso: 'Reemplazar longitudes o medidas de ángulos iguales.' }
    ];

    const PROTOCOLO_YAM_LECUM = [
        { paso: 1, titulo: 'Percepción', descripcion: 'Escribir la hipótesis y la tesis en símbolos; quedarse solo con los objetos geométricos relevantes (lo demás es ruido).' },
        { paso: 2, titulo: 'Objetivo y costo', descripcion: 'Identificar la forma lógica de la tesis ($\\Rightarrow, \\Leftrightarrow, \\forall, \\exists!, \\neg$): determina el método de ataque.' },
        { paso: 3, titulo: 'Modelo del mundo', descripcion: 'Consultar la base citable: axiomas (Cap. 3), definiciones y teoremas ya demostrados sin circularidad.' },
        { paso: 4, titulo: 'Plan (Auxiliares)', descripcion: 'Elegir el método con la Tabla 2.1; hacer análisis hacia atrás si hace falta y trazar los elementos auxiliares.' },
        { paso: 5, titulo: 'Simulación y verificación', descripcion: 'Comprobar la afirmación dinámicamente en GeoGebra moviendo los puntos libres; luego revisar que cada paso tenga justificación citable.' },
        { paso: 6, titulo: 'Respuesta en dos columnas', descripcion: 'Redactar la demostración formal en dos columnas (Afirmación | Justificación) terminando exactamente en la tesis.' }
    ];

    const DEFINICIONES = [
        { termino: 'Segmentos congruentes', texto: '$\\overline{AB} \\cong \\overline{CD}$ significa que tienen la misma longitud ($AB = CD$).' },
        { termino: 'Punto medio', texto: '$M$ es punto medio de $\\overline{AB}$ si $A\\text{-}M\\text{-}B$ y $AM = MB$.' },
        { termino: 'Bisectriz de un ángulo', texto: 'Rayo interior $\\overrightarrow{AD}$ de $\\angle BAC$ tal que $m\\angle BAD = m\\angle DAC$.' },
        { termino: 'Rectas perpendiculares', texto: '$m \\perp \\ell$ si se cortan formando un ángulo recto ($90^\\circ$).' },
        { termino: 'Mediatriz de un segmento', texto: 'Recta perpendicular a $\\overline{AB}$ que pasa por su punto medio $M$.' },
        { termino: 'Mediana de un triángulo', texto: 'Segmento que une un vértice con el punto medio del lado opuesto.' },
        { termino: 'Ángulo externo', texto: 'En $\\triangle ABC$ con $B\\text{-}C\\text{-}D$, es $\\angle ACD$; sus interiores no adyacentes son $\\angle A$ y $\\angle B$.' },
        { termino: 'Rectas paralelas', texto: '$\\ell \\parallel m$ si $\\ell = m$ o si $\\ell \\cap m = \\emptyset$.' },
        { termino: 'Base media', texto: 'Segmento que une los puntos medios de dos lados de un triángulo (o de los lados no paralelos de un trapecio).' }
    ];

    root.LibroAxiomas = {
        AXIOMAS,
        METODOS,
        REGLAS_INFERENCIA,
        PROTOCOLO_YAM_LECUM,
        DEFINICIONES
    };
})(window);
