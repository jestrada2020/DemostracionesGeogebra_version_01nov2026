/*
 * Banco de la Evaluación Constructiva 01 (10 retos — 2 por cada capítulo del libro).
 * Basado fielmente en: "Demostraciones en geometría euclidiana con los métodos de la lógica"
 * (libro_demostraciones_geometria.pdf, Capítulos 5 al 9).
 *
 * Cada reto evalúa:
 *   - Parte A (5 pts): Construcción geométrica en GeoGebra (verificación dinámica independiente del nombre de objetos).
 *   - Parte B (5 pts): Demostración lógica (identificación del método + justificaciones en tabla de dos columnas).
 *   - Evidencia visual opcional: anotaciones del Pincel + captura de GeoGebra.
 */
(function (root) {
    'use strict';

    const EVALUACION_01 = [
        // ==================== RETO 1 (Cap. 5 — T1.6) ====================
        {
            id: 'E1',
            numero: 1,
            refLibro: 'T1.6 (Cap. 5, pág. 11)',
            capitulo: 'cap5',
            titulo: 'Construcción del punto medio',
            metodoCorrecto: 'EXU',
            opcionesMetodo: ['EXU', 'CON', 'RA', 'CEJ'],
            enunciado: 'Dado el segmento $\\overline{AB}$, construya su único punto medio $M$ en GeoGebra y complete las justificaciones de la demostración de existencia y unicidad.',
            hipotesis: 'Segmento $\\overline{AB}$ con $A \\neq B$.',
            tesis: '$\\exists!\\, M : A\\text{-}M\\text{-}B$ y $AM = MB$.',
            consignaGeoGebra: 'Construye el punto medio $M$ del segmento $\\overline{AB}$ (puedes usar la herramienta «Medio o Centro», o regla y compás con dos circunferencias centradas en $A$ y $B$).',
            pistaHerramientas: 'Sugerencia GeoGebra: usa «Medio o Centro» sobre $\\overline{AB}$, o traza Circunferencia(A, B), Circunferencia(B, A), une sus intersecciones y halla el corte con $\\overline{AB}$.',
            coordSystem: [-6, 6, -4, 4],
            initialCommands: [
                'A = (-3, -1)',
                'B = (3, 1)',
                'sAB = Segment(A, B)'
            ],
            fixedObjects: ['A', 'B'],
            initialStyles: {
                A: { color: [37, 99, 235] },
                B: { color: [37, 99, 235] },
                sAB: { color: [37, 99, 235], thickness: 4 }
            },
            guideCommands: [
                'c1_g = Circle(A, B)',
                'c2_g = Circle(B, A)',
                'I1_g = Intersect(c1_g, c2_g, 1)',
                'I2_g = Intersect(c1_g, c2_g, 2)',
                'med_g = Line(I1_g, I2_g)',
                'M_g = Intersect(med_g, sAB)'
            ],
            checks: [
                {
                    id: 'mid_AB',
                    label: 'Punto medio M de AB ubicado en el centro del segmento',
                    type: 'pointNear',
                    target: { kind: 'midpoint', a: 'A', b: 'B' },
                    tolerance: 0.16
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: 'Colocamos coordenadas sobre $\\overleftrightarrow{AB}$ con $A \\mapsto 0$ y $B \\mapsto b > 0$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'R (colocación de la regla)',
                    opciones: [
                        'R (colocación de la regla)',
                        'T (Postulado del transportador)',
                        'P (Playfair)',
                        'LAL'
                    ]
                },
                {
                    num: 2,
                    afirmacion: 'Sea $M$ el punto de coordenada $b/2$; entonces $AM = b/2$, $MB = b/2$ y $AM + MB = b = AB$.',
                    justificacionFija: 'R (biyección con $\\mathbb{R}$)'
                },
                {
                    num: 3,
                    afirmacion: 'Se cumple $A\\text{-}M\\text{-}B$ y $AM = MB$: $M$ es punto medio (existencia).',
                    justificacionFija: null,
                    respuestaCorrecta: 'Paso 2, Def. E y Def. punto medio',
                    opciones: [
                        'Paso 2, Def. E y Def. punto medio',
                        'SP (separación del plano)',
                        'PL (par lineal)',
                        'T1.15 (opuestos por el vértice)'
                    ]
                },
                {
                    num: 4,
                    afirmacion: 'Si $M\'$ (coordenada $x$) es punto medio, $0 < x < b$ y $x = b - x$, luego $x = b/2$ y $M\' = M$ (unicidad).',
                    justificacionFija: null,
                    respuestaCorrecta: 'Def. punto medio, E y biyección de R',
                    opciones: [
                        'Def. punto medio, E y biyección de R',
                        'I2 (Incidencia 2)',
                        'AA (adición de ángulos)',
                        'T2.2 (triángulo isósceles)'
                    ]
                }
            ]
        },

        // ==================== RETO 2 (Cap. 5 — T1.22) ====================
        {
            id: 'E2',
            numero: 2,
            refLibro: 'T1.22 (Cap. 5, pág. 16)',
            capitulo: 'cap5',
            titulo: 'Bisectriz de un ángulo',
            metodoCorrecto: 'EXU',
            opcionesMetodo: ['EXU', 'CAS', 'IND', 'CR'],
            enunciado: 'Dado el ángulo $\\angle BAC$, construya su bisectriz en GeoGebra y complete la demostración de existencia y unicidad.',
            hipotesis: '$\\angle BAC$ con medida $m\\angle BAC = r$.',
            tesis: '$\\exists!\\, \\overrightarrow{AD}$ interior con $m\\angle BAD = m\\angle DAC$.',
            consignaGeoGebra: 'Construye la bisectriz del ángulo $\\angle BAC$ (recta, semirrecta o segmento desde $A$ que divide a $\\angle BAC$ en dos ángulos congruentes).',
            pistaHerramientas: 'Sugerencia GeoGebra: selecciona la herramienta «Bisectriz» y haz clic en los puntos $B$, $A$, $C$ en ese orden (o construye con compás dos arcos iguales).',
            coordSystem: [-4, 6, -3, 5.5],
            initialCommands: [
                'A = (-2, -1)',
                'B = (4.5, -1)',
                'C = (1, 3.8)',
                'rAB = Ray(A, B)',
                'rAC = Ray(A, C)'
            ],
            fixedObjects: ['A', 'B', 'C'],
            initialStyles: {
                rAB: { color: [37, 99, 235], thickness: 3 },
                rAC: { color: [37, 99, 235], thickness: 3 }
            },
            guideCommands: [
                'bis_g = AngleBisector(B, A, C)'
            ],
            checks: [
                {
                    id: 'bisector_BAC',
                    label: 'Recta, rayo o segmento bisectriz del ángulo ∠BAC pasando por A',
                    type: 'linearThroughTwo',
                    p1: { kind: 'point', name: 'A' },
                    p2: { kind: 'bisectorPoint', b: 'B', vertex: 'A', c: 'C', dist: 2.0 },
                    tolerance: 0.14
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: 'Sea $\\overrightarrow{AD}$ el rayo en el lado de $C$ respecto de $\\overleftrightarrow{AB}$ con $m\\angle BAD = r/2$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T (Postulado del transportador)',
                    opciones: [
                        'T (Postulado del transportador)',
                        'R (Postulado de la regla)',
                        'LAL',
                        'P (Playfair)'
                    ]
                },
                {
                    num: 2,
                    afirmacion: 'Como $r/2 < r$, el punto $D$ está en el interior de $\\angle BAC$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'TI (medida e interior)',
                    opciones: [
                        'TI (medida e interior)',
                        'PL (par lineal)',
                        'I1 (Incidencia 1)',
                        'T1.1'
                    ]
                },
                {
                    num: 3,
                    afirmacion: '$m\\angle DAC = r - r/2 = r/2 = m\\angle BAD$, luego $\\overrightarrow{AD}$ es bisectriz (existencia).',
                    justificacionFija: null,
                    respuestaCorrecta: 'AA y Def. bisectriz',
                    opciones: [
                        'AA y Def. bisectriz',
                        'SP (separación del plano)',
                        'T2.9 (LLL)',
                        'T4.5 (alternos internos)'
                    ]
                },
                {
                    num: 4,
                    afirmacion: 'Si $\\overrightarrow{AD\'}$ también es bisectriz, $m\\angle BAD\' = r/2$ en el mismo semiplano; luego $\\overrightarrow{AD\'} = \\overrightarrow{AD}$.',
                    justificacionFija: 'AA y unicidad de T — unicidad'
                }
            ]
        },

        // ==================== RETO 3 (Cap. 6 — T2.12) ====================
        {
            id: 'E3',
            numero: 3,
            refLibro: 'T2.12 (Cap. 6, pág. 37)',
            capitulo: 'cap6',
            titulo: 'Perpendicular desde un punto exterior',
            metodoCorrecto: 'CON',
            opcionesMetodo: ['CON', 'CEJ', 'IND', 'BIC'],
            enunciado: 'Dado el punto $P \\notin \\ell$, construya la recta perpendicular a $\\ell$ que pasa por $P$ y marque su pie $R$ sobre $\\ell$; luego complete la prueba constructiva.',
            hipotesis: '$P \\notin \\ell$.',
            tesis: '$\\exists\\, m \\ni P$ con $m \\perp \\ell$.',
            consignaGeoGebra: '1) Traza la recta (o segmento) perpendicular a $\\ell$ que pasa por $P$. 2) Marca el punto de intersección (pie $R$) entre tu perpendicular y la recta $\\ell$.',
            pistaHerramientas: 'Sugerencia GeoGebra: usa «Perpendicular» (clic en $P$ y en la recta $\\ell$) y luego «Intersección» entre ambas rectas (o refleja $P$ respecto de $\\ell$ y une $P$ con su reflejo).',
            coordSystem: [-6, 6, -4.5, 4.5],
            initialCommands: [
                'A = (-4, -1)',
                'B = (4, -1)',
                'l = Line(A, B)',
                'P = (1, 3)'
            ],
            fixedObjects: ['A', 'B', 'P'],
            initialStyles: {
                l: { color: [37, 99, 235], thickness: 3 },
                P: { color: [220, 38, 38] }
            },
            guideCommands: [
                'Q_g = Reflect(P, l)',
                'm_g = Line(P, Q_g)',
                'R_g = Intersect(m_g, l)'
            ],
            checks: [
                {
                    id: 'perp_line',
                    label: 'Recta o segmento perpendicular a ℓ que pasa por P',
                    type: 'linearThroughTwo',
                    p1: { kind: 'point', name: 'P' },
                    p2: { kind: 'foot', p: 'P', a: 'A', b: 'B' },
                    tolerance: 0.14
                },
                {
                    id: 'foot_R',
                    label: 'Pie R de la perpendicular sobre la recta ℓ',
                    type: 'pointNear',
                    target: { kind: 'foot', p: 'P', a: 'A', b: 'B' },
                    tolerance: 0.16
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: 'Sean $A, B \\in \\ell$; construimos $Q$ en el semiplano opuesto con $\\angle BAQ \\cong \\angle BAP$ y $AQ = AP$.',
                    justificacionFija: 'I2, T, T1.5'
                },
                {
                    num: 2,
                    afirmacion: 'Como $P$ y $Q$ están en lados opuestos de $\\ell$, el segmento $\\overline{PQ}$ corta a $\\ell$ en un punto $R$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'SP (separación del plano)',
                    opciones: [
                        'SP (separación del plano)',
                        'P (Playfair)',
                        'AA (adición de ángulos)',
                        'T1.6 (punto medio)'
                    ]
                },
                {
                    num: 3,
                    afirmacion: 'Si $R \\neq A$: $\\triangle PAR \\cong \\triangle QAR$ ($AP = AQ$, $\\angle PAR \\cong \\angle QAR$, $AR$ común).',
                    justificacionFija: null,
                    respuestaCorrecta: 'LAL',
                    opciones: [
                        'LAL',
                        'T3.2 (ángulo externo)',
                        'T4.5 (alternos internos)',
                        'R (Postulado de la regla)'
                    ]
                },
                {
                    num: 4,
                    afirmacion: 'Resulta $\\angle PRA \\cong \\angle QRA$, y como forman par lineal, ambos miden $90^\\circ$; luego $\\overleftrightarrow{PQ} \\perp \\ell$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'Paso 3 y PL (par lineal)',
                    opciones: [
                        'Paso 3 y PL (par lineal)',
                        'T1.1 (dos rectas)',
                        'TI (medida e interior)',
                        'T5.20 (base media)'
                    ]
                }
            ]
        },

        // ==================== RETO 4 (Cap. 6 — T2.19) ====================
        {
            id: 'E4',
            numero: 4,
            refLibro: 'T2.19 (Cap. 6, pág. 40)',
            capitulo: 'cap6',
            titulo: 'Duplicar la mediana de un triángulo',
            metodoCorrecto: 'CON',
            opcionesMetodo: ['CON', 'RA', 'CEJ', 'IND'],
            enunciado: 'En $\\triangle ABC$ con mediana $\\overline{AM}$ ($M$ punto medio de $\\overline{BC}$), construya el punto auxiliar $A\'$ duplicando la mediana más allá de $M$ y cierre el segmento $\\overline{CA\'}$ para obtener triángulos congruentes.',
            hipotesis: '$M$ punto medio de $\\overline{BC}$; $A\\text{-}M\\text{-}A\'$ y $MA\' = MA$.',
            tesis: '$CA\' = BA$, $\\angle MCA\' \\cong \\angle MBA$ y $\\angle MA\'C \\cong \\angle MAB$.',
            consignaGeoGebra: '1) Construye el punto $A\'$ simétrico de $A$ respecto de $M$ (prolonga $\\overline{AM}$ hasta $A\'$ con $MA\' = MA$). 2) Traza el segmento $\\overline{CA\'}$.',
            pistaHerramientas: 'Sugerencia GeoGebra: usa «Simetría Central» (clic en $A$, luego en $M$) o traza el rayo $AM$ y la circunferencia con centro $M$ que pasa por $A$, luego traza el segmento de $C$ al nuevo punto.',
            coordSystem: [-6, 6, -5.5, 4.5],
            initialCommands: [
                'A = (-1, 3)',
                'B = (-4, -1)',
                'C = (4, -1)',
                'tri = Polygon(A, B, C)',
                'M = Midpoint(B, C)',
                'sAM = Segment(A, M)'
            ],
            fixedObjects: ['A', 'B', 'C'],
            initialStyles: {
                tri: { color: [37, 99, 235] },
                sAM: { color: [217, 119, 6], thickness: 3 }
            },
            guideCommands: [
                'Ap_g = Reflect(A, M)',
                'sMAp_g = Segment(M, Ap_g)',
                'sCAp_g = Segment(C, Ap_g)'
            ],
            checks: [
                {
                    id: 'point_Ap',
                    label: 'Punto auxiliar A\' con A-M-A\' y MA\' = MA',
                    type: 'pointNear',
                    target: { kind: 'reflectPoint', p: 'A', center: 'M' },
                    tolerance: 0.18
                },
                {
                    id: 'seg_CAp',
                    label: 'Segmento o recta que une C con A\'',
                    type: 'linearThroughTwo',
                    p1: { kind: 'point', name: 'C' },
                    p2: { kind: 'reflectPoint', p: 'A', center: 'M' },
                    tolerance: 0.15
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: 'Sobre el rayo opuesto a $\\overrightarrow{MA}$ construimos el único punto $A\'$ tal que $MA\' = MA$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T1.5 (construcción de segmentos)',
                    opciones: [
                        'T1.5 (construcción de segmentos)',
                        'P (Playfair)',
                        'T3.2 (ángulo externo)',
                        'PL (par lineal)'
                    ]
                },
                {
                    num: 2,
                    afirmacion: 'Los ángulos $\\angle AMB$ y $\\angle A\'MC$ son congruentes.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T1.15 (ángulos opuestos por el vértice)',
                    opciones: [
                        'T1.15 (ángulos opuestos por el vértice)',
                        'T4.5 (alternos internos)',
                        'TI (medida e interior)',
                        'I2 (Incidencia 2)'
                    ]
                },
                {
                    num: 3,
                    afirmacion: '$\\triangle AMB \\cong \\triangle A\'MC$ (ya que $MA = MA\'$, $\\angle AMB \\cong \\angle A\'MC$ y $MB = MC$).',
                    justificacionFija: null,
                    respuestaCorrecta: 'LAL',
                    opciones: [
                        'LAL',
                        'T2.9 (LLL)',
                        'T3.9 (LAA)',
                        'T5.2 (paralelogramo)'
                    ]
                },
                {
                    num: 4,
                    afirmacion: 'Por correspondencia de triángulos congruentes: $CA\' = BA$, $\\angle MCA\' \\cong \\angle MBA$ y $\\angle MA\'C \\cong \\angle MAB$.',
                    justificacionFija: 'Paso 3 (Def. de congruencia)'
                }
            ]
        },

        // ==================== RETO 5 (Cap. 7 — T3.2) ====================
        {
            id: 'E5',
            numero: 5,
            refLibro: 'T3.2 (Cap. 7, pág. 57)',
            capitulo: 'cap7',
            titulo: 'Construcción del Teorema del ángulo externo',
            metodoCorrecto: 'CON',
            opcionesMetodo: ['CON', 'IND', 'CEJ', 'BIC'],
            enunciado: 'En $\\triangle ABC$ con ángulo externo $\\angle ACD$ ($B\\text{-}C\\text{-}D$), construya los puntos auxiliares $E$ y $F$ de la demostración de Euclides (sin usar paralelas) y complete las justificaciones.',
            hipotesis: '$\\triangle ABC$; $B\\text{-}C\\text{-}D$.',
            tesis: '$m\\angle ACD > m\\angle A$.',
            consignaGeoGebra: '1) Construye el punto medio $E$ del lado $\\overline{AC}$. 2) Duplica el segmento $\\overline{BE}$ más allá de $E$ construyendo $F$ con $B\\text{-}E\\text{-}F$ y $EF = EB$.',
            pistaHerramientas: 'Sugerencia GeoGebra: usa «Medio o Centro» sobre $\\overline{AC}$ para obtener $E$, y luego «Simetría Central» de $B$ respecto de $E$ para obtener $F$ (puedes trazar $\\overline{BF}$ y $\\overline{CF}$).',
            coordSystem: [-4.5, 7.5, -2.5, 5],
            initialCommands: [
                'A = (0, 3)',
                'B = (-3, -1)',
                'C = (2, -1)',
                'D = (5.5, -1)',
                'tri = Polygon(A, B, C)',
                'rCD = Ray(C, D)'
            ],
            fixedObjects: ['A', 'B', 'C', 'D'],
            initialStyles: {
                tri: { color: [37, 99, 235] },
                rCD: { color: [37, 99, 235], thickness: 3 }
            },
            guideCommands: [
                'E_g = Midpoint(A, C)',
                'F_g = Reflect(B, E_g)',
                'sBF_g = Segment(B, F_g)',
                'sCF_g = Segment(C, F_g)'
            ],
            checks: [
                {
                    id: 'mid_AC',
                    label: 'Punto medio E del lado AC',
                    type: 'pointNear',
                    target: { kind: 'midpoint', a: 'A', b: 'C' },
                    tolerance: 0.16
                },
                {
                    id: 'point_F',
                    label: 'Punto auxiliar F (simétrico de B respecto de E, con B-E-F y EF = EB)',
                    type: 'pointNear',
                    target: { kind: 'reflectMid', p: 'B', a: 'A', b: 'C' },
                    tolerance: 0.2
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: 'Construimos el punto medio $E$ de $\\overline{AC}$ y el punto $F$ con $B\\text{-}E\\text{-}F$ y $EF = EB$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T1.6 y T1.5',
                    opciones: [
                        'T1.6 y T1.5',
                        'P (Playfair)',
                        'T4.12 (suma 180°)',
                        'T5.20 (base media)'
                    ]
                },
                {
                    num: 2,
                    afirmacion: '$\\triangle AEB \\cong \\triangle CEF$, de donde $\\angle BAE \\cong \\angle FCE$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'LAL con T1.15 (como en T2.19)',
                    opciones: [
                        'LAL con T1.15 (como en T2.19)',
                        'T4.5 (alternos internos)',
                        'PL (par lineal)',
                        'R (Postulado de la regla)'
                    ]
                },
                {
                    num: 3,
                    afirmacion: 'El punto $F$ queda en el interior de $\\angle ACD$.',
                    justificacionFija: 'SP (separación del plano)'
                },
                {
                    num: 4,
                    afirmacion: '$m\\angle ACD = m\\angle ACF + m\\angle FCD > m\\angle ACF = m\\angle A$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'AA (adición de ángulos) y paso 2',
                    opciones: [
                        'AA (adición de ángulos) y paso 2',
                        'I1 (Incidencia 1)',
                        'T2.2 (triángulo isósceles)',
                        'T3.23 (desigualdad triangular)'
                    ]
                }
            ]
        },

        // ==================== RETO 6 (Cap. 7 — T3.17) ====================
        {
            id: 'E6',
            numero: 6,
            refLibro: 'T3.17 (Cap. 7, pág. 62)',
            capitulo: 'cap7',
            titulo: 'A mayor lado, mayor ángulo (triángulo isósceles auxiliar)',
            metodoCorrecto: 'CON',
            opcionesMetodo: ['CON', 'CR', 'CEJ', 'IND'],
            enunciado: 'En $\\triangle ABC$ donde $AB > AC$, recorte sobre el lado mayor $\\overline{AB}$ un segmento $\\overline{AD}$ congruente con $\\overline{AC}$ y trace $\\overline{CD}$; luego complete la demostración.',
            hipotesis: '$\\triangle ABC$ con $AB > AC$.',
            tesis: '$m\\angle ACB > m\\angle ABC$.',
            consignaGeoGebra: '1) Construye el punto $D$ sobre el segmento $\\overline{AB}$ tal que $AD = AC$ (usando la circunferencia de centro $A$ que pasa por $C$). 2) Traza el segmento $\\overline{CD}$.',
            pistaHerramientas: 'Sugerencia GeoGebra: usa «Circunferencia (centro, punto)» haciendo clic en $A$ y luego en $C$; marca la intersección $D$ con el lado $\\overline{AB}$; une $C$ con $D$ usando «Segmento».',
            coordSystem: [-5, 6, -2.5, 4.5],
            initialCommands: [
                'A = (-3.5, -1)',
                'B = (4.5, -1)',
                'C = (-1.5, 2.5)',
                'tri = Polygon(A, B, C)'
            ],
            fixedObjects: ['A', 'B', 'C'],
            initialStyles: {
                tri: { color: [37, 99, 235] }
            },
            guideCommands: [
                'cAC_g = Circle(A, C)',
                'D_g = Intersect(Segment(A, B), cAC_g)',
                'sCD_g = Segment(C, D_g)'
            ],
            checks: [
                {
                    id: 'point_D',
                    label: 'Punto auxiliar D sobre el lado AB con AD = AC',
                    type: 'pointNear',
                    target: { kind: 'pointOnRayAtDist', origin: 'A', through: 'B', distFrom: 'A', distTo: 'C' },
                    tolerance: 0.18
                },
                {
                    id: 'seg_CD',
                    label: 'Segmento o recta que une C con D (cierra △ADC isósceles)',
                    type: 'linearThroughTwo',
                    p1: { kind: 'point', name: 'C' },
                    p2: { kind: 'pointOnRayAtDist', origin: 'A', through: 'B', distFrom: 'A', distTo: 'C' },
                    tolerance: 0.15
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: 'Construimos $D$ con $A\\text{-}D\\text{-}B$ tal que $AD = AC$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T1.5 y $AC < AB$',
                    opciones: [
                        'T1.5 y $AC < AB$',
                        'P (Playfair)',
                        'T1.22 (bisectriz)',
                        'PL (par lineal)'
                    ]
                },
                {
                    num: 2,
                    afirmacion: 'En $\\triangle ADC$: $\\angle ADC \\cong \\angle ACD$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T2.2 (triángulo isósceles)',
                    opciones: [
                        'T2.2 (triángulo isósceles)',
                        'T4.5 (alternos internos)',
                        'T1.15 (opuestos por el vértice)',
                        'LAL'
                    ]
                },
                {
                    num: 3,
                    afirmacion: 'Como $D$ está en el interior de $\\angle ACB$: $m\\angle ACB > m\\angle ACD$.',
                    justificacionFija: 'AA ($D$ interior de $\\angle ACB$)'
                },
                {
                    num: 4,
                    afirmacion: '$m\\angle ADC > m\\angle B$, y encadenando: $m\\angle ACB > m\\angle ACD = m\\angle ADC > m\\angle ABC$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T3.2 (ángulo externo de $\\triangle DBC$) y transitividad',
                    opciones: [
                        'T3.2 (ángulo externo de $\\triangle DBC$) y transitividad',
                        'T4.12 (suma de ángulos 180°)',
                        'T5.20 (base media)',
                        'T1.6 (punto medio)'
                    ]
                }
            ]
        },

        // ==================== RETO 7 (Cap. 8 — T4.12) ====================
        {
            id: 'E7',
            numero: 7,
            refLibro: 'T4.12 (Cap. 8, pág. 81)',
            capitulo: 'cap8',
            titulo: 'Paralela auxiliar para la suma de ángulos de un triángulo',
            metodoCorrecto: 'CON',
            opcionesMetodo: ['CON', 'CEJ', 'EXU', 'CAS'],
            enunciado: 'Dado $\\triangle ABC$, construya la recta auxiliar que permite transportar los ángulos $\\angle B$ y $\\angle C$ junto al vértice $A$ para demostrar que la suma es $180^\\circ$.',
            hipotesis: '$\\triangle ABC$.',
            tesis: '$m\\angle A + m\\angle B + m\\angle C = 180^\\circ$.',
            consignaGeoGebra: 'Traza la recta paralela al lado $\\overline{BC}$ que pasa por el vértice $A$.',
            pistaHerramientas: 'Sugerencia GeoGebra: selecciona la herramienta «Paralela», haz clic en el vértice $A$ y luego en el lado $\\overline{BC}$.',
            coordSystem: [-5.5, 5.5, -2.5, 5],
            initialCommands: [
                'A = (0.5, 3)',
                'B = (-3.5, -1)',
                'C = (3.5, -1)',
                'tri = Polygon(A, B, C)'
            ],
            fixedObjects: ['A', 'B', 'C'],
            initialStyles: {
                tri: { color: [37, 99, 235] }
            },
            guideCommands: [
                'par_g = Line(A, Segment(B, C))'
            ],
            checks: [
                {
                    id: 'parallel_BC_A',
                    label: 'Recta (o segmento) paralela al lado BC que pasa por el vértice A',
                    type: 'linearThroughTwo',
                    p1: { kind: 'point', name: 'A' },
                    p2: { kind: 'parallelOffset', through: 'A', dirFrom: 'B', dirTo: 'C', dist: 2.0 },
                    tolerance: 0.14
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: 'Sea $\\overleftrightarrow{DE}$ la recta paralela a $\\overleftrightarrow{BC}$ que pasa por $A$ ($D$ del lado de $B$, $E$ del lado de $C$).',
                    justificacionFija: null,
                    respuestaCorrecta: 'T3.8 y P (Postulado de Playfair)',
                    opciones: [
                        'T3.8 y P (Postulado de Playfair)',
                        'T1.6 (punto medio)',
                        'LAL',
                        'T2.2 (triángulo isósceles)'
                    ]
                },
                {
                    num: 2,
                    afirmacion: '$\\angle DAB \\cong \\angle B$ y $\\angle EAC \\cong \\angle C$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T4.5 (alternos internos entre paralelas)',
                    opciones: [
                        'T4.5 (alternos internos entre paralelas)',
                        'T1.15 (opuestos por el vértice)',
                        'T3.2 (ángulo externo)',
                        'T2.9 (LLL)'
                    ]
                },
                {
                    num: 3,
                    afirmacion: '$m\\angle DAB + m\\angle BAC + m\\angle CAE = 180^\\circ$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'AA y PL ($D\\text{-}A\\text{-}E$)',
                    opciones: [
                        'AA y PL ($D\\text{-}A\\text{-}E$)',
                        'R (Postulado de la regla)',
                        'SP (separación del plano)',
                        'I2 (Incidencia 2)'
                    ]
                },
                {
                    num: 4,
                    afirmacion: 'Sustituyendo el paso 2 en el paso 3: $m\\angle B + m\\angle A + m\\angle C = 180^\\circ$.',
                    justificacionFija: 'Pasos 2, 3 (sustitución)'
                }
            ]
        },

        // ==================== RETO 8 (Cap. 8 — T3.8 / P4.13) ====================
        {
            id: 'E8',
            numero: 8,
            refLibro: 'T3.8 y P4.13 (Cap. 7–8, págs. 59 y 93)',
            capitulo: 'cap8',
            titulo: 'Paralela mediante doble perpendicular',
            metodoCorrecto: 'EXU',
            opcionesMetodo: ['EXU', 'CEJ', 'IND', 'CAS'],
            enunciado: 'Por un punto $P \\notin \\ell$, construya la paralela a $\\ell$ como la perpendicular por $P$ a la perpendicular desde $P$ a $\\ell$, y justifique su existencia y unicidad.',
            hipotesis: '$P \\notin \\ell$.',
            tesis: 'La única paralela a $\\ell$ por $P$ es la perpendicular por $P$ a $m$ (donde $m \\perp \\ell$, $P \\in m$).',
            consignaGeoGebra: '1) Traza la recta $m$ perpendicular a $\\ell$ que pasa por $P$. 2) Traza la recta $n$ perpendicular a $m$ que pasa por $P$ (resulta paralela a $\\ell$).',
            pistaHerramientas: 'Sugerencia GeoGebra: aplica «Perpendicular» primero con $P$ y $\\ell$ para crear $m$; luego vuelve a aplicar «Perpendicular» con $P$ y $m$ para obtener $n \\parallel \\ell$.',
            coordSystem: [-6, 6, -3, 5],
            initialCommands: [
                'A = (-4, -1.5)',
                'B = (4, -0.5)',
                'l = Line(A, B)',
                'P = (0, 2.8)'
            ],
            fixedObjects: ['A', 'B', 'P'],
            initialStyles: {
                l: { color: [37, 99, 235], thickness: 3 },
                P: { color: [220, 38, 38] }
            },
            guideCommands: [
                'm_g = PerpendicularLine(P, l)',
                'n_g = PerpendicularLine(P, m_g)'
            ],
            checks: [
                {
                    id: 'perp_m',
                    label: 'Recta m perpendicular a ℓ que pasa por P',
                    type: 'linearThroughTwo',
                    p1: { kind: 'point', name: 'P' },
                    p2: { kind: 'foot', p: 'P', a: 'A', b: 'B' },
                    tolerance: 0.14
                },
                {
                    id: 'par_n',
                    label: 'Recta n perpendicular a m (y paralela a ℓ) que pasa por P',
                    type: 'linearThroughTwo',
                    p1: { kind: 'point', name: 'P' },
                    p2: { kind: 'parallelOffset', through: 'P', dirFrom: 'A', dirTo: 'B', dist: 2.0 },
                    tolerance: 0.14
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: 'Construimos la única recta $m$ perpendicular a $\\ell$ que pasa por $P$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T3.6 (perpendicular desde un punto exterior)',
                    opciones: [
                        'T3.6 (perpendicular desde un punto exterior)',
                        'T1.6 (punto medio)',
                        'T2.19 (duplicar mediana)',
                        'LAL'
                    ]
                },
                {
                    num: 2,
                    afirmacion: 'Por $P \\in m$, construimos la recta $n$ perpendicular a $m$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T1.23 (perpendicular por un punto de una recta)',
                    opciones: [
                        'T1.23 (perpendicular por un punto de una recta)',
                        'T1.22 (bisectriz)',
                        'T3.23 (desigualdad triangular)',
                        'AA (adición de ángulos)'
                    ]
                },
                {
                    num: 3,
                    afirmacion: '$\\ell$ y $n$ son distintas y ambas perpendiculares a $m$, luego $n \\cap \\ell = \\emptyset$ (existencia); y por Playfair es la única paralela a $\\ell$ por $P$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T3.7 y P (Playfair)',
                    opciones: [
                        'T3.7 y P (Playfair)',
                        'PL (par lineal)',
                        'T2.4 (ALA)',
                        'T5.24 (trapecio)'
                    ]
                }
            ]
        },

        // ==================== RETO 9 (Cap. 9 — T5.20) ====================
        {
            id: 'E9',
            numero: 9,
            refLibro: 'T5.20 (Cap. 9, pág. 106)',
            capitulo: 'cap9',
            titulo: 'Teorema de la base media del triángulo',
            metodoCorrecto: 'CON',
            opcionesMetodo: ['CON', 'RA', 'CEJ', 'IND'],
            enunciado: 'En $\\triangle ABC$, construya los puntos medios $M$ de $\\overline{AB}$ y $N$ de $\\overline{AC}$, y duplique la base media $\\overline{MN}$ más allá de $N$ hasta el punto auxiliar $P$ para revelar el paralelogramo $MBCP$.',
            hipotesis: '$M, N$ puntos medios de $\\overline{AB}$ y $\\overline{AC}$.',
            tesis: '$\\overleftrightarrow{MN} \\parallel \\overleftrightarrow{BC}$ y $MN = \\frac{1}{2}BC$.',
            consignaGeoGebra: '1) Construye el punto medio $M$ de $\\overline{AB}$. 2) Construye el punto medio $N$ de $\\overline{AC}$. 3) Construye el punto $P$ tal que $M\\text{-}N\\text{-}P$ y $NP = NM$ (simétrico de $M$ respecto de $N$).',
            pistaHerramientas: 'Sugerencia GeoGebra: usa «Medio o Centro» en $\\overline{AB}$ y en $\\overline{AC}$, luego «Simetría Central» de $M$ respecto de $N$ para obtener $P$ (y traza $\\overline{MN}$, $\\overline{NP}$ y $\\overline{CP}$).',
            coordSystem: [-5.5, 7.5, -2.5, 4.8],
            initialCommands: [
                'A = (-0.5, 3.2)',
                'B = (-4, -1.2)',
                'C = (3.5, -1.2)',
                'tri = Polygon(A, B, C)'
            ],
            fixedObjects: ['A', 'B', 'C'],
            initialStyles: {
                tri: { color: [37, 99, 235] }
            },
            guideCommands: [
                'M_g = Midpoint(A, B)',
                'N_g = Midpoint(A, C)',
                'P_g = Reflect(M_g, N_g)',
                'sMP_g = Segment(M_g, P_g)',
                'sCP_g = Segment(C, P_g)'
            ],
            checks: [
                {
                    id: 'mid_AB',
                    label: 'Punto medio M del lado AB',
                    type: 'pointNear',
                    target: { kind: 'midpoint', a: 'A', b: 'B' },
                    tolerance: 0.16
                },
                {
                    id: 'mid_AC',
                    label: 'Punto medio N del lado AC',
                    type: 'pointNear',
                    target: { kind: 'midpoint', a: 'A', b: 'C' },
                    tolerance: 0.16
                },
                {
                    id: 'point_P',
                    label: 'Punto auxiliar P con M-N-P y NP = NM',
                    type: 'pointNear',
                    target: { kind: 'reflectMidOfMids', a: 'A', b: 'B', c: 'C' },
                    tolerance: 0.22
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: 'Construimos el punto $P$ en la prolongación de $\\overline{MN}$ tal que $M\\text{-}N\\text{-}P$ y $NP = NM$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T1.5',
                    opciones: [
                        'T1.5',
                        'T4.12 (suma 180°)',
                        'PL (par lineal)',
                        'I2'
                    ]
                },
                {
                    num: 2,
                    afirmacion: '$\\triangle ANM \\cong \\triangle CNP$, de donde $CP = AM = MB$ y $\\angle NAM \\cong \\angle NCP$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'LAL con T1.15',
                    opciones: [
                        'LAL con T1.15',
                        'T3.2 (ángulo externo)',
                        'T2.9 (LLL)',
                        'P (Playfair)'
                    ]
                },
                {
                    num: 3,
                    afirmacion: 'Por alternos internos congruentes, $\\overleftrightarrow{CP} \\parallel \\overleftrightarrow{AB}$ (T4.1).',
                    justificacionFija: 'T4.1'
                },
                {
                    num: 4,
                    afirmacion: '$MBCP$ tiene un par de lados opuestos ($\\overline{MB}$ y $\\overline{PC}$) paralelos y congruentes: es paralelogramo, luego $\\overleftrightarrow{MN} \\parallel \\overleftrightarrow{BC}$ y $MN = \\frac{1}{2}MP = \\frac{1}{2}BC$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T5.8 y T5.2 (criterio y lados opuestos del paralelogramo)',
                    opciones: [
                        'T5.8 y T5.2 (criterio y lados opuestos del paralelogramo)',
                        'T1.22 (bisectriz)',
                        'T3.17 (mayor lado, mayor ángulo)',
                        'TI (medida e interior)'
                    ]
                }
            ]
        },

        // ==================== RETO 10 (Cap. 9 — T5.33 / P5.25) ====================
        {
            id: 'E10',
            numero: 10,
            refLibro: 'T5.33 y P5.25 (Cap. 9, págs. 112 y 119)',
            capitulo: 'cap9',
            titulo: 'Dividir un segmento en tres partes iguales',
            metodoCorrecto: 'AS',
            opcionesMetodo: ['AS', 'CEJ', 'RA', 'IND'],
            enunciado: 'Dado el segmento $\\overline{AB}$, divídalo constructivamente en tres segmentos congruentes mediante un rayo auxiliar y paralelas (Análisis y síntesis, Propuesto P5.25).',
            hipotesis: 'Segmento $\\overline{AB}$.',
            tesis: '$\\exists\\, P_1, P_2 \\in \\overline{AB}$ con $AP_1 = P_1 P_2 = P_2 B$.',
            consignaGeoGebra: 'Construye los dos puntos de trisección $P_1$ y $P_2$ sobre el segmento $\\overline{AB}$ (traza un rayo auxiliar desde $A$, marca 3 segmentos iguales $AQ_1 = Q_1 Q_2 = Q_2 Q_3$, une $Q_3$ con $B$ y traza paralelas a $\\overline{Q_3 B}$ por $Q_1$ y $Q_2$).',
            pistaHerramientas: 'Sugerencia GeoGebra: traza una «Semirrecta» desde $A$, marca $Q_1$, luego copia el radio $AQ_1$ con «Compás» dos veces para $Q_2, Q_3$; une $Q_3 B$, traza «Paralela» por $Q_1$ y $Q_2$, y marca las «Intersecciones» con $\\overline{AB}$.',
            coordSystem: [-6, 6, -2.5, 5.5],
            initialCommands: [
                'A = (-4.5, -1)',
                'B = (4.5, -1)',
                'sAB = Segment(A, B)'
            ],
            fixedObjects: ['A', 'B'],
            initialStyles: {
                sAB: { color: [37, 99, 235], thickness: 4 }
            },
            guideCommands: [
                'Q1_g = (-3, 0.5)',
                'rAux_g = Ray(A, Q1_g)',
                'Q2_g = A + 2 * (Q1_g - A)',
                'Q3_g = A + 3 * (Q1_g - A)',
                'sQ3B_g = Segment(Q3_g, B)',
                'l1_g = Line(Q1_g, sQ3B_g)',
                'l2_g = Line(Q2_g, sQ3B_g)',
                'P1_g = Intersect(l1_g, sAB)',
                'P2_g = Intersect(l2_g, sAB)'
            ],
            checks: [
                {
                    id: 'trisect_1',
                    label: 'Primer punto de trisección P1 a 1/3 del segmento AB',
                    type: 'pointNear',
                    target: { kind: 'lerp', a: 'A', b: 'B', t: 1 / 3 },
                    tolerance: 0.18
                },
                {
                    id: 'trisect_2',
                    label: 'Segundo punto de trisección P2 a 2/3 del segmento AB',
                    type: 'pointNear',
                    target: { kind: 'lerp', a: 'A', b: 'B', t: 2 / 3 },
                    tolerance: 0.18
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: 'Trazamos un rayo auxiliar $\\overrightarrow{AX}$ no colineal con $\\overline{AB}$ y marcamos $Q_1, Q_2, Q_3$ con $AQ_1 = Q_1 Q_2 = Q_2 Q_3$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'I2 y T1.5',
                    opciones: [
                        'I2 y T1.5',
                        'PL (par lineal)',
                        'T2.2 (triángulo isósceles)',
                        'T3.2 (ángulo externo)'
                    ]
                },
                {
                    num: 2,
                    afirmacion: 'Por $Q_1$ y $Q_2$ trazamos las paralelas a $\\overleftrightarrow{Q_3 B}$, que cortan a $\\overline{AB}$ en $P_1$ y $P_2$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'P (Playfair) y T4.9',
                    opciones: [
                        'P (Playfair) y T4.9',
                        'T1.22 (bisectriz)',
                        'LAL',
                        'AA (adición de ángulos)'
                    ]
                },
                {
                    num: 3,
                    afirmacion: 'Como las paralelas cortan segmentos congruentes en la transversal $\\overrightarrow{AX}$, también determinan segmentos iguales en $\\overline{AB}$: $AP_1 = P_1 P_2 = P_2 B$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T5.32 (paralelas equidistantes)',
                    opciones: [
                        'T5.32 (paralelas equidistantes)',
                        'T1.15 (opuestos por el vértice)',
                        'T3.23 (desigualdad triangular)',
                        'T4.12 (suma de ángulos 180°)'
                    ]
                }
            ]
        },

        // ==================== RETO 11 (Cap. 5 — T1.5 / P1.26) ====================
        {
            id: 'E11',
            numero: 11,
            refLibro: 'T1.5 y P1.26 (Cap. 5, págs. 11 y 28)',
            capitulo: 'cap5',
            titulo: 'Copiar un segmento sobre un rayo dado',
            metodoCorrecto: 'EXU',
            opcionesMetodo: ['EXU', 'CON', 'RA', 'CAS'],
            enunciado: 'Dados el segmento $\\overline{AB}$ y el rayo $\\overrightarrow{CD}$, construya el único punto $E \\in \\overrightarrow{CD}$ tal que $CE = AB$ y complete la demostración de existencia y unicidad.',
            hipotesis: 'Segmento $\\overline{AB}$ y rayo $\\overrightarrow{CD}$.',
            tesis: '$\\exists!\\, E \\in \\overrightarrow{CD}$ con $CE = AB$.',
            consignaGeoGebra: 'Construye el punto $E$ sobre el rayo $\\overrightarrow{CD}$ a una distancia exactamente igual a $AB$ desde $C$ (usa la herramienta «Compás» con el segmento $\\overline{AB}$ y centro $C$, y marca su intersección con $\\overrightarrow{CD}$).',
            pistaHerramientas: 'Sugerencia GeoGebra: selecciona «Compás», haz clic en $A$ y $B$ (o sobre el segmento $\\overline{AB}$), luego clic en $C$ para fijar el centro; finalmente usa «Intersección» entre la circunferencia y el rayo $\\overrightarrow{CD}$.',
            coordSystem: [-6, 7, -3.5, 4.5],
            initialCommands: [
                'A = (-4.5, 2.5)',
                'B = (-1.5, 2.5)',
                'sAB = Segment(A, B)',
                'C = (-3, -1)',
                'D = (3.5, -0.2)',
                'rCD = Ray(C, D)'
            ],
            fixedObjects: ['A', 'B', 'C', 'D'],
            initialStyles: {
                sAB: { color: [37, 99, 235], thickness: 4 },
                rCD: { color: [37, 99, 235], thickness: 3 }
            },
            guideCommands: [
                'c_g = Circle(C, Distance(A, B))',
                'E_g = Intersect(rCD, c_g)',
                'sCE_g = Segment(C, E_g)'
            ],
            checks: [
                {
                    id: 'point_E',
                    label: 'Punto único E sobre el rayo CD tal que CE = AB',
                    type: 'pointNear',
                    target: { kind: 'pointOnRayAtDist', origin: 'C', through: 'D', distFrom: 'A', distTo: 'B' },
                    tolerance: 0.16
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: 'Colocamos la regla sobre $\\overleftrightarrow{CD}$ con $C \\mapsto 0$ y $D$ positivo; así $\\overrightarrow{CD}$ corresponde a las coordenadas $x \\ge 0$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'R (colocación de la regla)',
                    opciones: [
                        'R (colocación de la regla)',
                        'T (Postulado del transportador)',
                        'SP (separación del plano)',
                        'P (Playfair)'
                    ]
                },
                {
                    num: 2,
                    afirmacion: 'Sea $E$ el punto de coordenada $AB > 0$: entonces $E \\in \\overrightarrow{CD}$ y $CE = |AB - 0| = AB$ (existencia).',
                    justificacionFija: null,
                    respuestaCorrecta: 'R (biyección con $\\mathbb{R}$)',
                    opciones: [
                        'R (biyección con $\\mathbb{R}$)',
                        'LAL',
                        'PL (par lineal)',
                        'T1.15 (opuestos por el vértice)'
                    ]
                },
                {
                    num: 3,
                    afirmacion: 'Si $E\' \\in \\overrightarrow{CD}$ también cumple $CE\' = AB$, su coordenada $x$ satisface $x \\ge 0$ y $|x| = AB$, luego $x = AB$ y $E\' = E$ (unicidad).',
                    justificacionFija: null,
                    respuestaCorrecta: 'Supuesto de unicidad y biyección de R',
                    opciones: [
                        'Supuesto de unicidad y biyección de R',
                        'I2 (Incidencia 2)',
                        'AA (adición de ángulos)',
                        'T3.2 (ángulo externo)'
                    ]
                }
            ]
        },

        // ==================== RETO 12 (Cap. 5 — T1.23) ====================
        {
            id: 'E12',
            numero: 12,
            refLibro: 'T1.23 (Cap. 5, pág. 17)',
            capitulo: 'cap5',
            titulo: 'Perpendicular por un punto de una recta',
            metodoCorrecto: 'EXU',
            opcionesMetodo: ['EXU', 'CON', 'CR', 'CEJ'],
            enunciado: 'Dado el punto $P \\in \\ell$, construya la única recta $m$ perpendicular a $\\ell$ que pasa por $P$ y complete las justificaciones de la demostración.',
            hipotesis: '$P \\in \\ell$.',
            tesis: '$\\exists!\\, m$ con $P \\in m$ y $m \\perp \\ell$.',
            consignaGeoGebra: 'Traza la recta (o segmento/semirrecta) perpendicular a la recta $\\ell$ que pasa exactamente por el punto $P$.',
            pistaHerramientas: 'Sugerencia GeoGebra: selecciona la herramienta «Perpendicular», haz clic en el punto $P$ y luego sobre la recta $\\ell$.',
            coordSystem: [-6, 6, -4, 4.5],
            initialCommands: [
                'A = (-4, -1)',
                'B = (4, 1)',
                'l = Line(A, B)',
                'P = (0, 0)'
            ],
            fixedObjects: ['A', 'B', 'P'],
            initialStyles: {
                l: { color: [37, 99, 235], thickness: 3 },
                P: { color: [220, 38, 38] }
            },
            guideCommands: [
                'm_g = PerpendicularLine(P, l)'
            ],
            checks: [
                {
                    id: 'perp_at_P',
                    label: 'Recta (o rayo/segmento) perpendicular a ℓ pasando por P',
                    type: 'linearThroughTwo',
                    p1: { kind: 'point', name: 'P' },
                    p2: { kind: 'perpOffset', through: 'P', dirFrom: 'A', dirTo: 'B', dist: 2.0 },
                    tolerance: 0.14
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: 'Tomamos $B \\in \\ell$ ($B \\neq P$) y fijamos uno de los dos semiplanos $H$ de borde $\\ell$.',
                    justificacionFija: 'I2 y SP'
                },
                {
                    num: 2,
                    afirmacion: 'En el semiplano $H$ existe un único rayo $\\overrightarrow{PC}$ con $m\\angle BPC = 90^\\circ$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T (Postulado del transportador)',
                    opciones: [
                        'T (Postulado del transportador)',
                        'R (Postulado de la regla)',
                        'P (Playfair)',
                        'LAL'
                    ]
                },
                {
                    num: 3,
                    afirmacion: 'La recta $m = \\overleftrightarrow{PC}$ pasa por $P$ y forma ángulo recto con $\\ell$, luego $m \\perp \\ell$ (existencia).',
                    justificacionFija: null,
                    respuestaCorrecta: 'Def. de rectas perpendiculares',
                    opciones: [
                        'Def. de rectas perpendiculares',
                        'T1.6 (punto medio)',
                        'T2.2 (triángulo isósceles)',
                        'T4.5 (alternos internos)'
                    ]
                },
                {
                    num: 4,
                    afirmacion: 'Si $m\' \\perp \\ell$ pasa por $P$, su rayo $\\overrightarrow{PC\'}$ en $H$ forma $90^\\circ$ con $\\overrightarrow{PB}$ (T1.19), luego $\\overrightarrow{PC\'} = \\overrightarrow{PC}$ y $m\' = m$ (unicidad).',
                    justificacionFija: null,
                    respuestaCorrecta: 'Unicidad de T y I1',
                    opciones: [
                        'Unicidad de T y I1',
                        'PL (par lineal)',
                        'AA (adición de ángulos)',
                        'T3.23 (desigualdad triangular)'
                    ]
                }
            ]
        },

        // ==================== RETO 13 (Cap. 6 — P2.29 / T2.10) ====================
        {
            id: 'E13',
            numero: 13,
            refLibro: 'P2.29 y T2.10 (Cap. 6, págs. 37 y 53)',
            capitulo: 'cap6',
            titulo: 'Punto equidistante de A y B sobre una recta (mediatriz)',
            metodoCorrecto: 'AS',
            opcionesMetodo: ['AS', 'CEJ', 'IND', 'RA'],
            enunciado: 'Dados el segmento $\\overline{AB}$ y una recta $\\ell$ que corta a la mediatriz $m$ de $\\overline{AB}$, construya el punto $P \\in \\ell$ tal que $PA = PB$ usando análisis y síntesis.',
            hipotesis: 'Segmento $\\overline{AB}$ y recta $\\ell$ que corta a la mediatriz $m$ de $\\overline{AB}$.',
            tesis: '$\\exists\\, P \\in \\ell$ tal que $PA = PB$.',
            consignaGeoGebra: '1) Construye la mediatriz $m$ del segmento $\\overline{AB}$. 2) Marca el punto de intersección $P = \\ell \\cap m$ (equidistante de $A$ y $B$).',
            pistaHerramientas: 'Sugerencia GeoGebra: usa la herramienta «Mediatriz» sobre $\\overline{AB}$ (o halla su punto medio y traza la perpendicular); luego usa «Intersección» entre la mediatriz y la recta $\\ell$.',
            coordSystem: [-6, 6, -3, 5],
            initialCommands: [
                'A = (-3, -1)',
                'B = (3, -1)',
                'sAB = Segment(A, B)',
                'U = (-4, 1.5)',
                'V = (4, 3.5)',
                'l = Line(U, V)'
            ],
            fixedObjects: ['A', 'B', 'U', 'V'],
            initialStyles: {
                sAB: { color: [37, 99, 235], thickness: 4 },
                l: { color: [124, 58, 237], thickness: 3 }
            },
            guideCommands: [
                'm_g = PerpendicularLine(Midpoint(A, B), sAB)',
                'P_g = Intersect(m_g, l)',
                'sPA_g = Segment(P_g, A)',
                'sPB_g = Segment(P_g, B)'
            ],
            checks: [
                {
                    id: 'mediatriz_AB',
                    label: 'Mediatriz m del segmento AB (perpendicular por su punto medio)',
                    type: 'linearThroughTwo',
                    p1: { kind: 'midpoint', a: 'A', b: 'B' },
                    p2: { kind: 'perpOffset', through: { kind: 'midpoint', a: 'A', b: 'B' }, dirFrom: 'A', dirTo: 'B', dist: 2.0 },
                    tolerance: 0.14
                },
                {
                    id: 'point_P_eq',
                    label: 'Punto P = ℓ ∩ m sobre ℓ equidistante de A y B (PA = PB)',
                    type: 'pointNear',
                    target: {
                        kind: 'lineIntersect',
                        a1: { kind: 'midpoint', a: 'A', b: 'B' },
                        a2: { kind: 'perpOffset', through: { kind: 'midpoint', a: 'A', b: 'B' }, dirFrom: 'A', dirTo: 'B', dist: 2.0 },
                        b1: { kind: 'point', name: 'U' },
                        b2: { kind: 'point', name: 'V' }
                    },
                    tolerance: 0.18
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: 'Análisis: si $P \\in \\ell$ cumple $PA = PB$, entonces $P$ debe pertenecer a la mediatriz $m$ de $\\overline{AB}$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T2.10 (caracterización de la mediatriz, $\\Rightarrow$)',
                    opciones: [
                        'T2.10 (caracterización de la mediatriz, $\\Rightarrow$)',
                        'P (Playfair)',
                        'T3.2 (ángulo externo)',
                        'PL (par lineal)'
                    ]
                },
                {
                    num: 2,
                    afirmacion: 'Síntesis: construimos el punto medio $M$ de $\\overline{AB}$ y la perpendicular $m$ por $M$, y tomamos $P = \\ell \\cap m$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T1.6, T1.23 e hipótesis ($\\ell$ corta a $m$)',
                    opciones: [
                        'T1.6, T1.23 e hipótesis ($\\ell$ corta a $m$)',
                        'T1.22 (bisectriz)',
                        'T4.12 (suma 180°)',
                        'T5.20 (base media)'
                    ]
                },
                {
                    num: 3,
                    afirmacion: 'Como $P \\in m$ (mediatriz de $\\overline{AB}$), concluimos $PA = PB$ (y por construcción $P \\in \\ell$).',
                    justificacionFija: null,
                    respuestaCorrecta: 'T2.10 (mediatriz, $\\Leftarrow$)',
                    opciones: [
                        'T2.10 (mediatriz, $\\Leftarrow$)',
                        'T1.15 (opuestos por el vértice)',
                        'T3.17 (mayor lado, mayor ángulo)',
                        'AA (adición de ángulos)'
                    ]
                }
            ]
        },

        // ==================== RETO 14 (Cap. 6 — P2.30) ====================
        {
            id: 'E14',
            numero: 14,
            refLibro: 'P2.30 (Cap. 6, pág. 54)',
            capitulo: 'cap6',
            titulo: 'Construir un triángulo isósceles con ángulo y lado dados',
            metodoCorrecto: 'CON',
            opcionesMetodo: ['CON', 'RA', 'CEJ', 'IND'],
            enunciado: 'Dados el ángulo $\\angle XOY$ y una longitud $s = S_1 S_2 > 0$, construya un triángulo isósceles $\\triangle OAB$ con ángulo en el vértice $\\angle XOY$ y lados iguales $OA = OB = s$.',
            hipotesis: '$\\angle XOY$ y longitud $s = S_1 S_2 > 0$.',
            tesis: '$\\exists\\, \\triangle OAB$ con $OA = OB = s$ y $\\angle AOB = \\angle XOY$.',
            consignaGeoGebra: '1) Marca $A \\in \\overrightarrow{OX}$ con $OA = s$. 2) Marca $B \\in \\overrightarrow{OY}$ con $OB = s$. 3) Traza el segmento base $\\overline{AB}$ para cerrar el triángulo isósceles $\\triangle OAB$.',
            pistaHerramientas: 'Sugerencia GeoGebra: usa «Compás» tomando el segmento $\\overline{S_1 S_2}$ y centro en $O$; marca las intersecciones $A$ (con $\\overrightarrow{OX}$) y $B$ (con $\\overrightarrow{OY}$); une $A$ y $B$ con «Segmento».',
            coordSystem: [-6, 6, -2.5, 5],
            initialCommands: [
                'O = (-3, -1)',
                'X = (4, -1)',
                'Y = (0.5, 4)',
                'rOX = Ray(O, X)',
                'rOY = Ray(O, Y)',
                'S1 = (-4.8, 3.2)',
                'S2 = (-1.8, 3.2)',
                'sRef = Segment(S1, S2)'
            ],
            fixedObjects: ['O', 'X', 'Y', 'S1', 'S2'],
            initialStyles: {
                rOX: { color: [37, 99, 235], thickness: 3 },
                rOY: { color: [37, 99, 235], thickness: 3 },
                sRef: { color: [217, 119, 6], thickness: 4 }
            },
            guideCommands: [
                'c_g = Circle(O, Distance(S1, S2))',
                'A_g = Intersect(rOX, c_g)',
                'B_g = Intersect(rOY, c_g)',
                'sAB_g = Segment(A_g, B_g)'
            ],
            checks: [
                {
                    id: 'pt_A',
                    label: 'Punto A sobre el rayo OX con OA = s',
                    type: 'pointNear',
                    target: { kind: 'pointOnRayAtDist', origin: 'O', through: 'X', distFrom: 'S1', distTo: 'S2' },
                    tolerance: 0.16
                },
                {
                    id: 'pt_B',
                    label: 'Punto B sobre el rayo OY con OB = s',
                    type: 'pointNear',
                    target: { kind: 'pointOnRayAtDist', origin: 'O', through: 'Y', distFrom: 'S1', distTo: 'S2' },
                    tolerance: 0.16
                },
                {
                    id: 'seg_AB',
                    label: 'Segmento base AB cerrando el triángulo isósceles △OAB',
                    type: 'linearThroughTwo',
                    p1: { kind: 'pointOnRayAtDist', origin: 'O', through: 'X', distFrom: 'S1', distTo: 'S2' },
                    p2: { kind: 'pointOnRayAtDist', origin: 'O', through: 'Y', distFrom: 'S1', distTo: 'S2' },
                    tolerance: 0.15
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: 'Sobre el rayo $\\overrightarrow{OX}$ construimos el único punto $A$ tal que $OA = s$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T1.5 (construcción de segmentos)',
                    opciones: [
                        'T1.5 (construcción de segmentos)',
                        'P (Playfair)',
                        'T1.23 (perpendicular)',
                        'PL (par lineal)'
                    ]
                },
                {
                    num: 2,
                    afirmacion: 'Sobre el rayo $\\overrightarrow{OY}$ construimos el único punto $B$ tal que $OB = s$.',
                    justificacionFija: 'T1.5'
                },
                {
                    num: 3,
                    afirmacion: 'Como $\\angle XOY$ es un ángulo propio, $O, A, B$ no son colineales y trazamos $\\overline{AB}$; así $\\triangle OAB$ cumple $OA = OB = s$ y $\\angle AOB = \\angle XOY$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'I1 y Def. de triángulo isósceles',
                    opciones: [
                        'I1 y Def. de triángulo isósceles',
                        'T3.2 (ángulo externo)',
                        'T4.5 (alternos internos)',
                        'T5.32 (paralelas equidistantes)'
                    ]
                },
                {
                    num: 4,
                    afirmacion: 'Además, los ángulos de la base de $\\triangle OAB$ resultan congruentes: $\\angle OAB \\cong \\angle OBA$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T2.2 (teorema del triángulo isósceles)',
                    opciones: [
                        'T2.2 (teorema del triángulo isósceles)',
                        'T1.6 (punto medio)',
                        'SP (separación del plano)',
                        'TI (medida e interior)'
                    ]
                }
            ]
        },

        // ==================== RETO 15 (Cap. 7 — T3.23) ====================
        {
            id: 'E15',
            numero: 15,
            refLibro: 'T3.23 (Cap. 7, pág. 65)',
            capitulo: 'cap7',
            titulo: 'Construcción auxiliar de la desigualdad triangular',
            metodoCorrecto: 'CON',
            opcionesMetodo: ['CON', 'CEJ', 'IND', 'BIC'],
            enunciado: 'En $\\triangle ABC$, construya el punto auxiliar $D$ que «endereza» el camino $A \\to B \\to C$ sobre $\\overleftrightarrow{AB}$ (con $A\\text{-}B\\text{-}D$ y $BD = BC$) y cierre $\\overline{CD}$ para demostrar $AB + BC > AC$.',
            hipotesis: '$\\triangle ABC$.',
            tesis: '$AB + BC > AC$.',
            consignaGeoGebra: '1) Prolonga $\\overline{AB}$ más allá de $B$ y construye $D$ con $A\\text{-}B\\text{-}D$ y $BD = BC$ (usa el rayo $\\overrightarrow{AB}$ y la circunferencia de centro $B$ por $C$). 2) Traza el segmento $\\overline{CD}$.',
            pistaHerramientas: 'Sugerencia GeoGebra: traza la «Semirrecta» de $A$ hacia $B$ y «Circunferencia (centro, punto)» desde $B$ pasando por $C$; marca la intersección $D$ más allá de $B$ y une $C$ con $D$.',
            coordSystem: [-5, 6, -2.5, 6.5],
            initialCommands: [
                'A = (-3.5, -1.5)',
                'B = (-1, 1.5)',
                'C = (3.5, -1.5)',
                'tri = Polygon(A, B, C)'
            ],
            fixedObjects: ['A', 'B', 'C'],
            initialStyles: {
                tri: { color: [37, 99, 235] }
            },
            guideCommands: [
                'rAB_g = Ray(B, B + (B - A))',
                'cBC_g = Circle(B, C)',
                'D_g = Intersect(rAB_g, cBC_g)',
                'sCD_g = Segment(C, D_g)'
            ],
            checks: [
                {
                    id: 'pt_D_ineq',
                    label: 'Punto auxiliar D en la prolongación de AB más allá de B con BD = BC',
                    type: 'pointNear',
                    target: { kind: 'pointOnRayBeyond', from: 'A', through: 'B', distFrom: 'B', distTo: 'C' },
                    tolerance: 0.2
                },
                {
                    id: 'seg_CD_ineq',
                    label: 'Segmento o recta que une C con D (forma el isósceles △BCD)',
                    type: 'linearThroughTwo',
                    p1: { kind: 'point', name: 'C' },
                    p2: { kind: 'pointOnRayBeyond', from: 'A', through: 'B', distFrom: 'B', distTo: 'C' },
                    tolerance: 0.16
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: 'Construimos $D$ con $A\\text{-}B\\text{-}D$ y $BD = BC$, de modo que $AD = AB + BC$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T1.5 y E',
                    opciones: [
                        'T1.5 y E',
                        'P (Playfair)',
                        'T1.22 (bisectriz)',
                        'T4.5 (alternos internos)'
                    ]
                },
                {
                    num: 2,
                    afirmacion: 'En el triángulo isósceles $\\triangle BCD$ ($BD = BC$): $\\angle BCD \\cong \\angle BDC$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T2.2 en $\\triangle BCD$',
                    opciones: [
                        'T2.2 en $\\triangle BCD$',
                        'LAL',
                        'T1.15 (opuestos por el vértice)',
                        'PL (par lineal)'
                    ]
                },
                {
                    num: 3,
                    afirmacion: 'Como $B$ es interior a $\\angle ACD$: $m\\angle ACD > m\\angle BCD = m\\angle ADC$.',
                    justificacionFija: 'AA y paso 2'
                },
                {
                    num: 4,
                    afirmacion: 'En $\\triangle ACD$, al mayor ángulo se opone mayor lado: $AD > AC$, es decir, $AB + BC > AC$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T3.18 (a mayor ángulo, mayor lado) y paso 1',
                    opciones: [
                        'T3.18 (a mayor ángulo, mayor lado) y paso 1',
                        'T4.12 (suma 180°)',
                        'T5.20 (base media)',
                        'T1.6 (punto medio)'
                    ]
                }
            ]
        },

        // ==================== RETO 16 (Cap. 7 — T3.32) ====================
        {
            id: 'E16',
            numero: 16,
            refLibro: 'T3.32 (Cap. 7, pág. 67)',
            capitulo: 'cap7',
            titulo: 'La bisectriz corta más del lado mayor',
            metodoCorrecto: 'CON',
            opcionesMetodo: ['CON', 'EXU', 'CEJ', 'IND'],
            enunciado: 'En $\\triangle ABC$ con $AB > AC$ y bisectriz $\\overline{AD}$ ($D \\in \\overline{BC}$), construya la intersección $D$ y refleje $C$ sobre el lado mayor $\\overline{AB}$ obteniendo $E$ ($AE = AC$) para demostrar $BD > DC$.',
            hipotesis: '$AB > AC$; $\\angle BAD \\cong \\angle DAC$ con $D \\in \\overline{BC}$.',
            tesis: '$BD > DC$.',
            consignaGeoGebra: '1) Traza la bisectriz de $\\angle BAC$ y marca su intersección $D$ con el lado $\\overline{BC}$. 2) Construye el punto $E$ sobre el lado $\\overline{AB}$ tal que $AE = AC$.',
            pistaHerramientas: 'Sugerencia GeoGebra: usa «Bisectriz» en $B, A, C$ y marca la intersección $D$ con $\\overline{BC}$; luego traza «Circunferencia (centro, punto)» de $A$ por $C$ y marca su intersección $E$ con $\\overline{AB}$.',
            coordSystem: [-5, 6, -2.5, 4.5],
            initialCommands: [
                'A = (-3.5, -1)',
                'B = (4.5, -1)',
                'C = (-1.2, 2.8)',
                'tri = Polygon(A, B, C)'
            ],
            fixedObjects: ['A', 'B', 'C'],
            initialStyles: {
                tri: { color: [37, 99, 235] }
            },
            guideCommands: [
                'bis_g = AngleBisector(B, A, C)',
                'D_g = Intersect(bis_g, Segment(B, C))',
                'cAC_g = Circle(A, C)',
                'E_g = Intersect(Segment(A, B), cAC_g)',
                'sED_g = Segment(E_g, D_g)'
            ],
            checks: [
                {
                    id: 'pt_D_bis',
                    label: 'Pie D de la bisectriz de ∠BAC sobre el lado opuesto BC',
                    type: 'pointNear',
                    target: {
                        kind: 'lineIntersect',
                        a1: { kind: 'point', name: 'A' },
                        a2: { kind: 'bisectorPoint', b: 'B', vertex: 'A', c: 'C', dist: 2.0 },
                        b1: { kind: 'point', name: 'B' },
                        b2: { kind: 'point', name: 'C' }
                    },
                    tolerance: 0.18
                },
                {
                    id: 'pt_E_ref',
                    label: 'Punto auxiliar E sobre el lado AB con AE = AC',
                    type: 'pointNear',
                    target: { kind: 'pointOnRayAtDist', origin: 'A', through: 'B', distFrom: 'A', distTo: 'C' },
                    tolerance: 0.18
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: 'Como $AC < AB$, construimos $E \\in \\overline{AB}$ tal que $AE = AC$.',
                    justificacionFija: 'T1.5, $AC < AB$'
                },
                {
                    num: 2,
                    afirmacion: '$\\triangle AED \\cong \\triangle ACD$, luego $ED = CD$ y $\\angle AED \\cong \\angle C$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'LAL ($AE = AC$, bisectriz, $AD$ común)',
                    opciones: [
                        'LAL ($AE = AC$, bisectriz, $AD$ común)',
                        'T2.9 (LLL)',
                        'T4.5 (alternos internos)',
                        'P (Playfair)'
                    ]
                },
                {
                    num: 3,
                    afirmacion: '$m\\angle BED = 180^\\circ - m\\angle AED = 180^\\circ - m\\angle C$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'PL (par lineal) y paso 2',
                    opciones: [
                        'PL (par lineal) y paso 2',
                        'T1.15 (opuestos por el vértice)',
                        'T1.6 (punto medio)',
                        'SP (separación del plano)'
                    ]
                },
                {
                    num: 4,
                    afirmacion: 'Como $m\\angle B + m\\angle C < 180^\\circ$ (T3.3), resulta $m\\angle B < 180^\\circ - m\\angle C = m\\angle BED$; por tanto en $\\triangle BED$: $BD > ED = CD$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T3.3 y T3.18 (a mayor ángulo, mayor lado)',
                    opciones: [
                        'T3.3 y T3.18 (a mayor ángulo, mayor lado)',
                        'T5.20 (base media)',
                        'T1.23 (perpendicular)',
                        'T2.2 (isósceles)'
                    ]
                }
            ]
        },

        // ==================== RETO 17 (Cap. 8 — T4.22) ====================
        {
            id: 'E17',
            numero: 17,
            refLibro: 'T4.22 (Cap. 8, pág. 85)',
            capitulo: 'cap8',
            titulo: 'Distancia constante entre paralelas (diagonal auxiliar)',
            metodoCorrecto: 'CON',
            opcionesMetodo: ['CON', 'RA', 'CEJ', 'IND'],
            enunciado: 'Dadas dos rectas paralelas $\\ell \\parallel m$ y dos puntos $P, Q \\in m$, construya los pies $P\', Q\'$ en $\\ell$ y la diagonal auxiliar $\\overline{PQ\'}$ para probar $PP\' = QQ\'$.',
            hipotesis: '$\\ell \\parallel m$; $P, Q \\in m$; pies $P\', Q\'$ de las perpendiculares en $\\ell$.',
            tesis: '$PP\' = QQ\'$.',
            consignaGeoGebra: '1) Traza las perpendiculares desde $P$ y $Q$ a $\\ell$ y marca sus pies $P\'$ y $Q\'$ sobre $\\ell$. 2) Traza el segmento diagonal auxiliar que une $P$ con el pie $Q\'$.',
            pistaHerramientas: 'Sugerencia GeoGebra: usa «Perpendicular» por $P$ y por $Q$ hacia $\\ell$, marca ambas intersecciones ($P\'$ y $Q\'$) con «Intersección», y usa «Segmento» de $P$ hasta $Q\'$.',
            coordSystem: [-6, 6, -3, 4],
            initialCommands: [
                'A = (-4.5, -1.5)',
                'B = (4.5, -1.5)',
                'l = Line(A, B)',
                'P = (-2, 2.2)',
                'Q = (2.5, 2.2)',
                'm = Line(P, Q)'
            ],
            fixedObjects: ['A', 'B', 'P', 'Q'],
            initialStyles: {
                l: { color: [37, 99, 235], thickness: 3 },
                m: { color: [37, 99, 235], thickness: 3 },
                P: { color: [220, 38, 38] },
                Q: { color: [220, 38, 38] }
            },
            guideCommands: [
                'p1_g = PerpendicularLine(P, l)',
                'p2_g = PerpendicularLine(Q, l)',
                'Pp_g = Intersect(p1_g, l)',
                'Qp_g = Intersect(p2_g, l)',
                'diag_g = Segment(P, Qp_g)'
            ],
            checks: [
                {
                    id: 'foot_Pp',
                    label: 'Pie P\' de la perpendicular desde P sobre la recta ℓ',
                    type: 'pointNear',
                    target: { kind: 'foot', p: 'P', a: 'A', b: 'B' },
                    tolerance: 0.16
                },
                {
                    id: 'foot_Qp',
                    label: 'Pie Q\' de la perpendicular desde Q sobre la recta ℓ',
                    type: 'pointNear',
                    target: { kind: 'foot', p: 'Q', a: 'A', b: 'B' },
                    tolerance: 0.16
                },
                {
                    id: 'diag_PQp',
                    label: 'Diagonal auxiliar que une P con Q\'',
                    type: 'linearThroughTwo',
                    p1: { kind: 'point', name: 'P' },
                    p2: { kind: 'foot', p: 'Q', a: 'A', b: 'B' },
                    tolerance: 0.15
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: 'Como $\\ell \\parallel m$ y $PP\' \\perp \\ell$, $QQ\' \\perp \\ell$, también $PP\' \\perp m$ y $QQ\' \\perp m$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T4.10 (perpendicular a una de dos paralelas)',
                    opciones: [
                        'T4.10 (perpendicular a una de dos paralelas)',
                        'T1.6 (punto medio)',
                        'T2.2 (triángulo isósceles)',
                        'PL (par lineal)'
                    ]
                },
                {
                    num: 2,
                    afirmacion: 'Con la transversal auxiliar $\\overleftrightarrow{PQ\'}$ entre $m \\parallel \\ell$: $\\angle PQ\'P\' \\cong \\angle Q\'PQ$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T4.5 (alternos internos entre paralelas)',
                    opciones: [
                        'T4.5 (alternos internos entre paralelas)',
                        'T1.15 (opuestos por el vértice)',
                        'T3.2 (ángulo externo)',
                        'AA (adición de ángulos)'
                    ]
                },
                {
                    num: 3,
                    afirmacion: '$\\triangle PP\'Q\' \\cong \\triangle Q\'QP$ (ángulos rectos en $P\'$ y $Q$, paso 2 e hipotenusa $PQ\'$ común), luego $PP\' = QQ\'$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T3.9 (criterio LAA)',
                    opciones: [
                        'T3.9 (criterio LAA)',
                        'T2.9 (LLL)',
                        'T5.20 (base media)',
                        'R (Postulado de la regla)'
                    ]
                }
            ]
        },

        // ==================== RETO 18 (Cap. 8 — T4.27 / P4.35) ====================
        {
            id: 'E18',
            numero: 18,
            refLibro: 'T4.27 y P4.35 (Cap. 8, págs. 87 y 99)',
            capitulo: 'cap8',
            titulo: 'Mediana relativa a la hipotenusa en triángulo rectángulo',
            metodoCorrecto: 'CON',
            opcionesMetodo: ['CON', 'CEJ', 'IND', 'CAS'],
            enunciado: 'En el triángulo rectángulo $\\triangle ABC$ (recto en $C$), construya el punto medio $M$ de la hipotenusa $\\overline{AB}$ y trace la mediana $\\overline{CM}$ para demostrar $CM = \\frac{1}{2}AB$.',
            hipotesis: '$\\triangle ABC$ con $\\angle C = 90^\\circ$; $M$ punto medio de $\\overline{AB}$.',
            tesis: '$CM = \\frac{1}{2}AB$ (y $\\triangle AMC$, $\\triangle BMC$ isósceles).',
            consignaGeoGebra: '1) Construye el punto medio $M$ de la hipotenusa $\\overline{AB}$. 2) Traza el segmento mediana $\\overline{CM}$ desde el vértice del ángulo recto $C$ hasta $M$.',
            pistaHerramientas: 'Sugerencia GeoGebra: usa «Medio o Centro» sobre el lado $\\overline{AB}$ para crear $M$, y luego «Segmento» de $C$ a $M$.',
            coordSystem: [-5, 6, -2.5, 4.5],
            initialCommands: [
                'C = (-2.5, -1.5)',
                'A = (3.5, -1.5)',
                'B = (-2.5, 2.8)',
                'tri = Polygon(A, B, C)',
                'angC = Angle(A, C, B)'
            ],
            fixedObjects: ['A', 'B', 'C'],
            initialStyles: {
                tri: { color: [37, 99, 235] },
                angC: { color: [220, 38, 38] }
            },
            guideCommands: [
                'M_g = Midpoint(A, B)',
                'sCM_g = Segment(C, M_g)'
            ],
            checks: [
                {
                    id: 'mid_hip',
                    label: 'Punto medio M de la hipotenusa AB',
                    type: 'pointNear',
                    target: { kind: 'midpoint', a: 'A', b: 'B' },
                    tolerance: 0.16
                },
                {
                    id: 'mediana_CM',
                    label: 'Segmento mediana CM desde el vértice recto C hasta M',
                    type: 'linearThroughTwo',
                    p1: { kind: 'point', name: 'C' },
                    p2: { kind: 'midpoint', a: 'A', b: 'B' },
                    tolerance: 0.15
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: 'Construimos el rayo interior $\\overrightarrow{CM\'}$ de $\\angle ACB$ con $\\angle ACM\' \\cong \\angle A$, que corta a $\\overline{AB}$ en $M\'$.',
                    justificacionFija: 'T, T4.13 y T3.1 (barra transversal)'
                },
                {
                    num: 2,
                    afirmacion: 'En $\\triangle AM\'C$: como $\\angle ACM\' \\cong \\angle A$, se cumple $M\'A = M\'C$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T2.5 (recíproco del triángulo isósceles)',
                    opciones: [
                        'T2.5 (recíproco del triángulo isósceles)',
                        'LAL',
                        'T4.5 (alternos internos)',
                        'PL (par lineal)'
                    ]
                },
                {
                    num: 3,
                    afirmacion: 'Como $\\angle A$ y $\\angle B$ son complementarios: $m\\angle M\'CB = 90^\\circ - m\\angle A = m\\angle B$, luego $M\'C = M\'B$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'AA, T4.13 y T2.5',
                    opciones: [
                        'AA, T4.13 y T2.5',
                        'T1.15 (opuestos por el vértice)',
                        'T3.23 (desigualdad triangular)',
                        'T5.32 (paralelas equidistantes)'
                    ]
                },
                {
                    num: 4,
                    afirmacion: 'Como $M\'A = M\'B$, $M\'$ es el único punto medio de $\\overline{AB}$ ($M\' = M$) y $CM = MA = \\frac{1}{2}AB$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T1.6 (unicidad del punto medio)',
                    opciones: [
                        'T1.6 (unicidad del punto medio)',
                        'T1.22 (bisectriz)',
                        'P (Playfair)',
                        'SP (separación del plano)'
                    ]
                }
            ]
        },

        // ==================== RETO 19 (Cap. 9 — T5.24) ====================
        {
            id: 'E19',
            numero: 19,
            refLibro: 'T5.24 (Cap. 9, pág. 108)',
            capitulo: 'cap9',
            titulo: 'Diagonal auxiliar para la base media del trapecio',
            metodoCorrecto: 'CON',
            opcionesMetodo: ['CON', 'RA', 'CEJ', 'IND'],
            enunciado: 'En el trapecio $ABCD$ ($\\overline{AB} \\parallel \\overline{DC}$) con puntos medios $M$ de $\\overline{AD}$ y $N$ de $\\overline{BC}$, trace la diagonal $\\overline{AC}$, halle su punto medio $P$ y trace la base media $\\overline{MN}$ pasando por $P$.',
            hipotesis: '$\\overleftrightarrow{AB} \\parallel \\overleftrightarrow{DC}$; $M, N$ puntos medios de $\\overline{AD}$ y $\\overline{BC}$.',
            tesis: '$\\overleftrightarrow{MN} \\parallel \\overleftrightarrow{AB}$ y $MN = \\frac{1}{2}(AB + DC)$.',
            consignaGeoGebra: '1) Traza la diagonal $\\overline{AC}$. 2) Construye el punto medio $P$ de la diagonal $\\overline{AC}$. 3) Traza la base media que une $M$ con $N$ (verás que pasa exactamente por $P$).',
            pistaHerramientas: 'Sugerencia GeoGebra: usa «Segmento» para unir $A$ con $C$, aplica «Medio o Centro» sobre $\\overline{AC}$ para obtener $P$, y usa «Segmento» de $M$ a $N$.',
            coordSystem: [-5.5, 6, -2.5, 4.5],
            initialCommands: [
                'A = (-4, -1.5)',
                'B = (4.5, -1.5)',
                'D = (-2, 2.8)',
                'C = (2.2, 2.8)',
                'trap = Polygon(A, B, C, D)',
                'M = Midpoint(A, D)',
                'N = Midpoint(B, C)'
            ],
            fixedObjects: ['A', 'B', 'C', 'D'],
            initialStyles: {
                trap: { color: [37, 99, 235] },
                M: { color: [220, 38, 38] },
                N: { color: [220, 38, 38] }
            },
            guideCommands: [
                'diag_g = Segment(A, C)',
                'P_g = Midpoint(A, C)',
                'base_g = Segment(M, N)'
            ],
            checks: [
                {
                    id: 'diag_AC',
                    label: 'Diagonal auxiliar AC que divide el trapecio en dos triángulos',
                    type: 'linearThroughTwo',
                    p1: { kind: 'point', name: 'A' },
                    p2: { kind: 'point', name: 'C' },
                    tolerance: 0.15
                },
                {
                    id: 'mid_AC_trap',
                    label: 'Punto medio P de la diagonal AC',
                    type: 'pointNear',
                    target: { kind: 'midpoint', a: 'A', b: 'C' },
                    tolerance: 0.16
                },
                {
                    id: 'seg_MN_trap',
                    label: 'Base media MN (alineada con el punto medio P)',
                    type: 'linearThroughTwo',
                    p1: { kind: 'point', name: 'M' },
                    p2: { kind: 'midpoint', a: 'A', b: 'C' },
                    tolerance: 0.15
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: 'Trazamos la diagonal $\\overline{AC}$ y sea $P$ su punto medio.',
                    justificacionFija: 'I1 y T1.6'
                },
                {
                    num: 2,
                    afirmacion: 'En $\\triangle ACD$: $\\overleftrightarrow{MP} \\parallel \\overleftrightarrow{DC}$ y $MP = \\frac{1}{2}DC$; en $\\triangle CAB$: $\\overleftrightarrow{PN} \\parallel \\overleftrightarrow{AB}$ y $PN = \\frac{1}{2}AB$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T5.20 (base media en ambos triángulos)',
                    opciones: [
                        'T5.20 (base media en ambos triángulos)',
                        'T2.2 (triángulo isósceles)',
                        'T3.2 (ángulo externo)',
                        'T1.22 (bisectriz)'
                    ]
                },
                {
                    num: 3,
                    afirmacion: 'Como $\\overleftrightarrow{DC} \\parallel \\overleftrightarrow{AB}$, tanto $\\overleftrightarrow{MP}$ como $\\overleftrightarrow{PN}$ son paralelas a $\\overleftrightarrow{AB}$ por $P$, luego coinciden.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T4.11 (transitividad) y P (Playfair)',
                    opciones: [
                        'T4.11 (transitividad) y P (Playfair)',
                        'PL (par lineal)',
                        'LAL',
                        'T1.15 (opuestos por el vértice)'
                    ]
                },
                {
                    num: 4,
                    afirmacion: 'Como $M$ y $N$ están en lados opuestos de $\\overleftrightarrow{AC}$, $M\\text{-}P\\text{-}N$ y $MN = MP + PN = \\frac{1}{2}(DC + AB)$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'SP y E (adición de segmentos)',
                    opciones: [
                        'SP y E (adición de segmentos)',
                        'AA (adición de ángulos)',
                        'T3.17 (mayor lado, mayor ángulo)',
                        'T2.9 (LLL)'
                    ]
                }
            ]
        },

        // ==================== RETO 20 (Cap. 9 — T5.25) ====================
        {
            id: 'E20',
            numero: 20,
            refLibro: 'T5.25 (Cap. 9, pág. 109)',
            capitulo: 'cap9',
            titulo: 'Paralela auxiliar en el trapecio isósceles',
            metodoCorrecto: 'CON',
            opcionesMetodo: ['CON', 'EXU', 'CEJ', 'IND'],
            enunciado: 'En el trapecio isósceles $ABCD$ ($\\overline{AB} \\parallel \\overline{DC}$, $AD = BC$), construya la paralela auxiliar a $\\overline{AD}$ por el vértice $C$ y marque su corte $E$ con $\\overline{AB}$ para demostrar $\\angle A \\cong \\angle B$.',
            hipotesis: '$\\overleftrightarrow{AB} \\parallel \\overleftrightarrow{DC}$, $AB > DC$, $AD = BC$.',
            tesis: '$\\angle A \\cong \\angle B$.',
            consignaGeoGebra: '1) Traza la recta paralela al lado $\\overline{AD}$ que pasa por el vértice $C$. 2) Marca el punto de intersección $E$ entre esa paralela y la base mayor $\\overline{AB}$.',
            pistaHerramientas: 'Sugerencia GeoGebra: usa «Paralela» (clic en $C$ y luego en el lado $\\overline{AD}$), y después «Intersección» entre esa paralela y la base $\\overline{AB}$.',
            coordSystem: [-5.5, 5.5, -2.5, 4.2],
            initialCommands: [
                'A = (-4, -1.5)',
                'B = (4, -1.5)',
                'D = (-2, 2.5)',
                'C = (2, 2.5)',
                'trap = Polygon(A, B, C, D)'
            ],
            fixedObjects: ['A', 'B', 'C', 'D'],
            initialStyles: {
                trap: { color: [37, 99, 235] }
            },
            guideCommands: [
                'par_g = Line(C, Segment(A, D))',
                'E_g = Intersect(par_g, Segment(A, B))'
            ],
            checks: [
                {
                    id: 'par_AD_C',
                    label: 'Recta (o segmento) paralela al lado AD que pasa por C',
                    type: 'linearThroughTwo',
                    p1: { kind: 'point', name: 'C' },
                    p2: { kind: 'parallelOffset', through: 'C', dirFrom: 'A', dirTo: 'D', dist: 2.0 },
                    tolerance: 0.14
                },
                {
                    id: 'pt_E_base',
                    label: 'Punto de intersección E sobre la base mayor AB',
                    type: 'pointNear',
                    target: {
                        kind: 'lineIntersect',
                        a1: { kind: 'point', name: 'C' },
                        a2: { kind: 'parallelOffset', through: 'C', dirFrom: 'A', dirTo: 'D', dist: 2.0 },
                        b1: { kind: 'point', name: 'A' },
                        b2: { kind: 'point', name: 'B' }
                    },
                    tolerance: 0.18
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: 'Trazamos la paralela a $\\overleftrightarrow{AD}$ por $C$, que corta a $\\overline{AB}$ en $E$ ($A\\text{-}E\\text{-}B$); entonces $AECD$ es paralelogramo y $EC = AD = BC$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'P, Def. paralelogramo y T5.2',
                    opciones: [
                        'P, Def. paralelogramo y T5.2',
                        'T1.6 (punto medio)',
                        'T3.2 (ángulo externo)',
                        'PL (par lineal)'
                    ]
                },
                {
                    num: 2,
                    afirmacion: 'Como $EC = BC$, el triángulo $\\triangle EBC$ es isósceles: $\\angle CEB \\cong \\angle B$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T2.2 en $\\triangle EBC$',
                    opciones: [
                        'T2.2 en $\\triangle EBC$',
                        'LAL',
                        'T1.15 (opuestos por el vértice)',
                        'T4.12 (suma 180°)'
                    ]
                },
                {
                    num: 3,
                    afirmacion: 'Como $\\overleftrightarrow{EC} \\parallel \\overleftrightarrow{AD}$, los ángulos correspondientes son congruentes: $\\angle CEB \\cong \\angle A$; por transitividad $\\angle A \\cong \\angle B$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T4.6 (correspondientes) y paso 2',
                    opciones: [
                        'T4.6 (correspondientes) y paso 2',
                        'T5.32 (paralelas equidistantes)',
                        'T1.23 (perpendicular)',
                        'T3.23 (desigualdad triangular)'
                    ]
                }
            ]
        },

        // ==================== RETO 21 (Cap. 5 — T1.24) ====================
        {
            id: 'E21',
            numero: 21,
            refLibro: 'T1.24 (Cap. 5, pág. 17)',
            capitulo: 'cap5',
            titulo: 'Las bisectrices de un par lineal son perpendiculares',
            metodoCorrecto: 'DIR',
            opcionesMetodo: ['DIR', 'EXU', 'RA', 'CEJ'],
            enunciado: 'Dados los ángulos $\\angle AOC$ y $\\angle COB$ que forman un par lineal sobre la recta $\\overleftrightarrow{AB}$, construya ambas bisectrices $\\overrightarrow{OD}$ y $\\overrightarrow{OE}$ y demuestre que forman un ángulo recto.',
            hipotesis: '$\\angle AOC$ y $\\angle COB$ forman par lineal; $\\overrightarrow{OD}$ y $\\overrightarrow{OE}$ son sus bisectrices.',
            tesis: '$\\overrightarrow{OD} \\perp \\overrightarrow{OE}$ ($m\\angle DOE = 90^\\circ$).',
            consignaGeoGebra: '1) Construye la bisectriz del ángulo $\\angle AOC$. 2) Construye la bisectriz del ángulo $\\angle COB$ (ambas pasan por $O$ y se cortan a $90^\\circ$).',
            pistaHerramientas: 'Sugerencia GeoGebra: usa «Bisectriz» primero con $A, O, C$ y luego con $C, O, B$.',
            coordSystem: [-6, 6, -3, 4.8],
            initialCommands: [
                'O = (0, -1)',
                'A = (-4.5, -1)',
                'B = (4.5, -1)',
                'C = (1.6, 3.2)',
                'lAB = Line(A, B)',
                'rOC = Ray(O, C)'
            ],
            fixedObjects: ['O', 'A', 'B', 'C'],
            initialStyles: {
                lAB: { color: [37, 99, 235], thickness: 3 },
                rOC: { color: [37, 99, 235], thickness: 3 }
            },
            guideCommands: [
                'b1_g = AngleBisector(A, O, C)',
                'b2_g = AngleBisector(C, O, B)'
            ],
            checks: [
                {
                    id: 'bis_AOC',
                    label: 'Bisectriz del ángulo ∠AOC pasando por O',
                    type: 'linearThroughTwo',
                    p1: { kind: 'point', name: 'O' },
                    p2: { kind: 'bisectorPoint', b: 'A', vertex: 'O', c: 'C', dist: 2.0 },
                    tolerance: 0.14
                },
                {
                    id: 'bis_COB',
                    label: 'Bisectriz del ángulo ∠COB pasando por O',
                    type: 'linearThroughTwo',
                    p1: { kind: 'point', name: 'O' },
                    p2: { kind: 'bisectorPoint', b: 'C', vertex: 'O', c: 'B', dist: 2.0 },
                    tolerance: 0.14
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: '$m\\angle AOC + m\\angle COB = 180^\\circ$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'PL (par lineal)',
                    opciones: [
                        'PL (par lineal)',
                        'LAL',
                        'P (Playfair)',
                        'T1.6 (punto medio)'
                    ]
                },
                {
                    num: 2,
                    afirmacion: '$m\\angle DOC = \\frac{1}{2}m\\angle AOC$ y $m\\angle COE = \\frac{1}{2}m\\angle COB$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'Def. de bisectriz y T1.22',
                    opciones: [
                        'Def. de bisectriz y T1.22',
                        'T1.15 (opuestos por el vértice)',
                        'R (Postulado de la regla)',
                        'T3.2 (ángulo externo)'
                    ]
                },
                {
                    num: 3,
                    afirmacion: '$m\\angle DOE = m\\angle DOC + m\\angle COE = \\frac{1}{2}(m\\angle AOC + m\\angle COB) = 90^\\circ$, luego $\\overrightarrow{OD} \\perp \\overrightarrow{OE}$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'AA, pasos 1 y 2, Def. perpendicular',
                    opciones: [
                        'AA, pasos 1 y 2, Def. perpendicular',
                        'SP (separación del plano)',
                        'T4.5 (alternos internos)',
                        'T2.2 (triángulo isósceles)'
                    ]
                }
            ]
        },

        // ==================== RETO 22 (Cap. 5 — T1.29) ====================
        {
            id: 'E22',
            numero: 22,
            refLibro: 'T1.29 (Cap. 5, pág. 19)',
            capitulo: 'cap5',
            titulo: 'Construcción del complemento de un ángulo agudo',
            metodoCorrecto: 'CON',
            opcionesMetodo: ['CON', 'RA', 'CEJ', 'IND'],
            enunciado: 'Dado el ángulo agudo $\\alpha = \\angle AOB$ ($0 < m\\alpha < 90^\\circ$), construya la recta perpendicular a $\\overrightarrow{OA}$ por $O$ para determinar el ángulo complementario $\\beta = \\angle BOC$ y pruebe que también es agudo.',
            hipotesis: '$0 < m\\angle AOB < 90^\\circ$.',
            tesis: '$\\exists\\, \\beta$ con $m\\alpha + m\\beta = 90^\\circ$ y $m\\beta < 90^\\circ$.',
            consignaGeoGebra: 'Construye la recta (o semirrecta/segmento) perpendicular al rayo $\\overrightarrow{OA}$ que pasa por el vértice $O$ para formar el ángulo recto $\\angle AOC$ que contiene a $\\overrightarrow{OB}$.',
            pistaHerramientas: 'Sugerencia GeoGebra: selecciona «Perpendicular», haz clic en el vértice $O$ y luego sobre el rayo $\\overrightarrow{OA}$.',
            coordSystem: [-4, 6, -3, 5],
            initialCommands: [
                'O = (-2, -1.5)',
                'A = (4, -1.5)',
                'B = (2.5, 1.5)',
                'rOA = Ray(O, A)',
                'rOB = Ray(O, B)'
            ],
            fixedObjects: ['O', 'A', 'B'],
            initialStyles: {
                rOA: { color: [37, 99, 235], thickness: 3 },
                rOB: { color: [37, 99, 235], thickness: 3 }
            },
            guideCommands: [
                'pOC_g = PerpendicularLine(O, rOA)'
            ],
            checks: [
                {
                    id: 'perp_OA_O',
                    label: 'Perpendicular al rayo OA por el vértice O (delimita el complemento β)',
                    type: 'linearThroughTwo',
                    p1: { kind: 'point', name: 'O' },
                    p2: { kind: 'perpOffset', through: 'O', dirFrom: 'O', dirTo: 'A', dist: 2.0 },
                    tolerance: 0.14
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: 'Como $0 < m\\alpha < 90^\\circ$, se satisface $0 < 90^\\circ - m\\alpha < 90^\\circ$.',
                    justificacionFija: 'Hipótesis, orden de $\\mathbb{R}$'
                },
                {
                    num: 2,
                    afirmacion: 'Existe un ángulo $\\beta$ adyacente con medida $m\\beta = 90^\\circ - m\\alpha$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T (Postulado del transportador)',
                    opciones: [
                        'T (Postulado del transportador)',
                        'R (Postulado de la regla)',
                        'LAL',
                        'P (Playfair)'
                    ]
                },
                {
                    num: 3,
                    afirmacion: '$m\\alpha + m\\beta = 90^\\circ$: $\\beta$ es complemento de $\\alpha$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'Def. de ángulos complementarios',
                    opciones: [
                        'Def. de ángulos complementarios',
                        'PL (par lineal)',
                        'T1.6 (punto medio)',
                        'T4.12 (suma 180°)'
                    ]
                },
                {
                    num: 4,
                    afirmacion: 'Además $m\\beta = 90^\\circ - m\\alpha < 90^\\circ$: el complemento $\\beta$ también es agudo.',
                    justificacionFija: null,
                    respuestaCorrecta: 'Paso 1 y Def. de ángulo agudo',
                    opciones: [
                        'Paso 1 y Def. de ángulo agudo',
                        'T1.15 (opuestos por el vértice)',
                        'SP (separación del plano)',
                        'T2.9 (LLL)'
                    ]
                }
            ]
        },

        // ==================== RETO 23 (Cap. 5 — P1.35) ====================
        {
            id: 'E23',
            numero: 23,
            refLibro: 'P1.35 (Cap. 5, pág. 30)',
            capitulo: 'cap5',
            titulo: 'Duplicar un ángulo para que OA sea bisectriz',
            metodoCorrecto: 'AS',
            opcionesMetodo: ['AS', 'RA', 'CEJ', 'IND'],
            enunciado: 'Dado el ángulo agudo $\\angle AOB$ ($m\\angle AOB = r < 90^\\circ$), construya un rayo $\\overrightarrow{OC}$ tal que $\\overrightarrow{OA}$ sea la bisectriz de $\\angle BOC$.',
            hipotesis: '$m\\angle AOB = r < 90^\\circ$.',
            tesis: '$\\exists\\, \\overrightarrow{OC}$ tal que $\\overrightarrow{OA}$ es bisectriz de $\\angle BOC$.',
            consignaGeoGebra: 'Construye el rayo (o segmento/recta) $\\overrightarrow{OC}$ simétrico de $\\overrightarrow{OB}$ respecto de $\\overleftrightarrow{OA}$ (en el semiplano opuesto a $B$, formando el mismo ángulo $r$ con $\\overrightarrow{OA}$).',
            pistaHerramientas: 'Sugerencia GeoGebra: usa «Simetría Axial» haciendo clic en el punto $B$ y luego en el rayo $\\overrightarrow{OA}$ para obtener $C$; después traza la «Semirrecta» o «Segmento» desde $O$ hacia $C$.',
            coordSystem: [-4.5, 6, -4.5, 4.5],
            initialCommands: [
                'O = (-2.5, 0)',
                'A = (4, 0)',
                'B = (1.5, 3)',
                'rOA = Ray(O, A)',
                'rOB = Ray(O, B)'
            ],
            fixedObjects: ['O', 'A', 'B'],
            initialStyles: {
                rOA: { color: [37, 99, 235], thickness: 4 },
                rOB: { color: [37, 99, 235], thickness: 3 }
            },
            guideCommands: [
                'C_g = Reflect(B, rOA)',
                'rOC_g = Ray(O, C_g)'
            ],
            checks: [
                {
                    id: 'ray_OC',
                    label: 'Rayo o segmento OC simétrico de OB respecto de OA (m∠AOC = m∠AOB)',
                    type: 'linearThroughTwo',
                    p1: { kind: 'point', name: 'O' },
                    p2: { kind: 'reflectOverLine', p: 'B', a: 'O', b: 'A' },
                    tolerance: 0.16
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: 'Análisis: si $\\overrightarrow{OC}$ existe, $C$ debe estar en el semiplano opuesto a $B$ respecto de $\\overleftrightarrow{OA}$ y cumplir $m\\angle AOC = r$.',
                    justificacionFija: 'Def. de bisectriz y SP'
                },
                {
                    num: 2,
                    afirmacion: 'Síntesis: en el semiplano opuesto a $B$ respecto de $\\overleftrightarrow{OA}$, construimos el rayo $\\overrightarrow{OC}$ con $m\\angle AOC = r$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T (Postulado del transportador)',
                    opciones: [
                        'T (Postulado del transportador)',
                        'R (Postulado de la regla)',
                        'P (Playfair)',
                        'T1.6 (punto medio)'
                    ]
                },
                {
                    num: 3,
                    afirmacion: 'Como $2r < 180^\\circ$, el rayo $\\overrightarrow{OA}$ queda en el interior de $\\angle BOC$ y cumple $m\\angle BOA = m\\angle AOC = r$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'Hipótesis ($r < 90^\\circ$), AA y Def. bisectriz',
                    opciones: [
                        'Hipótesis ($r < 90^\\circ$), AA y Def. bisectriz',
                        'LAL',
                        'T3.2 (ángulo externo)',
                        'T4.5 (alternos internos)'
                    ]
                }
            ]
        },

        // ==================== RETO 24 (Cap. 5 — T1.32) ====================
        {
            id: 'E24',
            numero: 24,
            refLibro: 'T1.32 (Cap. 5, pág. 20)',
            capitulo: 'cap5',
            titulo: 'Distancia entre los puntos medios de segmentos adyacentes',
            metodoCorrecto: 'DIR',
            opcionesMetodo: ['DIR', 'RA', 'CEJ', 'CAS'],
            enunciado: 'Dados tres puntos colineales con $A\\text{-}B\\text{-}C$, construya los puntos medios $M$ de $\\overline{AB}$ y $N$ de $\\overline{BC}$, trace $\\overline{MN}$ y demuestre que $MN = \\frac{1}{2}AC$.',
            hipotesis: '$A\\text{-}B\\text{-}C$; $M$ punto medio de $\\overline{AB}$ y $N$ punto medio de $\\overline{BC}$.',
            tesis: '$MN = \\frac{1}{2}AC$.',
            consignaGeoGebra: '1) Construye el punto medio $M$ entre $A$ y $B$. 2) Construye el punto medio $N$ entre $B$ y $C$. 3) Traza el segmento $\\overline{MN}$.',
            pistaHerramientas: 'Sugerencia GeoGebra: usa «Medio o Centro» haciendo clic en $A$ y $B$, luego en $B$ y $C$, y une ambos puntos medios con «Segmento».',
            coordSystem: [-6, 6, -3, 3],
            initialCommands: [
                'A = (-4.5, -0.5)',
                'B = (-0.5, -0.5)',
                'C = (4.5, -0.5)',
                'sAC = Segment(A, C)'
            ],
            fixedObjects: ['A', 'B', 'C'],
            initialStyles: {
                sAC: { color: [37, 99, 235], thickness: 4 },
                B: { color: [220, 38, 38] }
            },
            guideCommands: [
                'M_g = Midpoint(A, B)',
                'N_g = Midpoint(B, C)',
                'sMN_g = Segment(M_g, N_g)'
            ],
            checks: [
                {
                    id: 'mid_AB_24',
                    label: 'Punto medio M del segmento AB',
                    type: 'pointNear',
                    target: { kind: 'midpoint', a: 'A', b: 'B' },
                    tolerance: 0.16
                },
                {
                    id: 'mid_BC_24',
                    label: 'Punto medio N del segmento BC',
                    type: 'pointNear',
                    target: { kind: 'midpoint', a: 'B', b: 'C' },
                    tolerance: 0.16
                },
                {
                    id: 'seg_MN_24',
                    label: 'Segmento MN que une ambos puntos medios',
                    type: 'linearThroughTwo',
                    p1: { kind: 'midpoint', a: 'A', b: 'B' },
                    p2: { kind: 'midpoint', a: 'B', b: 'C' },
                    tolerance: 0.14
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: 'Colocamos coordenadas sobre $\\overleftrightarrow{AC}$ con $A \\mapsto 0$, $B \\mapsto b$, $C \\mapsto c$ ($0 < b < c$).',
                    justificacionFija: null,
                    respuestaCorrecta: 'R (colocación de la regla) y E',
                    opciones: [
                        'R (colocación de la regla) y E',
                        'T (Postulado del transportador)',
                        'PL (par lineal)',
                        'LAL'
                    ]
                },
                {
                    num: 2,
                    afirmacion: 'Las coordenadas de los puntos medios son $M \\mapsto \\frac{b}{2}$ y $N \\mapsto \\frac{b + c}{2}$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T1.6 y Def. de punto medio',
                    opciones: [
                        'T1.6 y Def. de punto medio',
                        'T1.22 (bisectriz)',
                        'P (Playfair)',
                        'SP (separación del plano)'
                    ]
                },
                {
                    num: 3,
                    afirmacion: '$MN = \\left|\\frac{b + c}{2} - \\frac{b}{2}\\right| = \\frac{c}{2} = \\frac{1}{2}AC$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'R (fórmula de distancia) y paso 2',
                    opciones: [
                        'R (fórmula de distancia) y paso 2',
                        'AA (adición de ángulos)',
                        'T3.23 (desigualdad triangular)',
                        'T5.20 (base media)'
                    ]
                }
            ]
        },

        // ==================== RETO 25 (Cap. 6 — T2.13) ====================
        {
            id: 'E25',
            numero: 25,
            refLibro: 'T2.13 (Cap. 6, pág. 38)',
            capitulo: 'cap6',
            titulo: 'Mediana a la base del triángulo isósceles',
            metodoCorrecto: 'DIR',
            opcionesMetodo: ['DIR', 'CEJ', 'IND', 'CR'],
            enunciado: 'En el triángulo isósceles $\\triangle ABC$ ($AB = AC$), construya la mediana $\\overline{AM}$ hacia la base $\\overline{BC}$ y demuestre que también es altura y bisectriz de $\\angle A$.',
            hipotesis: '$\\triangle ABC$ con $AB = AC$; $M$ punto medio de $\\overline{BC}$.',
            tesis: '$\\overline{AM} \\perp \\overline{BC}$ y $\\angle BAM \\cong \\angle CAM$.',
            consignaGeoGebra: '1) Construye el punto medio $M$ de la base $\\overline{BC}$. 2) Traza el segmento mediana $\\overline{AM}$ desde el vértice $A$ hasta $M$.',
            pistaHerramientas: 'Sugerencia GeoGebra: usa «Medio o Centro» sobre $\\overline{BC}$ para obtener $M$, y une $A$ con $M$ mediante «Segmento».',
            coordSystem: [-5.5, 5.5, -2.5, 4.5],
            initialCommands: [
                'A = (0, 3.2)',
                'B = (-3.5, -1.5)',
                'C = (3.5, -1.5)',
                'tri = Polygon(A, B, C)'
            ],
            fixedObjects: ['A', 'B', 'C'],
            initialStyles: {
                tri: { color: [37, 99, 235] }
            },
            guideCommands: [
                'M_g = Midpoint(B, C)',
                'sAM_g = Segment(A, M_g)'
            ],
            checks: [
                {
                    id: 'mid_BC_25',
                    label: 'Punto medio M de la base BC',
                    type: 'pointNear',
                    target: { kind: 'midpoint', a: 'B', b: 'C' },
                    tolerance: 0.16
                },
                {
                    id: 'mediana_AM_25',
                    label: 'Segmento mediana AM que une el vértice A con M',
                    type: 'linearThroughTwo',
                    p1: { kind: 'point', name: 'A' },
                    p2: { kind: 'midpoint', a: 'B', b: 'C' },
                    tolerance: 0.14
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: '$AB = AC$, $BM = CM$ y $AM = AM$ (lado común).',
                    justificacionFija: 'Hipótesis, Def. punto medio, reflexiva'
                },
                {
                    num: 2,
                    afirmacion: '$\\triangle ABM \\cong \\triangle ACM$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T2.9 (criterio LLL)',
                    opciones: [
                        'T2.9 (criterio LLL)',
                        'P (Playfair)',
                        'T3.2 (ángulo externo)',
                        'T4.5 (alternos internos)'
                    ]
                },
                {
                    num: 3,
                    afirmacion: 'De la congruencia, $\\angle BAM \\cong \\angle CAM$ (luego $\\overline{AM}$ es bisectriz) y $\\angle AMB \\cong \\angle AMC$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'Paso 2 (Def. de congruencia)',
                    opciones: [
                        'Paso 2 (Def. de congruencia)',
                        'T1.15 (opuestos por el vértice)',
                        'R (Postulado de la regla)',
                        'T5.20 (base media)'
                    ]
                },
                {
                    num: 4,
                    afirmacion: 'Como $\\angle AMB$ y $\\angle AMC$ son congruentes y forman par lineal, ambos miden $90^\\circ$: $\\overline{AM} \\perp \\overline{BC}$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'PL (par lineal) y T1.18',
                    opciones: [
                        'PL (par lineal) y T1.18',
                        'TI (medida e interior)',
                        'T3.23 (desigualdad triangular)',
                        'T4.12 (suma 180°)'
                    ]
                }
            ]
        },

        // ==================== RETO 26 (Cap. 6 — P2.21) ====================
        {
            id: 'E26',
            numero: 26,
            refLibro: 'P2.21 (Cap. 6, pág. 52)',
            capitulo: 'cap6',
            titulo: 'Triángulo medial de un triángulo equilátero',
            metodoCorrecto: 'DIR',
            opcionesMetodo: ['DIR', 'RA', 'CEJ', 'IND'],
            enunciado: 'En el triángulo equilátero $\\triangle ABC$, construya los puntos medios $D, E, F$ de los tres lados y demuestre que $\\triangle DEF$ también es equilátero.',
            hipotesis: '$\\triangle ABC$ equilátero; $D, E, F$ puntos medios de $\\overline{BC}$, $\\overline{CA}$ y $\\overline{AB}$.',
            tesis: '$\\triangle DEF$ es equilátero ($DE = EF = FD$).',
            consignaGeoGebra: 'Construye los tres puntos medios de los lados de $\\triangle ABC$ ($D$ en $\\overline{BC}$, $E$ en $\\overline{CA}$ y $F$ en $\\overline{AB}$); opcionalmente únelos para ver el triángulo equilátero interior $\\triangle DEF$.',
            pistaHerramientas: 'Sugerencia GeoGebra: selecciona «Medio o Centro» y haz clic sucesivamente sobre los tres lados $\\overline{BC}$, $\\overline{CA}$ y $\\overline{AB}$ (luego puedes unirlos con «Polígono»).',
            coordSystem: [-5.5, 5.5, -2.5, 5.5],
            initialCommands: [
                'A = (-3.5, -1.5)',
                'B = (3.5, -1.5)',
                'C = (0, 4.562178)',
                'tri = Polygon(A, B, C)'
            ],
            fixedObjects: ['A', 'B', 'C'],
            initialStyles: {
                tri: { color: [37, 99, 235] }
            },
            guideCommands: [
                'D_g = Midpoint(B, C)',
                'E_g = Midpoint(C, A)',
                'F_g = Midpoint(A, B)',
                'triM_g = Polygon(D_g, E_g, F_g)'
            ],
            checks: [
                {
                    id: 'mid_BC_26',
                    label: 'Punto medio D del lado BC',
                    type: 'pointNear',
                    target: { kind: 'midpoint', a: 'B', b: 'C' },
                    tolerance: 0.16
                },
                {
                    id: 'mid_CA_26',
                    label: 'Punto medio E del lado CA',
                    type: 'pointNear',
                    target: { kind: 'midpoint', a: 'C', b: 'A' },
                    tolerance: 0.16
                },
                {
                    id: 'mid_AB_26',
                    label: 'Punto medio F del lado AB',
                    type: 'pointNear',
                    target: { kind: 'midpoint', a: 'A', b: 'B' },
                    tolerance: 0.16
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: 'Como $\\triangle ABC$ es equilátero, $AB = BC = CA$ y los tres ángulos son congruentes: $\\angle A \\cong \\angle B \\cong \\angle C$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'Def. equilátero y T2.3 (equilátero es equiángulo)',
                    opciones: [
                        'Def. equilátero y T2.3 (equilátero es equiángulo)',
                        'P (Playfair)',
                        'PL (par lineal)',
                        'T3.2 (ángulo externo)'
                    ]
                },
                {
                    num: 2,
                    afirmacion: 'Las mitades de los tres lados son todas iguales: $AF = FB = BD = DC = CE = EA$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'Def. de punto medio y paso 1',
                    opciones: [
                        'Def. de punto medio y paso 1',
                        'T1.15 (opuestos por el vértice)',
                        'T4.5 (alternos internos)',
                        'SP (separación del plano)'
                    ]
                },
                {
                    num: 3,
                    afirmacion: '$\\triangle AFE \\cong \\triangle BDF \\cong \\triangle CED$, luego $FE = DF = ED$ y $\\triangle DEF$ es equilátero.',
                    justificacionFija: null,
                    respuestaCorrecta: 'LAL (pasos 1 y 2) y Def. equilátero',
                    opciones: [
                        'LAL (pasos 1 y 2) y Def. equilátero',
                        'T1.23 (perpendicular)',
                        'T3.17 (mayor lado, mayor ángulo)',
                        'T5.32 (paralelas equidistantes)'
                    ]
                }
            ]
        },

        // ==================== RETO 27 (Cap. 6 — T2.20) ====================
        {
            id: 'E27',
            numero: 27,
            refLibro: 'T2.20 (Cap. 6, pág. 40)',
            capitulo: 'cap6',
            titulo: 'Mediana que es bisectriz implica triángulo isósceles',
            metodoCorrecto: 'CON',
            opcionesMetodo: ['CON', 'RA', 'CEJ', 'CAS'],
            enunciado: 'Si en $\\triangle ABC$ la mediana $\\overline{AM}$ es también bisectriz de $\\angle A$, duplique la mediana más allá de $M$ hasta $A\'$ y cierre $\\overline{CA\'}$ para demostrar que $AB = AC$.',
            hipotesis: '$M$ punto medio de $\\overline{BC}$; $\\angle BAM \\cong \\angle CAM$.',
            tesis: '$AB = AC$.',
            consignaGeoGebra: '1) Construye el punto auxiliar $A\'$ simétrico de $A$ respecto de $M$ ($A\\text{-}M\\text{-}A\'$ y $MA\' = MA$). 2) Traza el segmento $\\overline{CA\'}$ para formar $\\triangle ACA\'$.',
            pistaHerramientas: 'Sugerencia GeoGebra: aplica «Simetría Central» al vértice $A$ respecto de $M$ para obtener $A\'$, y luego usa «Segmento» para unir $C$ con $A\'$.',
            coordSystem: [-5.5, 5.5, -5, 4.2],
            initialCommands: [
                'A = (0, 3.2)',
                'B = (-3.2, -0.6)',
                'C = (3.2, -0.6)',
                'tri = Polygon(A, B, C)',
                'M = Midpoint(B, C)',
                'sAM = Segment(A, M)'
            ],
            fixedObjects: ['A', 'B', 'C'],
            initialStyles: {
                tri: { color: [37, 99, 235] },
                sAM: { color: [217, 119, 6], thickness: 3 }
            },
            guideCommands: [
                'Ap_g = Reflect(A, M)',
                'sMAp_g = Segment(M, Ap_g)',
                'sCAp_g = Segment(C, Ap_g)'
            ],
            checks: [
                {
                    id: 'pt_Ap_27',
                    label: 'Punto auxiliar A\' con A-M-A\' y MA\' = MA',
                    type: 'pointNear',
                    target: { kind: 'reflectPoint', p: 'A', center: 'M' },
                    tolerance: 0.18
                },
                {
                    id: 'seg_CAp_27',
                    label: 'Segmento CA\' que cierra el triángulo isósceles △ACA\'',
                    type: 'linearThroughTwo',
                    p1: { kind: 'point', name: 'C' },
                    p2: { kind: 'reflectPoint', p: 'A', center: 'M' },
                    tolerance: 0.15
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: 'Construimos $A\'$ con $A\\text{-}M\\text{-}A\'$ y $MA\' = MA$: entonces $CA\' = AB$ y $\\angle MA\'C \\cong \\angle MAB$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T2.19 (duplicar la mediana)',
                    opciones: [
                        'T2.19 (duplicar la mediana)',
                        'P (Playfair)',
                        'T3.2 (ángulo externo)',
                        'PL (par lineal)'
                    ]
                },
                {
                    num: 2,
                    afirmacion: 'Como $\\angle MAB \\cong \\angle MAC$ (hipótesis), en $\\triangle ACA\'$ resulta $\\angle CA\'A \\cong \\angle CAA\'$.',
                    justificacionFija: 'Hipótesis y paso 1 (transitividad)'
                },
                {
                    num: 3,
                    afirmacion: 'En $\\triangle ACA\'$, lados opuestos a ángulos congruentes son iguales: $CA = CA\'$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T2.5 (recíproco del triángulo isósceles)',
                    opciones: [
                        'T2.5 (recíproco del triángulo isósceles)',
                        'T1.15 (opuestos por el vértice)',
                        'T4.5 (alternos internos)',
                        'AA (adición de ángulos)'
                    ]
                },
                {
                    num: 4,
                    afirmacion: 'Sustituyendo el paso 1 en el paso 3: $AB = CA\' = CA$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'Pasos 1 y 3 (sustitución)',
                    opciones: [
                        'Pasos 1 y 3 (sustitución)',
                        'T1.23 (perpendicular)',
                        'T5.20 (base media)',
                        'R (Postulado de la regla)'
                    ]
                }
            ]
        },

        // ==================== RETO 28 (Cap. 6 — T2.31) ====================
        {
            id: 'E28',
            numero: 28,
            refLibro: 'T2.31 (Cap. 6, pág. 44)',
            capitulo: 'cap6',
            titulo: 'Diagonal auxiliar en cuadrilátero de lados opuestos congruentes',
            metodoCorrecto: 'CON',
            opcionesMetodo: ['CON', 'EXU', 'CEJ', 'IND'],
            enunciado: 'En el cuadrilátero convexo $ABCD$ con $AB = CD$ y $BC = DA$, trace la diagonal auxiliar $\\overline{BD}$ y demuestre que los ángulos opuestos son congruentes ($\\angle A \\cong \\angle C$ y $\\angle B \\cong \\angle D$).',
            hipotesis: '$ABCD$ convexo; $AB = CD$ y $BC = DA$.',
            tesis: '$\\angle A \\cong \\angle C$ y $\\angle B \\cong \\angle D$.',
            consignaGeoGebra: 'Traza la diagonal auxiliar $\\overline{BD}$ que divide el cuadrilátero $ABCD$ en los dos triángulos $\\triangle ABD$ y $\\triangle CDB$.',
            pistaHerramientas: 'Sugerencia GeoGebra: selecciona «Segmento» y haz clic en el vértice $B$ y luego en el vértice $D$.',
            coordSystem: [-5.5, 5.8, -2.5, 4],
            initialCommands: [
                'A = (-3.5, -1.5)',
                'B = (2.2, -1.5)',
                'D = (-1.8, 2.6)',
                'C = (3.9, 2.6)',
                'quad = Polygon(A, B, C, D)'
            ],
            fixedObjects: ['A', 'B', 'C', 'D'],
            initialStyles: {
                quad: { color: [37, 99, 235] }
            },
            guideCommands: [
                'diag_g = Segment(B, D)'
            ],
            checks: [
                {
                    id: 'diag_BD_28',
                    label: 'Diagonal auxiliar BD uniendo los vértices opuestos B y D',
                    type: 'linearThroughTwo',
                    p1: { kind: 'point', name: 'B' },
                    p2: { kind: 'point', name: 'D' },
                    tolerance: 0.14
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: 'Trazando $\\overline{BD}$: $\\triangle ABD \\cong \\triangle CDB$ ($AB = CD$, $BD$ común, $DA = BC$).',
                    justificacionFija: null,
                    respuestaCorrecta: 'T2.9 (criterio LLL)',
                    opciones: [
                        'T2.9 (criterio LLL)',
                        'P (Playfair)',
                        'PL (par lineal)',
                        'T1.6 (punto medio)'
                    ]
                },
                {
                    num: 2,
                    afirmacion: 'Por ángulos correspondientes: $\\angle A \\cong \\angle C$, $\\angle ABD \\cong \\angle CDB$ y $\\angle ADB \\cong \\angle CBD$.',
                    justificacionFija: 'Paso 1 (Def. de congruencia)'
                },
                {
                    num: 3,
                    afirmacion: '$m\\angle B = m\\angle ABD + m\\angle DBC$ y $m\\angle D = m\\angle CDB + m\\angle BDA$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'AA (convexo: la diagonal es interior)',
                    opciones: [
                        'AA (convexo: la diagonal es interior)',
                        'T1.15 (opuestos por el vértice)',
                        'T3.2 (ángulo externo)',
                        'R (Postulado de la regla)'
                    ]
                },
                {
                    num: 4,
                    afirmacion: 'Sustituyendo las congruencias del paso 2 en el paso 3: $\\angle B \\cong \\angle D$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'Pasos 2 y 3 (sustitución)',
                    opciones: [
                        'Pasos 2 y 3 (sustitución)',
                        'T1.22 (bisectriz)',
                        'T4.5 (alternos internos)',
                        'T5.24 (trapecio)'
                    ]
                }
            ]
        },

        // ==================== RETO 29 (Cap. 7 — T3.28) ====================
        {
            id: 'E29',
            numero: 29,
            refLibro: 'T3.28 (Cap. 7, pág. 66)',
            capitulo: 'cap7',
            titulo: 'La mediana es menor que la semisuma de los lados',
            metodoCorrecto: 'CON',
            opcionesMetodo: ['CON', 'RA', 'CEJ', 'IND'],
            enunciado: 'Si $\\overline{AM}$ es la mediana desde $A$ en $\\triangle ABC$, duplique $\\overline{AM}$ hasta $A\'$ y cierre $\\overline{CA\'}$ para demostrar que $AM < \\frac{1}{2}(AB + AC)$.',
            hipotesis: '$M$ punto medio de $\\overline{BC}$.',
            tesis: '$2AM < AB + AC$ (equivalente a $AM < \\frac{1}{2}(AB + AC)$).',
            consignaGeoGebra: '1) Construye el punto $A\'$ simétrico de $A$ respecto de $M$ ($MA\' = MA$, así $AA\' = 2AM$). 2) Traza el segmento $\\overline{CA\'}$ para formar $\\triangle ACA\'$.',
            pistaHerramientas: 'Sugerencia GeoGebra: usa «Simetría Central» de $A$ respecto de $M$ para obtener $A\'$, y luego traza «Segmento» de $C$ a $A\'$.',
            coordSystem: [-5.5, 6, -5.2, 4.2],
            initialCommands: [
                'A = (-1.5, 3.2)',
                'B = (-4, -0.8)',
                'C = (3.8, -0.8)',
                'tri = Polygon(A, B, C)',
                'M = Midpoint(B, C)',
                'sAM = Segment(A, M)'
            ],
            fixedObjects: ['A', 'B', 'C'],
            initialStyles: {
                tri: { color: [37, 99, 235] },
                sAM: { color: [217, 119, 6], thickness: 3 }
            },
            guideCommands: [
                'Ap_g = Reflect(A, M)',
                'sMAp_g = Segment(M, Ap_g)',
                'sCAp_g = Segment(C, Ap_g)'
            ],
            checks: [
                {
                    id: 'pt_Ap_29',
                    label: 'Punto auxiliar A\' con A-M-A\' y MA\' = MA (AA\' = 2AM)',
                    type: 'pointNear',
                    target: { kind: 'reflectPoint', p: 'A', center: 'M' },
                    tolerance: 0.18
                },
                {
                    id: 'seg_CAp_29',
                    label: 'Segmento CA\' que completa el triángulo △ACA\'',
                    type: 'linearThroughTwo',
                    p1: { kind: 'point', name: 'C' },
                    p2: { kind: 'reflectPoint', p: 'A', center: 'M' },
                    tolerance: 0.15
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: 'Construimos $A\'$ con $A\\text{-}M\\text{-}A\'$ y $MA\' = MA$: entonces $CA\' = AB$ y $AA\' = 2AM$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T2.19 (duplicar la mediana)',
                    opciones: [
                        'T2.19 (duplicar la mediana)',
                        'P (Playfair)',
                        'T1.22 (bisectriz)',
                        'PL (par lineal)'
                    ]
                },
                {
                    num: 2,
                    afirmacion: 'En el triángulo $\\triangle ACA\'$: $AA\' < AC + CA\'$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T3.23 (desigualdad triangular)',
                    opciones: [
                        'T3.23 (desigualdad triangular)',
                        'T2.2 (triángulo isósceles)',
                        'T4.5 (alternos internos)',
                        'T1.15 (opuestos por el vértice)'
                    ]
                },
                {
                    num: 3,
                    afirmacion: 'Sustituyendo $AA\' = 2AM$ y $CA\' = AB$: $2AM < AC + AB$, luego $AM < \\frac{1}{2}(AB + AC)$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'Pasos 1 y 2 (sustitución)',
                    opciones: [
                        'Pasos 1 y 2 (sustitución)',
                        'AA (adición de ángulos)',
                        'T4.12 (suma 180°)',
                        'T5.20 (base media)'
                    ]
                }
            ]
        },

        // ==================== RETO 30 (Cap. 7 — T3.33) ====================
        {
            id: 'E30',
            numero: 30,
            refLibro: 'T3.33 (Cap. 7, pág. 67)',
            capitulo: 'cap7',
            titulo: 'Un punto interior acorta el camino (prolongación hasta el lado)',
            metodoCorrecto: 'CON',
            opcionesMetodo: ['CON', 'EXU', 'CEJ', 'IND'],
            enunciado: 'Si $P$ está en el interior de $\\triangle ABC$, prolongue el rayo $\\overrightarrow{BP}$ hasta cortar el lado $\\overline{AC}$ en $D$ y demuestre que $PB + PC < AB + AC$.',
            hipotesis: '$P$ en el interior de $\\triangle ABC$.',
            tesis: '$PB + PC < AB + AC$.',
            consignaGeoGebra: '1) Traza la semirrecta (o recta) que parte de $B$ y pasa por $P$. 2) Marca el punto de intersección $D$ con el lado opuesto $\\overline{AC}$.',
            pistaHerramientas: 'Sugerencia GeoGebra: usa «Semirrecta» clic en $B$ y luego en $P$; después usa «Intersección» entre esa semirrecta y el lado $\\overline{AC}$ para obtener $D$.',
            coordSystem: [-5.5, 5.5, -2.5, 4.6],
            initialCommands: [
                'A = (0, 3.6)',
                'B = (-4, -1.5)',
                'C = (4, -1.5)',
                'tri = Polygon(A, B, C)',
                'P = (-0.4, 0.5)'
            ],
            fixedObjects: ['A', 'B', 'C', 'P'],
            initialStyles: {
                tri: { color: [37, 99, 235] },
                P: { color: [220, 38, 38] }
            },
            guideCommands: [
                'rBP_g = Ray(B, P)',
                'D_g = Intersect(rBP_g, Segment(A, C))'
            ],
            checks: [
                {
                    id: 'ray_BP_30',
                    label: 'Semirrecta o segmento desde B pasando por P hasta el lado AC',
                    type: 'linearThroughTwo',
                    p1: { kind: 'point', name: 'B' },
                    p2: {
                        kind: 'lineIntersect',
                        a1: { kind: 'point', name: 'B' },
                        a2: { kind: 'point', name: 'P' },
                        b1: { kind: 'point', name: 'A' },
                        b2: { kind: 'point', name: 'C' }
                    },
                    tolerance: 0.15
                },
                {
                    id: 'pt_D_30',
                    label: 'Punto auxiliar D = rayo(BP) ∩ AC (con B-P-D)',
                    type: 'pointNear',
                    target: {
                        kind: 'lineIntersect',
                        a1: { kind: 'point', name: 'B' },
                        a2: { kind: 'point', name: 'P' },
                        b1: { kind: 'point', name: 'A' },
                        b2: { kind: 'point', name: 'C' }
                    },
                    tolerance: 0.18
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: 'El rayo $\\overrightarrow{BP}$ corta al lado $\\overline{AC}$ en un punto $D$ con $B\\text{-}P\\text{-}D$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T3.1 (teorema de la barra transversal)',
                    opciones: [
                        'T3.1 (teorema de la barra transversal)',
                        'P (Playfair)',
                        'T1.6 (punto medio)',
                        'PL (par lineal)'
                    ]
                },
                {
                    num: 2,
                    afirmacion: 'En $\\triangle ABD$: $AB + AD > BD = BP + PD$. En $\\triangle PDC$: $PD + DC > PC$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T3.23 (desigualdad triangular en ambos triángulos)',
                    opciones: [
                        'T3.23 (desigualdad triangular en ambos triángulos)',
                        'LAL',
                        'T4.5 (alternos internos)',
                        'T2.2 (triángulo isósceles)'
                    ]
                },
                {
                    num: 3,
                    afirmacion: 'Sumando ambas desigualdades y cancelando $PD$: $AB + (AD + DC) > BP + PC$, es decir, $AB + AC > PB + PC$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'E ($AD + DC = AC$) y orden de $\\mathbb{R}$',
                    opciones: [
                        'E ($AD + DC = AC$) y orden de $\\mathbb{R}$',
                        'AA (adición de ángulos)',
                        'T1.22 (bisectriz)',
                        'T5.20 (base media)'
                    ]
                }
            ]
        },

        // ==================== RETO 31 (Cap. 7 — P3.17) ====================
        {
            id: 'E31',
            numero: 31,
            refLibro: 'P3.17 (Cap. 7, pág. 72)',
            capitulo: 'cap7',
            titulo: 'Concurrencia de las bisectrices en el incentro I',
            metodoCorrecto: 'DIR',
            opcionesMetodo: ['DIR', 'RA', 'CEJ', 'IND'],
            enunciado: 'En $\\triangle ABC$, construya las bisectrices de $\\angle B$ y $\\angle C$, marque su intersección $I$ (incentro) y demuestre que $I$ equidista de los tres lados y pertenece también a la bisectriz de $\\angle A$.',
            hipotesis: '$I$ es la intersección de las bisectrices de $\\angle B$ y $\\angle C$ en $\\triangle ABC$.',
            tesis: '$I$ equidista de los tres lados y está en la bisectriz de $\\angle A$.',
            consignaGeoGebra: '1) Construye la bisectriz del ángulo $\\angle B$. 2) Construye la bisectriz del ángulo $\\angle C$. 3) Marca el punto de intersección $I$ entre ambas bisectrices.',
            pistaHerramientas: 'Sugerencia GeoGebra: usa «Bisectriz» en $C, B, A$, luego en $A, C, B$, y marca el corte $I$ con «Intersección».',
            coordSystem: [-5.5, 5.5, -2.5, 4.6],
            initialCommands: [
                'A = (-0.5, 3.6)',
                'B = (-4, -1.5)',
                'C = (4, -1.5)',
                'tri = Polygon(A, B, C)'
            ],
            fixedObjects: ['A', 'B', 'C'],
            initialStyles: {
                tri: { color: [37, 99, 235] }
            },
            guideCommands: [
                'bB_g = AngleBisector(C, B, A)',
                'bC_g = AngleBisector(A, C, B)',
                'I_g = Intersect(bB_g, bC_g)'
            ],
            checks: [
                {
                    id: 'bis_B_31',
                    label: 'Bisectriz del ángulo ∠B pasando por B',
                    type: 'linearThroughTwo',
                    p1: { kind: 'point', name: 'B' },
                    p2: { kind: 'bisectorPoint', b: 'C', vertex: 'B', c: 'A', dist: 2.0 },
                    tolerance: 0.14
                },
                {
                    id: 'bis_C_31',
                    label: 'Bisectriz del ángulo ∠C pasando por C',
                    type: 'linearThroughTwo',
                    p1: { kind: 'point', name: 'C' },
                    p2: { kind: 'bisectorPoint', b: 'A', vertex: 'C', c: 'B', dist: 2.0 },
                    tolerance: 0.14
                },
                {
                    id: 'pt_I_31',
                    label: 'Incentro I (intersección de las bisectrices de ∠B y ∠C)',
                    type: 'pointNear',
                    target: {
                        kind: 'lineIntersect',
                        a1: { kind: 'point', name: 'B' },
                        a2: { kind: 'bisectorPoint', b: 'C', vertex: 'B', c: 'A', dist: 2.0 },
                        b1: { kind: 'point', name: 'C' },
                        b2: { kind: 'bisectorPoint', b: 'A', vertex: 'C', c: 'B', dist: 2.0 }
                    },
                    tolerance: 0.18
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: 'Como $I$ está en la bisectriz de $\\angle B$, equidista de sus lados: $d(I, \\overleftrightarrow{BA}) = d(I, \\overleftrightarrow{BC})$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T3.13 (caracterización de la bisectriz, $\\Rightarrow$)',
                    opciones: [
                        'T3.13 (caracterización de la bisectriz, $\\Rightarrow$)',
                        'P (Playfair)',
                        'T1.6 (punto medio)',
                        'PL (par lineal)'
                    ]
                },
                {
                    num: 2,
                    afirmacion: 'Como $I$ está en la bisectriz de $\\angle C$, $d(I, \\overleftrightarrow{BC}) = d(I, \\overleftrightarrow{CA})$; por transitividad, $d(I, \\overleftrightarrow{AB}) = d(I, \\overleftrightarrow{AC})$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T3.13 y transitividad de la igualdad',
                    opciones: [
                        'T3.13 y transitividad de la igualdad',
                        'T2.9 (LLL)',
                        'T4.5 (alternos internos)',
                        'AA (adición de ángulos)'
                    ]
                },
                {
                    num: 3,
                    afirmacion: 'Como $I$ es interior a $\\angle A$ y equidista de $\\overleftrightarrow{AB}$ y $\\overleftrightarrow{AC}$, entonces $I$ pertenece a la bisectriz de $\\angle A$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T3.13 (recíproco de la bisectriz, $\\Leftarrow$)',
                    opciones: [
                        'T3.13 (recíproco de la bisectriz, $\\Leftarrow$)',
                        'T3.2 (ángulo externo)',
                        'T5.20 (base media)',
                        'T1.15 (opuestos por el vértice)'
                    ]
                }
            ]
        },

        // ==================== RETO 32 (Cap. 7 — P3.32) ====================
        {
            id: 'E32',
            numero: 32,
            refLibro: 'P3.32 (Cap. 7, pág. 76)',
            capitulo: 'cap7',
            titulo: 'Punto en el semiplano de A respecto a la mediatriz (QA < QB)',
            metodoCorrecto: 'CON',
            opcionesMetodo: ['CON', 'EXU', 'CEJ', 'IND'],
            enunciado: 'Si $Q$ está del mismo lado que $A$ respecto de la mediatriz $m$ de $\\overline{AB}$, construya el punto de corte $R = \\overline{QB} \\cap m$ y el segmento auxiliar $\\overline{RA}$ para demostrar que $QA < QB$.',
            hipotesis: '$m$ mediatriz de $\\overline{AB}$; $Q$ del mismo lado que $A$ respecto de $m$.',
            tesis: '$QA < QB$.',
            consignaGeoGebra: '1) Traza el segmento $\\overline{QB}$. 2) Marca el punto de intersección $R$ entre $\\overline{QB}$ y la mediatriz $m$. 3) Traza el segmento auxiliar $\\overline{RA}$.',
            pistaHerramientas: 'Sugerencia GeoGebra: une $Q$ con $B$ usando «Segmento», marca el corte $R$ con la recta $m$ usando «Intersección», y traza el segmento de $R$ hasta $A$.',
            coordSystem: [-5.5, 5.5, -2.5, 4.2],
            initialCommands: [
                'A = (-3.5, -1.2)',
                'B = (3.5, -1.2)',
                'sAB = Segment(A, B)',
                'm = PerpendicularLine(Midpoint(A, B), sAB)',
                'Q = (-2.2, 2.4)'
            ],
            fixedObjects: ['A', 'B', 'Q'],
            initialStyles: {
                sAB: { color: [37, 99, 235], thickness: 4 },
                m: { color: [124, 58, 237], lineStyle: 1, thickness: 2 },
                Q: { color: [220, 38, 38] }
            },
            guideCommands: [
                'sQB_g = Segment(Q, B)',
                'R_g = Intersect(sQB_g, m)',
                'sRA_g = Segment(R_g, A)'
            ],
            checks: [
                {
                    id: 'seg_QB_32',
                    label: 'Segmento QB que cruza la mediatriz m',
                    type: 'linearThroughTwo',
                    p1: { kind: 'point', name: 'Q' },
                    p2: { kind: 'point', name: 'B' },
                    tolerance: 0.14
                },
                {
                    id: 'pt_R_32',
                    label: 'Punto de intersección R = QB ∩ m',
                    type: 'pointNear',
                    target: {
                        kind: 'lineIntersect',
                        a1: { kind: 'point', name: 'Q' },
                        a2: { kind: 'point', name: 'B' },
                        b1: { kind: 'midpoint', a: 'A', b: 'B' },
                        b2: { kind: 'perpOffset', through: { kind: 'midpoint', a: 'A', b: 'B' }, dirFrom: 'A', dirTo: 'B', dist: 2.0 }
                    },
                    tolerance: 0.18
                },
                {
                    id: 'seg_RA_32',
                    label: 'Segmento auxiliar RA que cierra △QRA',
                    type: 'linearThroughTwo',
                    p1: { kind: 'point', name: 'A' },
                    p2: {
                        kind: 'lineIntersect',
                        a1: { kind: 'point', name: 'Q' },
                        a2: { kind: 'point', name: 'B' },
                        b1: { kind: 'midpoint', a: 'A', b: 'B' },
                        b2: { kind: 'perpOffset', through: { kind: 'midpoint', a: 'A', b: 'B' }, dirFrom: 'A', dirTo: 'B', dist: 2.0 }
                    },
                    tolerance: 0.15
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: 'Como $Q$ y $B$ están en semiplanos opuestos respecto de $m$, el segmento $\\overline{QB}$ corta a $m$ en un punto $R$ ($Q\\text{-}R\\text{-}B$).',
                    justificacionFija: null,
                    respuestaCorrecta: 'SP (separación del plano)',
                    opciones: [
                        'SP (separación del plano)',
                        'P (Playfair)',
                        'PL (par lineal)',
                        'T1.22 (bisectriz)'
                    ]
                },
                {
                    num: 2,
                    afirmacion: 'Como $R \\in m$ (mediatriz de $\\overline{AB}$), se cumple $RB = RA$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T2.10 (caracterización de la mediatriz)',
                    opciones: [
                        'T2.10 (caracterización de la mediatriz)',
                        'T1.15 (opuestos por el vértice)',
                        'T4.5 (alternos internos)',
                        'AA (adición de ángulos)'
                    ]
                },
                {
                    num: 3,
                    afirmacion: '$QB = QR + RB = QR + RA > QA$ (en $\\triangle QRA$, y si fueran colineales con $Q\\text{-}A\\text{-}R$ también $QR + RA > QA$).',
                    justificacionFija: null,
                    respuestaCorrecta: 'E, paso 2 y T3.23 (desigualdad triangular)',
                    opciones: [
                        'E, paso 2 y T3.23 (desigualdad triangular)',
                        'T4.12 (suma 180°)',
                        'T2.4 (ALA)',
                        'T5.20 (base media)'
                    ]
                }
            ]
        },

        // ==================== RETO 33 (Cap. 8 — T4.18) ====================
        {
            id: 'E33',
            numero: 33,
            refLibro: 'T4.18 (Cap. 8, pág. 83)',
            capitulo: 'cap8',
            titulo: 'Suma de los ángulos de un cuadrilátero convexo (360°)',
            metodoCorrecto: 'CON',
            opcionesMetodo: ['CON', 'CEJ', 'EXU', 'RA'],
            enunciado: 'En el cuadrilátero convexo $ABCD$, trace la diagonal auxiliar $\\overline{AC}$ para dividirlo en dos triángulos y demuestre que $m\\angle A + m\\angle B + m\\angle C + m\\angle D = 360^\\circ$.',
            hipotesis: '$ABCD$ cuadrilátero convexo.',
            tesis: '$m\\angle A + m\\angle B + m\\angle C + m\\angle D = 360^\\circ$.',
            consignaGeoGebra: 'Traza la diagonal auxiliar $\\overline{AC}$ uniendo los vértices opuestos $A$ y $C$ para descomponer el cuadrilátero en $\\triangle ABC$ y $\\triangle ACD$.',
            pistaHerramientas: 'Sugerencia GeoGebra: selecciona «Segmento» y haz clic en el vértice $A$ y luego en el vértice $C$.',
            coordSystem: [-5.5, 5.5, -2.5, 4.2],
            initialCommands: [
                'A = (-3.5, -1.5)',
                'B = (3.2, -1.5)',
                'C = (3.8, 2.4)',
                'D = (-2, 3.0)',
                'quad = Polygon(A, B, C, D)'
            ],
            fixedObjects: ['A', 'B', 'C', 'D'],
            initialStyles: {
                quad: { color: [37, 99, 235] }
            },
            guideCommands: [
                'diag_g = Segment(A, C)'
            ],
            checks: [
                {
                    id: 'diag_AC_33',
                    label: 'Diagonal auxiliar AC que divide el cuadrilátero en dos triángulos',
                    type: 'linearThroughTwo',
                    p1: { kind: 'point', name: 'A' },
                    p2: { kind: 'point', name: 'C' },
                    tolerance: 0.14
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: 'Por ser $ABCD$ convexo, $C$ está en el interior de $\\angle DAB$ y $A$ en el interior de $\\angle BCD$.',
                    justificacionFija: 'Def. de cuadrilátero convexo'
                },
                {
                    num: 2,
                    afirmacion: '$m\\angle A = m\\angle BAC + m\\angle CAD$ y $m\\angle C = m\\angle BCA + m\\angle ACD$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'AA (adición de ángulos)',
                    opciones: [
                        'AA (adición de ángulos)',
                        'PL (par lineal)',
                        'LAL',
                        'T1.6 (punto medio)'
                    ]
                },
                {
                    num: 3,
                    afirmacion: 'En $\\triangle ABC$ y en $\\triangle ACD$, la suma de los ángulos de cada triángulo es $180^\\circ$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T4.12 (suma de ángulos del triángulo)',
                    opciones: [
                        'T4.12 (suma de ángulos del triángulo)',
                        'T3.2 (ángulo externo)',
                        'T2.2 (triángulo isósceles)',
                        'T5.20 (base media)'
                    ]
                },
                {
                    num: 4,
                    afirmacion: 'Sumando ambas ecuaciones y aplicando el paso 2: $m\\angle A + m\\angle B + m\\angle C + m\\angle D = 360^\\circ$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'Pasos 2 y 3 (suma y sustitución)',
                    opciones: [
                        'Pasos 2 y 3 (suma y sustitución)',
                        'T1.23 (perpendicular)',
                        'SP (separación del plano)',
                        'T3.23 (desigualdad triangular)'
                    ]
                }
            ]
        },

        // ==================== RETO 34 (Cap. 8 — T4.26) ====================
        {
            id: 'E34',
            numero: 34,
            refLibro: 'T4.26 (Cap. 8, pág. 87)',
            capitulo: 'cap8',
            titulo: 'Concurrencia de las mediatrices en el circuncentro O',
            metodoCorrecto: 'DIR',
            opcionesMetodo: ['DIR', 'CEJ', 'IND', 'CAS'],
            enunciado: 'En $\\triangle ABC$, construya las mediatrices $m_1$ de $\\overline{AB}$ y $m_2$ de $\\overline{BC}$, marque su intersección $O$ (circuncentro) y demuestre que $O$ también está en la mediatriz de $\\overline{AC}$.',
            hipotesis: '$\\triangle ABC$; $m_1$ mediatriz de $\\overline{AB}$ y $m_2$ mediatriz de $\\overline{BC}$.',
            tesis: '$m_1$ y $m_2$ se cortan en un punto $O$ que pertenece a la mediatriz de $\\overline{AC}$ ($OA = OB = OC$).',
            consignaGeoGebra: '1) Construye la mediatriz $m_1$ del lado $\\overline{AB}$. 2) Construye la mediatriz $m_2$ del lado $\\overline{BC}$. 3) Marca el circuncentro $O = m_1 \\cap m_2$.',
            pistaHerramientas: 'Sugerencia GeoGebra: usa «Mediatriz» sobre $\\overline{AB}$ y sobre $\\overline{BC}$, y marca el punto de intersección $O$ con «Intersección».',
            coordSystem: [-5.5, 5.5, -2.5, 4.5],
            initialCommands: [
                'A = (-3.5, -1.2)',
                'B = (3.5, -1.2)',
                'C = (1, 3.2)',
                'tri = Polygon(A, B, C)'
            ],
            fixedObjects: ['A', 'B', 'C'],
            initialStyles: {
                tri: { color: [37, 99, 235] }
            },
            guideCommands: [
                'm1_g = PerpendicularLine(Midpoint(A, B), Segment(A, B))',
                'm2_g = PerpendicularLine(Midpoint(B, C), Segment(B, C))',
                'O_g = Intersect(m1_g, m2_g)'
            ],
            checks: [
                {
                    id: 'med_AB_34',
                    label: 'Mediatriz m1 del lado AB',
                    type: 'linearThroughTwo',
                    p1: { kind: 'midpoint', a: 'A', b: 'B' },
                    p2: { kind: 'perpOffset', through: { kind: 'midpoint', a: 'A', b: 'B' }, dirFrom: 'A', dirTo: 'B', dist: 2.0 },
                    tolerance: 0.14
                },
                {
                    id: 'med_BC_34',
                    label: 'Mediatriz m2 del lado BC',
                    type: 'linearThroughTwo',
                    p1: { kind: 'midpoint', a: 'B', b: 'C' },
                    p2: { kind: 'perpOffset', through: { kind: 'midpoint', a: 'B', b: 'C' }, dirFrom: 'B', dirTo: 'C', dist: 2.0 },
                    tolerance: 0.14
                },
                {
                    id: 'pt_O_34',
                    label: 'Circuncentro O = m1 ∩ m2 (equidistante de A, B y C)',
                    type: 'pointNear',
                    target: {
                        kind: 'lineIntersect',
                        a1: { kind: 'midpoint', a: 'A', b: 'B' },
                        a2: { kind: 'perpOffset', through: { kind: 'midpoint', a: 'A', b: 'B' }, dirFrom: 'A', dirTo: 'B', dist: 2.0 },
                        b1: { kind: 'midpoint', a: 'B', b: 'C' },
                        b2: { kind: 'perpOffset', through: { kind: 'midpoint', a: 'B', b: 'C' }, dirFrom: 'B', dirTo: 'C', dist: 2.0 }
                    },
                    tolerance: 0.18
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: 'Como $\\overleftrightarrow{AB}$ y $\\overleftrightarrow{BC}$ se cortan en $B$, sus perpendiculares $m_1$ y $m_2$ no pueden ser paralelas: se cortan en un punto $O$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T4.10 y P (Playfair, corolario de perpendiculares)',
                    opciones: [
                        'T4.10 y P (Playfair, corolario de perpendiculares)',
                        'PL (par lineal)',
                        'LAL',
                        'T3.2 (ángulo externo)'
                    ]
                },
                {
                    num: 2,
                    afirmacion: 'Como $O \\in m_1$ y $O \\in m_2$, se cumple $OA = OB$ y $OB = OC$, de donde $OA = OC$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T2.10 (mediatriz, $\\Rightarrow$) y transitividad',
                    opciones: [
                        'T2.10 (mediatriz, $\\Rightarrow$) y transitividad',
                        'T1.15 (opuestos por el vértice)',
                        'AA (adición de ángulos)',
                        'T5.20 (base media)'
                    ]
                },
                {
                    num: 3,
                    afirmacion: 'Como $OA = OC$, el punto $O$ pertenece también a la mediatriz de $\\overline{AC}$: las tres mediatrices concurren en $O$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T2.10 (mediatriz, $\\Leftarrow$)',
                    opciones: [
                        'T2.10 (mediatriz, $\\Leftarrow$)',
                        'T3.23 (desigualdad triangular)',
                        'T4.5 (alternos internos)',
                        'R (Postulado de la regla)'
                    ]
                }
            ]
        },

        // ==================== RETO 35 (Cap. 8 — T4.12 Segunda vía) ====================
        {
            id: 'E35',
            numero: 35,
            refLibro: 'T4.12 Segunda vía (Cap. 8, pág. 81)',
            capitulo: 'cap8',
            titulo: 'Paralela auxiliar en el ángulo externo (m∠ACF = m∠A + m∠B)',
            metodoCorrecto: 'CON',
            opcionesMetodo: ['CON', 'RA', 'CEJ', 'IND'],
            enunciado: 'En $\\triangle ABC$ con ángulo externo $\\angle ACF$ ($B\\text{-}C\\text{-}F$), construya por $C$ la paralela al lado opuesto $\\overline{AB}$ para probar la segunda vía del libro: $m\\angle ACF = m\\angle A + m\\angle B$ y la suma es $180^\\circ$.',
            hipotesis: '$\\triangle ABC$; $B\\text{-}C\\text{-}F$.',
            tesis: '$m\\angle ACF = m\\angle A + m\\angle B$ y $m\\angle A + m\\angle B + m\\angle C = 180^\\circ$.',
            consignaGeoGebra: 'Traza la recta (o semirrecta) paralela al lado $\\overline{AB}$ que pasa por el vértice $C$ (divide el ángulo externo $\\angle ACF$ en copias de $\\angle A$ y $\\angle B$).',
            pistaHerramientas: 'Sugerencia GeoGebra: selecciona «Paralela», haz clic en el vértice $C$ y luego sobre el lado $\\overline{AB}$.',
            coordSystem: [-5, 7, -2.5, 4.5],
            initialCommands: [
                'A = (-1, 3.2)',
                'B = (-3.5, -1.2)',
                'C = (1.5, -1.2)',
                'F = (5.5, -1.2)',
                'tri = Polygon(A, B, C)',
                'rCF = Ray(C, F)'
            ],
            fixedObjects: ['A', 'B', 'C', 'F'],
            initialStyles: {
                tri: { color: [37, 99, 235] },
                rCF: { color: [37, 99, 235], thickness: 3 }
            },
            guideCommands: [
                'par_g = Line(C, Segment(A, B))'
            ],
            checks: [
                {
                    id: 'par_AB_C_35',
                    label: 'Recta o rayo paralelo al lado AB que pasa por el vértice C',
                    type: 'linearThroughTwo',
                    p1: { kind: 'point', name: 'C' },
                    p2: { kind: 'parallelOffset', through: 'C', dirFrom: 'B', dirTo: 'A', dist: 2.0 },
                    tolerance: 0.14
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: 'Construimos el rayo $\\overrightarrow{CG}$ paralelo a $\\overrightarrow{BA}$ en el interior de $\\angle ACF$.',
                    justificacionFija: 'T3.8 y P (Playfair)'
                },
                {
                    num: 2,
                    afirmacion: '$\\angle ACG \\cong \\angle A$ (alternos internos) y $\\angle GCF \\cong \\angle B$ (correspondientes).',
                    justificacionFija: null,
                    respuestaCorrecta: 'T4.5 y T4.6 (paralelas y transversales)',
                    opciones: [
                        'T4.5 y T4.6 (paralelas y transversales)',
                        'T1.15 (opuestos por el vértice)',
                        'T2.2 (triángulo isósceles)',
                        'LAL'
                    ]
                },
                {
                    num: 3,
                    afirmacion: '$m\\angle ACF = m\\angle ACG + m\\angle GCF = m\\angle A + m\\angle B$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'AA (adición de ángulos) y paso 2',
                    opciones: [
                        'AA (adición de ángulos) y paso 2',
                        'T1.6 (punto medio)',
                        'T3.23 (desigualdad triangular)',
                        'T5.20 (base media)'
                    ]
                },
                {
                    num: 4,
                    afirmacion: 'Como $\\angle ACB$ y $\\angle ACF$ forman par lineal: $m\\angle C + m\\angle A + m\\angle B = 180^\\circ$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'PL (par lineal) y paso 3',
                    opciones: [
                        'PL (par lineal) y paso 3',
                        'SP (separación del plano)',
                        'T1.22 (bisectriz)',
                        'T2.9 (LLL)'
                    ]
                }
            ]
        },

        // ==================== RETO 36 (Cap. 8 — P4.27) ====================
        {
            id: 'E36',
            numero: 36,
            refLibro: 'P4.27 (Cap. 8, pág. 96)',
            capitulo: 'cap8',
            titulo: 'Recta por P exterior formando un ángulo α dado con ℓ',
            metodoCorrecto: 'AS',
            opcionesMetodo: ['AS', 'RA', 'CEJ', 'IND'],
            enunciado: 'Dados $P \\notin \\ell$ y el rayo auxiliar $\\overrightarrow{QR}$ en $Q \\in \\ell$ que forma con $\\ell$ un ángulo de medida $\\alpha$, complete la síntesis construyendo la recta por $P$ que forma el mismo ángulo $\\alpha$ con $\\ell$ y marque su corte $S$ con $\\ell$.',
            hipotesis: '$P \\notin \\ell$; rayo $\\overrightarrow{QR}$ en $Q \\in \\ell$ con ángulo $\\alpha$ respecto a $\\ell$.',
            tesis: '$\\exists\\, n \\ni P$ que corta a $\\ell$ formando ángulo $\\alpha$.',
            consignaGeoGebra: '1) Traza por $P$ la recta paralela al rayo $\\overrightarrow{QR}$. 2) Marca el punto de intersección $S$ entre esa recta y la recta $\\ell$.',
            pistaHerramientas: 'Sugerencia GeoGebra: usa «Paralela» (clic en $P$ y luego en el rayo $\\overrightarrow{QR}$), y después marca el corte $S$ con la recta $\\ell$ usando «Intersección».',
            coordSystem: [-6, 6, -2.5, 4.5],
            initialCommands: [
                'A = (-4.5, -1.5)',
                'B = (4.5, -1.5)',
                'l = Line(A, B)',
                'Q = (-2.5, -1.5)',
                'R = (-0.5, 1.5)',
                'rQR = Ray(Q, R)',
                'P = (2.5, 2.8)'
            ],
            fixedObjects: ['A', 'B', 'Q', 'R', 'P'],
            initialStyles: {
                l: { color: [37, 99, 235], thickness: 3 },
                rQR: { color: [217, 119, 6], lineStyle: 1, thickness: 3 },
                P: { color: [220, 38, 38] }
            },
            guideCommands: [
                'n_g = Line(P, rQR)',
                'S_g = Intersect(n_g, l)'
            ],
            checks: [
                {
                    id: 'par_n_36',
                    label: 'Recta por P paralela al rayo auxiliar QR',
                    type: 'linearThroughTwo',
                    p1: { kind: 'point', name: 'P' },
                    p2: { kind: 'parallelOffset', through: 'P', dirFrom: 'Q', dirTo: 'R', dist: 2.0 },
                    tolerance: 0.14
                },
                {
                    id: 'pt_S_36',
                    label: 'Punto de intersección S entre la recta trazada y ℓ',
                    type: 'pointNear',
                    target: {
                        kind: 'lineIntersect',
                        a1: { kind: 'point', name: 'P' },
                        a2: { kind: 'parallelOffset', through: 'P', dirFrom: 'Q', dirTo: 'R', dist: 2.0 },
                        b1: { kind: 'point', name: 'A' },
                        b2: { kind: 'point', name: 'B' }
                    },
                    tolerance: 0.18
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: 'Análisis: si $n$ es la recta pedida por $P$ y $n\'$ es su paralela por $Q \\in \\ell$, entonces $n\'$ debe formar el mismo ángulo $\\alpha$ con $\\ell$.',
                    justificacionFija: 'T4.6 (correspondientes)'
                },
                {
                    num: 2,
                    afirmacion: 'Síntesis: en $Q \\in \\ell$ construimos $\\overrightarrow{QR}$ con ángulo $\\alpha$ (T), y por $P$ trazamos la paralela $n$ a $\\overleftrightarrow{QR}$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T y P (Postulado de Playfair)',
                    opciones: [
                        'T y P (Postulado de Playfair)',
                        'LAL',
                        'T1.6 (punto medio)',
                        'PL (par lineal)'
                    ]
                },
                {
                    num: 3,
                    afirmacion: 'Como $\\ell$ corta a $\\overleftrightarrow{QR}$ en $Q$, también corta a su paralela $n$ en un punto $S$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T4.9 (secante a una de dos paralelas)',
                    opciones: [
                        'T4.9 (secante a una de dos paralelas)',
                        'T1.15 (opuestos por el vértice)',
                        'T2.2 (triángulo isósceles)',
                        'T3.23 (desigualdad triangular)'
                    ]
                },
                {
                    num: 4,
                    afirmacion: 'Al ser $n \\parallel \\overleftrightarrow{QR}$ con transversal $\\ell$, el ángulo formado en $S$ mide exactamente $\\alpha$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T4.6 (ángulos correspondientes congruentes)',
                    opciones: [
                        'T4.6 (ángulos correspondientes congruentes)',
                        'T5.20 (base media)',
                        'AA (adición de ángulos)',
                        'T1.23 (perpendicular)'
                    ]
                }
            ]
        },

        // ==================== RETO 37 (Cap. 9 — T5.22 Varignon) ====================
        {
            id: 'E37',
            numero: 37,
            refLibro: 'T5.22 — Teorema de Varignon (Cap. 9, pág. 108)',
            capitulo: 'cap9',
            titulo: 'Paralelogramo de Varignon (puntos medios de un cuadrilátero)',
            metodoCorrecto: 'CON',
            opcionesMetodo: ['CON', 'RA', 'CEJ', 'IND'],
            enunciado: 'Dado un cuadrilátero convexo cualquiera $ABCD$, construya los puntos medios $M, N, P, Q$ de sus cuatro lados y trace la diagonal auxiliar $\\overline{AC}$ para demostrar que $MNPQ$ es siempre un paralelogramo.',
            hipotesis: '$ABCD$ cuadrilátero convexo; $M, N, P, Q$ puntos medios de $\\overline{AB}, \\overline{BC}, \\overline{CD}, \\overline{DA}$.',
            tesis: '$MNPQ$ es un paralelogramo.',
            consignaGeoGebra: '1) Construye los cuatro puntos medios de los lados de $ABCD$. 2) Traza la diagonal auxiliar $\\overline{AC}$ (opcionalmente une $M, N, P, Q$ para visualizar el paralelogramo de Varignon).',
            pistaHerramientas: 'Sugerencia GeoGebra: aplica «Medio o Centro» a cada uno de los cuatro lados de $ABCD$ y usa «Segmento» para trazar la diagonal $\\overline{AC}$.',
            coordSystem: [-5.5, 5.8, -2.8, 4.5],
            initialCommands: [
                'A = (-4, -1.5)',
                'B = (3.5, -1.8)',
                'C = (4.2, 2.6)',
                'D = (-1.5, 3.4)',
                'quad = Polygon(A, B, C, D)'
            ],
            fixedObjects: ['A', 'B', 'C', 'D'],
            initialStyles: {
                quad: { color: [37, 99, 235] }
            },
            guideCommands: [
                'M_g = Midpoint(A, B)',
                'N_g = Midpoint(B, C)',
                'P_g = Midpoint(C, D)',
                'Q_g = Midpoint(D, A)',
                'diag_g = Segment(A, C)',
                'var_g = Polygon(M_g, N_g, P_g, Q_g)'
            ],
            checks: [
                { id: 'mid_AB_37', label: 'Punto medio M del lado AB', type: 'pointNear', target: { kind: 'midpoint', a: 'A', b: 'B' }, tolerance: 0.16 },
                { id: 'mid_BC_37', label: 'Punto medio N del lado BC', type: 'pointNear', target: { kind: 'midpoint', a: 'B', b: 'C' }, tolerance: 0.16 },
                { id: 'mid_CD_37', label: 'Punto medio P del lado CD', type: 'pointNear', target: { kind: 'midpoint', a: 'C', b: 'D' }, tolerance: 0.16 },
                { id: 'mid_DA_37', label: 'Punto medio Q del lado DA', type: 'pointNear', target: { kind: 'midpoint', a: 'D', b: 'A' }, tolerance: 0.16 },
                { id: 'diag_AC_37', label: 'Diagonal auxiliar AC', type: 'linearThroughTwo', p1: { kind: 'point', name: 'A' }, p2: { kind: 'point', name: 'C' }, tolerance: 0.15 }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: 'Trazando $\\overline{AC}$, en $\\triangle ABC$ se cumple $\\overleftrightarrow{MN} \\parallel \\overleftrightarrow{AC}$ y $MN = \\frac{1}{2}AC$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T5.20 (teorema de la base media)',
                    opciones: [
                        'T5.20 (teorema de la base media)',
                        'T2.2 (triángulo isósceles)',
                        'PL (par lineal)',
                        'T3.2 (ángulo externo)'
                    ]
                },
                {
                    num: 2,
                    afirmacion: 'En $\\triangle ADC$ análogamente $\\overleftrightarrow{QP} \\parallel \\overleftrightarrow{AC}$ y $QP = \\frac{1}{2}AC$.',
                    justificacionFija: 'T5.20 en $\\triangle ADC$'
                },
                {
                    num: 3,
                    afirmacion: 'Luego $\\overleftrightarrow{MN} \\parallel \\overleftrightarrow{QP}$ y $MN = QP$, por lo que $MNPQ$ es un paralelogramo.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T4.11 (transitividad) y T5.8 (criterio del paralelogramo)',
                    opciones: [
                        'T4.11 (transitividad) y T5.8 (criterio del paralelogramo)',
                        'T1.15 (opuestos por el vértice)',
                        'T3.23 (desigualdad triangular)',
                        'T1.22 (bisectriz)'
                    ]
                }
            ]
        },

        // ==================== RETO 38 (Cap. 9 — P5.9) ====================
        {
            id: 'E38',
            numero: 38,
            refLibro: 'P5.9 (Cap. 9, pág. 115)',
            capitulo: 'cap9',
            titulo: 'La base media MN y la mediana AL se bisecan mutuamente',
            metodoCorrecto: 'DIR',
            opcionesMetodo: ['DIR', 'RA', 'CEJ', 'IND'],
            enunciado: 'En $\\triangle ABC$, construya los puntos medios $M$ de $\\overline{AB}$, $N$ de $\\overline{AC}$ y $L$ de $\\overline{BC}$, y marque el punto de intersección $K$ entre la base media $\\overline{MN}$ y la mediana $\\overline{AL}$ para demostrar que se bisecan.',
            hipotesis: '$M, N, L$ puntos medios de $\\overline{AB}, \\overline{AC}, \\overline{BC}$.',
            tesis: '$\\overline{MN}$ y $\\overline{AL}$ se bisecan en su punto común $K$.',
            consignaGeoGebra: '1) Construye los puntos medios $M$ (de $\\overline{AB}$), $N$ (de $\\overline{AC}$) y $L$ (de $\\overline{BC}$). 2) Traza $\\overline{MN}$ y $\\overline{AL}$ y marca su intersección $K$ (coincide con el punto medio de ambos).',
            pistaHerramientas: 'Sugerencia GeoGebra: aplica «Medio o Centro» a los tres lados, traza los segmentos $\\overline{MN}$ y $\\overline{AL}$, y marca su cruce $K$ con «Intersección».',
            coordSystem: [-5.5, 5.5, -2.5, 4.6],
            initialCommands: [
                'A = (-0.5, 3.5)',
                'B = (-4, -1.5)',
                'C = (4, -1.5)',
                'tri = Polygon(A, B, C)'
            ],
            fixedObjects: ['A', 'B', 'C'],
            initialStyles: {
                tri: { color: [37, 99, 235] }
            },
            guideCommands: [
                'M_g = Midpoint(A, B)',
                'N_g = Midpoint(A, C)',
                'L_g = Midpoint(B, C)',
                'sMN_g = Segment(M_g, N_g)',
                'sAL_g = Segment(A, L_g)',
                'K_g = Intersect(sMN_g, sAL_g)'
            ],
            checks: [
                { id: 'mid_AB_38', label: 'Punto medio M de AB', type: 'pointNear', target: { kind: 'midpoint', a: 'A', b: 'B' }, tolerance: 0.16 },
                { id: 'mid_AC_38', label: 'Punto medio N de AC', type: 'pointNear', target: { kind: 'midpoint', a: 'A', b: 'C' }, tolerance: 0.16 },
                { id: 'mid_BC_38', label: 'Punto medio L de BC', type: 'pointNear', target: { kind: 'midpoint', a: 'B', b: 'C' }, tolerance: 0.16 },
                { id: 'pt_K_38', label: 'Punto de intersección K = MN ∩ AL (punto medio de ambos)', type: 'pointNear', target: { kind: 'midpoint', a: 'A', b: { kind: 'midpoint', a: 'B', b: 'C' } }, tolerance: 0.18 }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: 'Por base media en $\\triangle ABC$: $\\overleftrightarrow{ML} \\parallel \\overleftrightarrow{AC}$ y $\\overleftrightarrow{NL} \\parallel \\overleftrightarrow{AB}$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T5.20 (teorema de la base media)',
                    opciones: [
                        'T5.20 (teorema de la base media)',
                        'T1.15 (opuestos por el vértice)',
                        'PL (par lineal)',
                        'T3.17 (mayor lado, mayor ángulo)'
                    ]
                },
                {
                    num: 2,
                    afirmacion: 'El cuadrilátero $AMLN$ tiene ambos pares de lados opuestos paralelos ($\\overline{AM} \\parallel \\overline{NL}$ y $\\overline{AN} \\parallel \\overline{ML}$): es un paralelogramo.',
                    justificacionFija: null,
                    respuestaCorrecta: 'Def. de paralelogramo y paso 1',
                    opciones: [
                        'Def. de paralelogramo y paso 1',
                        'T2.9 (LLL)',
                        'T1.23 (perpendicular)',
                        'T4.12 (suma 180°)'
                    ]
                },
                {
                    num: 3,
                    afirmacion: 'Las diagonales $\\overline{MN}$ y $\\overline{AL}$ del paralelogramo $AMLN$ se cortan en su punto medio común $K$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T5.4 (las diagonales del paralelogramo se bisecan)',
                    opciones: [
                        'T5.4 (las diagonales del paralelogramo se bisecan)',
                        'T3.23 (desigualdad triangular)',
                        'T1.22 (bisectriz)',
                        'AA (adición de ángulos)'
                    ]
                }
            ]
        },

        // ==================== RETO 39 (Cap. 9 — P5.21) ====================
        {
            id: 'E39',
            numero: 39,
            refLibro: 'P5.21 (Cap. 9, pág. 118)',
            capitulo: 'cap9',
            titulo: 'Triángulo circunscrito por paralelas a los lados de △ABC',
            metodoCorrecto: 'CON',
            opcionesMetodo: ['CON', 'RA', 'CEJ', 'IND'],
            enunciado: 'Dado $\\triangle ABC$, construya las tres rectas paralelas a cada lado trazadas por el vértice opuesto y demuestre que $A, B, C$ son los puntos medios de los lados del triángulo grande $\\triangle A\'B\'C\'$ que forman.',
            hipotesis: 'Por $A, B, C$ se trazan las paralelas a $\\overline{BC}, \\overline{AC}, \\overline{AB}$ formando $\\triangle A\'B\'C\'$.',
            tesis: '$A, B, C$ son los puntos medios de los lados de $\\triangle A\'B\'C\'$.',
            consignaGeoGebra: 'Traza las tres rectas paralelas: 1) Paralela a $\\overline{BC}$ por $A$. 2) Paralela a $\\overline{AC}$ por $B$. 3) Paralela a $\\overline{AB}$ por $C$.',
            pistaHerramientas: 'Sugerencia GeoGebra: usa la herramienta «Paralela» tres veces: ($A$ con $\\overline{BC}$), ($B$ con $\\overline{AC}$) y ($C$ con $\\overline{AB}$).',
            coordSystem: [-6.5, 6.5, -5, 5.5],
            initialCommands: [
                'A = (0, 2.2)',
                'B = (-2.2, -1)',
                'C = (2.4, -1)',
                'tri = Polygon(A, B, C)'
            ],
            fixedObjects: ['A', 'B', 'C'],
            initialStyles: {
                tri: { color: [37, 99, 235] }
            },
            guideCommands: [
                'pA_g = Line(A, Segment(B, C))',
                'pB_g = Line(B, Segment(A, C))',
                'pC_g = Line(C, Segment(A, B))'
            ],
            checks: [
                {
                    id: 'par_BC_A_39',
                    label: 'Recta paralela al lado BC que pasa por A',
                    type: 'linearThroughTwo',
                    p1: { kind: 'point', name: 'A' },
                    p2: { kind: 'parallelOffset', through: 'A', dirFrom: 'B', dirTo: 'C', dist: 2.0 },
                    tolerance: 0.14
                },
                {
                    id: 'par_AC_B_39',
                    label: 'Recta paralela al lado AC que pasa por B',
                    type: 'linearThroughTwo',
                    p1: { kind: 'point', name: 'B' },
                    p2: { kind: 'parallelOffset', through: 'B', dirFrom: 'A', dirTo: 'C', dist: 2.0 },
                    tolerance: 0.14
                },
                {
                    id: 'par_AB_C_39',
                    label: 'Recta paralela al lado AB que pasa por C',
                    type: 'linearThroughTwo',
                    p1: { kind: 'point', name: 'C' },
                    p2: { kind: 'parallelOffset', through: 'C', dirFrom: 'A', dirTo: 'B', dist: 2.0 },
                    tolerance: 0.14
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: 'Las paralelas por $A, B, C$ existen y son únicas, y se cortan dos a dos formando $\\triangle A\'B\'C\'$ ($A \\in \\overline{B\'C\'}$, $B \\in \\overline{A\'C\'}$, $C \\in \\overline{A\'B\'}$).',
                    justificacionFija: 'P (Playfair) y T4.9'
                },
                {
                    num: 2,
                    afirmacion: 'Los cuadriláteros $ABC\'A\'$ (por lados opuestos paralelos) y $ACBA\'$ son paralelogramos (en particular $ABCB\'$ y $ACBC\'$).',
                    justificacionFija: null,
                    respuestaCorrecta: 'Def. de paralelogramo (dos pares de paralelas)',
                    opciones: [
                        'Def. de paralelogramo (dos pares de paralelas)',
                        'LAL',
                        'PL (par lineal)',
                        'T3.2 (ángulo externo)'
                    ]
                },
                {
                    num: 3,
                    afirmacion: 'En los paralelogramos $ABCB\'$ y $ACBC\'$: $B\'A = BC$ y $AC\' = BC$, de donde $B\'A = AC\'$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T5.2 (lados opuestos del paralelogramo congruentes)',
                    opciones: [
                        'T5.2 (lados opuestos del paralelogramo congruentes)',
                        'T1.15 (opuestos por el vértice)',
                        'T2.2 (triángulo isósceles)',
                        'T3.23 (desigualdad triangular)'
                    ]
                },
                {
                    num: 4,
                    afirmacion: 'Por tanto $A$ es el punto medio de $\\overline{B\'C\'}$, y análogamente $B$ y $C$ son los puntos medios de los otros dos lados.',
                    justificacionFija: null,
                    respuestaCorrecta: 'Def. de punto medio y simetría del argumento',
                    opciones: [
                        'Def. de punto medio y simetría del argumento',
                        'T1.22 (bisectriz)',
                        'AA (adición de ángulos)',
                        'T4.12 (suma 180°)'
                    ]
                }
            ]
        },

        // ==================== RETO 40 (Cap. 9 — T5.33 para n = 4) ====================
        {
            id: 'E40',
            numero: 40,
            refLibro: 'T5.33 para n = 4 (Cap. 9, pág. 112)',
            capitulo: 'cap9',
            titulo: 'Dividir un segmento en cuatro partes iguales',
            metodoCorrecto: 'CON',
            opcionesMetodo: ['CON', 'RA', 'CEJ', 'IND'],
            enunciado: 'Dado el segmento $\\overline{AB}$, construya los tres puntos de división $P_1, P_2, P_3 \\in \\overline{AB}$ que parten el segmento en cuatro segmentos congruentes ($AP_1 = P_1 P_2 = P_2 P_3 = P_3 B$).',
            hipotesis: 'Segmento $\\overline{AB}$; $n = 4$.',
            tesis: '$\\exists\\, P_1, P_2, P_3 \\in \\overline{AB}$ con $AP_1 = P_1 P_2 = P_2 P_3 = P_3 B$.',
            consignaGeoGebra: 'Construye los tres puntos $P_1, P_2, P_3$ sobre $\\overline{AB}$ que lo dividen en 4 partes iguales (puedes usar un rayo auxiliar con 4 segmentos congruentes y paralelas T5.33, o bisecciones sucesivas con T1.6).',
            pistaHerramientas: 'Sugerencia GeoGebra: halla el punto medio $P_2$ de $\\overline{AB}$, y luego los puntos medios $P_1$ de $\\overline{AP_2}$ y $P_3$ de $\\overline{P_2 B}$ (o marca 4 pasos iguales en un rayo auxiliar desde $A$ y traza paralelas).',
            coordSystem: [-6, 5.5, -2.5, 5],
            initialCommands: [
                'A = (-4.5, -1.2)',
                'B = (3.5, -1.2)',
                'sAB = Segment(A, B)'
            ],
            fixedObjects: ['A', 'B'],
            initialStyles: {
                sAB: { color: [37, 99, 235], thickness: 4 }
            },
            guideCommands: [
                'Q1_g = (-3.5, 0)',
                'rAux_g = Ray(A, Q1_g)',
                'Q2_g = A + 2 * (Q1_g - A)',
                'Q3_g = A + 3 * (Q1_g - A)',
                'Q4_g = A + 4 * (Q1_g - A)',
                'sQ4B_g = Segment(Q4_g, B)',
                'l1_g = Line(Q1_g, sQ4B_g)',
                'l2_g = Line(Q2_g, sQ4B_g)',
                'l3_g = Line(Q3_g, sQ4B_g)',
                'P1_g = Intersect(l1_g, sAB)',
                'P2_g = Intersect(l2_g, sAB)',
                'P3_g = Intersect(l3_g, sAB)'
            ],
            checks: [
                { id: 'quad_1', label: 'Primer punto de división P1 a 1/4 de AB', type: 'pointNear', target: { kind: 'lerp', a: 'A', b: 'B', t: 0.25 }, tolerance: 0.18 },
                { id: 'quad_2', label: 'Segundo punto de división P2 a 2/4 (= 1/2) de AB', type: 'pointNear', target: { kind: 'lerp', a: 'A', b: 'B', t: 0.50 }, tolerance: 0.18 },
                { id: 'quad_3', label: 'Tercer punto de división P3 a 3/4 de AB', type: 'pointNear', target: { kind: 'lerp', a: 'A', b: 'B', t: 0.75 }, tolerance: 0.18 }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: 'Sobre un rayo auxiliar $\\overrightarrow{AX}$ no colineal con $\\overline{AB}$ marcamos $Q_1, Q_2, Q_3, Q_4$ con $AQ_1 = Q_1 Q_2 = Q_2 Q_3 = Q_3 Q_4$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'I2 y T1.5 (construcción de segmentos)',
                    opciones: [
                        'I2 y T1.5 (construcción de segmentos)',
                        'PL (par lineal)',
                        'T2.2 (triángulo isósceles)',
                        'T3.2 (ángulo externo)'
                    ]
                },
                {
                    num: 2,
                    afirmacion: 'Unimos $Q_4$ con $B$ y trazamos por $Q_1, Q_2, Q_3$ las paralelas a $\\overleftrightarrow{Q_4 B}$, cortando a $\\overline{AB}$ en $P_1, P_2, P_3$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'I1, P (Playfair) y T4.9',
                    opciones: [
                        'I1, P (Playfair) y T4.9',
                        'T1.22 (bisectriz)',
                        'LAL',
                        'AA (adición de ángulos)'
                    ]
                },
                {
                    num: 3,
                    afirmacion: 'Como las paralelas cortan cuatro segmentos congruentes en $\\overrightarrow{AX}$, determinan cuatro segmentos congruentes en $\\overline{AB}$: $AP_1 = P_1 P_2 = P_2 P_3 = P_3 B$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T5.32 / P5.23 (paralelas equidistantes)',
                    opciones: [
                        'T5.32 / P5.23 (paralelas equidistantes)',
                        'T1.15 (opuestos por el vértice)',
                        'T3.23 (desigualdad triangular)',
                        'T4.12 (suma 180°)'
                    ]
                }
            ]
        }
    ];

    root.Evaluacion01Data = {
        TITULO: 'Evaluación Constructiva 01 — Demostraciones con GeoGebra y Pincel',
        FUENTE: 'Demostraciones en geometría euclidiana con los métodos de la lógica (Proyecto Yam Lecum)',
        RETOS: EVALUACION_01
    };
})(window);
