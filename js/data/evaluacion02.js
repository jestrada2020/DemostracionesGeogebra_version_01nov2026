/*
 * Banco de la Evaluación Constructiva 02 (120 retos — E41 a E160).
 * Basado fielmente en: "Demostraciones en geometría euclidiana con los métodos de la lógica"
 * (Proyecto Yam Lecum), Capítulos 5 a 13 (secciones §1 a §9 del libro).
 *
 * Cobertura (24 temas nuevos por bloque, sin repetir los 40 retos de la Evaluación 01
 * ni los 25 teoremas del Laboratorio):
 *   - Cap. 5 (§1 Elementos básicos):        E41–E52
 *   - Cap. 6 (§2 Congruencia de triángulos): E53–E64
 *   - Cap. 7 (§3 Desigualdades):             E65–E74
 *   - Cap. 8 (§4 Paralelismo):               E75–E86
 *   - Cap. 9 (§5 Cuadriláteros):             E87–E100
 *   - Cap. 10 (§6 Circunferencia):           E101–E120
 *   - Cap. 11 (§7 Semejanza):                E121–E132
 *   - Cap. 12 (§8 Áreas):                    E133–E142
 *   - Cap. 13 (§9 Puntos notables):          E143–E160
 *
 * Cada reto evalúa:
 *   - Parte A (5 pts): Construcción geométrica en GeoGebra (verificación dinámica independiente del nombre).
 *   - Parte B (5 pts): Demostración lógica (método + justificaciones en tabla de dos columnas).
 */
(function (root) {
    'use strict';

    const EVALUACION_02 = [
        // ==================== RETO 41 (Cap. 5 — T1.15) ====================
        {
            id: 'E41',
            numero: 41,
            refLibro: 'T1.15 (Cap. 5, §1)',
            capitulo: 'cap5',
            titulo: 'Ángulos opuestos por el vértice',
            metodoCorrecto: 'DIR',
            opcionesMetodo: ['DIR', 'RA', 'CAS', 'CON'],
            enunciado: 'Dos rectas se cortan en $O$ formando los ángulos $\\angle 1=\\angle AOC$ y $\\angle 3=\\angle BOD$ opuestos por el vértice. Traza las dos rectas completas en GeoGebra y demuestre que $\\angle 1 \\cong \\angle 3$.',
            hipotesis: '$\\overleftrightarrow{AB}$ y $\\overleftrightarrow{CD}$ se cortan en $O$ con $A\\text{-}O\\text{-}B$ y $C\\text{-}O\\text{-}D$.',
            tesis: '$\\angle AOC \\cong \\angle BOD$.',
            consignaGeoGebra: 'Traza la recta completa $\\overleftrightarrow{AB}$ (prolongando el rayo $OA$ más allá de $O$) y la recta completa $\\overleftrightarrow{CD}$ (prolongando $OC$ más allá de $O$).',
            pistaHerramientas: 'Sugerencia GeoGebra: usa la herramienta «Recta» sobre $O$ y $A$, y sobre $O$ y $C$ (la recta se extiende en ambos sentidos).',
            coordSystem: [-5, 5, -3.5, 3.5],
            initialCommands: [
                'O = (0, 0)',
                'A = (-2.4, -0.9)',
                'C = (-1.1, 1.8)',
                'rOA = Ray(O, A)',
                'rOC = Ray(O, C)'
            ],
            fixedObjects: ['O', 'A', 'C'],
            initialStyles: {
                rOA: { color: [37, 99, 235], thickness: 3 },
                rOC: { color: [37, 99, 235], thickness: 3 }
            },
            guideCommands: [
                'lAB_g = Line(O, A)',
                'lCD_g = Line(O, C)'
            ],
            checks: [
                {
                    id: 'line_AB',
                    label: 'Recta completa AB pasando por O (ambos sentidos)',
                    type: 'linearThroughTwo',
                    p1: { kind: 'point', name: 'O' },
                    p2: { kind: 'point', name: 'A' },
                    bidirectional: true,
                    tolerance: 0.15
                },
                {
                    id: 'line_CD',
                    label: 'Recta completa CD pasando por O (ambos sentidos)',
                    type: 'linearThroughTwo',
                    p1: { kind: 'point', name: 'O' },
                    p2: { kind: 'point', name: 'C' },
                    bidirectional: true,
                    tolerance: 0.15
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: '$\\angle 1$ y $\\angle 2=\\angle COB$ forman par lineal ($\\overrightarrow{OA}$, $\\overrightarrow{OB}$ opuestos); $\\angle 2$ y $\\angle 3$ también.',
                    justificacionFija: 'Def. par lineal'
                },
                {
                    num: 2,
                    afirmacion: '$m\\angle 1 + m\\angle 2 = 180$ y $m\\angle 2 + m\\angle 3 = 180$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'PL (par lineal)',
                    opciones: [
                        'PL (par lineal)',
                        'AA (adición de ángulos)',
                        'T (Postulado del transportador)',
                        'TI (medida e interior)'
                    ]
                },
                {
                    num: 3,
                    afirmacion: '$m\\angle 1 = m\\angle 3$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'Paso 2 (restar $m\\angle 2$)',
                    opciones: [
                        'Paso 2 (restar $m\\angle 2$)',
                        'LAL',
                        'SP (separación del plano)',
                        'I1 (Incidencia 1)'
                    ]
                },
                {
                    num: 4,
                    afirmacion: '$\\angle 1 \\cong \\angle 3$.',
                    justificacionFija: 'Def. congruencia de ángulos'
                }
            ]
        },

        // ==================== RETO 42 (Cap. 5 — T1.19) ====================
        {
            id: 'E42',
            numero: 42,
            refLibro: 'T1.19 (Cap. 5, §1)',
            capitulo: 'cap5',
            titulo: 'Un ángulo recto da cuatro',
            metodoCorrecto: 'DIR',
            opcionesMetodo: ['DIR', 'EXU', 'CR', 'BIC'],
            enunciado: 'Dos rectas se cortan en $P$ y uno de los cuatro ángulos es recto. Construya la perpendicular a $\\ell$ por $P$ en GeoGebra y demuestre que los cuatro ángulos son rectos.',
            hipotesis: '$\\ell$ y $m$ se cortan en $P$; $\\angle 1$ es recto.',
            tesis: '$\\angle 2, \\angle 3, \\angle 4$ también son rectos.',
            consignaGeoGebra: 'Traza la recta $m$ perpendicular a $\\ell$ que pasa por el punto $P$ de $\\ell$.',
            pistaHerramientas: 'Sugerencia GeoGebra: herramienta «Perpendicular»: clic en $P$ y luego sobre la recta $\\ell$.',
            coordSystem: [-5, 5, -3.5, 3.5],
            initialCommands: [
                'A = (-3, 0)',
                'B = (3, 0)',
                'l = Line(A, B)',
                'P = (0.5, 0)'
            ],
            fixedObjects: ['A', 'B', 'P'],
            initialStyles: {
                l: { color: [37, 99, 235], thickness: 3 }
            },
            guideCommands: [
                'm_g = Perpendicular(P, l)'
            ],
            checks: [
                {
                    id: 'perp_at_P',
                    label: 'Recta perpendicular a ℓ que pasa por P',
                    type: 'linearThroughTwo',
                    p1: { kind: 'point', name: 'P' },
                    p2: { kind: 'perpOffset', through: 'P', dirFrom: 'A', dirTo: 'B', dist: 2.0 },
                    bidirectional: true,
                    tolerance: 0.14
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: '$\\angle 1$ y $\\angle 2$ forman par lineal: $m\\angle 2 = 180 - 90 = 90$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'PL (par lineal)',
                    opciones: [
                        'PL (par lineal)',
                        'AA (adición de ángulos)',
                        'T1.6 (punto medio)',
                        'E (estar entre)'
                    ]
                },
                {
                    num: 2,
                    afirmacion: '$\\angle 3$ es opuesto por el vértice a $\\angle 1$: $m\\angle 3 = 90$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T1.15 (opuestos por el vértice)',
                    opciones: [
                        'T1.15 (opuestos por el vértice)',
                        'R (Postulado de la regla)',
                        'I2 (Incidencia 2)',
                        'T1.12 (Pasch)'
                    ]
                },
                {
                    num: 3,
                    afirmacion: '$\\angle 4$ es opuesto por el vértice a $\\angle 2$: $m\\angle 4 = 90$.',
                    justificacionFija: 'T1.15 y paso 1'
                },
                {
                    num: 4,
                    afirmacion: 'Los cuatro ángulos miden $90^\\circ$: son rectos.',
                    justificacionFija: 'Pasos 1–3, Def. ángulo recto'
                }
            ]
        },

        // ==================== RETO 43 (Cap. 5 — T1.7) ====================
        {
            id: 'E43',
            numero: 43,
            refLibro: 'T1.7 (Cap. 5, §1)',
            capitulo: 'cap5',
            titulo: 'Adición de segmentos',
            metodoCorrecto: 'DIR',
            opcionesMetodo: ['DIR', 'CAS', 'RA', 'CEJ'],
            enunciado: 'Con $\\overline{AB} \\cong \\overline{A\'B\'}$ y $B\\text{-}C$ dado, construya sobre el rayo $\\overrightarrow{A\'B\'}$ el punto $C\'$ con $B\'C\' = BC$ y demuestre que $AC = A\'C\'$.',
            hipotesis: '$A\\text{-}B\\text{-}C$, $A\'\\text{-}B\'\\text{-}C\'$, $AB = A\'B\'$ y $BC = B\'C\'$.',
            tesis: '$AC = A\'C\'$.',
            consignaGeoGebra: 'Marca sobre el rayo $\\overrightarrow{A\'B\'}$ el punto $C\'$ tal que $B\'C\' = BC$ (traslada la longitud $BC$ desde $B\'$).',
            pistaHerramientas: 'Sugerencia GeoGebra: usa «Circunferencia (centro-radio)» con centro $B\'$ y radio $BC$ (segmento), o «Compás», y marca la intersección con el rayo.',
            coordSystem: [-6, 6, -3, 4],
            initialCommands: [
                'A = (-4.5, 1.5)',
                'B = (-3.5, 1.5)',
                'C = (-1.5, 1.5)',
                'sAC = Segment(A, C)',
                'Ap = (0, -1)',
                'Bp = (1, -1)',
                'rApBp = Ray(Ap, Bp)'
            ],
            fixedObjects: ['A', 'B', 'C', 'Ap', 'Bp'],
            initialStyles: {
                sAC: { color: [37, 99, 235], thickness: 4 },
                rApBp: { color: [37, 99, 235], thickness: 3 }
            },
            guideCommands: [
                'Cp_g = Bp + Vector(B, C)'
            ],
            checks: [
                {
                    id: 'punto_Cp',
                    label: "Punto C' sobre el rayo con B'C' = BC",
                    type: 'pointNear',
                    target: { kind: 'pointOnRayBeyond', from: 'Ap', through: 'Bp', distFrom: 'B', distTo: 'C' },
                    tolerance: 0.2
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: "$AC = AB + BC$ y $A'C' = A'B' + B'C'$.",
                    justificacionFija: 'Hipótesis, Def. E (estar entre)'
                },
                {
                    num: 2,
                    afirmacion: "$AB + BC = A'B' + B'C'$.",
                    justificacionFija: null,
                    respuestaCorrecta: 'Hipótesis (SUS: sustitución)',
                    opciones: [
                        'Hipótesis (SUS: sustitución)',
                        'T (Postulado del transportador)',
                        'PL (par lineal)',
                        'I1 (Incidencia 1)'
                    ]
                },
                {
                    num: 3,
                    afirmacion: "$AC = A'C'$.",
                    justificacionFija: null,
                    respuestaCorrecta: 'Pasos 1 y 2 (transitividad de la igualdad)',
                    opciones: [
                        'Pasos 1 y 2 (transitividad de la igualdad)',
                        'SP (separación del plano)',
                        'LAL',
                        'T1.15 (opuestos por el vértice)'
                    ]
                }
            ]
        },

        // ==================== RETO 44 (Cap. 5 — T1.11) ====================
        {
            id: 'E44',
            numero: 44,
            refLibro: 'T1.11 (Cap. 5, §1)',
            capitulo: 'cap5',
            titulo: 'Un segmento tiene infinitos puntos',
            metodoCorrecto: 'CON',
            opcionesMetodo: ['CON', 'EXU', 'IND', 'RA'],
            enunciado: 'Entre $A$ y $B$ hay infinitos puntos: construya el primer testigo de la sucesión $X_n$ (el punto de coordenada $b/2$, es decir, el punto medio) y complete la prueba constructiva.',
            hipotesis: '$A \\neq B$; coordenadas $A \\mapsto 0$, $B \\mapsto b > 0$.',
            tesis: 'El conjunto $\\{X : A\\text{-}X\\text{-}B\\}$ es infinito.',
            consignaGeoGebra: 'Marca el punto medio $M$ de $\\overline{AB}$ (el testigo $X_2$ de la sucesión $X_n$ con coordenada $b/n$).',
            pistaHerramientas: 'Sugerencia GeoGebra: herramienta «Medio o Centro» sobre el segmento $\\overline{AB}$.',
            coordSystem: [-5, 5, -3, 3],
            initialCommands: [
                'A = (-3, 0)',
                'B = (3, 0)',
                'sAB = Segment(A, B)'
            ],
            fixedObjects: ['A', 'B'],
            initialStyles: {
                sAB: { color: [37, 99, 235], thickness: 4 }
            },
            guideCommands: [
                'M_g = Midpoint(A, B)'
            ],
            checks: [
                {
                    id: 'mid_AB',
                    label: 'Punto medio M de AB (testigo X₂ con coordenada b/2)',
                    type: 'pointNear',
                    target: { kind: 'midpoint', a: 'A', b: 'B' },
                    tolerance: 0.16
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: 'Coordenadas: $A \\mapsto 0$, $B \\mapsto b > 0$.',
                    justificacionFija: 'R (colocación de la regla)'
                },
                {
                    num: 2,
                    afirmacion: 'Para cada entero $n \\ge 2$ sea $X_n$ el punto de coordenada $b/n$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'R (biyección con $\\mathbb{R}$)',
                    opciones: [
                        'R (biyección con $\\mathbb{R}$)',
                        'T (Postulado del transportador)',
                        'I1 (Incidencia 1)',
                        'SP (separación del plano)'
                    ]
                },
                {
                    num: 3,
                    afirmacion: '$0 < b/n < b$, luego $A\\text{-}X_n\\text{-}B$, y si $n \\neq k$ entonces $X_n \\neq X_k$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'E con coordenadas y biyección de R',
                    opciones: [
                        'E con coordenadas y biyección de R',
                        'PL (par lineal)',
                        'LAL',
                        'T1.15 (opuestos por el vértice)'
                    ]
                },
                {
                    num: 4,
                    afirmacion: 'Los $X_n$ son infinitos puntos distintos entre $A$ y $B$.',
                    justificacionFija: 'Pasos 3 y 4'
                }
            ]
        },

        // ==================== RETO 45 (Cap. 5 — T1.10) ====================
        {
            id: 'E45',
            numero: 45,
            refLibro: 'T1.10 (Cap. 5, §1)',
            capitulo: 'cap5',
            titulo: 'Segmentos iguales en una recta',
            metodoCorrecto: 'BIC',
            opcionesMetodo: ['BIC', 'DIR', 'CON', 'CR'],
            enunciado: 'Con $a<b<c$ sobre una recta, construya el punto $D$ más allá de $C$ con $CD = AB$ y demuestre el bicondicional $AB = CD \\Leftrightarrow AC = BD$.',
            hipotesis: '$A, B, C, D$ colineales con coordenadas $a < b < c < d$.',
            tesis: '$AB = CD \\Leftrightarrow AC = BD$.',
            consignaGeoGebra: 'Marca el punto $D$ sobre la prolongación de $\\overline{AC}$ más allá de $C$, con $CD = AB$.',
            pistaHerramientas: 'Sugerencia GeoGebra: traza «Circunferencia (centro-radio)» con centro $C$ y radio $AB$; la intersección con el rayo $\\overrightarrow{AC}$ más allá de $C$ es $D$.',
            coordSystem: [-6, 6, -3, 3],
            initialCommands: [
                'A = (-4, 0)',
                'B = (-2.5, 0)',
                'C = (1, 0)',
                'sAC = Segment(A, C)',
                'rAC = Ray(A, C)'
            ],
            fixedObjects: ['A', 'B', 'C'],
            initialStyles: {
                sAC: { color: [37, 99, 235], thickness: 4 },
                rAC: { color: [148, 163, 184], thickness: 2, lineStyle: 1 }
            },
            guideCommands: [
                'D_g = C + Vector(A, B)'
            ],
            checks: [
                {
                    id: 'punto_D',
                    label: 'Punto D más allá de C con CD = AB',
                    type: 'pointNear',
                    target: { kind: 'pointOnRayBeyond', from: 'A', through: 'C', distFrom: 'A', distTo: 'B' },
                    tolerance: 0.2
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: '$AC = AB + BC$ y $BD = BC + CD$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'E con coordenadas ($A\\text{-}B\\text{-}C$ y $B\\text{-}C\\text{-}D$)',
                    opciones: [
                        'E con coordenadas ($A\\text{-}B\\text{-}C$ y $B\\text{-}C\\text{-}D$)',
                        'T (Postulado del transportador)',
                        'AA (adición de ángulos)',
                        'I2 (Incidencia 2)'
                    ]
                },
                {
                    num: 2,
                    afirmacion: '($\\Rightarrow$) Si $AB = CD$: $AC = AB + BC = CD + BC = BD$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'Paso 1 y SUS (sustitución)',
                    opciones: [
                        'Paso 1 y SUS (sustitución)',
                        'T1.6 (punto medio)',
                        'PL (par lineal)',
                        'SP (separación del plano)'
                    ]
                },
                {
                    num: 3,
                    afirmacion: '($\\Leftarrow$) Si $AC = BD$: $AB = AC - BC = BD - BC = CD$.',
                    justificacionFija: 'Paso 1 y SUS'
                },
                {
                    num: 4,
                    afirmacion: '$AB = CD \\Leftrightarrow AC = BD$.',
                    justificacionFija: 'Pasos 2 y 3 (doble implicación)'
                }
            ]
        },

        // ==================== RETO 46 (Cap. 5 — T1.12) ====================
        {
            id: 'E46',
            numero: 46,
            refLibro: 'T1.12 (Cap. 5, §1)',
            capitulo: 'cap5',
            titulo: 'Teorema de Pasch',
            metodoCorrecto: 'CAS',
            opcionesMetodo: ['CAS', 'DIR', 'EXU', 'CEJ'],
            enunciado: 'La recta $\\ell$ corta al lado $\\overline{AB}$ de $\\triangle ABC$ en un punto entre $A$ y $B$. Marque en GeoGebra los puntos de corte de $\\ell$ con los lados del triángulo y demuestre que $\\ell$ corta a $\\overline{AC}$ o a $\\overline{BC}$.',
            hipotesis: '$A, B, C \\notin \\ell$; $\\ell$ corta a $\\overline{AB}$ en $P$ con $A\\text{-}P\\text{-}B$.',
            tesis: '$\\ell$ corta a $\\overline{AC}$ o a $\\overline{BC}$.',
            consignaGeoGebra: 'Marca el punto $P = \\ell \\cap \\overline{AB}$ y el punto $Q$ donde $\\ell$ corta al segundo lado del triángulo.',
            pistaHerramientas: 'Sugerencia GeoGebra: herramienta «Intersección» entre la recta $\\ell$ y cada lado; observa de qué lado de $\\ell$ queda $C$.',
            coordSystem: [-5, 5, -3, 5],
            initialCommands: [
                'A = (-3, 0)',
                'B = (3, 0)',
                'C = (0.5, 3.5)',
                'triABC = Polygon(A, B, C)',
                'L1 = (-1.5, -1)',
                'L2 = (2, 4)',
                'l = Line(L1, L2)'
            ],
            fixedObjects: ['A', 'B', 'C', 'L1', 'L2'],
            initialStyles: {
                triABC: { color: [37, 99, 235], thickness: 3 },
                l: { color: [220, 38, 38], thickness: 3 }
            },
            guideCommands: [
                'sAB_g = Segment(A, B)',
                'sBC_g = Segment(B, C)',
                'P_g = Intersect(l, sAB_g)',
                'Q_g = Intersect(l, sBC_g)'
            ],
            checks: [
                {
                    id: 'punto_P',
                    label: 'Punto P = ℓ ∩ AB (corte con el primer lado)',
                    type: 'pointNear',
                    target: { kind: 'lineIntersect', a1: 'L1', a2: 'L2', b1: 'A', b2: 'B' },
                    tolerance: 0.2
                },
                {
                    id: 'punto_Q',
                    label: 'Punto Q = ℓ ∩ BC (corte con el segundo lado)',
                    type: 'pointNear',
                    target: { kind: 'lineIntersect', a1: 'L1', a2: 'L2', b1: 'B', b2: 'C' },
                    tolerance: 0.2
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: '$A$ y $B$ están en lados opuestos de $\\ell$ (si estuvieran del mismo lado, $\\overline{AB}$ no cortaría a $\\ell$).',
                    justificacionFija: null,
                    respuestaCorrecta: 'SP (convexidad) e hipótesis',
                    opciones: [
                        'SP (convexidad) e hipótesis',
                        'I1 (Incidencia 1)',
                        'T (Postulado del transportador)',
                        'LAL'
                    ]
                },
                {
                    num: 2,
                    afirmacion: '$C \\notin \\ell$, luego $C$ está del lado de $A$ o del lado de $B$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'SP: el plano tiene exactamente dos lados',
                    opciones: [
                        'SP: el plano tiene exactamente dos lados',
                        'R (Postulado de la regla)',
                        'PL (par lineal)',
                        'T1.6 (punto medio)'
                    ]
                },
                {
                    num: 3,
                    afirmacion: 'Caso 1: $C$ del lado de $A$; entonces $\\overline{BC}$ corta a $\\ell$. Caso 2: $C$ del lado de $B$; entonces $\\overline{AC}$ corta a $\\ell$.',
                    justificacionFija: 'Pasos 1 y 2; SP'
                },
                {
                    num: 4,
                    afirmacion: 'En ambos casos $\\ell$ corta a $\\overline{AC}$ o a $\\overline{BC}$.',
                    justificacionFija: 'CAS (prueba por casos)'
                }
            ]
        },

        // ==================== RETO 47 (Cap. 5 — T1.25) ====================
        {
            id: 'E47',
            numero: 47,
            refLibro: 'T1.25 (Cap. 5, §1)',
            capitulo: 'cap5',
            titulo: 'Recíproco del par lineal',
            metodoCorrecto: 'DIR',
            opcionesMetodo: ['DIR', 'BIC', 'RA', 'CAS'],
            enunciado: 'Los ángulos adyacentes $\\angle AOB$ y $\\angle BOC$ son suplementarios. Construya el rayo opuesto a $\\overrightarrow{OA}$ en GeoGebra y demuestre que $\\overrightarrow{OC}$ es ese rayo opuesto.',
            hipotesis: '$\\angle AOB$ y $\\angle BOC$ adyacentes; $m\\angle AOB + m\\angle BOC = 180$.',
            tesis: '$\\overrightarrow{OA}$ y $\\overrightarrow{OC}$ son rayos opuestos.',
            consignaGeoGebra: 'Marca el punto $D$ sobre la prolongación de $AO$ más allá de $O$, con $OD = OB$; observa que $D$ y $C$ caen en el mismo rayo.',
            pistaHerramientas: 'Sugerencia GeoGebra: traza la «Recta» por $A$ y $O$; con «Circunferencia (centro-radio)» de centro $O$ y radio $OB$ marca el corte del lado opuesto a $A$.',
            coordSystem: [-5, 5, -3, 3.5],
            initialCommands: [
                'O = (0, 0)',
                'A = (-2.5, 0)',
                'B = (0.86, 2.36)',
                'C = (1.8, 0)',
                'rOA = Ray(O, A)',
                'rOB = Ray(O, B)',
                'rOC = Ray(O, C)'
            ],
            fixedObjects: ['O', 'A', 'B', 'C'],
            initialStyles: {
                rOA: { color: [37, 99, 235], thickness: 3 },
                rOB: { color: [37, 99, 235], thickness: 3 },
                rOC: { color: [37, 99, 235], thickness: 3 }
            },
            guideCommands: [
                'lAO_g = Line(A, O)',
                'D_g = O + UnitVector(O - A) * Distance(O, B)'
            ],
            checks: [
                {
                    id: 'punto_D',
                    label: 'Punto D en el rayo opuesto a OA con OD = OB',
                    type: 'pointNear',
                    target: { kind: 'pointOnRayBeyond', from: 'A', through: 'O', distFrom: 'O', distTo: 'B' },
                    tolerance: 0.2
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: 'Sea $\\overrightarrow{OD}$ el rayo opuesto a $\\overrightarrow{OA}$.',
                    justificacionFija: 'R (Postulado de la regla)'
                },
                {
                    num: 2,
                    afirmacion: '$\\angle AOB$ y $\\angle BOD$ forman par lineal: $m\\angle BOD = 180 - m\\angle AOB = m\\angle BOC$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'PL e hipótesis',
                    opciones: [
                        'PL e hipótesis',
                        'AA (adición de ángulos)',
                        'T1.6 (punto medio)',
                        'I2 (Incidencia 2)'
                    ]
                },
                {
                    num: 3,
                    afirmacion: '$C$ y $D$ están del mismo lado de $\\overleftrightarrow{OB}$ (el lado opuesto a $A$).',
                    justificacionFija: null,
                    respuestaCorrecta: 'Def. adyacentes, $A\\text{-}O\\text{-}D$ y SP',
                    opciones: [
                        'Def. adyacentes, $A\\text{-}O\\text{-}D$ y SP',
                        'LAL',
                        'T (Postulado del transportador)',
                        'T1.12 (Pasch)'
                    ]
                },
                {
                    num: 4,
                    afirmacion: '$\\overrightarrow{OC} = \\overrightarrow{OD}$, luego $\\overrightarrow{OA}$ y $\\overrightarrow{OC}$ son opuestos.',
                    justificacionFija: 'Pasos 2 y 3; unicidad de T'
                }
            ]
        },

        // ==================== RETO 48 (Cap. 5 — T1.26) ====================
        {
            id: 'E48',
            numero: 48,
            refLibro: 'T1.26 (Cap. 5, §1)',
            capitulo: 'cap5',
            titulo: 'Bisectrices de ángulos opuestos por el vértice',
            metodoCorrecto: 'DIR',
            opcionesMetodo: ['DIR', 'CON', 'EXU', 'CR'],
            enunciado: 'Las rectas $\\overleftrightarrow{AB}$ y $\\overleftrightarrow{CD}$ se cortan en $O$. Construya la bisectriz (recta completa) de $\\angle AOC$ y demuestre que también biseca a $\\angle BOD$: ambas bisectrices son el mismo par de rayos opuestos.',
            hipotesis: '$\\overleftrightarrow{AB}$, $\\overleftrightarrow{CD}$ secantes en $O$; $\\overrightarrow{OE}$ bisectriz de $\\angle AOC$.',
            tesis: 'La bisectriz de $\\angle AOC$ y la de $\\angle BOD$ son rayos opuestos.',
            consignaGeoGebra: 'Traza la recta bisectriz completa del ángulo $\\angle AOC$ (la misma recta biseca al ángulo opuesto $\\angle BOD$).',
            pistaHerramientas: 'Sugerencia GeoGebra: usa «Bisectriz» con $A$, $O$, $C$ y luego «Recta» por $O$ y un punto de la bisectriz para extenderla.',
            coordSystem: [-5, 5, -3.5, 3.5],
            initialCommands: [
                'O = (0, 0)',
                'A = (-2.2, -0.8)',
                'B = (2.2, 0.8)',
                'C = (-1.1, 1.8)',
                'D = (1.1, -1.8)',
                'lAB = Line(A, B)',
                'lCD = Line(C, D)'
            ],
            fixedObjects: ['O', 'A', 'B', 'C', 'D'],
            initialStyles: {
                lAB: { color: [37, 99, 235], thickness: 3 },
                lCD: { color: [37, 99, 235], thickness: 3 }
            },
            guideCommands: [
                'bis_g = AngleBisector(A, O, C)',
                'Pbis_g = Point(bis_g)',
                'lBis_g = Line(O, Pbis_g)'
            ],
            checks: [
                {
                    id: 'bisector_line',
                    label: 'Recta bisectriz completa de ∠AOC (biseca también ∠BOD)',
                    type: 'linearThroughTwo',
                    p1: { kind: 'point', name: 'O' },
                    p2: { kind: 'bisectorPoint', b: 'A', vertex: 'O', c: 'C', dist: 2.0 },
                    bidirectional: true,
                    tolerance: 0.14
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: '$m\\angle AOC = m\\angle BOD = x$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T1.15 (opuestos por el vértice)',
                    opciones: [
                        'T1.15 (opuestos por el vértice)',
                        'PL (par lineal)',
                        'R (Postulado de la regla)',
                        'I1 (Incidencia 1)'
                    ]
                },
                {
                    num: 2,
                    afirmacion: '$m\\angle EOC = \\frac{x}{2}$, $m\\angle BOF = \\frac{x}{2}$ y $m\\angle COB = 180 - x$.',
                    justificacionFija: 'Def. bisectriz y PL'
                },
                {
                    num: 3,
                    afirmacion: '$m\\angle EOB = m\\angle EOC + m\\angle COB = \\frac{x}{2} + 180 - x$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'AA ($C$ interior de $\\angle EOB$)',
                    opciones: [
                        'AA ($C$ interior de $\\angle EOB$)',
                        'SP (separación del plano)',
                        'LAL',
                        'T1.12 (Pasch)'
                    ]
                },
                {
                    num: 4,
                    afirmacion: '$m\\angle EOB + m\\angle BOF = 180$ y son adyacentes; luego $\\overrightarrow{OE}$ y $\\overrightarrow{OF}$ son opuestos.',
                    justificacionFija: 'Pasos 2 y 3; T1.25'
                }
            ]
        },

        // ==================== RETO 49 (Cap. 5 — T1.28) ====================
        {
            id: 'E49',
            numero: 49,
            refLibro: 'T1.28 (Cap. 5, §1)',
            capitulo: 'cap5',
            titulo: 'Agudo y obtuso (suplementos)',
            metodoCorrecto: 'BIC',
            opcionesMetodo: ['BIC', 'DIR', 'CON', 'IND'],
            enunciado: 'Dado el ángulo agudo $\\angle AOB$, construya su suplemento prolongando un lado y demuestre el bicondicional: $\\alpha$ es agudo si y solo si su suplemento $\\beta$ es obtuso.',
            hipotesis: '$m\\alpha + m\\beta = 180$ ($\\alpha$ y $\\beta$ suplementarios).',
            tesis: '$m\\alpha < 90 \\Leftrightarrow m\\beta > 90$.',
            consignaGeoGebra: 'Marca el punto $A\'$ sobre el rayo opuesto a $\\overrightarrow{OA}$ con $OA\' = OA$: el ángulo $\\angle A\'OB$ es el suplemento de $\\angle AOB$.',
            pistaHerramientas: 'Sugerencia GeoGebra: traza la «Recta» por $A$ y $O$; con «Circunferencia (centro-radio)» de centro $O$ y radio $OA$ marca el corte del lado opuesto a $A$.',
            coordSystem: [-5, 5, -3, 3.5],
            initialCommands: [
                'O = (0, 0)',
                'A = (2.5, 0)',
                'B = (1.8, 1.4)',
                'rOA = Ray(O, A)',
                'rOB = Ray(O, B)'
            ],
            fixedObjects: ['O', 'A', 'B'],
            initialStyles: {
                rOA: { color: [37, 99, 235], thickness: 3 },
                rOB: { color: [37, 99, 235], thickness: 3 }
            },
            guideCommands: [
                'lAO_g = Line(A, O)',
                'Ap_g = O + UnitVector(O - A) * Distance(O, A)'
            ],
            checks: [
                {
                    id: 'punto_Ap',
                    label: "Punto A' en el rayo opuesto a OA con OA' = OA",
                    type: 'pointNear',
                    target: { kind: 'pointOnRayBeyond', from: 'A', through: 'O', distFrom: 'O', distTo: 'A' },
                    tolerance: 0.2
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: '$m\\beta = 180 - m\\alpha$.',
                    justificacionFija: 'Hipótesis (suplementarios)'
                },
                {
                    num: 2,
                    afirmacion: '($\\Rightarrow$) Si $m\\alpha < 90$, entonces $180 - m\\alpha > 90$, es decir, $m\\beta > 90$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'Orden de $\\mathbb{R}$ (despeje)',
                    opciones: [
                        'Orden de $\\mathbb{R}$ (despeje)',
                        'LAL',
                        'I1 (Incidencia 1)',
                        'T1.6 (punto medio)'
                    ]
                },
                {
                    num: 3,
                    afirmacion: '($\\Leftarrow$) Si $180 - m\\alpha > 90$, entonces $m\\alpha < 90$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'Orden de $\\mathbb{R}$ (despeje)',
                    opciones: [
                        'Orden de $\\mathbb{R}$ (despeje)',
                        'PL (par lineal)',
                        'SP (separación del plano)',
                        'T (Postulado del transportador)'
                    ]
                },
                {
                    num: 4,
                    afirmacion: '$\\alpha$ agudo $\\Leftrightarrow \\beta$ obtuso.',
                    justificacionFija: 'Pasos 1–3, Def. agudo y obtuso'
                }
            ]
        },

        // ==================== RETO 50 (Cap. 5 — T1.1) ====================
        {
            id: 'E50',
            numero: 50,
            refLibro: 'T1.1 (Cap. 5, §1)',
            capitulo: 'cap5',
            titulo: 'Dos rectas se cortan a lo sumo en un punto',
            metodoCorrecto: 'RA',
            opcionesMetodo: ['RA', 'DIR', 'EXU', 'CAS'],
            enunciado: 'Traza en GeoGebra la recta por $A$ y $B$ y demuestre por reducción al absurdo que dos rectas distintas tienen a lo sumo un punto en común.',
            hipotesis: '$\\ell$ y $m$ son rectas, $\\ell \\neq m$.',
            tesis: '$\\ell \\cap m$ tiene a lo sumo un punto.',
            consignaGeoGebra: 'Traza la única recta que pasa por los puntos $A$ y $B$.',
            pistaHerramientas: 'Sugerencia GeoGebra: herramienta «Recta» sobre $A$ y $B$ (axioma I1: por dos puntos pasa una y solo una recta).',
            coordSystem: [-5, 5, -3, 3.5],
            initialCommands: [
                'A = (-2, -1)',
                'B = (2.5, 1)'
            ],
            fixedObjects: ['A', 'B'],
            initialStyles: {},
            guideCommands: [
                'lAB_g = Line(A, B)'
            ],
            checks: [
                {
                    id: 'line_AB',
                    label: 'Recta única que pasa por A y B',
                    type: 'linearThroughTwo',
                    p1: { kind: 'point', name: 'A' },
                    p2: { kind: 'point', name: 'B' },
                    bidirectional: true,
                    tolerance: 0.15
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: 'Supongamos que $\\ell$ y $m$ tienen dos puntos comunes distintos $P$ y $Q$.',
                    justificacionFija: 'Negación de la tesis (RA)'
                },
                {
                    num: 2,
                    afirmacion: 'Por $P$ y $Q$ pasa una y solo una recta.',
                    justificacionFija: null,
                    respuestaCorrecta: 'I1 (Incidencia 1)',
                    opciones: [
                        'I1 (Incidencia 1)',
                        'I2 (Incidencia 2)',
                        'R (Postulado de la regla)',
                        'SP (separación del plano)'
                    ]
                },
                {
                    num: 3,
                    afirmacion: '$\\ell$ y $m$ pasan ambas por $P$ y por $Q$.',
                    justificacionFija: 'Paso 1'
                },
                {
                    num: 4,
                    afirmacion: '$\\ell = m$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'Pasos 2 y 3 (unicidad de I1)',
                    opciones: [
                        'Pasos 2 y 3 (unicidad de I1)',
                        'LAL',
                        'PL (par lineal)',
                        'T1.15 (opuestos por el vértice)'
                    ]
                },
                {
                    num: 5,
                    afirmacion: 'Esto contradice $\\ell \\neq m$; luego $\\ell$ y $m$ tienen a lo sumo un punto común.',
                    justificacionFija: 'Hipótesis y RA'
                }
            ]
        },

        // ==================== RETO 51 (Cap. 5 — T1.14) ====================
        {
            id: 'E51',
            numero: 51,
            refLibro: 'T1.14 (Cap. 5, §1)',
            capitulo: 'cap5',
            titulo: 'Suplementos de ángulos congruentes',
            metodoCorrecto: 'DIR',
            opcionesMetodo: ['DIR', 'BIC', 'CEJ', 'EXU'],
            enunciado: 'Si $\\angle\\alpha \\cong \\angle\\beta$ y se prolonga un lado de cada uno, los suplementos también son congruentes. Construya el suplemento de $\\angle AOB$ y complete la demostración.',
            hipotesis: '$m\\alpha = m\\beta$; $\\gamma$ suplemento de $\\alpha$; $\\delta$ suplemento de $\\beta$.',
            tesis: '$m\\gamma = m\\delta$ (es decir, $\\angle\\gamma \\cong \\angle\\delta$).',
            consignaGeoGebra: 'Marca $A\'$ en el rayo opuesto a $\\overrightarrow{OA}$ con $OA\' = OA$; $\\angle A\'OB$ es el suplemento $\\gamma$ de $\\angle AOB = \\alpha$.',
            pistaHerramientas: 'Sugerencia GeoGebra: «Recta» por $A$ y $O$; «Circunferencia (centro-radio)» con centro $O$ y radio $OA$; marca el corte del lado opuesto a $A$.',
            coordSystem: [-5, 5, -3, 3.5],
            initialCommands: [
                'O = (0, 0)',
                'A = (2.6, 0)',
                'B = (0.9, 2.1)',
                'rOA = Ray(O, A)',
                'rOB = Ray(O, B)'
            ],
            fixedObjects: ['O', 'A', 'B'],
            initialStyles: {
                rOA: { color: [37, 99, 235], thickness: 3 },
                rOB: { color: [37, 99, 235], thickness: 3 }
            },
            guideCommands: [
                'lAO_g = Line(A, O)',
                'Ap_g = O + UnitVector(O - A) * Distance(O, A)'
            ],
            checks: [
                {
                    id: 'punto_Ap',
                    label: "Punto A' en el rayo opuesto a OA (lado del suplemento)",
                    type: 'pointNear',
                    target: { kind: 'pointOnRayBeyond', from: 'A', through: 'O', distFrom: 'O', distTo: 'A' },
                    tolerance: 0.2
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: '$m\\gamma = 180 - m\\alpha$ y $m\\delta = 180 - m\\beta$.',
                    justificacionFija: 'Hipótesis, Def. suplementarios'
                },
                {
                    num: 2,
                    afirmacion: '$180 - m\\alpha = 180 - m\\beta$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'Hipótesis $m\\alpha = m\\beta$ (SUS)',
                    opciones: [
                        'Hipótesis $m\\alpha = m\\beta$ (SUS)',
                        'PL (par lineal)',
                        'T1.6 (punto medio)',
                        'I2 (Incidencia 2)'
                    ]
                },
                {
                    num: 3,
                    afirmacion: '$m\\gamma = m\\delta$, es decir, $\\angle\\gamma \\cong \\angle\\delta$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'Pasos 1 y 2; Def. congruencia',
                    opciones: [
                        'Pasos 1 y 2; Def. congruencia',
                        'LAL',
                        'SP (separación del plano)',
                        'T (Postulado del transportador)'
                    ]
                }
            ]
        },

        // ==================== RETO 52 (Cap. 5 — T1.4) ====================
        {
            id: 'E52',
            numero: 52,
            refLibro: 'T1.4 (Cap. 5, §1)',
            capitulo: 'cap5',
            titulo: 'La parte es menor que el todo',
            metodoCorrecto: 'DIR',
            opcionesMetodo: ['DIR', 'RA', 'CR', 'CEJ'],
            enunciado: 'Si $A\\text{-}B\\text{-}C$, entonces $AB < AC$ y $BC < AC$. Marque un punto interior del segmento y verifique dinámicamente la desigualdad con la herramienta «Distancia».',
            hipotesis: '$A\\text{-}B\\text{-}C$ ($B$ entre $A$ y $C$).',
            tesis: '$AB < AC$ y $BC < AC$.',
            consignaGeoGebra: 'Marca el punto $X$ de coordenada un tercio del segmento $\\overline{AC}$ y usa «Distancia» para comprobar que $AX + XC = AC$ y que cada parte es menor que $AC$.',
            pistaHerramientas: 'Sugerencia GeoGebra: herramienta «Punto» sobre el segmento (arrástralo hasta un tercio), o escribe en la barra de entrada: X = A + (C - A)/3.',
            coordSystem: [-5, 5, -3, 3],
            initialCommands: [
                'A = (-3, 0)',
                'C = (3, 0)',
                'B = (-0.6, 0)',
                'sAC = Segment(A, C)'
            ],
            fixedObjects: ['A', 'B', 'C'],
            initialStyles: {
                sAC: { color: [37, 99, 235], thickness: 4 }
            },
            guideCommands: [
                'X_g = A + (C - A) / 3'
            ],
            checks: [
                {
                    id: 'punto_X',
                    label: 'Punto X interior de AC (a un tercio desde A)',
                    type: 'pointNear',
                    target: { kind: 'lerp', a: 'A', b: 'C', t: 0.3333 },
                    tolerance: 0.25
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: '$AB + BC = AC$.',
                    justificacionFija: 'Hipótesis, Def. E (estar entre)'
                },
                {
                    num: 2,
                    afirmacion: '$BC > 0$ y $AB > 0$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'R: puntos distintos tienen distancia positiva',
                    opciones: [
                        'R: puntos distintos tienen distancia positiva',
                        'T (Postulado del transportador)',
                        'I1 (Incidencia 1)',
                        'PL (par lineal)'
                    ]
                },
                {
                    num: 3,
                    afirmacion: '$AB < AB + BC = AC$ y $BC < AB + BC = AC$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'Pasos 1 y 2 (orden de $\\mathbb{R}$)',
                    opciones: [
                        'Pasos 1 y 2 (orden de $\\mathbb{R}$)',
                        'LAL',
                        'SP (separación del plano)',
                        'T1.15 (opuestos por el vértice)'
                    ]
                },
                {
                    num: 4,
                    afirmacion: '$AB < AC$ y $BC < AC$.',
                    justificacionFija: 'Paso 3 y C (conjunción)'
                }
            ]
        },

        // ==================== RETO 53 (Cap. 6 — T2.2) ====================
        {
            id: 'E53',
            numero: 53,
            refLibro: 'T2.2 (Cap. 6, §2)',
            capitulo: 'cap6',
            titulo: 'Teorema del triángulo isósceles',
            metodoCorrecto: 'DIR',
            opcionesMetodo: ['DIR', 'CON', 'EXU', 'RA'],
            enunciado: 'En $\\triangle ABC$ con $AB = AC$, construya la bisectriz del ángulo del vértice y el punto medio de la base; demuestre que los ángulos de la base son congruentes (vía de Papo o vía constructiva).',
            hipotesis: '$\\triangle ABC$ con $AB = AC$.',
            tesis: '$\\angle ABC \\cong \\angle ACB$.',
            consignaGeoGebra: 'Traza la bisectriz del ángulo $\\angle BAC$ y marca el punto medio $M$ de la base $\\overline{BC}$; comprueba que la bisectriz pasa por $M$.',
            pistaHerramientas: 'Sugerencia GeoGebra: «Bisectriz» con $B$, $A$, $C$; «Medio o Centro» sobre $\\overline{BC}$.',
            coordSystem: [-5, 5, -2.5, 4.5],
            initialCommands: [
                'A = (0, 3.2)',
                'B = (-2, 0)',
                'C = (2, 0)',
                'triABC = Polygon(A, B, C)'
            ],
            fixedObjects: ['A', 'B', 'C'],
            initialStyles: {
                triABC: { color: [37, 99, 235], thickness: 3 }
            },
            guideCommands: [
                'bis_g = AngleBisector(B, A, C)',
                'M_g = Midpoint(B, C)'
            ],
            checks: [
                {
                    id: 'bisector_A',
                    label: 'Bisectriz del ángulo del vértice ∠BAC',
                    type: 'linearThroughTwo',
                    p1: { kind: 'point', name: 'A' },
                    p2: { kind: 'bisectorPoint', b: 'B', vertex: 'A', c: 'C', dist: 2.0 },
                    tolerance: 0.14
                },
                {
                    id: 'mid_BC',
                    label: 'Punto medio M de la base BC',
                    type: 'pointNear',
                    target: { kind: 'midpoint', a: 'B', b: 'C' },
                    tolerance: 0.16
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: 'Consideremos la correspondencia $ABC \\leftrightarrow ACB$ (el triángulo comparado consigo mismo).',
                    justificacionFija: 'Estrategia (vía de Papo)'
                },
                {
                    num: 2,
                    afirmacion: '$AB = AC$, $AC = AB$ y $\\angle BAC \\cong \\angle CAB$ (el mismo ángulo).',
                    justificacionFija: null,
                    respuestaCorrecta: 'Hipótesis, simetría y reflexividad de $=$',
                    opciones: [
                        'Hipótesis, simetría y reflexividad de $=$',
                        'T (Postulado del transportador)',
                        'PL (par lineal)',
                        'I2 (Incidencia 2)'
                    ]
                },
                {
                    num: 3,
                    afirmacion: '$\\triangle ABC \\cong \\triangle ACB$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'LAL (paso 2)',
                    opciones: [
                        'LAL (paso 2)',
                        'SP (separación del plano)',
                        'T1.15 (opuestos por el vértice)',
                        'R (Postulado de la regla)'
                    ]
                },
                {
                    num: 4,
                    afirmacion: '$\\angle ABC \\cong \\angle ACB$ (ángulos correspondientes).',
                    justificacionFija: 'Def. congruencia de triángulos'
                }
            ]
        },

        // ==================== RETO 54 (Cap. 6 — T2.8) ====================
        {
            id: 'E54',
            numero: 54,
            refLibro: 'T2.8 (Cap. 6, §2)',
            capitulo: 'cap6',
            titulo: 'Copiar un triángulo sobre un segmento',
            metodoCorrecto: 'EXU',
            opcionesMetodo: ['EXU', 'DIR', 'CAS', 'CEJ'],
            enunciado: 'Dado $\\triangle ABC$ y el segmento $\\overline{DE}$ con $DE = AB$, construya con regla y compás el único punto $F$ del semiplano superior tal que $\\triangle ABC \\cong \\triangle DEF$.',
            hipotesis: '$DE = AB$; $H$ semiplano de borde $\\overleftrightarrow{DE}$.',
            tesis: '$\\exists!\\, F \\in H$ con $\\triangle ABC \\cong \\triangle DEF$.',
            consignaGeoGebra: 'Construye $F$ en el semiplano superior de $\\overline{DE}$ con $DF = AC$ y $EF = BC$ (dos circunferencias: centro $D$ radio $AC$, centro $E$ radio $BC$).',
            pistaHerramientas: 'Sugerencia GeoGebra: «Compás» con la longitud $AC$ y centro $D$; «Compás» con $BC$ y centro $E$; la intersección superior es $F$.',
            coordSystem: [-6, 6, -3.5, 4],
            initialCommands: [
                'A = (-4, 0)',
                'B = (-2, 0)',
                'C = (-3, 1.8)',
                'triABC = Polygon(A, B, C)',
                'D = (0.5, -1)',
                'E = (2.7, -1)',
                'sDE = Segment(D, E)',
                'R1 = D + (C - A)',
                'R2 = E + (C - B)'
            ],
            fixedObjects: ['A', 'B', 'C', 'D', 'E', 'R1', 'R2'],
            initialStyles: {
                triABC: { color: [37, 99, 235], thickness: 3 },
                sDE: { color: [37, 99, 235], thickness: 4 },
                R1: { visible: false },
                R2: { visible: false }
            },
            guideCommands: [
                'd_g = Distance(D, E)',
                'a_g = (Distance(D, R1)^2 - Distance(E, R2)^2 + d_g^2) / (2 * d_g)',
                'h_g = sqrt(Distance(D, R1)^2 - a_g^2)',
                'F_g = D + UnitVector(E - D) * a_g + UnitVector(Rotate(E - D, 90°)) * h_g'
            ],
            checks: [
                {
                    id: 'punto_F',
                    label: 'Punto F con DF = AC y EF = BC (semiplano superior)',
                    type: 'pointNear',
                    target: { kind: 'circleCircle', c1: 'D', r1: 'R1', c2: 'E', r2: 'R2', which: 1 },
                    tolerance: 0.2
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: 'Sea $\\overrightarrow{DX} \\subset H$ con $\\angle EDX \\cong \\angle BAC$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T (Postulado del transportador)',
                    opciones: [
                        'T (Postulado del transportador)',
                        'R (Postulado de la regla)',
                        'I1 (Incidencia 1)',
                        'PL (par lineal)'
                    ]
                },
                {
                    num: 2,
                    afirmacion: 'Sea $F \\in \\overrightarrow{DX}$ con $DF = AC$; entonces $\\triangle ABC \\cong \\triangle DEF$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T1.5 y LAL — existencia',
                    opciones: [
                        'T1.5 y LAL — existencia',
                        'T2.9 (LLL) y RA',
                        'SP (separación del plano)',
                        'T1.15 (opuestos por el vértice)'
                    ]
                },
                {
                    num: 3,
                    afirmacion: 'Si $F\' \\in H$ también cumple, $\\angle EDF\' \\cong \\angle EDF$, luego $\\overrightarrow{DF\'} = \\overrightarrow{DF}$.',
                    justificacionFija: 'Unicidad de T'
                },
                {
                    num: 4,
                    afirmacion: '$DF\' = AC = DF$ sobre el mismo rayo: $F\' = F$.',
                    justificacionFija: 'T1.5 — unicidad'
                }
            ]
        },

        // ==================== RETO 55 (Cap. 6 — T2.9) ====================
        {
            id: 'E55',
            numero: 55,
            refLibro: 'T2.9 (Cap. 6, §2)',
            capitulo: 'cap6',
            titulo: 'Criterio LLL (construcción del tercer vértice)',
            metodoCorrecto: 'CAS',
            opcionesMetodo: ['CAS', 'DIR', 'EXU', 'RA'],
            enunciado: 'Con las tres longitudes dadas ($AB$ fija, $BC = UV$, $CA = WX$), construya el vértice $C$ del triángulo con regla y compás y complete la prueba del criterio LLL por casos.',
            hipotesis: '$AB = DE$, $BC = EF$ y $CA = FD$.',
            tesis: '$\\triangle ABC \\cong \\triangle DEF$.',
            consignaGeoGebra: 'Construye el punto $C$ sobre $\\overline{AB}$ (semiplano superior) con $AC = WX$ y $BC = UV$: circunferencia de centro $A$ y radio $WX$, y circunferencia de centro $B$ y radio $UV$.',
            pistaHerramientas: 'Sugerencia GeoGebra: «Compás» con $WX$ desde $A$ y con $UV$ desde $B$; la intersección superior es $C$.',
            coordSystem: [-6, 6, -3, 4.5],
            initialCommands: [
                'A = (0, 0)',
                'B = (3, 0)',
                'sAB = Segment(A, B)',
                'U = (-4.5, 1.5)',
                'V = (-1.9, 1.5)',
                'sUV = Segment(U, V)',
                'W = (-4.5, -1)',
                'X = (-2.3, -1)',
                'sWX = Segment(W, X)',
                'Ra = B + (V - U)',
                'Rb = A + (X - W)'
            ],
            fixedObjects: ['A', 'B', 'U', 'V', 'W', 'X', 'Ra', 'Rb'],
            initialStyles: {
                sAB: { color: [37, 99, 235], thickness: 4 },
                sUV: { color: [217, 119, 6], thickness: 3 },
                sWX: { color: [217, 119, 6], thickness: 3 },
                Ra: { visible: false },
                Rb: { visible: false }
            },
            guideCommands: [
                'd_g = Distance(A, B)',
                'a_g = (Distance(A, Rb)^2 - Distance(B, Ra)^2 + d_g^2) / (2 * d_g)',
                'h_g = sqrt(Distance(A, Rb)^2 - a_g^2)',
                'C_g = A + UnitVector(B - A) * a_g + UnitVector(Rotate(B - A, 90°)) * h_g'
            ],
            checks: [
                {
                    id: 'punto_C',
                    label: 'Vértice C con AC = WX y BC = UV (semiplano superior)',
                    type: 'pointNear',
                    target: { kind: 'circleCircle', c1: 'A', r1: 'Rb', c2: 'B', r2: 'Ra', which: 1 },
                    tolerance: 0.2
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: 'Sea $G$ del lado de $\\overleftrightarrow{AC}$ opuesto a $B$ con $\\triangle AGC \\cong \\triangle DEF$.',
                    justificacionFija: 'T2.8 (copiar el triángulo)'
                },
                {
                    num: 2,
                    afirmacion: '$AG = DE = AB$ y $CG = EF = CB$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'Paso 1 e hipótesis',
                    opciones: [
                        'Paso 1 e hipótesis',
                        'T (Postulado del transportador)',
                        'PL (par lineal)',
                        'I2 (Incidencia 2)'
                    ]
                },
                {
                    num: 3,
                    afirmacion: '$\\seg{BG}$ corta a $\\overleftrightarrow{AC}$ en un punto $R$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'SP ($B$ y $G$ en lados opuestos)',
                    opciones: [
                        'SP ($B$ y $G$ en lados opuestos)',
                        'LAL',
                        'R (Postulado de la regla)',
                        'T1.6 (punto medio)'
                    ]
                },
                {
                    num: 4,
                    afirmacion: '$\\angle ABG \\cong \\angle AGB$ y $\\angle CBG \\cong \\angle CGB$ (triángulos isósceles).',
                    justificacionFija: 'T2.2 en $\\triangle ABG$ y $\\triangle CBG$'
                },
                {
                    num: 5,
                    afirmacion: 'Según $R$ esté entre $A$ y $C$, sea $A$ (o $C$), o caiga fuera de $\\seg{AC}$: $\\angle ABC \\cong \\angle AGC$ en los tres casos.',
                    justificacionFija: null,
                    respuestaCorrecta: 'AA (suma o resta de ángulos) en cada caso',
                    opciones: [
                        'AA (suma o resta de ángulos) en cada caso',
                        'T1.15 (opuestos por el vértice)',
                        'SP (separación del plano)',
                        'T1.12 (Pasch)'
                    ]
                },
                {
                    num: 6,
                    afirmacion: '$\\triangle ABC \\cong \\triangle AGC$ y por tanto $\\triangle ABC \\cong \\triangle DEF$.',
                    justificacionFija: 'LAL; pasos 1 y 6 con T2.1'
                }
            ]
        },

        // ==================== RETO 56 (Cap. 6 — T2.11) ====================
        {
            id: 'E56',
            numero: 56,
            refLibro: 'T2.11 (Cap. 6, §2)',
            capitulo: 'cap6',
            titulo: 'Dos puntos equidistantes determinan la mediatriz',
            metodoCorrecto: 'DIR',
            opcionesMetodo: ['DIR', 'BIC', 'CON', 'EXU'],
            enunciado: 'Los puntos $P$ y $Q$ equidistan de $A$ y $B$. Traza $\\overleftrightarrow{PQ}$ en GeoGebra y demuestre que es la mediatriz de $\\overline{AB}$.',
            hipotesis: '$PA = PB$, $QA = QB$, $P \\neq Q$.',
            tesis: '$\\overleftrightarrow{PQ}$ es la mediatriz de $\\overline{AB}$.',
            consignaGeoGebra: 'Traza la recta por $P$ y $Q$ y marca el punto medio $M$ de $\\overline{AB}$: comprueba que $\\overleftrightarrow{PQ}$ pasa por $M$ y es perpendicular a $\\overline{AB}$.',
            pistaHerramientas: 'Sugerencia GeoGebra: «Recta» sobre $P$ y $Q$; «Medio o Centro» sobre $\\overline{AB}$; verifica el ángulo recto con «Ángulo».',
            coordSystem: [-5, 5, -3.5, 4],
            initialCommands: [
                'A = (-1.5, 0)',
                'B = (1.5, 0)',
                'sAB = Segment(A, B)',
                'P = (0, 2.2)',
                'Q = (0, -1.6)'
            ],
            fixedObjects: ['A', 'B', 'P', 'Q'],
            initialStyles: {
                sAB: { color: [37, 99, 235], thickness: 4 }
            },
            guideCommands: [
                'lPQ_g = Line(P, Q)',
                'M_g = Midpoint(A, B)'
            ],
            checks: [
                {
                    id: 'line_PQ',
                    label: 'Recta PQ (la mediatriz de AB)',
                    type: 'linearThroughTwo',
                    p1: { kind: 'point', name: 'P' },
                    p2: { kind: 'point', name: 'Q' },
                    bidirectional: true,
                    tolerance: 0.15
                },
                {
                    id: 'mid_AB',
                    label: 'Punto medio M de AB sobre la recta PQ',
                    type: 'pointNear',
                    target: { kind: 'midpoint', a: 'A', b: 'B' },
                    tolerance: 0.16
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: '$P \\in m$ y $Q \\in m$ (la mediatriz de $\\seg{AB}$).',
                    justificacionFija: null,
                    respuestaCorrecta: 'T2.10 (la mediatriz como lugar geométrico)',
                    opciones: [
                        'T2.10 (la mediatriz como lugar geométrico)',
                        'T (Postulado del transportador)',
                        'PL (par lineal)',
                        'I2 (Incidencia 2)'
                    ]
                },
                {
                    num: 2,
                    afirmacion: '$\\overleftrightarrow{PQ} = m$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'I1 (por dos puntos pasa una única recta)',
                    opciones: [
                        'I1 (por dos puntos pasa una única recta)',
                        'LAL',
                        'SP (separación del plano)',
                        'T1.15 (opuestos por el vértice)'
                    ]
                }
            ]
        },

        // ==================== RETO 57 (Cap. 6 — T2.14) ====================
        {
            id: 'E57',
            numero: 57,
            refLibro: 'T2.14 (Cap. 6, §2)',
            capitulo: 'cap6',
            titulo: 'La bisectriz del vértice de un isósceles',
            metodoCorrecto: 'DIR',
            opcionesMetodo: ['DIR', 'EXU', 'CAS', 'CON'],
            enunciado: 'Con $AB = AC$, construya la bisectriz de $\\angle BAC$ y su pie $D$ sobre $\\overline{BC}$; demuestre que $D$ es el punto medio y que $\\seg{AD} \\perp \\seg{BC}$.',
            hipotesis: '$AB = AC$; $D \\in \\seg{BC}$; $\\angle BAD \\cong \\angle CAD$.',
            tesis: '$BD = DC$ y $\\seg{AD} \\perp \\seg{BC}$.',
            consignaGeoGebra: 'Traza la bisectriz del ángulo $\\angle BAC$ y marca su intersección $D$ con la base $\\overline{BC}$.',
            pistaHerramientas: 'Sugerencia GeoGebra: «Bisectriz» con $B$, $A$, $C$; «Intersección» entre la bisectriz y $\\overline{BC}$.',
            coordSystem: [-5, 5, -2.5, 4.5],
            initialCommands: [
                'A = (0, 3)',
                'B = (-2, 0)',
                'C = (2, 0)',
                'triABC = Polygon(A, B, C)'
            ],
            fixedObjects: ['A', 'B', 'C'],
            initialStyles: {
                triABC: { color: [37, 99, 235], thickness: 3 }
            },
            guideCommands: [
                'bis_g = AngleBisector(B, A, C)',
                'sBC_g = Segment(B, C)',
                'D_g = Intersect(bis_g, sBC_g)'
            ],
            checks: [
                {
                    id: 'bisector_A',
                    label: 'Bisectriz del ángulo ∠BAC',
                    type: 'linearThroughTwo',
                    p1: { kind: 'point', name: 'A' },
                    p2: { kind: 'bisectorPoint', b: 'B', vertex: 'A', c: 'C', dist: 2.0 },
                    tolerance: 0.14
                },
                {
                    id: 'pie_D',
                    label: 'Pie D = bisectriz ∩ BC (punto medio de la base)',
                    type: 'pointNear',
                    target: { kind: 'midpoint', a: 'B', b: 'C' },
                    tolerance: 0.16
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: '$\\triangle BAD \\cong \\triangle CAD$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'LAL: $AB = AC$, $\\angle BAD \\cong \\angle CAD$, $AD$ común',
                    opciones: [
                        'LAL: $AB = AC$, $\\angle BAD \\cong \\angle CAD$, $AD$ común',
                        'T2.9 (LLL)',
                        'SP (separación del plano)',
                        'T1.15 (opuestos por el vértice)'
                    ]
                },
                {
                    num: 2,
                    afirmacion: '$BD = CD$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'Paso 1 (lados correspondientes)',
                    opciones: [
                        'Paso 1 (lados correspondientes)',
                        'T2.10 (mediatriz)',
                        'PL (par lineal)',
                        'R (Postulado de la regla)'
                    ]
                },
                {
                    num: 3,
                    afirmacion: '$\\angle ADB \\cong \\angle ADC$ forman par lineal: son rectos, luego $\\seg{AD} \\perp \\seg{BC}$.',
                    justificacionFija: 'Paso 1 y T1.18'
                }
            ]
        },

        // ==================== RETO 58 (Cap. 6 — T2.17) ====================
        {
            id: 'E58',
            numero: 58,
            refLibro: 'T2.17 (Cap. 6, §2)',
            capitulo: 'cap6',
            titulo: 'Bisectriz que es altura',
            metodoCorrecto: 'DIR',
            opcionesMetodo: ['DIR', 'CON', 'CR', 'BIC'],
            enunciado: 'En $\\triangle ABC$ la bisectriz $\\seg{AD}$ es perpendicular a $\\seg{BC}$. Marque el pie $D$ de la altura y demuestre que el triángulo es isósceles con $AB = AC$.',
            hipotesis: '$\\angle BAD \\cong \\angle CAD$; $\\seg{AD} \\perp \\seg{BC}$ con $D \\in \\seg{BC}$.',
            tesis: '$AB = AC$.',
            consignaGeoGebra: 'Marca el pie $D$ de la perpendicular desde $A$ hasta $\\overline{BC}$ y traza el segmento $\\seg{AD}$.',
            pistaHerramientas: 'Sugerencia GeoGebra: «Perpendicular» desde $A$ a la recta $BC$; «Intersección» con $\\overline{BC}$ da el pie $D$.',
            coordSystem: [-5, 5, -2.5, 4.5],
            initialCommands: [
                'A = (0, 3)',
                'B = (-2.2, 0)',
                'C = (2.2, 0)',
                'triABC = Polygon(A, B, C)'
            ],
            fixedObjects: ['A', 'B', 'C'],
            initialStyles: {
                triABC: { color: [37, 99, 235], thickness: 3 }
            },
            guideCommands: [
                'lBC_g = Line(B, C)',
                'pAD_g = Perpendicular(A, lBC_g)',
                'D_g = Intersect(pAD_g, lBC_g)'
            ],
            checks: [
                {
                    id: 'pie_D',
                    label: 'Pie D de la altura desde A sobre BC',
                    type: 'pointNear',
                    target: { kind: 'foot', p: 'A', a: 'B', b: 'C' },
                    tolerance: 0.18
                },
                {
                    id: 'altura_AD',
                    label: 'Recta altura AD perpendicular a BC',
                    type: 'linearThroughTwo',
                    p1: { kind: 'point', name: 'A' },
                    p2: { kind: 'perpOffset', through: 'A', dirFrom: 'B', dirTo: 'C', dist: 2.0 },
                    tolerance: 0.14
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: '$\\angle ADB \\cong \\angle ADC$ (ambos rectos).',
                    justificacionFija: null,
                    respuestaCorrecta: 'T1.19 y T1.17 (un recto da cuatro; todos los rectos congruentes)',
                    opciones: [
                        'T1.19 y T1.17 (un recto da cuatro; todos los rectos congruentes)',
                        'T2.2 (isósceles)',
                        'PL (par lineal)',
                        'I2 (Incidencia 2)'
                    ]
                },
                {
                    num: 2,
                    afirmacion: '$\\triangle ABD \\cong \\triangle ACD$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T2.4 (ALA): $\\angle BAD \\cong \\angle CAD$, $AD$ común, $\\angle ADB \\cong \\angle ADC$',
                    opciones: [
                        'T2.4 (ALA): $\\angle BAD \\cong \\angle CAD$, $AD$ común, $\\angle ADB \\cong \\angle ADC$',
                        'LAL',
                        'T2.9 (LLL)',
                        'SP (separación del plano)'
                    ]
                },
                {
                    num: 3,
                    afirmacion: '$AB = AC$.',
                    justificacionFija: 'Paso 2 (lados correspondientes)'
                }
            ]
        },

        // ==================== RETO 59 (Cap. 6 — T2.23) ====================
        {
            id: 'E59',
            numero: 59,
            refLibro: 'T2.23 (Cap. 6, §2)',
            capitulo: 'cap6',
            titulo: 'Medianas iguales en el isósceles',
            metodoCorrecto: 'DIR',
            opcionesMetodo: ['DIR', 'CON', 'EXU', 'CAS'],
            enunciado: 'En $\\triangle ABC$ con $AB = AC$, construya las medianas desde $B$ y desde $C$ y demuestre que son congruentes.',
            hipotesis: '$AB = AC$; $N$, $M$ puntos medios de $\\seg{AB}$ y $\\seg{AC}$.',
            tesis: '$CN = BM$.',
            consignaGeoGebra: 'Marca el punto medio $N$ de $\\overline{AB}$ y el punto medio $M$ de $\\overline{AC}$; traza las medianas $\\seg{BM}$ y $\\seg{CN}$.',
            pistaHerramientas: 'Sugerencia GeoGebra: «Medio o Centro» sobre $\\overline{AB}$ y $\\overline{AC}$; «Segmento» para unir $B$ con $M$ y $C$ con $N$.',
            coordSystem: [-5, 5, -2.5, 4.5],
            initialCommands: [
                'A = (0, 3.2)',
                'B = (-2, 0)',
                'C = (2, 0)',
                'triABC = Polygon(A, B, C)'
            ],
            fixedObjects: ['A', 'B', 'C'],
            initialStyles: {
                triABC: { color: [37, 99, 235], thickness: 3 }
            },
            guideCommands: [
                'N_g = Midpoint(A, B)',
                'M_g = Midpoint(A, C)',
                'mBM_g = Segment(B, M_g)',
                'mCN_g = Segment(C, N_g)'
            ],
            checks: [
                {
                    id: 'mediana_BM',
                    label: 'Mediana BM (M punto medio de AC)',
                    type: 'linearThroughTwo',
                    p1: { kind: 'point', name: 'B' },
                    p2: { kind: 'midpoint', a: 'A', b: 'C' },
                    tolerance: 0.14
                },
                {
                    id: 'mediana_CN',
                    label: 'Mediana CN (N punto medio de AB)',
                    type: 'linearThroughTwo',
                    p1: { kind: 'point', name: 'C' },
                    p2: { kind: 'midpoint', a: 'A', b: 'B' },
                    tolerance: 0.14
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: '$NB = \\frac{1}{2}AB = \\frac{1}{2}AC = MC$.',
                    justificacionFija: 'Def. punto medio'
                },
                {
                    num: 2,
                    afirmacion: '$\\angle NBC = \\angle ABC \\cong \\angle ACB = \\angle MCB$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T2.2 (teorema del isósceles)',
                    opciones: [
                        'T2.2 (teorema del isósceles)',
                        'T2.4 (ALA)',
                        'PL (par lineal)',
                        'T1.15 (opuestos por el vértice)'
                    ]
                },
                {
                    num: 3,
                    afirmacion: '$\\triangle NBC \\cong \\triangle MCB$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'LAL: pasos 1 y 2, $BC$ común',
                    opciones: [
                        'LAL: pasos 1 y 2, $BC$ común',
                        'T2.9 (LLL)',
                        'SP (separación del plano)',
                        'T1.6 (punto medio)'
                    ]
                },
                {
                    num: 4,
                    afirmacion: '$CN = BM$.',
                    justificacionFija: 'Paso 3 (lados correspondientes)'
                }
            ]
        },

        // ==================== RETO 60 (Cap. 6 — T2.25) ====================
        {
            id: 'E60',
            numero: 60,
            refLibro: 'T2.25 (Cap. 6, §2)',
            capitulo: 'cap6',
            titulo: 'Las cevianas del equilátero',
            metodoCorrecto: 'DIR',
            opcionesMetodo: ['DIR', 'EXU', 'CON', 'IND'],
            enunciado: 'En el triángulo equilátero construido, trace la mediana desde $A$ y compruebe dinámicamente que también es bisectriz y altura; demuestre que las tres medianas son congruentes.',
            hipotesis: '$AB = BC = CA$.',
            tesis: 'Cada mediana es bisectriz y altura; las tres medianas son congruentes.',
            consignaGeoGebra: 'Marca el punto medio $M$ de $\\overline{BC}$ y traza la mediana $\\seg{AM}$; verifica con «Ángulo» que es bisectriz y con «Distancia» el pie perpendicular.',
            pistaHerramientas: 'Sugerencia GeoGebra: «Medio o Centro» sobre $\\overline{BC}$; «Segmento» desde $A$ hasta $M$.',
            coordSystem: [-4, 4, -2.5, 4],
            initialCommands: [
                'A = (0, 2.5981)',
                'B = (-1.5, 0)',
                'C = (1.5, 0)',
                'triABC = Polygon(A, B, C)'
            ],
            fixedObjects: ['A', 'B', 'C'],
            initialStyles: {
                triABC: { color: [37, 99, 235], thickness: 3 }
            },
            guideCommands: [
                'M_g = Midpoint(B, C)',
                'mAM_g = Segment(A, M_g)'
            ],
            checks: [
                {
                    id: 'mediana_AM',
                    label: 'Mediana AM desde el vértice A',
                    type: 'linearThroughTwo',
                    p1: { kind: 'point', name: 'A' },
                    p2: { kind: 'midpoint', a: 'B', b: 'C' },
                    tolerance: 0.14
                },
                {
                    id: 'mid_BC',
                    label: 'Punto medio M de BC (pie de la mediana)',
                    type: 'pointNear',
                    target: { kind: 'midpoint', a: 'B', b: 'C' },
                    tolerance: 0.16
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: 'Para cada vértice, el triángulo es isósceles con ese vértice: su mediana es bisectriz y altura.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T2.13 (mediana de la base de un isósceles)',
                    opciones: [
                        'T2.13 (mediana de la base de un isósceles)',
                        'T2.4 (ALA)',
                        'PL (par lineal)',
                        'I1 (Incidencia 1)'
                    ]
                },
                {
                    num: 2,
                    afirmacion: 'Las medianas desde $B$ y desde $C$ son congruentes (porque $AB = AC$).',
                    justificacionFija: null,
                    respuestaCorrecta: 'T2.23 (medianas iguales en el isósceles)',
                    opciones: [
                        'T2.23 (medianas iguales en el isósceles)',
                        'T2.2 (isósceles)',
                        'SP (separación del plano)',
                        'T1.6 (punto medio)'
                    ]
                },
                {
                    num: 3,
                    afirmacion: 'Las medianas desde $A$ y desde $C$ también son congruentes (porque $BA = BC$).',
                    justificacionFija: 'T2.23'
                },
                {
                    num: 4,
                    afirmacion: 'Las tres medianas son congruentes.',
                    justificacionFija: 'Pasos 2 y 3 (transitividad)'
                }
            ]
        },

        // ==================== RETO 61 (Cap. 6 — T2.26) ====================
        {
            id: 'E61',
            numero: 61,
            refLibro: 'T2.26 (Cap. 6, §2)',
            capitulo: 'cap6',
            titulo: 'Puntos simétricos en la base',
            metodoCorrecto: 'DIR',
            opcionesMetodo: ['DIR', 'CON', 'BIC', 'RA'],
            enunciado: 'Con $AB = AC$ y $D \\in \\seg{BC}$, construya el punto $E \\in \\seg{BC}$ simétrico de $D$ respecto del punto medio de la base (es decir, $CE = BD$) y demuestre que $AD = AE$.',
            hipotesis: '$AB = AC$; $D, E \\in \\seg{BC}$; $BD = CE$.',
            tesis: '$AD = AE$.',
            consignaGeoGebra: 'Marca el punto $E$ sobre $\\overline{BC}$ con $CE = BD$ (refleja $D$ respecto del punto medio $M$ de $\\overline{BC}$) y traza los segmentos $\\seg{AD}$ y $\\seg{AE}$.',
            pistaHerramientas: 'Sugerencia GeoGebra: «Medio o Centro» de $\\overline{BC}$; «Simetría central» (o circunferencia de centro $C$ y radio $BD$) para obtener $E$.',
            coordSystem: [-5, 5, -2.5, 4.5],
            initialCommands: [
                'A = (0, 3)',
                'B = (-2.5, 0)',
                'C = (2.5, 0)',
                'triABC = Polygon(A, B, C)',
                'D = (-1.5, 0)'
            ],
            fixedObjects: ['A', 'B', 'C', 'D'],
            initialStyles: {
                triABC: { color: [37, 99, 235], thickness: 3 }
            },
            guideCommands: [
                'M_g = Midpoint(B, C)',
                'E_g = Mirror(D, M_g)',
                'sAD_g = Segment(A, D)',
                'sAE_g = Segment(A, E_g)'
            ],
            checks: [
                {
                    id: 'punto_E',
                    label: 'Punto E en BC con CE = BD (simétrico de D)',
                    type: 'pointNear',
                    target: { kind: 'reflectMid', p: 'D', a: 'B', b: 'C' },
                    tolerance: 0.18
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: '$\\angle ABD = \\angle ABC \\cong \\angle ACB = \\angle ACE$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T2.2 (teorema del isósceles)',
                    opciones: [
                        'T2.2 (teorema del isósceles)',
                        'T2.4 (ALA)',
                        'PL (par lineal)',
                        'I2 (Incidencia 2)'
                    ]
                },
                {
                    num: 2,
                    afirmacion: '$\\triangle ABD \\cong \\triangle ACE$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'LAL: $AB = AC$, paso 1, $BD = CE$',
                    opciones: [
                        'LAL: $AB = AC$, paso 1, $BD = CE$',
                        'T2.9 (LLL)',
                        'SP (separación del plano)',
                        'T1.6 (punto medio)'
                    ]
                },
                {
                    num: 3,
                    afirmacion: '$AD = AE$.',
                    justificacionFija: 'Paso 2 (lados correspondientes)'
                }
            ]
        },

        // ==================== RETO 62 (Cap. 6 — T2.29) ====================
        {
            id: 'E62',
            numero: 62,
            refLibro: 'T2.29 (Cap. 6, §2)',
            capitulo: 'cap6',
            titulo: 'El punto de corte equidista de la base',
            metodoCorrecto: 'DIR',
            opcionesMetodo: ['DIR', 'CON', 'EXU', 'CAS'],
            enunciado: 'Con $AB = AC$ y $AD = AE$ sobre los lados, las cevianas $\\seg{BE}$ y $\\seg{CD}$ se cortan en $P$. Marque $P$ en GeoGebra y demuestre que $PB = PC$.',
            hipotesis: '$AB = AC$; $D \\in \\seg{AB}$, $E \\in \\seg{AC}$ con $AD = AE$; $P = \\seg{BE} \\cap \\seg{CD}$.',
            tesis: '$PB = PC$.',
            consignaGeoGebra: 'Traza los segmentos $\\seg{BE}$ y $\\seg{CD}$ y marca su punto de intersección $P$.',
            pistaHerramientas: 'Sugerencia GeoGebra: «Segmento» de $B$ a $E$ y de $C$ a $D$; «Intersección» entre ambos.',
            coordSystem: [-5, 5, -2.5, 4.5],
            initialCommands: [
                'A = (0, 3.6)',
                'B = (-2, 0)',
                'C = (2, 0)',
                'triABC = Polygon(A, B, C)',
                'D = (-0.84, 2.088)',
                'E = (0.84, 2.088)'
            ],
            fixedObjects: ['A', 'B', 'C', 'D', 'E'],
            initialStyles: {
                triABC: { color: [37, 99, 235], thickness: 3 }
            },
            guideCommands: [
                'sBE_g = Segment(B, E)',
                'sCD_g = Segment(C, D)',
                'P_g = Intersect(sBE_g, sCD_g)'
            ],
            checks: [
                {
                    id: 'punto_P',
                    label: 'Punto P de corte de BE y CD',
                    type: 'pointNear',
                    target: { kind: 'lineIntersect', a1: 'B', a2: 'E', b1: 'C', b2: 'D' },
                    tolerance: 0.18
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: '$\\angle ABC \\cong \\angle ACB$ y $\\angle ABE \\cong \\angle ACD$.',
                    justificacionFija: 'T2.2 y T2.28'
                },
                {
                    num: 2,
                    afirmacion: '$m\\angle EBC = m\\angle ABC - m\\angle ABE$ y $m\\angle DCB = m\\angle ACB - m\\angle ACD$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'AA ($E$ interior de $\\angle ABC$, $D$ de $\\angle ACB$)',
                    opciones: [
                        'AA ($E$ interior de $\\angle ABC$, $D$ de $\\angle ACB$)',
                        'PL (par lineal)',
                        'T (Postulado del transportador)',
                        'I2 (Incidencia 2)'
                    ]
                },
                {
                    num: 3,
                    afirmacion: '$\\angle PBC = \\angle EBC \\cong \\angle DCB = \\angle PCB$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'Pasos 1 y 2',
                    opciones: [
                        'Pasos 1 y 2',
                        'T2.9 (LLL)',
                        'SP (separación del plano)',
                        'T1.6 (punto medio)'
                    ]
                },
                {
                    num: 4,
                    afirmacion: '$PB = PC$.',
                    justificacionFija: 'T2.5 en $\\triangle PBC$ (recíproco del isósceles)'
                }
            ]
        },

        // ==================== RETO 63 (Cap. 6 — T2.33) ====================
        {
            id: 'E63',
            numero: 63,
            refLibro: 'T2.33 (Cap. 6, §2)',
            capitulo: 'cap6',
            titulo: 'Mediatrices y el punto equidistante',
            metodoCorrecto: 'DIR',
            opcionesMetodo: ['DIR', 'BIC', 'EXU', 'CON'],
            enunciado: 'Construya las mediatrices de $\\seg{AB}$ y $\\seg{BC}$ de $\\triangle ABC$, marque su punto de corte $O$ y demuestre que $O$ equidista de los tres vértices.',
            hipotesis: '$O$ está en las mediatrices de $\\seg{AB}$ y $\\seg{BC}$.',
            tesis: '$O$ está en la mediatriz de $\\seg{CA}$ y $OA = OB = OC$.',
            consignaGeoGebra: 'Traza la mediatriz de $\\overline{AB}$ y la mediatriz de $\\overline{BC}$; marca su intersección $O$ (el futuro circuncentro).',
            pistaHerramientas: 'Sugerencia GeoGebra: «Mediatriz» sobre $\\overline{AB}$ y sobre $\\overline{BC}$; «Intersección» entre ambas rectas.',
            coordSystem: [-5, 5, -4, 4.5],
            initialCommands: [
                'A = (-2.5, -0.5)',
                'B = (2, -1.5)',
                'C = (0.5, 2.5)',
                'triABC = Polygon(A, B, C)'
            ],
            fixedObjects: ['A', 'B', 'C'],
            initialStyles: {
                triABC: { color: [37, 99, 235], thickness: 3 }
            },
            guideCommands: [
                'medAB_g = PerpendicularBisector(A, B)',
                'medBC_g = PerpendicularBisector(B, C)',
                'O_g = Intersect(medAB_g, medBC_g)'
            ],
            checks: [
                {
                    id: 'punto_O',
                    label: 'Punto O de corte de las mediatrices (OA = OB = OC)',
                    type: 'pointNear',
                    target: { kind: 'circumcenter', a: 'A', b: 'B', c: 'C' },
                    tolerance: 0.18
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: '$OA = OB$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T2.10 ($\\Leftarrow$: punto de la mediatriz de $AB$)',
                    opciones: [
                        'T2.10 ($\\Leftarrow$: punto de la mediatriz de $AB$)',
                        'T2.2 (isósceles)',
                        'PL (par lineal)',
                        'I1 (Incidencia 1)'
                    ]
                },
                {
                    num: 2,
                    afirmacion: '$OB = OC$.',
                    justificacionFija: 'T2.10 ($\\Leftarrow$: punto de la mediatriz de $BC$)'
                },
                {
                    num: 3,
                    afirmacion: '$OA = OC$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'Pasos 1 y 2 (transitividad)',
                    opciones: [
                        'Pasos 1 y 2 (transitividad)',
                        'LAL',
                        'SP (separación del plano)',
                        'T1.15 (opuestos por el vértice)'
                    ]
                },
                {
                    num: 4,
                    afirmacion: '$O$ está en la mediatriz de $\\seg{CA}$.',
                    justificacionFija: 'T2.10 ($\\Rightarrow$)'
                }
            ]
        },

        // ==================== RETO 64 (Cap. 6 — T2.34) ====================
        {
            id: 'E64',
            numero: 64,
            refLibro: 'T2.34 (Cap. 6, §2)',
            capitulo: 'cap6',
            titulo: 'LLA no es un criterio de congruencia',
            metodoCorrecto: 'CEJ',
            opcionesMetodo: ['CEJ', 'DIR', 'RA', 'IND'],
            enunciado: 'Refute el criterio LLA: construya el contraejemplo del libro —un isósceles $\\triangle ACD$ con un punto $B$ entre $C$ y $D$— y compruebe que $\\triangle ABC$ y $\\triangle ABD$ tienen LLA pero no son congruentes.',
            hipotesis: '$\\triangle ACD$ isósceles ($AC = AD$); $B$ con $C\\text{-}B\\text{-}D$.',
            tesis: 'LLA no garantiza la congruencia de triángulos.',
            consignaGeoGebra: 'Marca el punto $B$ sobre el segmento $\\overline{CD}$ (un cuarto desde $C$) y traza $\\seg{AB}$: compara $\\triangle ABC$ y $\\triangle ABD$.',
            pistaHerramientas: 'Sugerencia GeoGebra: «Punto» sobre $\\overline{CD}$ (o $B = C + (D - C)/4$); «Segmento» desde $A$ hasta $B$.',
            coordSystem: [-2, 6, -2.5, 4.5],
            initialCommands: [
                'C = (0, 0)',
                'D = (4, 0)',
                'A = (2, 2.4)',
                'sCD = Segment(C, D)',
                'sAC = Segment(A, C)',
                'sAD = Segment(A, D)'
            ],
            fixedObjects: ['A', 'C', 'D'],
            initialStyles: {
                sCD: { color: [37, 99, 235], thickness: 4 },
                sAC: { color: [37, 99, 235], thickness: 3 },
                sAD: { color: [37, 99, 235], thickness: 3 }
            },
            guideCommands: [
                'B_g = C + (D - C) / 4',
                'sAB_g = Segment(A, B_g)'
            ],
            checks: [
                {
                    id: 'punto_B',
                    label: 'Punto B entre C y D (un cuarto desde C)',
                    type: 'pointNear',
                    target: { kind: 'lerp', a: 'C', b: 'D', t: 0.25 },
                    tolerance: 0.22
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: 'Sea $\\triangle ACD$ isósceles con $AC = AD$ ($A$ en la mediatriz de $\\seg{CD}$, fuera de $\\overleftrightarrow{CD}$).',
                    justificacionFija: 'T1.23 y T2.10'
                },
                {
                    num: 2,
                    afirmacion: 'Sea $B$ con $C\\text{-}B\\text{-}D$.',
                    justificacionFija: 'R (Postulado de la regla)'
                },
                {
                    num: 3,
                    afirmacion: 'En $\\triangle ABC$ y $\\triangle ABD$: $AB$ es común, $AC = AD$ y $\\angle ABC = \\angle ABD$ (mismo rayo $\\overrightarrow{BC} = \\overrightarrow{BD}$).',
                    justificacionFija: null,
                    respuestaCorrecta: 'Pasos 1 y 2',
                    opciones: [
                        'Pasos 1 y 2',
                        'T2.4 (ALA)',
                        'PL (par lineal)',
                        'SP (separación del plano)'
                    ]
                },
                {
                    num: 4,
                    afirmacion: '$BC < BD$, luego los triángulos no son congruentes: LLA no es criterio.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T1.4 (la parte es menor que el todo) y CEJ',
                    opciones: [
                        'T1.4 (la parte es menor que el todo) y CEJ',
                        'T2.2 (isósceles)',
                        'LAL',
                        'I1 (Incidencia 1)'
                    ]
                }
            ]
        },

        // ==================== RETO 65 (Cap. 7 — T3.1) ====================
        {
            id: 'E65',
            numero: 65,
            refLibro: 'T3.1 (Cap. 7, §3)',
            capitulo: 'cap7',
            titulo: 'Teorema de la barra transversal',
            metodoCorrecto: 'CAS',
            opcionesMetodo: ['CAS', 'DIR', 'RA', 'EXU'],
            enunciado: 'Si $D$ está en el interior de $\\angle BAC$, el rayo $\\overrightarrow{AD}$ corta al segmento $\\overline{BC}$. Trace el rayo y marque el punto de corte $X$; demuestre el teorema descartando los lugares equivocados.',
            hipotesis: '$D$ en el interior de $\\angle BAC$.',
            tesis: '$\\overrightarrow{AD} \\cap \\overline{BC} \\neq \\emptyset$.',
            consignaGeoGebra: 'Traza el rayo $\\overrightarrow{AD}$ y marca el punto $X$ donde corta al lado $\\overline{BC}$ del triángulo.',
            pistaHerramientas: 'Sugerencia GeoGebra: «Semirrecta» desde $A$ por $D$; «Intersección» con $\\overline{BC}$.',
            coordSystem: [-5, 5, -2.5, 4.5],
            initialCommands: [
                'A = (-2, 0)',
                'B = (1.5, 3)',
                'C = (3.5, 0)',
                'triABC = Polygon(A, B, C)',
                'D = (1.2, 1.1)'
            ],
            fixedObjects: ['A', 'B', 'C', 'D'],
            initialStyles: {
                triABC: { color: [37, 99, 235], thickness: 3 }
            },
            guideCommands: [
                'rAD_g = Ray(A, D)',
                'sBC_g = Segment(B, C)',
                'X_g = Intersect(rAD_g, sBC_g)'
            ],
            checks: [
                {
                    id: 'punto_X',
                    label: 'Punto X = rayo AD ∩ BC',
                    type: 'pointNear',
                    target: { kind: 'lineIntersect', a1: 'A', a2: 'D', b1: 'B', b2: 'C' },
                    tolerance: 0.2
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: 'Sea $E$ con $E\\text{-}A\\text{-}C$. En $\\triangle EBC$, la recta $\\overleftrightarrow{AD}$ pasa por $A$, entre $E$ y $C$, y no por los vértices.',
                    justificacionFija: 'R; $D$ interior, luego $B \\notin \\overleftrightarrow{AD}$'
                },
                {
                    num: 2,
                    afirmacion: '$\\overleftrightarrow{AD}$ corta a $\\overline{EB}$ o a $\\overline{BC}$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T1.12 (Teorema de Pasch)',
                    opciones: [
                        'T1.12 (Teorema de Pasch)',
                        'LAL',
                        'T (Postulado del transportador)',
                        'I1 (Incidencia 1)'
                    ]
                },
                {
                    num: 3,
                    afirmacion: 'El rayo opuesto a $\\overrightarrow{AD}$ no corta a $\\overline{EB}$ ni a $\\overline{BC}$; y $\\overrightarrow{AD}$ no corta a $\\overline{EB}$ (están en lados opuestos de $\\overleftrightarrow{AB}$).',
                    justificacionFija: null,
                    respuestaCorrecta: 'Def. interior y SP (separación del plano)',
                    opciones: [
                        'Def. interior y SP (separación del plano)',
                        'PL (par lineal)',
                        'T2.2 (isósceles)',
                        'R (Postulado de la regla)'
                    ]
                },
                {
                    num: 4,
                    afirmacion: 'Luego $\\overrightarrow{AD}$ corta a $\\overline{BC}$.',
                    justificacionFija: 'Pasos 2–3 (SD: se eliminan los otros casos)'
                }
            ]
        },

        // ==================== RETO 66 (Cap. 7 — T3.7) ====================
        {
            id: 'E66',
            numero: 66,
            refLibro: 'T3.7 (Cap. 7, §3)',
            capitulo: 'cap7',
            titulo: 'Dos perpendiculares a una recta no se cortan',
            metodoCorrecto: 'RA',
            opcionesMetodo: ['RA', 'DIR', 'CAS', 'CEJ'],
            enunciado: 'Trace en GeoGebra las perpendiculares a $\\ell$ por $A$ y por $B$ y compruebe dinámicamente que no se cortan; demuestre el teorema por reducción al absurdo.',
            hipotesis: '$m \\perp \\ell$, $n \\perp \\ell$, $m \\neq n$.',
            tesis: '$m \\cap n = \\emptyset$.',
            consignaGeoGebra: 'Traza la perpendicular a $\\ell$ por el punto $A$ y la perpendicular a $\\ell$ por el punto $B$ (ambos sobre $\\ell$).',
            pistaHerramientas: 'Sugerencia GeoGebra: «Perpendicular»: clic en $A$ y sobre $\\ell$; repite con $B$. Arrastra la vista y observa que nunca se encuentran.',
            coordSystem: [-5, 5, -3, 4],
            initialCommands: [
                'L1 = (-3, 0)',
                'L2 = (3, 0)',
                'l = Line(L1, L2)',
                'A = (-1.5, 0)',
                'B = (1.8, 0)'
            ],
            fixedObjects: ['L1', 'L2', 'A', 'B'],
            initialStyles: {
                l: { color: [37, 99, 235], thickness: 3 }
            },
            guideCommands: [
                'm_g = Perpendicular(A, l)',
                'n_g = Perpendicular(B, l)'
            ],
            checks: [
                {
                    id: 'perp_A',
                    label: 'Perpendicular a ℓ por A',
                    type: 'linearThroughTwo',
                    p1: { kind: 'point', name: 'A' },
                    p2: { kind: 'perpOffset', through: 'A', dirFrom: 'L1', dirTo: 'L2', dist: 2.0 },
                    bidirectional: true,
                    tolerance: 0.14
                },
                {
                    id: 'perp_B',
                    label: 'Perpendicular a ℓ por B',
                    type: 'linearThroughTwo',
                    p1: { kind: 'point', name: 'B' },
                    p2: { kind: 'perpOffset', through: 'B', dirFrom: 'L1', dirTo: 'L2', dist: 2.0 },
                    bidirectional: true,
                    tolerance: 0.14
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: 'Supongamos que $m$ y $n$ se cortan en $P$.',
                    justificacionFija: 'Negación de la tesis (RA)'
                },
                {
                    num: 2,
                    afirmacion: 'Si $P \\in \\ell$: habría dos perpendiculares a $\\ell$ por un punto de $\\ell$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'Contradice T1.23',
                    opciones: [
                        'Contradice T1.23',
                        'Contradice LAL',
                        'Contradice SP',
                        'Contradice T1.6'
                    ]
                },
                {
                    num: 3,
                    afirmacion: 'Si $P \\notin \\ell$: habría dos perpendiculares a $\\ell$ por un punto exterior.',
                    justificacionFija: null,
                    respuestaCorrecta: 'Contradice T3.6',
                    opciones: [
                        'Contradice T3.6',
                        'Contradice T2.2',
                        'Contradice I1',
                        'Contradice PL'
                    ]
                },
                {
                    num: 4,
                    afirmacion: 'En ambos casos hay contradicción: $m$ y $n$ no se cortan.',
                    justificacionFija: 'RA (CAS en los pasos 2 y 3)'
                }
            ]
        },

        // ==================== RETO 67 (Cap. 7 — T3.9) ====================
        {
            id: 'E67',
            numero: 67,
            refLibro: 'T3.9 (Cap. 7, §3)',
            capitulo: 'cap7',
            titulo: 'Criterio LAA',
            metodoCorrecto: 'RA',
            opcionesMetodo: ['RA', 'DIR', 'CON', 'BIC'],
            enunciado: 'Para demostrar LAA se copia el lado $DE$ sobre $\\overline{BA}$: marque el punto $G$ con $B\\text{-}G\\text{-}A$ y $BG = ED$, y complete la prueba por tricotomía.',
            hipotesis: '$\\angle A \\cong \\angle D$, $\\angle B \\cong \\angle E$, $BC = EF$.',
            tesis: '$\\triangle ABC \\cong \\triangle DEF$.',
            consignaGeoGebra: 'Marca el punto $G$ sobre el lado $\\overline{BA}$ con $BG = ED$ (traslada la longitud $ED$ desde $B$ hacia $A$).',
            pistaHerramientas: 'Sugerencia GeoGebra: «Circunferencia (centro-radio)» con centro $B$ y radio $ED$; la intersección con $\\overline{BA}$ es $G$.',
            coordSystem: [-5, 5, -3.5, 4.5],
            initialCommands: [
                'A = (0, 3)',
                'B = (-2, 0)',
                'C = (2, 0)',
                'triABC = Polygon(A, B, C)',
                'E = (-4.2, -1.5)',
                'Dd = (-3.2, -1.5)',
                'sED = Segment(E, Dd)'
            ],
            fixedObjects: ['A', 'B', 'C', 'E', 'Dd'],
            initialStyles: {
                triABC: { color: [37, 99, 235], thickness: 3 },
                sED: { color: [217, 119, 6], thickness: 3 }
            },
            guideCommands: [
                'G_g = B + UnitVector(A - B) * Distance(E, Dd)'
            ],
            checks: [
                {
                    id: 'punto_G',
                    label: 'Punto G sobre BA con BG = ED',
                    type: 'pointNear',
                    target: { kind: 'pointOnRayAtDist', origin: 'B', through: 'A', distFrom: 'E', distTo: 'Dd' },
                    tolerance: 0.2
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: 'Si $AB = DE$: $\\triangle ABC \\cong \\triangle DEF$ directamente.',
                    justificacionFija: 'T2.4 (ALA)'
                },
                {
                    num: 2,
                    afirmacion: 'Supongamos $AB > DE$; sea $G$ con $B\\text{-}G\\text{-}A$ y $BG = ED$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T1.5 y T1.4',
                    opciones: [
                        'T1.5 y T1.4',
                        'T (Postulado del transportador)',
                        'PL (par lineal)',
                        'I2 (Incidencia 2)'
                    ]
                },
                {
                    num: 3,
                    afirmacion: '$\\triangle GBC \\cong \\triangle DEF$, luego $\\angle BGC \\cong \\angle D \\cong \\angle A$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'LAL: $BG = ED$, $\\angle B \\cong \\angle E$, $BC = EF$',
                    opciones: [
                        'LAL: $BG = ED$, $\\angle B \\cong \\angle E$, $BC = EF$',
                        'T2.9 (LLL)',
                        'SP (separación del plano)',
                        'T1.6 (punto medio)'
                    ]
                },
                {
                    num: 4,
                    afirmacion: '$\\angle BGC$ es externo de $\\triangle AGC$ en $G$: $\\angle BGC > \\angle A$, lo que contradice el paso 3; igualmente se descarta $AB < DE$.',
                    justificacionFija: 'T3.2 (ángulo externo) y RA'
                },
                {
                    num: 5,
                    afirmacion: '$AB = DE$ y $\\triangle ABC \\cong \\triangle DEF$.',
                    justificacionFija: 'Tricotomía y paso 1'
                }
            ]
        },

        // ==================== RETO 68 (Cap. 7 — T3.10) ====================
        {
            id: 'E68',
            numero: 68,
            refLibro: 'T3.10 (Cap. 7, §3)',
            capitulo: 'cap7',
            titulo: 'Criterio hipotenusa–cateto',
            metodoCorrecto: 'CON',
            opcionesMetodo: ['CON', 'DIR', 'EXU', 'CAS'],
            enunciado: 'En los triángulos rectángulos $\\triangle ABC$ y $\\triangle DEF$ (rectos en $C$ y $F$) se tiene $AB = DE$ y $BC = EF$. Pegue una copia por el cateto: marque $G$ en el rayo opuesto a $\\overrightarrow{CA}$ con $CG = CA$ y complete la prueba.',
            hipotesis: '$\\angle C$, $\\angle F$ rectos; $AB = DE$; $BC = EF$.',
            tesis: '$\\triangle ABC \\cong \\triangle DEF$.',
            consignaGeoGebra: 'Marca el punto $G$ sobre la prolongación de $AC$ más allá de $C$, con $CG = CA$ (el triángulo $\\triangle ABG$ queda isósceles).',
            pistaHerramientas: 'Sugerencia GeoGebra: «Recta» por $A$ y $C$; «Circunferencia (centro-radio)» con centro $C$ y radio $CA$; el corte inferior es $G$.',
            coordSystem: [-4, 5, -4, 4.5],
            initialCommands: [
                'A = (0, 2.6)',
                'C = (0, 0)',
                'B = (2.4, 0)',
                'triABC = Polygon(A, B, C)'
            ],
            fixedObjects: ['A', 'B', 'C'],
            initialStyles: {
                triABC: { color: [37, 99, 235], thickness: 3 }
            },
            guideCommands: [
                'G_g = C + UnitVector(C - A) * Distance(C, A)',
                'sBG_g = Segment(B, G_g)'
            ],
            checks: [
                {
                    id: 'punto_G',
                    label: 'Punto G en el rayo opuesto a CA con CG = CA',
                    type: 'pointNear',
                    target: { kind: 'pointOnRayBeyond', from: 'A', through: 'C', distFrom: 'C', distTo: 'A' },
                    tolerance: 0.2
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: 'Sea $G$ en el rayo opuesto a $\\overrightarrow{CA}$ con $CG = FD$; $\\angle BCG$ es recto.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T1.5 y PL con $\\angle BCA$ recto',
                    opciones: [
                        'T1.5 y PL con $\\angle BCA$ recto',
                        'T (Postulado del transportador)',
                        'I1 (Incidencia 1)',
                        'T2.2 (isósceles)'
                    ]
                },
                {
                    num: 2,
                    afirmacion: '$\\triangle GCB \\cong \\triangle DFE$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'LAL: $CG = FD$, rectos, $CB = FE$',
                    opciones: [
                        'LAL: $CG = FD$, rectos, $CB = FE$',
                        'T2.9 (LLL)',
                        'SP (separación del plano)',
                        'T1.15 (opuestos por el vértice)'
                    ]
                },
                {
                    num: 3,
                    afirmacion: '$BG = ED = BA$, luego $\\angle A \\cong \\angle G$.',
                    justificacionFija: 'Paso 2, hipótesis y T2.2 en $\\triangle ABG$'
                },
                {
                    num: 4,
                    afirmacion: '$\\angle A \\cong \\angle G \\cong \\angle D$, $\\angle C \\cong \\angle F$, $BC = EF$.',
                    justificacionFija: 'Pasos 2 y 3; T1.17'
                },
                {
                    num: 5,
                    afirmacion: '$\\triangle ABC \\cong \\triangle DEF$.',
                    justificacionFija: 'T3.9 (LAA)'
                }
            ]
        },

        // ==================== RETO 69 (Cap. 7 — T3.13) ====================
        {
            id: 'E69',
            numero: 69,
            refLibro: 'T3.13 (Cap. 7, §3)',
            capitulo: 'cap7',
            titulo: 'Alturas iguales dan isósceles',
            metodoCorrecto: 'DIR',
            opcionesMetodo: ['DIR', 'CON', 'CR', 'CEJ'],
            enunciado: 'En $\\triangle ABC$ (con $AB = AC$) trace las alturas $\\seg{BE}$ y $\\seg{CF}$ y compruebe que son congruentes; demuestre el recíproco: si las alturas son iguales, el triángulo es isósceles.',
            hipotesis: '$BE = CF$ (alturas sobre $\\overleftrightarrow{AC}$ y $\\overleftrightarrow{AB}$).',
            tesis: '$AB = AC$.',
            consignaGeoGebra: 'Marca el pie $E$ de la perpendicular desde $B$ a $\\overleftrightarrow{AC}$ y el pie $F$ de la perpendicular desde $C$ a $\\overleftrightarrow{AB}$; traza las alturas.',
            pistaHerramientas: 'Sugerencia GeoGebra: «Perpendicular» desde $B$ a la recta $AC$ y desde $C$ a la recta $AB$; «Intersección» para los pies.',
            coordSystem: [-5, 5, -2.5, 4.5],
            initialCommands: [
                'A = (0, 3.2)',
                'B = (-2, 0)',
                'C = (2, 0)',
                'triABC = Polygon(A, B, C)'
            ],
            fixedObjects: ['A', 'B', 'C'],
            initialStyles: {
                triABC: { color: [37, 99, 235], thickness: 3 }
            },
            guideCommands: [
                'lAC_g = Line(A, C)',
                'lAB_g = Line(A, B)',
                'pBE_g = Perpendicular(B, lAC_g)',
                'pCF_g = Perpendicular(C, lAB_g)',
                'E_g = Intersect(pBE_g, lAC_g)',
                'F_g = Intersect(pCF_g, lAB_g)'
            ],
            checks: [
                {
                    id: 'pie_E',
                    label: 'Pie E de la altura desde B sobre AC',
                    type: 'pointNear',
                    target: { kind: 'foot', p: 'B', a: 'A', b: 'C' },
                    tolerance: 0.18
                },
                {
                    id: 'pie_F',
                    label: 'Pie F de la altura desde C sobre AB',
                    type: 'pointNear',
                    target: { kind: 'foot', p: 'C', a: 'A', b: 'B' },
                    tolerance: 0.18
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: '$\\triangle BCE \\cong \\triangle CBF$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T3.10 (hipotenusa–cateto): $BC$ común, $BE = CF$',
                    opciones: [
                        'T3.10 (hipotenusa–cateto): $BC$ común, $BE = CF$',
                        'T2.9 (LLL)',
                        'SP (separación del plano)',
                        'T1.6 (punto medio)'
                    ]
                },
                {
                    num: 2,
                    afirmacion: '$\\angle BCE \\cong \\angle CBF$, es decir, $\\angle C \\cong \\angle B$ (o sus suplementos).',
                    justificacionFija: null,
                    respuestaCorrecta: 'Paso 1 y T1.21',
                    opciones: [
                        'Paso 1 y T1.21',
                        'T2.2 (isósceles)',
                        'PL (par lineal)',
                        'I2 (Incidencia 2)'
                    ]
                },
                {
                    num: 3,
                    afirmacion: '$AB = AC$.',
                    justificacionFija: 'T2.5 (recíproco del isósceles)'
                }
            ]
        },

        // ==================== RETO 70 (Cap. 7 — T3.14) ====================
        {
            id: 'E70',
            numero: 70,
            refLibro: 'T3.14 (Cap. 7, §3)',
            capitulo: 'cap7',
            titulo: 'Los puntos de la bisectriz equidistan de los lados',
            metodoCorrecto: 'DIR',
            opcionesMetodo: ['DIR', 'BIC', 'CON', 'EXU'],
            enunciado: 'El punto $P$ está en la bisectriz de $\\angle AOB$. Trace las perpendiculares desde $P$ a los lados, marque los pies $X$ e $Y$ y demuestre que $PX = PY$.',
            hipotesis: '$\\angle AOP \\cong \\angle POB$; $\\seg{PX} \\perp \\overleftrightarrow{OA}$, $\\seg{PY} \\perp \\overleftrightarrow{OB}$.',
            tesis: '$PX = PY$.',
            consignaGeoGebra: 'Traza la bisectriz de $\\angle AOB$, y desde $P$ las perpendiculares a $\\overleftrightarrow{OA}$ y $\\overleftrightarrow{OB}$; marca los pies $X$ e $Y$.',
            pistaHerramientas: 'Sugerencia GeoGebra: «Bisectriz» con $A$, $O$, $B$; «Perpendicular» desde $P$ a cada lado; «Intersección» para los pies.',
            coordSystem: [-2, 5.5, -2, 4.5],
            initialCommands: [
                'O = (0, 0)',
                'A = (4, 0)',
                'B = (2, 3.4641)',
                'rOA = Ray(O, A)',
                'rOB = Ray(O, B)',
                'P = (2.5981, 1.5)'
            ],
            fixedObjects: ['O', 'A', 'B', 'P'],
            initialStyles: {
                rOA: { color: [37, 99, 235], thickness: 3 },
                rOB: { color: [37, 99, 235], thickness: 3 }
            },
            guideCommands: [
                'bis_g = AngleBisector(A, O, B)',
                'pX_g = Perpendicular(P, rOA)',
                'pY_g = Perpendicular(P, rOB)',
                'X_g = Intersect(pX_g, rOA)',
                'Y_g = Intersect(pY_g, rOB)'
            ],
            checks: [
                {
                    id: 'bisector_O',
                    label: 'Bisectriz de ∠AOB',
                    type: 'linearThroughTwo',
                    p1: { kind: 'point', name: 'O' },
                    p2: { kind: 'bisectorPoint', b: 'A', vertex: 'O', c: 'B', dist: 2.0 },
                    tolerance: 0.14
                },
                {
                    id: 'pie_X',
                    label: 'Pie X de la perpendicular desde P a OA',
                    type: 'pointNear',
                    target: { kind: 'foot', p: 'P', a: 'O', b: 'A' },
                    tolerance: 0.18
                },
                {
                    id: 'pie_Y',
                    label: 'Pie Y de la perpendicular desde P a OB',
                    type: 'pointNear',
                    target: { kind: 'foot', p: 'P', a: 'O', b: 'B' },
                    tolerance: 0.18
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: '$\\angle POX \\cong \\angle POY$ y $\\angle PXO \\cong \\angle PYO$ (rectos).',
                    justificacionFija: 'Hipótesis y T1.17'
                },
                {
                    num: 2,
                    afirmacion: '$\\triangle POX \\cong \\triangle POY$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T3.9 (LAA) con $OP$ común',
                    opciones: [
                        'T3.9 (LAA) con $OP$ común',
                        'LAL',
                        'T2.9 (LLL)',
                        'SP (separación del plano)'
                    ]
                },
                {
                    num: 3,
                    afirmacion: '$PX = PY$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'Paso 2 (lados correspondientes)',
                    opciones: [
                        'Paso 2 (lados correspondientes)',
                        'T2.10 (mediatriz)',
                        'PL (par lineal)',
                        'R (Postulado de la regla)'
                    ]
                }
            ]
        },

        // ==================== RETO 71 (Cap. 7 — T3.16) ====================
        {
            id: 'E71',
            numero: 71,
            refLibro: 'T3.16 (Cap. 7, §3)',
            capitulo: 'cap7',
            titulo: 'La bisectriz como lugar geométrico',
            metodoCorrecto: 'BIC',
            opcionesMetodo: ['BIC', 'DIR', 'EXU', 'CAS'],
            enunciado: 'El punto $P$ del interior de $\\angle AOB$ equidista de los lados. Trace la bisectriz del ángulo y verifique que pasa por $P$; complete la demostración del bicondicional.',
            hipotesis: '$P$ en el interior de $\\angle AOB$.',
            tesis: '$P$ en la bisectriz $\\Leftrightarrow d(P, \\overleftrightarrow{OA}) = d(P, \\overleftrightarrow{OB})$.',
            consignaGeoGebra: 'Traza la bisectriz de $\\angle AOB$ y comprueba (con «Distancia» a cada lado) que $P$ equidista de los lados y pertenece a la bisectriz.',
            pistaHerramientas: 'Sugerencia GeoGebra: «Bisectriz» con $A$, $O$, $B$; «Distancia o Longitud» desde $P$ a cada rayo.',
            coordSystem: [-2, 5.5, -2, 4.5],
            initialCommands: [
                'O = (0, 0)',
                'A = (4, 0)',
                'B = (1.5, 2.5981)',
                'rOA = Ray(O, A)',
                'rOB = Ray(O, B)',
                'P = (2.2, 1.27)'
            ],
            fixedObjects: ['O', 'A', 'B', 'P'],
            initialStyles: {
                rOA: { color: [37, 99, 235], thickness: 3 },
                rOB: { color: [37, 99, 235], thickness: 3 }
            },
            guideCommands: [
                'bis_g = AngleBisector(A, O, B)'
            ],
            checks: [
                {
                    id: 'bisector_O',
                    label: 'Bisectriz de ∠AOB (pasa por P)',
                    type: 'linearThroughTwo',
                    p1: { kind: 'point', name: 'O' },
                    p2: { kind: 'bisectorPoint', b: 'A', vertex: 'O', c: 'B', dist: 2.0 },
                    tolerance: 0.14
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: '($\\Rightarrow$) Si $P$ está en la bisectriz, equidista de los lados.',
                    justificacionFija: 'T3.14'
                },
                {
                    num: 2,
                    afirmacion: '($\\Leftarrow$) Si $P$ equidista de los lados, está en la bisectriz.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T3.15 (recíproco: equidistar de los lados)',
                    opciones: [
                        'T3.15 (recíproco: equidistar de los lados)',
                        'T2.10 (mediatriz)',
                        'LAL',
                        'PL (par lineal)'
                    ]
                },
                {
                    num: 3,
                    afirmacion: 'El bicondicional queda demostrado.',
                    justificacionFija: null,
                    respuestaCorrecta: 'Pasos 1 y 2 (doble implicación)',
                    opciones: [
                        'Pasos 1 y 2 (doble implicación)',
                        'T1.15 (opuestos por el vértice)',
                        'SP (separación del plano)',
                        'I1 (Incidencia 1)'
                    ]
                }
            ]
        },

        // ==================== RETO 72 (Cap. 7 — T3.21) ====================
        {
            id: 'E72',
            numero: 72,
            refLibro: 'T3.21 (Cap. 7, §3)',
            capitulo: 'cap7',
            titulo: 'La perpendicular es el camino más corto',
            metodoCorrecto: 'DIR',
            opcionesMetodo: ['DIR', 'RA', 'CON', 'CR'],
            enunciado: 'Desde $P \\notin \\ell$, marque el pie $Q$ de la perpendicular y un punto oblicuo $R \\in \\ell$; compare $PR$ con $PQ$ y demuestre que la perpendicular es el camino más corto.',
            hipotesis: '$\\seg{PQ} \\perp \\ell$; $R \\in \\ell$, $R \\neq Q$.',
            tesis: '$PR > PQ$.',
            consignaGeoGebra: 'Marca el pie $Q$ de la perpendicular desde $P$ hasta $\\ell$, marca $R$ sobre $\\ell$ (distinto de $Q$) y comprueba con «Distancia» que $PR > PQ$.',
            pistaHerramientas: 'Sugerencia GeoGebra: «Perpendicular» desde $P$ a $\\ell$ y «Intersección» para el pie $Q$; «Punto» sobre $\\ell$ para $R$.',
            coordSystem: [-5, 5, -2.5, 4],
            initialCommands: [
                'L1 = (-3, 0)',
                'L2 = (3, 0)',
                'l = Line(L1, L2)',
                'P = (0.5, 2.4)'
            ],
            fixedObjects: ['L1', 'L2', 'P'],
            initialStyles: {
                l: { color: [37, 99, 235], thickness: 3 }
            },
            guideCommands: [
                'p_g = Perpendicular(P, l)',
                'Q_g = Intersect(p_g, l)',
                'R_g = (1.8, 0)',
                'sPR_g = Segment(P, R_g)'
            ],
            checks: [
                {
                    id: 'pie_Q',
                    label: 'Pie Q de la perpendicular desde P a ℓ',
                    type: 'pointNear',
                    target: { kind: 'foot', p: 'P', a: 'L1', b: 'L2' },
                    tolerance: 0.18
                },
                {
                    id: 'punto_R',
                    label: 'Punto R sobre ℓ (oblicuo, distinto de Q)',
                    type: 'pointNear',
                    target: { kind: 'lerp', a: 'L1', b: 'L2', t: 0.8 },
                    tolerance: 0.35
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: '$\\triangle PQR$ es rectángulo en $Q$.',
                    justificacionFija: 'Hipótesis ($\\seg{PQ} \\perp \\ell$)'
                },
                {
                    num: 2,
                    afirmacion: '$PR > PQ$ (la hipotenusa es el lado mayor).',
                    justificacionFija: null,
                    respuestaCorrecta: 'T3.20 (la hipotenusa es el lado mayor)',
                    opciones: [
                        'T3.20 (la hipotenusa es el lado mayor)',
                        'T2.2 (isósceles)',
                        'PL (par lineal)',
                        'I1 (Incidencia 1)'
                    ]
                }
            ]
        },

        // ==================== RETO 73 (Cap. 7 — T3.24) ====================
        {
            id: 'E73',
            numero: 73,
            refLibro: 'T3.24 (Cap. 7, §3)',
            capitulo: 'cap7',
            titulo: 'La diferencia de dos lados',
            metodoCorrecto: 'CAS',
            opcionesMetodo: ['CAS', 'DIR', 'RA', 'IND'],
            enunciado: 'En $\\triangle ABC$ con $AB > AC$, marque sobre $\\overline{AB}$ el punto $D$ con $AD = AC$; verifique que $DB = AB - AC < AC$ y complete la prueba por casos de $|AB - BC| < AC$.',
            hipotesis: '$\\triangle ABC$.',
            tesis: '$|AB - BC| < AC$ (cada lado supera a la diferencia de los otros dos).',
            consignaGeoGebra: 'Marca el punto $D$ sobre el lado $\\overline{AB}$ con $AD = AC$ (circunferencia de centro $A$ y radio $AC$).',
            pistaHerramientas: 'Sugerencia GeoGebra: «Circunferencia (centro-radio)» con centro $A$ y radio $AC$; la intersección con $\\overline{AB}$ es $D$.',
            coordSystem: [-3, 6, -2.5, 4],
            initialCommands: [
                'A = (0, 0)',
                'B = (4, 0)',
                'C = (1, 2.2)',
                'triABC = Polygon(A, B, C)'
            ],
            fixedObjects: ['A', 'B', 'C'],
            initialStyles: {
                triABC: { color: [37, 99, 235], thickness: 3 }
            },
            guideCommands: [
                'D_g = A + UnitVector(B - A) * Distance(A, C)'
            ],
            checks: [
                {
                    id: 'punto_D',
                    label: 'Punto D sobre AB con AD = AC',
                    type: 'pointNear',
                    target: { kind: 'pointOnRayAtDist', origin: 'A', through: 'B', distFrom: 'A', distTo: 'C' },
                    tolerance: 0.2
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: '$AB < AC + BC$, luego $AB - BC < AC$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T3.23 (desigualdad triangular)',
                    opciones: [
                        'T3.23 (desigualdad triangular)',
                        'T3.2 (ángulo externo)',
                        'PL (par lineal)',
                        'I2 (Incidencia 2)'
                    ]
                },
                {
                    num: 2,
                    afirmacion: '$BC < AB + AC$, luego $BC - AB < AC$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T3.23 (desigualdad triangular)',
                    opciones: [
                        'T3.23 (desigualdad triangular)',
                        'T2.2 (isósceles)',
                        'R (Postulado de la regla)',
                        'T1.6 (punto medio)'
                    ]
                },
                {
                    num: 3,
                    afirmacion: '$|AB - BC| < AC$.',
                    justificacionFija: 'Pasos 1 y 2 (CAS según el signo de $AB - BC$)'
                }
            ]
        },

        // ==================== RETO 74 (Cap. 7 — T3.26) ====================
        {
            id: 'E74',
            numero: 74,
            refLibro: 'T3.26 (Cap. 7, §3)',
            capitulo: 'cap7',
            titulo: 'Teorema de la bisagra',
            metodoCorrecto: 'CON',
            opcionesMetodo: ['CON', 'DIR', 'RA', 'EXU'],
            enunciado: 'Con $AB = DE$, $AC = DF$ y $\\angle A > \\angle D$, la bisagra «se abre»: $BC > EF$. Copie el ángulo menor dentro de $\\angle BAC$: marque $K$ interior con $AK = AC$ y $\\angle BAK \\cong \\angle D$.',
            hipotesis: '$AB = DE$, $AC = DF$, $m\\angle A > m\\angle D$.',
            tesis: '$BC > EF$.',
            consignaGeoGebra: 'Marca el punto $K$ en el interior de $\\angle BAC$ con $AK = AC$ y $\\angle BAK$ igual al ángulo menor (rota $C$ alrededor de $A$ hacia $B$); traza $\\seg{BK}$.',
            pistaHerramientas: 'Sugerencia GeoGebra: «Rotar» el punto $C$ alrededor de $A$ unos $-25^\\circ$, o «Circunferencia (centro-radio)» con centro $A$ y radio $AC$ y un punto interior.',
            coordSystem: [-3, 6, -2.5, 4.5],
            initialCommands: [
                'A = (0, 0)',
                'B = (4, 0)',
                'C = (1.2, 2.6)',
                'triABC = Polygon(A, B, C)'
            ],
            fixedObjects: ['A', 'B', 'C'],
            initialStyles: {
                triABC: { color: [37, 99, 235], thickness: 3 }
            },
            guideCommands: [
                'K_g = Rotate(C, -25°)',
                'sBK_g = Segment(B, K_g)'
            ],
            checks: [
                {
                    id: 'punto_K',
                    label: 'Punto K interior a ∠BAC con AK = AC',
                    type: 'pointNear',
                    target: { kind: 'rotatedPoint', center: 'A', through: 'C', angleDeg: -25 },
                    tolerance: 0.22
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: 'Sea $\\overrightarrow{AK}$ del lado de $C$ con $\\angle BAK \\cong \\angle D$ y $AK = DF = AC$; $K$ es interior a $\\angle BAC$.',
                    justificacionFija: 'T, T1.5 y TI'
                },
                {
                    num: 2,
                    afirmacion: '$\\triangle ABK \\cong \\triangle DEF$, luego $BK = EF$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'LAL',
                    opciones: [
                        'LAL',
                        'T2.9 (LLL)',
                        'SP (separación del plano)',
                        'T1.15 (opuestos por el vértice)'
                    ]
                },
                {
                    num: 3,
                    afirmacion: 'Caso $K \\in \\seg{BC}$: $BK < BC$, luego $EF < BC$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T1.4 (la parte es menor que el todo)',
                    opciones: [
                        'T1.4 (la parte es menor que el todo)',
                        'T3.23 (desigualdad triangular)',
                        'T2.2 (isósceles)',
                        'I1 (Incidencia 1)'
                    ]
                },
                {
                    num: 4,
                    afirmacion: 'Caso $K \\notin \\seg{BC}$: la bisectriz de $\\angle KAC$ corta a $\\seg{BC}$ en $L$, $\\triangle AKL \\cong \\triangle ACL$ y $BC = BL + LK > BK = EF$.',
                    justificacionFija: 'T1.22, T3.1, LAL, E y T3.23 en $\\triangle BKL$'
                }
            ]
        },

        // ==================== RETO 75 (Cap. 8 — T4.1) ====================
        {
            id: 'E75',
            numero: 75,
            refLibro: 'T4.1 (Cap. 8, §4)',
            capitulo: 'cap8',
            titulo: 'Alternos internos congruentes dan paralelas',
            metodoCorrecto: 'RA',
            opcionesMetodo: ['RA', 'DIR', 'CON', 'CEJ'],
            enunciado: 'La transversal corta a $\\ell$ en $A$ y pasa por $P$. Traza por $P$ la recta que forma con ella un ángulo alterno interno congruente (la paralela a $\\ell$) y demuestre que las rectas no se cortan.',
            hipotesis: '$t$ corta a $\\ell$ en $A$ y a $m$ en $B$; $\\angle CAB \\cong \\angle DBA$ (alternos internos).',
            tesis: '$\\ell \\parallel m$.',
            consignaGeoGebra: 'Traza por $P$ la recta $m$ paralela a $\\ell$ (copiando el ángulo alterno interno con la transversal $t$).',
            pistaHerramientas: 'Sugerencia GeoGebra: «Paralela» desde $P$ a la recta $\\ell$; comprueba con «Ángulo» que los alternos internos son congruentes.',
            coordSystem: [-5, 5, -3.5, 4],
            initialCommands: [
                'A1 = (-3, 1.5)',
                'A2 = (3, 1.5)',
                'l = Line(A1, A2)',
                'A = (-1, 1.5)',
                'P = (0.5, -1.5)',
                't = Line(A, P)'
            ],
            fixedObjects: ['A1', 'A2', 'A', 'P'],
            initialStyles: {
                l: { color: [37, 99, 235], thickness: 3 },
                t: { color: [217, 119, 6], thickness: 2 }
            },
            guideCommands: [
                'm_g = ParallelLine(P, l)'
            ],
            checks: [
                {
                    id: 'paralela_P',
                    label: 'Recta m por P paralela a ℓ (alternos internos congruentes)',
                    type: 'linearThroughTwo',
                    p1: { kind: 'point', name: 'P' },
                    p2: { kind: 'parallelOffset', through: 'P', dirFrom: 'A1', dirTo: 'A2', dist: 2.0 },
                    bidirectional: true,
                    tolerance: 0.14
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: 'Supongamos que $\\ell$ y $m$ se cortan en un punto $E$ (del lado de $C$, por ejemplo).',
                    justificacionFija: 'Negación de la tesis (RA)'
                },
                {
                    num: 2,
                    afirmacion: 'En $\\triangle ABE$, $\\angle DBA$ es ángulo externo en $B$ y $\\angle EAB = \\angle CAB$ es interior no adyacente.',
                    justificacionFija: null,
                    respuestaCorrecta: '$D\\text{-}B\\text{-}E$ y Def. ángulo externo',
                    opciones: [
                        '$D\\text{-}B\\text{-}E$ y Def. ángulo externo',
                        'T (Postulado del transportador)',
                        'I1 (Incidencia 1)',
                        'T2.2 (isósceles)'
                    ]
                },
                {
                    num: 3,
                    afirmacion: '$\\angle DBA > \\angle CAB$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T3.2 (teorema del ángulo externo)',
                    opciones: [
                        'T3.2 (teorema del ángulo externo)',
                        'PL (par lineal)',
                        'LAL',
                        'R (Postulado de la regla)'
                    ]
                },
                {
                    num: 4,
                    afirmacion: 'Contradicción con la hipótesis (el otro caso es simétrico): $\\ell \\parallel m$.',
                    justificacionFija: 'Hipótesis (CAS) y RA'
                }
            ]
        },

        // ==================== RETO 76 (Cap. 8 — T4.5) ====================
        {
            id: 'E76',
            numero: 76,
            refLibro: 'T4.5 (Cap. 8, §4)',
            capitulo: 'cap8',
            titulo: 'Paralelas dan alternos internos congruentes',
            metodoCorrecto: 'CON',
            opcionesMetodo: ['CON', 'DIR', 'RA', 'EXU'],
            enunciado: 'Con $\\ell \\parallel m$ y la transversal $t$ que las corta en $A$ y $B$, construya por $B$ la recta $m\'$ que forma un ángulo alterno interno congruente con $\\angle CAB$ y demuestre que $m\' = m$ (aquí sí se necesita Playfair).',
            hipotesis: '$\\ell \\parallel m$, $\\ell \\neq m$; transversal $t$ en $A \\in \\ell$, $B \\in m$.',
            tesis: '$\\angle CAB \\cong \\angle DBA$.',
            consignaGeoGebra: 'Traza por $B$ la recta $m\'$ que forma con $t$ un ángulo alterno interno congruente con $\\angle CAB$; comprueba que coincide con $m$.',
            pistaHerramientas: 'Sugerencia GeoGebra: «Paralela» desde $B$ a $\\ell$ (por T4.1, esa es la recta del ángulo alterno interno congruente).',
            coordSystem: [-5, 5, -3.5, 4],
            initialCommands: [
                'A1 = (-3.5, 1.5)',
                'A2 = (3.5, 1.5)',
                'l = Line(A1, A2)',
                'B1 = (-3.5, -1)',
                'B2 = (3.5, -1)',
                'm = Line(B1, B2)',
                'A = (-1, 1.5)',
                'B = (1, -1)',
                't = Line(A, B)'
            ],
            fixedObjects: ['A1', 'A2', 'B1', 'B2', 'A', 'B'],
            initialStyles: {
                l: { color: [37, 99, 235], thickness: 3 },
                m: { color: [37, 99, 235], thickness: 3 },
                t: { color: [217, 119, 6], thickness: 2 }
            },
            guideCommands: [
                'mp_g = ParallelLine(B, l)'
            ],
            checks: [
                {
                    id: 'paralela_B',
                    label: 'Recta m\' por B con ángulo alterno interno congruente (= m)',
                    type: 'linearThroughTwo',
                    p1: { kind: 'point', name: 'B' },
                    p2: { kind: 'parallelOffset', through: 'B', dirFrom: 'A1', dirTo: 'A2', dist: 2.0 },
                    bidirectional: true,
                    tolerance: 0.14
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: 'Sea $m\'$ la recta por $B$ que forma con $t$ un ángulo alterno interno congruente con $\\angle CAB$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T (Postulado del transportador)',
                    opciones: [
                        'T (Postulado del transportador)',
                        'R (Postulado de la regla)',
                        'I2 (Incidencia 2)',
                        'PL (par lineal)'
                    ]
                },
                {
                    num: 2,
                    afirmacion: '$m\' \\parallel \\ell$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T4.1 (alternos internos congruentes)',
                    opciones: [
                        'T4.1 (alternos internos congruentes)',
                        'T4.12 (suma 180°)',
                        'LAL',
                        'SP (separación del plano)'
                    ]
                },
                {
                    num: 3,
                    afirmacion: '$m$ y $m\'$ pasan por $B \\notin \\ell$ y son paralelas a $\\ell$: $m\' = m$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'P (Playfair: unicidad de la paralela)',
                    opciones: [
                        'P (Playfair: unicidad de la paralela)',
                        'I1 (Incidencia 1)',
                        'T1.23 (perpendicular por un punto)',
                        'T3.2 (ángulo externo)'
                    ]
                },
                {
                    num: 4,
                    afirmacion: '$\\angle DBA \\cong \\angle CAB$.',
                    justificacionFija: 'Pasos 1 y 3'
                }
            ]
        },

        // ==================== RETO 77 (Cap. 8 — T4.10) ====================
        {
            id: 'E77',
            numero: 77,
            refLibro: 'T4.10 (Cap. 8, §4)',
            capitulo: 'cap8',
            titulo: 'Perpendicular a una de dos paralelas',
            metodoCorrecto: 'DIR',
            opcionesMetodo: ['DIR', 'RA', 'CAS', 'BIC'],
            enunciado: 'Con $\\ell \\parallel m$, trace por $P \\in m$ la perpendicular $n$ a $\\ell$ y demuestre que $n$ también es perpendicular a $m$.',
            hipotesis: '$\\ell \\parallel m$; $n \\perp \\ell$.',
            tesis: '$n \\perp m$.',
            consignaGeoGebra: 'Traza la recta $n$ perpendicular a $\\ell$ que pasa por el punto $P$ de $m$; comprueba con «Ángulo» que también corta a $m$ en ángulo recto.',
            pistaHerramientas: 'Sugerencia GeoGebra: «Perpendicular» desde $P$ a la recta $\\ell$.',
            coordSystem: [-5, 5, -3.5, 4],
            initialCommands: [
                'A1 = (-3.5, 1.5)',
                'A2 = (3.5, 1.5)',
                'l = Line(A1, A2)',
                'B1 = (-3.5, -1)',
                'B2 = (3.5, -1)',
                'm = Line(B1, B2)',
                'P = (0.5, -1)'
            ],
            fixedObjects: ['A1', 'A2', 'B1', 'B2', 'P'],
            initialStyles: {
                l: { color: [37, 99, 235], thickness: 3 },
                m: { color: [37, 99, 235], thickness: 3 }
            },
            guideCommands: [
                'n_g = Perpendicular(P, l)'
            ],
            checks: [
                {
                    id: 'perp_n',
                    label: 'Recta n perpendicular a ℓ por P (también ⊥ m)',
                    type: 'linearThroughTwo',
                    p1: { kind: 'point', name: 'P' },
                    p2: { kind: 'perpOffset', through: 'P', dirFrom: 'A1', dirTo: 'A2', dist: 2.0 },
                    bidirectional: true,
                    tolerance: 0.14
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: 'Si $\\ell = m$ es inmediato; si no, $n$ corta a $m$.',
                    justificacionFija: 'T4.9 (la que corta a una paralela corta a la otra)'
                },
                {
                    num: 2,
                    afirmacion: '$n$ es transversal; el alterno interno en $m$ del ángulo recto en $\\ell$ es recto.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T4.5 (paralelas: alternos internos congruentes)',
                    opciones: [
                        'T4.5 (paralelas: alternos internos congruentes)',
                        'T3.2 (ángulo externo)',
                        'PL (par lineal)',
                        'I1 (Incidencia 1)'
                    ]
                },
                {
                    num: 3,
                    afirmacion: '$n \\perp m$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'Def. perpendicular (T1.19)',
                    opciones: [
                        'Def. perpendicular (T1.19)',
                        'T2.2 (isósceles)',
                        'LAL',
                        'R (Postulado de la regla)'
                    ]
                }
            ]
        },

        // ==================== RETO 78 (Cap. 8 — T4.13) ====================
        {
            id: 'E78',
            numero: 78,
            refLibro: 'T4.13 (Cap. 8, §4)',
            capitulo: 'cap8',
            titulo: 'El ángulo externo es la suma',
            metodoCorrecto: 'DIR',
            opcionesMetodo: ['DIR', 'CON', 'RA', 'CEJ'],
            enunciado: 'Prolongue el lado $\\overline{BC}$ más allá de $C$ y demuestre que el ángulo externo $\\angle ACD$ mide la suma de los dos interiores no adyacentes.',
            hipotesis: '$B\\text{-}C\\text{-}D$ en $\\triangle ABC$.',
            tesis: '$m\\angle ACD = m\\angle A + m\\angle B$.',
            consignaGeoGebra: 'Marca el punto $D$ sobre la prolongación de $\\overline{BC}$ más allá de $C$ (con $CD = BC$) y traza el rayo $\\overrightarrow{CD}$.',
            pistaHerramientas: 'Sugerencia GeoGebra: «Semirrecta» desde $B$ por $C$; «Circunferencia (centro-radio)» con centro $C$ y radio $BC$.',
            coordSystem: [-4, 7, -2.5, 4],
            initialCommands: [
                'A = (0.5, 2.5)',
                'B = (-1, 0)',
                'C = (2, 0)',
                'triABC = Polygon(A, B, C)'
            ],
            fixedObjects: ['A', 'B', 'C'],
            initialStyles: {
                triABC: { color: [37, 99, 235], thickness: 3 }
            },
            guideCommands: [
                'D_g = C + UnitVector(C - B) * Distance(B, C)'
            ],
            checks: [
                {
                    id: 'punto_D',
                    label: 'Punto D en la prolongación de BC (ángulo externo ∠ACD)',
                    type: 'pointNear',
                    target: { kind: 'pointOnRayBeyond', from: 'B', through: 'C', distFrom: 'B', distTo: 'C' },
                    tolerance: 0.25
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: '$m\\angle ACD = 180 - m\\angle C$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'PL (par lineal)',
                    opciones: [
                        'PL (par lineal)',
                        'AA (adición de ángulos)',
                        'T (Postulado del transportador)',
                        'I2 (Incidencia 2)'
                    ]
                },
                {
                    num: 2,
                    afirmacion: '$m\\angle A + m\\angle B = 180 - m\\angle C$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T4.12 (suma de los ángulos del triángulo)',
                    opciones: [
                        'T4.12 (suma de los ángulos del triángulo)',
                        'T3.2 (ángulo externo)',
                        'LAL',
                        'SP (separación del plano)'
                    ]
                },
                {
                    num: 3,
                    afirmacion: '$m\\angle ACD = m\\angle A + m\\angle B$.',
                    justificacionFija: 'Pasos 1 y 2'
                }
            ]
        },

        // ==================== RETO 79 (Cap. 8 — T4.15) ====================
        {
            id: 'E79',
            numero: 79,
            refLibro: 'T4.15 (Cap. 8, §4)',
            capitulo: 'cap8',
            titulo: 'Los ángulos del equilátero miden 60°',
            metodoCorrecto: 'DIR',
            opcionesMetodo: ['DIR', 'CON', 'EXU', 'IND'],
            enunciado: 'Construya el triángulo equilátero sobre $\\overline{AB}$ con regla y compás, verifique con «Ángulo» que cada ángulo mide $60^\\circ$ y complete la demostración.',
            hipotesis: '$AB = BC = CA$.',
            tesis: '$m\\angle A = m\\angle B = m\\angle C = 60$.',
            consignaGeoGebra: 'Construye el vértice $C$ del triángulo equilátero sobre $\\overline{AB}$ (circunferencias de centro $A$ y $B$ con radio $AB$; elige la intersección superior).',
            pistaHerramientas: 'Sugerencia GeoGebra: «Circunferencia (centro-radio)» con centro $A$ y radio $AB$, y con centro $B$ y radio $AB$; «Intersección» superior.',
            coordSystem: [-4, 4, -2.5, 4.5],
            initialCommands: [
                'A = (-1.5, 0)',
                'B = (1.5, 0)',
                'sAB = Segment(A, B)'
            ],
            fixedObjects: ['A', 'B'],
            initialStyles: {
                sAB: { color: [37, 99, 235], thickness: 4 }
            },
            guideCommands: [
                'C_g = A + UnitVector(Rotate(B - A, 60°)) * Distance(A, B)',
                'triABC_g = Polygon(A, B, C_g)'
            ],
            checks: [
                {
                    id: 'vertice_C',
                    label: 'Vértice C del equilátero (AC = BC = AB, superior)',
                    type: 'pointNear',
                    target: { kind: 'circleCircle', c1: 'A', r1: 'B', c2: 'B', r2: 'A', which: 1 },
                    tolerance: 0.2
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: '$m\\angle A = m\\angle B = m\\angle C$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T2.3 (el equilátero es equiángulo)',
                    opciones: [
                        'T2.3 (el equilátero es equiángulo)',
                        'T2.2 (isósceles)',
                        'PL (par lineal)',
                        'I1 (Incidencia 1)'
                    ]
                },
                {
                    num: 2,
                    afirmacion: '$3\\,m\\angle A = 180$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T4.12 (suma de ángulos del triángulo)',
                    opciones: [
                        'T4.12 (suma de ángulos del triángulo)',
                        'T3.2 (ángulo externo)',
                        'LAL',
                        'SP (separación del plano)'
                    ]
                },
                {
                    num: 3,
                    afirmacion: 'Cada ángulo mide $60^\\circ$.',
                    justificacionFija: 'Paso 2 (despeje)'
                }
            ]
        },

        // ==================== RETO 80 (Cap. 8 — T4.19) ====================
        {
            id: 'E80',
            numero: 80,
            refLibro: 'T4.19 (Cap. 8, §4)',
            capitulo: 'cap8',
            titulo: 'Los ángulos de un polígono convexo (inducción)',
            metodoCorrecto: 'IND',
            opcionesMetodo: ['IND', 'DIR', 'CAS', 'RA'],
            enunciado: 'La suma de los ángulos de un polígono convexo de $n$ lados es $(n-2)\\cdot 180$. Trace las diagonales desde $A_1$ que triangulan el pentágono y complete la prueba por inducción.',
            hipotesis: '$A_1A_2\\dots A_n$ convexo, $n \\ge 3$.',
            tesis: '$S_n = (n-2) \\cdot 180$.',
            consignaGeoGebra: 'Traza las diagonales $\\seg{A_1A_3}$ y $\\seg{A_1A_4}$ del pentágono: queda dividido en tres triángulos.',
            pistaHerramientas: 'Sugerencia GeoGebra: «Segmento» de $A_1$ a $A_3$ y de $A_1$ a $A_4$.',
            coordSystem: [-4.5, 4.5, -3.5, 4],
            initialCommands: [
                'A1 = (0, 2.2)',
                'A2 = (2.1, 0.7)',
                'A3 = (1.3, -1.8)',
                'A4 = (-1.3, -1.8)',
                'A5 = (-2.1, 0.7)',
                'pent = Polygon(A1, A2, A3, A4, A5)'
            ],
            fixedObjects: ['A1', 'A2', 'A3', 'A4', 'A5'],
            initialStyles: {
                pent: { color: [37, 99, 235], thickness: 3 }
            },
            guideCommands: [
                'd13_g = Segment(A1, A3)',
                'd14_g = Segment(A1, A4)'
            ],
            checks: [
                {
                    id: 'diagonal_13',
                    label: 'Diagonal A₁A₃',
                    type: 'linearThroughTwo',
                    p1: { kind: 'point', name: 'A1' },
                    p2: { kind: 'point', name: 'A3' },
                    tolerance: 0.14
                },
                {
                    id: 'diagonal_14',
                    label: 'Diagonal A₁A₄',
                    type: 'linearThroughTwo',
                    p1: { kind: 'point', name: 'A1' },
                    p2: { kind: 'point', name: 'A4' },
                    tolerance: 0.14
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: 'Base, $n = 3$: $S_3 = 180 = (3-2) \\cdot 180$.',
                    justificacionFija: 'T4.12'
                },
                {
                    num: 2,
                    afirmacion: 'Hipótesis de inducción: $S_k = (k-2) \\cdot 180$.',
                    justificacionFija: 'Hipótesis de inducción'
                },
                {
                    num: 3,
                    afirmacion: 'La diagonal $\\seg{A_1A_3}$ divide el polígono de $k+1$ lados en $\\triangle A_1A_2A_3$ y un polígono convexo de $k$ lados.',
                    justificacionFija: 'Def. convexo'
                },
                {
                    num: 4,
                    afirmacion: 'Los ángulos en $A_1$ y $A_3$ se reparten entre las dos piezas.',
                    justificacionFija: null,
                    respuestaCorrecta: 'AA (adición de ángulos)',
                    opciones: [
                        'AA (adición de ángulos)',
                        'PL (par lineal)',
                        'T (Postulado del transportador)',
                        'I2 (Incidencia 2)'
                    ]
                },
                {
                    num: 5,
                    afirmacion: '$S_{k+1} = 180 + (k-2) \\cdot 180 = ((k+1)-2) \\cdot 180$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T4.12 e hipótesis de inducción',
                    opciones: [
                        'T4.12 e hipótesis de inducción',
                        'T4.18 (cuadrilátero 360°)',
                        'LAL',
                        'SP (separación del plano)'
                    ]
                },
                {
                    num: 6,
                    afirmacion: '$S_n = (n-2) \\cdot 180$ para todo $n \\ge 3$.',
                    justificacionFija: 'Principio de inducción'
                }
            ]
        },

        // ==================== RETO 81 (Cap. 8 — T4.21) ====================
        {
            id: 'E81',
            numero: 81,
            refLibro: 'T4.21 (Cap. 8, §4)',
            capitulo: 'cap8',
            titulo: 'El ángulo del polígono regular',
            metodoCorrecto: 'DIR',
            opcionesMetodo: ['DIR', 'CON', 'EXU', 'CAS'],
            enunciado: 'Cada ángulo interior de un polígono regular de $n$ lados mide $\\frac{(n-2)\\cdot 180}{n}$. Construya el lado siguiente del pentágono regular ($108^\\circ$) sobre $\\overline{AB}$ y complete la prueba.',
            hipotesis: 'Polígono regular (convexo, ángulos congruentes) de $n$ lados.',
            tesis: '$a = \\dfrac{(n-2) \\cdot 180}{n}$.',
            consignaGeoGebra: 'Marca el vértice $C$ del pentágono regular con $BC = AB$ y $\\angle ABC = 108^\\circ$ (rota $A$ alrededor de $B$ unos $-108^\\circ$).',
            pistaHerramientas: 'Sugerencia GeoGebra: «Rotar» el punto $A$ alrededor de $B$ con ángulo $-108^\\circ$ (sentido horario), o usa la herramienta «Polígono regular».',
            coordSystem: [-5, 5, -2.5, 5],
            initialCommands: [
                'A = (-1.5, 0)',
                'B = (1.5, 0)',
                'sAB = Segment(A, B)'
            ],
            fixedObjects: ['A', 'B'],
            initialStyles: {
                sAB: { color: [37, 99, 235], thickness: 4 }
            },
            guideCommands: [
                'C_g = Rotate(A, -108°, B)',
                'sBC_g = Segment(B, C_g)'
            ],
            checks: [
                {
                    id: 'vertice_C',
                    label: 'Vértice C con BC = AB y ∠ABC = 108°',
                    type: 'pointNear',
                    target: { kind: 'rotatedPoint', center: 'B', through: 'A', angleDeg: -108 },
                    tolerance: 0.22
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: '$n \\cdot a = (n-2) \\cdot 180$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T4.19 y ángulos congruentes',
                    opciones: [
                        'T4.19 y ángulos congruentes',
                        'T4.12 (triángulo)',
                        'PL (par lineal)',
                        'I1 (Incidencia 1)'
                    ]
                },
                {
                    num: 2,
                    afirmacion: '$a = \\dfrac{(n-2) \\cdot 180}{n}$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'Paso 1 (despeje)',
                    opciones: [
                        'Paso 1 (despeje)',
                        'T3.2 (ángulo externo)',
                        'LAL',
                        'SP (separación del plano)'
                    ]
                }
            ]
        },

        // ==================== RETO 82 (Cap. 8 — T4.23) ====================
        {
            id: 'E82',
            numero: 82,
            refLibro: 'T4.23 (Cap. 8, §4)',
            capitulo: 'cap8',
            titulo: 'Puntos equidistantes determinan una paralela',
            metodoCorrecto: 'CON',
            opcionesMetodo: ['CON', 'DIR', 'BIC', 'RA'],
            enunciado: '$P$ y $Q$ están del mismo lado de $\\ell$ y a la misma distancia de ella. Traza $\\overleftrightarrow{PQ}$ y demuestre que es paralela a $\\ell$ (cuadrilátero de Saccheri).',
            hipotesis: '$P, Q$ del mismo lado de $\\ell$; $PP\' = QQ\'$ (pies en $\\ell$).',
            tesis: '$\\overleftrightarrow{PQ} \\parallel \\ell$.',
            consignaGeoGebra: 'Marca los pies $P\'$ y $Q\'$ de las perpendiculares desde $P$ y $Q$ hasta $\\ell$, y traza la recta $\\overleftrightarrow{PQ}$.',
            pistaHerramientas: 'Sugerencia GeoGebra: «Perpendicular» desde $P$ y desde $Q$ a $\\ell$; «Intersección» para los pies; «Recta» por $P$ y $Q$.',
            coordSystem: [-5, 5, -2.5, 4],
            initialCommands: [
                'L1 = (-3, 0)',
                'L2 = (3, 0)',
                'l = Line(L1, L2)',
                'P = (-1, 1.8)',
                'Q = (1.5, 1.8)'
            ],
            fixedObjects: ['L1', 'L2', 'P', 'Q'],
            initialStyles: {
                l: { color: [37, 99, 235], thickness: 3 }
            },
            guideCommands: [
                'pP_g = Perpendicular(P, l)',
                'pQ_g = Perpendicular(Q, l)',
                'Pp_g = Intersect(pP_g, l)',
                'Qp_g = Intersect(pQ_g, l)',
                'lPQ_g = Line(P, Q)'
            ],
            checks: [
                {
                    id: 'pie_Pp',
                    label: 'Pie P\' de la perpendicular desde P a ℓ',
                    type: 'pointNear',
                    target: { kind: 'foot', p: 'P', a: 'L1', b: 'L2' },
                    tolerance: 0.18
                },
                {
                    id: 'pie_Qp',
                    label: 'Pie Q\' de la perpendicular desde Q a ℓ',
                    type: 'pointNear',
                    target: { kind: 'foot', p: 'Q', a: 'L1', b: 'L2' },
                    tolerance: 0.18
                },
                {
                    id: 'line_PQ',
                    label: 'Recta PQ paralela a ℓ',
                    type: 'linearThroughTwo',
                    p1: { kind: 'point', name: 'P' },
                    p2: { kind: 'point', name: 'Q' },
                    bidirectional: true,
                    tolerance: 0.14
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: '$\\triangle PP\'Q\' \\cong \\triangle QQ\'P\'$, luego $PQ\' = QP\'$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'LAL: $PP\' = QQ\'$, rectos, $P\'Q\'$ común',
                    opciones: [
                        'LAL: $PP\' = QQ\'$, rectos, $P\'Q\'$ común',
                        'T2.9 (LLL)',
                        'SP (separación del plano)',
                        'T1.6 (punto medio)'
                    ]
                },
                {
                    num: 2,
                    afirmacion: '$\\triangle PQQ\' \\cong \\triangle QPP\'$, luego $\\angle PQQ\' \\cong \\angle QPP\'$.',
                    justificacionFija: 'T2.9: $PQ$ común, $QQ\' = PP\'$, $Q\'P = P\'Q$'
                },
                {
                    num: 3,
                    afirmacion: 'En $P\'Q\'QP$ (convexo): $90 + 90 + m\\angle Q + m\\angle P = 360$ con $\\angle P \\cong \\angle Q$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T4.18 (ángulos del cuadrilátero)',
                    opciones: [
                        'T4.18 (ángulos del cuadrilátero)',
                        'T4.12 (triángulo)',
                        'PL (par lineal)',
                        'I2 (Incidencia 2)'
                    ]
                },
                {
                    num: 4,
                    afirmacion: '$\\angle QPP\'$ es recto; $\\overleftrightarrow{PQ}$ y $\\ell$ son perpendiculares a $\\overleftrightarrow{PP\'}$: $\\overleftrightarrow{PQ} \\parallel \\ell$.',
                    justificacionFija: 'Paso 3 y T4.4'
                }
            ]
        },

        // ==================== RETO 83 (Cap. 8 — T4.24) ====================
        {
            id: 'E83',
            numero: 83,
            refLibro: 'T4.24 (Cap. 8, §4)',
            capitulo: 'cap8',
            titulo: 'La paralela como lugar geométrico',
            metodoCorrecto: 'BIC',
            opcionesMetodo: ['BIC', 'DIR', 'EXU', 'CON'],
            enunciado: 'El conjunto de puntos del semiplano $H$ a distancia $2$ de $\\ell$ es una recta paralela. Trace esa recta por $P_0$ y demuestre la igualdad de conjuntos por doble inclusión.',
            hipotesis: '$\\ell$, semiplano $H$, $d = 2 > 0$; $P_0 \\in H$ con $d(P_0, \\ell) = 2$.',
            tesis: '$\\{X \\in H : d(X, \\ell) = 2\\} = m$, la paralela a $\\ell$ por $P_0$.',
            consignaGeoGebra: 'Traza la paralela a $\\ell$ por $P_0$ (todos sus puntos están a distancia $2$ de $\\ell$; verifica con «Distancia»).',
            pistaHerramientas: 'Sugerencia GeoGebra: «Paralela» desde $P_0$ a la recta $\\ell$.',
            coordSystem: [-5, 5, -2.5, 4.5],
            initialCommands: [
                'L1 = (-3, 0)',
                'L2 = (3, 0)',
                'l = Line(L1, L2)',
                'P0 = (-1, 2)'
            ],
            fixedObjects: ['L1', 'L2', 'P0'],
            initialStyles: {
                l: { color: [37, 99, 235], thickness: 3 }
            },
            guideCommands: [
                'm_g = ParallelLine(P0, l)'
            ],
            checks: [
                {
                    id: 'paralela_P0',
                    label: 'Paralela a ℓ por P₀ (lugar de puntos a distancia 2)',
                    type: 'linearThroughTwo',
                    p1: { kind: 'point', name: 'P0' },
                    p2: { kind: 'parallelOffset', through: 'P0', dirFrom: 'L1', dirTo: 'L2', dist: 2.0 },
                    bidirectional: true,
                    tolerance: 0.14
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: 'Existe $P_0 \\in H$ a distancia $d$: sobre una perpendicular a $\\ell$, a distancia $d$ del pie.',
                    justificacionFija: 'T1.23 y T1.5'
                },
                {
                    num: 2,
                    afirmacion: '($\\Leftarrow$) Si $X \\in m$: $d(X, \\ell) = d(P_0, \\ell) = d$ y $X \\in H$ (pues $m$ no corta a $\\ell$).',
                    justificacionFija: null,
                    respuestaCorrecta: 'T4.22 y SP',
                    opciones: [
                        'T4.22 y SP',
                        'T4.12 (suma 180°)',
                        'LAL',
                        'I1 (Incidencia 1)'
                    ]
                },
                {
                    num: 3,
                    afirmacion: '($\\Rightarrow$) Si $X \\in H$ y $d(X, \\ell) = d$: $\\overleftrightarrow{P_0X} \\parallel \\ell$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T4.23 (puntos equidistantes determinan una paralela)',
                    opciones: [
                        'T4.23 (puntos equidistantes determinan una paralela)',
                        'T4.5 (alternos internos)',
                        'PL (par lineal)',
                        'R (Postulado de la regla)'
                    ]
                },
                {
                    num: 4,
                    afirmacion: '$\\overleftrightarrow{P_0X} = m$, luego $X \\in m$: la doble inclusión demuestra la igualdad.',
                    justificacionFija: 'P (Playfair)'
                }
            ]
        },

        // ==================== RETO 84 (Cap. 8 — T4.29) ====================
        {
            id: 'E84',
            numero: 84,
            refLibro: 'T4.29 (Cap. 8, §4)',
            capitulo: 'cap8',
            titulo: 'El triángulo 30–60–90',
            metodoCorrecto: 'DIR',
            opcionesMetodo: ['DIR', 'CON', 'EXU', 'RA'],
            enunciado: 'En el triángulo rectángulo con $\\angle A = 30^\\circ$, trace la mediana de la hipotenusa y demuestre que el cateto opuesto al ángulo de $30^\\circ$ mide la mitad de la hipotenusa.',
            hipotesis: '$\\angle C$ recto, $m\\angle A = 30$.',
            tesis: '$BC = \\frac{1}{2}AB$.',
            consignaGeoGebra: 'Marca el punto medio $M$ de la hipotenusa $\\overline{AB}$ y traza la mediana $\\seg{CM}$; comprueba con «Distancia» que $\\triangle MBC$ es equilátero.',
            pistaHerramientas: 'Sugerencia GeoGebra: «Medio o Centro» sobre $\\overline{AB}$; «Segmento» desde $C$ hasta $M$.',
            coordSystem: [-3, 5, -2.5, 4.5],
            initialCommands: [
                'C = (0, 0)',
                'A = (0, 3)',
                'B = (1.7321, 0)',
                'triABC = Polygon(A, B, C)'
            ],
            fixedObjects: ['A', 'B', 'C'],
            initialStyles: {
                triABC: { color: [37, 99, 235], thickness: 3 }
            },
            guideCommands: [
                'M_g = Midpoint(A, B)',
                'mCM_g = Segment(C, M_g)'
            ],
            checks: [
                {
                    id: 'mid_AB',
                    label: 'Punto medio M de la hipotenusa AB',
                    type: 'pointNear',
                    target: { kind: 'midpoint', a: 'A', b: 'B' },
                    tolerance: 0.16
                },
                {
                    id: 'mediana_CM',
                    label: 'Mediana CM de la hipotenusa',
                    type: 'linearThroughTwo',
                    p1: { kind: 'point', name: 'C' },
                    p2: { kind: 'midpoint', a: 'A', b: 'B' },
                    tolerance: 0.14
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: '$m\\angle B = 60$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T4.14 (agudos complementarios)',
                    opciones: [
                        'T4.14 (agudos complementarios)',
                        'T4.12 (suma 180°)',
                        'T2.2 (isósceles)',
                        'PL (par lineal)'
                    ]
                },
                {
                    num: 2,
                    afirmacion: 'Con $M$ punto medio de $\\seg{AB}$: $MC = MB$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T4.27 (mediana de la hipotenusa)',
                    opciones: [
                        'T4.27 (mediana de la hipotenusa)',
                        'T2.13 (mediana del isósceles)',
                        'LAL',
                        'SP (separación del plano)'
                    ]
                },
                {
                    num: 3,
                    afirmacion: '$\\triangle MBC$ es isósceles con un ángulo de $60$: es equilátero.',
                    justificacionFija: 'T2.2, T4.12 y T2.6'
                },
                {
                    num: 4,
                    afirmacion: '$BC = MB = \\frac{1}{2}AB$.',
                    justificacionFija: 'Paso 3'
                }
            ]
        },

        // ==================== RETO 85 (Cap. 8 — T4.32) ====================
        {
            id: 'E85',
            numero: 85,
            refLibro: 'T4.32 (Cap. 8, §4)',
            capitulo: 'cap8',
            titulo: 'El ángulo entre dos bisectrices interiores',
            metodoCorrecto: 'DIR',
            opcionesMetodo: ['DIR', 'CON', 'EXU', 'CAS'],
            enunciado: 'Trace las bisectrices de $\\angle B$ y $\\angle C$ del triángulo, marque su intersección $I$ y demuestre que $m\\angle BIC = 90 + \\frac{1}{2}m\\angle A$.',
            hipotesis: '$I$ en las bisectrices de $\\angle B$ y $\\angle C$ de $\\triangle ABC$.',
            tesis: '$m\\angle BIC = 90 + \\frac{1}{2}m\\angle A$.',
            consignaGeoGebra: 'Traza la bisectriz de $\\angle ABC$ y la de $\\angle ACB$; marca su punto de corte $I$ (el incentro) y mide $\\angle BIC$.',
            pistaHerramientas: 'Sugerencia GeoGebra: «Bisectriz» con $A$, $B$, $C$ y con $A$, $C$, $B$; «Intersección» entre ambas.',
            coordSystem: [-5, 5, -2.5, 4.5],
            initialCommands: [
                'A = (0, 3.2)',
                'B = (-2.4, 0)',
                'C = (2.4, 0)',
                'triABC = Polygon(A, B, C)'
            ],
            fixedObjects: ['A', 'B', 'C'],
            initialStyles: {
                triABC: { color: [37, 99, 235], thickness: 3 }
            },
            guideCommands: [
                'bisB_g = AngleBisector(A, B, C)',
                'bisC_g = AngleBisector(A, C, B)',
                'I_g = Intersect(bisB_g, bisC_g)'
            ],
            checks: [
                {
                    id: 'bisectriz_B',
                    label: 'Bisectriz del ángulo ∠ABC',
                    type: 'linearThroughTwo',
                    p1: { kind: 'point', name: 'B' },
                    p2: { kind: 'bisectorPoint', b: 'A', vertex: 'B', c: 'C', dist: 2.0 },
                    tolerance: 0.14
                },
                {
                    id: 'bisectriz_C',
                    label: 'Bisectriz del ángulo ∠ACB',
                    type: 'linearThroughTwo',
                    p1: { kind: 'point', name: 'C' },
                    p2: { kind: 'bisectorPoint', b: 'A', vertex: 'C', c: 'B', dist: 2.0 },
                    tolerance: 0.14
                },
                {
                    id: 'punto_I',
                    label: 'Punto I de corte de las bisectrices',
                    type: 'pointNear',
                    target: { kind: 'incenter', a: 'A', b: 'B', c: 'C' },
                    tolerance: 0.18
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: '$m\\angle BIC = 180 - \\frac{1}{2}m\\angle B - \\frac{1}{2}m\\angle C$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T4.12 en $\\triangle BIC$ y Def. bisectriz',
                    opciones: [
                        'T4.12 en $\\triangle BIC$ y Def. bisectriz',
                        'T4.18 (cuadrilátero)',
                        'PL (par lineal)',
                        'I2 (Incidencia 2)'
                    ]
                },
                {
                    num: 2,
                    afirmacion: '$m\\angle B + m\\angle C = 180 - m\\angle A$.',
                    justificacionFija: 'T4.12 (suma de ángulos en $\\triangle ABC$)'
                },
                {
                    num: 3,
                    afirmacion: '$m\\angle BIC = 180 - \\frac{1}{2}(180 - m\\angle A) = 90 + \\frac{1}{2}m\\angle A$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'Pasos 1 y 2 (sustitución)',
                    opciones: [
                        'Pasos 1 y 2 (sustitución)',
                        'T3.2 (ángulo externo)',
                        'LAL',
                        'SP (separación del plano)'
                    ]
                }
            ]
        },

        // ==================== RETO 86 (Cap. 8 — T4.34) ====================
        {
            id: 'E86',
            numero: 86,
            refLibro: 'T4.34 (Cap. 8, §4)',
            capitulo: 'cap8',
            titulo: 'La altura sobre la hipotenusa',
            metodoCorrecto: 'DIR',
            opcionesMetodo: ['DIR', 'CON', 'CR', 'BIC'],
            enunciado: 'En el triángulo rectángulo en $C$, trace la altura $\\seg{CH}$ sobre la hipotenusa y demuestre que $\\angle BCH \\cong \\angle A$ y $\\angle ACH \\cong \\angle B$.',
            hipotesis: '$\\angle C$ recto; $\\seg{CH} \\perp \\seg{AB}$.',
            tesis: '$\\angle BCH \\cong \\angle A$ y $\\angle ACH \\cong \\angle B$.',
            consignaGeoGebra: 'Marca el pie $H$ de la perpendicular desde $C$ hasta la hipotenusa $\\overline{AB}$ y traza el segmento $\\seg{CH}$.',
            pistaHerramientas: 'Sugerencia GeoGebra: «Perpendicular» desde $C$ a la recta $AB$; «Intersección» con $\\overline{AB}$.',
            coordSystem: [-4, 5, -2.5, 4],
            initialCommands: [
                'C = (0, 0)',
                'A = (0, 2.4)',
                'B = (3.2, 0)',
                'triABC = Polygon(A, B, C)'
            ],
            fixedObjects: ['A', 'B', 'C'],
            initialStyles: {
                triABC: { color: [37, 99, 235], thickness: 3 }
            },
            guideCommands: [
                'lAB_g = Line(A, B)',
                'pCH_g = Perpendicular(C, lAB_g)',
                'H_g = Intersect(pCH_g, lAB_g)'
            ],
            checks: [
                {
                    id: 'pie_H',
                    label: 'Pie H de la altura sobre la hipotenusa',
                    type: 'pointNear',
                    target: { kind: 'foot', p: 'C', a: 'A', b: 'B' },
                    tolerance: 0.18
                },
                {
                    id: 'altura_CH',
                    label: 'Recta altura CH perpendicular a AB',
                    type: 'linearThroughTwo',
                    p1: { kind: 'point', name: 'C' },
                    p2: { kind: 'perpOffset', through: 'C', dirFrom: 'A', dirTo: 'B', dist: 2.0 },
                    tolerance: 0.14
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: '$\\angle A$ y $\\angle B$ son complementarios.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T4.14 en $\\triangle ABC$',
                    opciones: [
                        'T4.14 en $\\triangle ABC$',
                        'T4.12 (suma 180°)',
                        'PL (par lineal)',
                        'I1 (Incidencia 1)'
                    ]
                },
                {
                    num: 2,
                    afirmacion: '$\\angle BCH$ y $\\angle B$ son complementarios.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T4.14 en $\\triangle BCH$',
                    opciones: [
                        'T4.14 en $\\triangle BCH$',
                        'T3.2 (ángulo externo)',
                        'LAL',
                        'SP (separación del plano)'
                    ]
                },
                {
                    num: 3,
                    afirmacion: '$\\angle BCH \\cong \\angle A$; análogamente $\\angle ACH \\cong \\angle B$.',
                    justificacionFija: 'T1.16 (complementos de congruentes)'
                }
            ]
        },

        // ==================== RETO 87 (Cap. 9 — T5.1) ====================
        {
            id: 'E87',
            numero: 87,
            refLibro: 'T5.1 (Cap. 9, §5)',
            capitulo: 'cap9',
            titulo: 'La diagonal divide al paralelogramo',
            metodoCorrecto: 'DIR',
            opcionesMetodo: ['DIR', 'CON', 'CAS', 'EXU'],
            enunciado: 'Trace la diagonal $\\seg{AC}$ del paralelogramo y demuestre que divide al paralelogramo en dos triángulos congruentes.',
            hipotesis: '$ABCD$ paralelogramo.',
            tesis: '$\\triangle ABC \\cong \\triangle CDA$.',
            consignaGeoGebra: 'Traza la diagonal $\\seg{AC}$ del paralelogramo $ABCD$.',
            pistaHerramientas: 'Sugerencia GeoGebra: «Segmento» de $A$ a $C$.',
            coordSystem: [-5, 5.5, -2, 4],
            initialCommands: [
                'A = (-2.5, 0)',
                'B = (2.5, 0)',
                'C = (3.5, 2.2)',
                'D = (-1.5, 2.2)',
                'par = Polygon(A, B, C, D)'
            ],
            fixedObjects: ['A', 'B', 'C', 'D'],
            initialStyles: {
                par: { color: [37, 99, 235], thickness: 3 }
            },
            guideCommands: [
                'diagAC_g = Segment(A, C)'
            ],
            checks: [
                {
                    id: 'diagonal_AC',
                    label: 'Diagonal AC',
                    type: 'linearThroughTwo',
                    p1: { kind: 'point', name: 'A' },
                    p2: { kind: 'point', name: 'C' },
                    tolerance: 0.14
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: '$\\angle BAC \\cong \\angle DCA$ (alternos internos, $\\overleftrightarrow{AB} \\parallel \\overleftrightarrow{CD}$).',
                    justificacionFija: null,
                    respuestaCorrecta: 'T4.5 (paralelas: alternos internos)',
                    opciones: [
                        'T4.5 (paralelas: alternos internos)',
                        'T1.15 (opuestos por el vértice)',
                        'PL (par lineal)',
                        'I1 (Incidencia 1)'
                    ]
                },
                {
                    num: 2,
                    afirmacion: '$\\angle BCA \\cong \\angle DAC$ (alternos internos, $\\overleftrightarrow{BC} \\parallel \\overleftrightarrow{AD}$).',
                    justificacionFija: null,
                    respuestaCorrecta: 'T4.5 (paralelas: alternos internos)',
                    opciones: [
                        'T4.5 (paralelas: alternos internos)',
                        'T2.2 (isósceles)',
                        'T (Postulado del transportador)',
                        'SP (separación del plano)'
                    ]
                },
                {
                    num: 3,
                    afirmacion: '$\\triangle ABC \\cong \\triangle CDA$.',
                    justificacionFija: 'T2.4 (ALA, $\\seg{AC}$ común)'
                }
            ]
        },

        // ==================== RETO 88 (Cap. 9 — T5.4) ====================
        {
            id: 'E88',
            numero: 88,
            refLibro: 'T5.4 (Cap. 9, §5)',
            capitulo: 'cap9',
            titulo: 'Las diagonales del paralelogramo se bisecan',
            metodoCorrecto: 'DIR',
            opcionesMetodo: ['DIR', 'EXU', 'CON', 'RA'],
            enunciado: 'Trace las dos diagonales del paralelogramo, marque su punto de corte $O$ y demuestre que $O$ es el punto medio de ambas.',
            hipotesis: '$ABCD$ paralelogramo; $O = \\seg{AC} \\cap \\seg{BD}$.',
            tesis: '$OA = OC$ y $OB = OD$.',
            consignaGeoGebra: 'Traza las diagonales $\\seg{AC}$ y $\\seg{BD}$, y marca su intersección $O$.',
            pistaHerramientas: 'Sugerencia GeoGebra: «Segmento» de $A$ a $C$ y de $B$ a $D$; «Intersección» entre ambas.',
            coordSystem: [-5, 5.5, -2, 4],
            initialCommands: [
                'A = (-2.5, 0)',
                'B = (2.5, 0)',
                'C = (3.5, 2.2)',
                'D = (-1.5, 2.2)',
                'par = Polygon(A, B, C, D)'
            ],
            fixedObjects: ['A', 'B', 'C', 'D'],
            initialStyles: {
                par: { color: [37, 99, 235], thickness: 3 }
            },
            guideCommands: [
                'diagAC_g = Segment(A, C)',
                'diagBD_g = Segment(B, D)',
                'O_g = Intersect(diagAC_g, diagBD_g)'
            ],
            checks: [
                {
                    id: 'diagonal_AC',
                    label: 'Diagonal AC',
                    type: 'linearThroughTwo',
                    p1: { kind: 'point', name: 'A' },
                    p2: { kind: 'point', name: 'C' },
                    tolerance: 0.14
                },
                {
                    id: 'diagonal_BD',
                    label: 'Diagonal BD',
                    type: 'linearThroughTwo',
                    p1: { kind: 'point', name: 'B' },
                    p2: { kind: 'point', name: 'D' },
                    tolerance: 0.14
                },
                {
                    id: 'punto_O',
                    label: 'Punto O de corte (punto medio común)',
                    type: 'pointNear',
                    target: { kind: 'midpoint', a: 'A', b: 'C' },
                    tolerance: 0.16
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: '$\\angle OAB \\cong \\angle OCD$ y $\\angle OBA \\cong \\angle ODC$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T4.5 (alternos internos)',
                    opciones: [
                        'T4.5 (alternos internos)',
                        'T1.15 (opuestos por el vértice)',
                        'PL (par lineal)',
                        'I2 (Incidencia 2)'
                    ]
                },
                {
                    num: 2,
                    afirmacion: '$AB = CD$.',
                    justificacionFija: 'T5.2 (lados opuestos del paralelogramo)'
                },
                {
                    num: 3,
                    afirmacion: '$\\triangle OAB \\cong \\triangle OCD$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T2.4 (ALA)',
                    opciones: [
                        'T2.4 (ALA)',
                        'LAL',
                        'T2.9 (LLL)',
                        'SP (separación del plano)'
                    ]
                },
                {
                    num: 4,
                    afirmacion: '$OA = OC$ y $OB = OD$.',
                    justificacionFija: 'Paso 3 (lados correspondientes)'
                }
            ]
        },

        // ==================== RETO 89 (Cap. 9 — T5.6) ====================
        {
            id: 'E89',
            numero: 89,
            refLibro: 'T5.6 (Cap. 9, §5)',
            capitulo: 'cap9',
            titulo: 'Un par de lados paralelos y congruentes',
            metodoCorrecto: 'DIR',
            opcionesMetodo: ['DIR', 'CON', 'EXU', 'CEJ'],
            enunciado: 'Dados $\\seg{AB}$ y el vértice $D$, complete el cuadrilátero marcando $C$ con $\\seg{DC} \\parallel \\seg{AB}$ y $DC = AB$; demuestre que $ABCD$ es un paralelogramo.',
            hipotesis: '$ABCD$ convexo; $\\overleftrightarrow{AB} \\parallel \\overleftrightarrow{CD}$, $AB = CD$.',
            tesis: '$\\overleftrightarrow{BC} \\parallel \\overleftrightarrow{AD}$.',
            consignaGeoGebra: 'Marca el vértice $C$ tal que $\\seg{DC}$ sea paralelo y congruente con $\\seg{AB}$ (traslada el vector $\\vec{AB}$ desde $D$).',
            pistaHerramientas: 'Sugerencia GeoGebra: «Paralela» por $D$ a $\\overleftrightarrow{AB}$; «Circunferencia (centro-radio)» con centro $D$ y radio $AB$.',
            coordSystem: [-5, 6, -2, 4.5],
            initialCommands: [
                'A = (-2, 0)',
                'B = (1, 0)',
                'sAB = Segment(A, B)',
                'D = (-0.5, 2)'
            ],
            fixedObjects: ['A', 'B', 'D'],
            initialStyles: {
                sAB: { color: [37, 99, 235], thickness: 4 }
            },
            guideCommands: [
                'C_g = D + (B - A)',
                'par_g = Polygon(A, B, C_g, D)'
            ],
            checks: [
                {
                    id: 'vertice_C',
                    label: 'Vértice C con DC ∥ AB y DC = AB',
                    type: 'pointNear',
                    target: {
                        kind: 'lineIntersect',
                        a1: 'D',
                        a2: { kind: 'parallelOffset', through: 'D', dirFrom: 'A', dirTo: 'B', dist: 2.0 },
                        b1: 'B',
                        b2: { kind: 'parallelOffset', through: 'B', dirFrom: 'A', dirTo: 'D', dist: 2.0 }
                    },
                    tolerance: 0.2
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: '$\\angle BAC \\cong \\angle DCA$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T4.5 (alternos internos)',
                    opciones: [
                        'T4.5 (alternos internos)',
                        'T1.15 (opuestos por el vértice)',
                        'PL (par lineal)',
                        'I1 (Incidencia 1)'
                    ]
                },
                {
                    num: 2,
                    afirmacion: '$\\triangle BAC \\cong \\triangle DCA$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'LAL: $AB = CD$, paso 1, $AC$ común',
                    opciones: [
                        'LAL: $AB = CD$, paso 1, $AC$ común',
                        'T2.9 (LLL)',
                        'SP (separación del plano)',
                        'T2.2 (isósceles)'
                    ]
                },
                {
                    num: 3,
                    afirmacion: '$\\angle BCA \\cong \\angle DAC$, que son alternos internos.',
                    justificacionFija: 'Paso 2 y convexidad'
                },
                {
                    num: 4,
                    afirmacion: '$\\overleftrightarrow{BC} \\parallel \\overleftrightarrow{AD}$: $ABCD$ es paralelogramo.',
                    justificacionFija: 'T4.1 (alternos internos congruentes)'
                }
            ]
        },

        // ==================== RETO 90 (Cap. 9 — T5.7) ====================
        {
            id: 'E90',
            numero: 90,
            refLibro: 'T5.7 (Cap. 9, §5)',
            capitulo: 'cap9',
            titulo: 'Diagonales que se bisecan',
            metodoCorrecto: 'DIR',
            opcionesMetodo: ['DIR', 'RA', 'EXU', 'CAS'],
            enunciado: 'Las diagonales $\\seg{AC}$ y $\\seg{BD}$ se bisecan mutuamente en $O$. Marque $O$, complete el cuadrilátero y demuestre que es un paralelogramo.',
            hipotesis: '$O$ punto medio de $\\seg{AC}$ y de $\\seg{BD}$.',
            tesis: '$ABCD$ es paralelogramo.',
            consignaGeoGebra: 'Marca el punto $O = \\seg{AC} \\cap \\seg{BD}$ y traza los lados $\\seg{AB}$, $\\seg{BC}$, $\\seg{CD}$ y $\\seg{DA}$.',
            pistaHerramientas: 'Sugerencia GeoGebra: «Intersección» entre los segmentos; «Polígono» con $A$, $B$, $C$, $D$.',
            coordSystem: [-5, 5, -3.5, 4],
            initialCommands: [
                'A = (-2.5, -0.5)',
                'C = (2.5, 0.5)',
                'B = (1, -2)',
                'D = (-1, 2)',
                'diagAC = Segment(A, C)',
                'diagBD = Segment(B, D)'
            ],
            fixedObjects: ['A', 'B', 'C', 'D'],
            initialStyles: {
                diagAC: { color: [37, 99, 235], thickness: 3 },
                diagBD: { color: [37, 99, 235], thickness: 3 }
            },
            guideCommands: [
                'O_g = Intersect(diagAC, diagBD)',
                'cuad_g = Polygon(A, B, C, D)'
            ],
            checks: [
                {
                    id: 'punto_O',
                    label: 'Punto O = AC ∩ BD (punto medio común)',
                    type: 'pointNear',
                    target: { kind: 'midpoint', a: 'A', b: 'C' },
                    tolerance: 0.16
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: '$\\triangle OAB \\cong \\triangle OCD$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'LAL: $OA = OC$, T1.15, $OB = OD$',
                    opciones: [
                        'LAL: $OA = OC$, T1.15, $OB = OD$',
                        'T2.9 (LLL)',
                        'SP (separación del plano)',
                        'T4.12 (suma 180°)'
                    ]
                },
                {
                    num: 2,
                    afirmacion: '$\\angle OAB \\cong \\angle OCD$: $\\overleftrightarrow{AB} \\parallel \\overleftrightarrow{CD}$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'Paso 1 y T4.1 (alternos internos)',
                    opciones: [
                        'Paso 1 y T4.1 (alternos internos)',
                        'T4.5 (paralelas)',
                        'PL (par lineal)',
                        'I1 (Incidencia 1)'
                    ]
                },
                {
                    num: 3,
                    afirmacion: 'Análogamente $\\triangle OAD \\cong \\triangle OCB$ y $\\overleftrightarrow{AD} \\parallel \\overleftrightarrow{BC}$.',
                    justificacionFija: 'LAL y T4.1'
                }
            ]
        },

        // ==================== RETO 91 (Cap. 9 — T5.10) ====================
        {
            id: 'E91',
            numero: 91,
            refLibro: 'T5.10 (Cap. 9, §5)',
            capitulo: 'cap9',
            titulo: 'El rectángulo es paralelogramo',
            metodoCorrecto: 'DIR',
            opcionesMetodo: ['DIR', 'CON', 'EXU', 'CEJ'],
            enunciado: 'Construya el rectángulo sobre la base $\\overline{AB}$ con altura $2.2$ y demuestre que todo rectángulo es un paralelogramo.',
            hipotesis: 'Cuadrilátero con cuatro ángulos rectos.',
            tesis: 'Es un paralelogramo.',
            consignaGeoGebra: 'Marca los vértices $D$ (sobre la perpendicular a $\\overline{AB}$ en $A$, a altura $2.2$) y $C$ (sobre la perpendicular en $B$, a altura $2.2$), y traza el rectángulo.',
            pistaHerramientas: 'Sugerencia GeoGebra: «Perpendicular» en $A$ y en $B$ a $\\overleftrightarrow{AB}$; «Punto» a altura 2.2 (o escribe D = A + (0, 2.2)).',
            coordSystem: [-5, 5, -2, 4.5],
            initialCommands: [
                'A = (-2.5, 0)',
                'B = (2.5, 0)',
                'sAB = Segment(A, B)'
            ],
            fixedObjects: ['A', 'B'],
            initialStyles: {
                sAB: { color: [37, 99, 235], thickness: 4 }
            },
            guideCommands: [
                'D_g = A + (0, 2.2)',
                'C_g = B + (0, 2.2)',
                'rect_g = Polygon(A, B, C_g, D_g)'
            ],
            checks: [
                {
                    id: 'vertice_D',
                    label: 'Vértice D sobre la perpendicular en A (altura 2.2)',
                    type: 'pointNear',
                    target: { kind: 'perpOffset', through: 'A', dirFrom: 'A', dirTo: 'B', dist: 2.2 },
                    tolerance: 0.2
                },
                {
                    id: 'vertice_C',
                    label: 'Vértice C sobre la perpendicular en B (altura 2.2)',
                    type: 'pointNear',
                    target: { kind: 'perpOffset', through: 'B', dirFrom: 'A', dirTo: 'B', dist: 2.2 },
                    tolerance: 0.2
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: '$\\overleftrightarrow{AD} \\perp \\overleftrightarrow{AB}$ y $\\overleftrightarrow{BC} \\perp \\overleftrightarrow{AB}$: $\\overleftrightarrow{AD} \\parallel \\overleftrightarrow{BC}$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T4.4 (dos perpendiculares a una recta)',
                    opciones: [
                        'T4.4 (dos perpendiculares a una recta)',
                        'T4.5 (alternos internos)',
                        'PL (par lineal)',
                        'I1 (Incidencia 1)'
                    ]
                },
                {
                    num: 2,
                    afirmacion: 'Análogamente $\\overleftrightarrow{AB} \\parallel \\overleftrightarrow{DC}$: $ABCD$ es paralelogramo.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T4.4',
                    opciones: [
                        'T4.4',
                        'T5.2 (lados opuestos)',
                        'LAL',
                        'SP (separación del plano)'
                    ]
                }
            ]
        },

        // ==================== RETO 92 (Cap. 9 — T5.11) ====================
        {
            id: 'E92',
            numero: 92,
            refLibro: 'T5.11 (Cap. 9, §5)',
            capitulo: 'cap9',
            titulo: 'Diagonales del rectángulo',
            metodoCorrecto: 'DIR',
            opcionesMetodo: ['DIR', 'EXU', 'CON', 'CR'],
            enunciado: 'Trace las diagonales del rectángulo, marque su corte y demuestre que son congruentes ($AC = BD$).',
            hipotesis: '$ABCD$ rectángulo.',
            tesis: '$AC = BD$.',
            consignaGeoGebra: 'Traza las diagonales $\\seg{AC}$ y $\\seg{BD}$ del rectángulo y marca su intersección.',
            pistaHerramientas: 'Sugerencia GeoGebra: «Segmento» de $A$ a $C$ y de $B$ a $D$; compara sus longitudes con «Distancia».',
            coordSystem: [-5, 5, -2, 4.5],
            initialCommands: [
                'A = (-2.5, 0)',
                'B = (2.5, 0)',
                'C = (2.5, 2.2)',
                'D = (-2.5, 2.2)',
                'rect = Polygon(A, B, C, D)'
            ],
            fixedObjects: ['A', 'B', 'C', 'D'],
            initialStyles: {
                rect: { color: [37, 99, 235], thickness: 3 }
            },
            guideCommands: [
                'diagAC_g = Segment(A, C)',
                'diagBD_g = Segment(B, D)',
                'O_g = Intersect(diagAC_g, diagBD_g)'
            ],
            checks: [
                {
                    id: 'diagonal_AC',
                    label: 'Diagonal AC',
                    type: 'linearThroughTwo',
                    p1: { kind: 'point', name: 'A' },
                    p2: { kind: 'point', name: 'C' },
                    tolerance: 0.14
                },
                {
                    id: 'diagonal_BD',
                    label: 'Diagonal BD',
                    type: 'linearThroughTwo',
                    p1: { kind: 'point', name: 'B' },
                    p2: { kind: 'point', name: 'D' },
                    tolerance: 0.14
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: '$AD = BC$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T5.10 y T5.2 (lados opuestos)',
                    opciones: [
                        'T5.10 y T5.2 (lados opuestos)',
                        'T4.22 (distancia entre paralelas)',
                        'PL (par lineal)',
                        'I2 (Incidencia 2)'
                    ]
                },
                {
                    num: 2,
                    afirmacion: '$\\triangle DAB \\cong \\triangle CBA$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'LAL: $AD = BC$, ángulos rectos, $AB$ común',
                    opciones: [
                        'LAL: $AD = BC$, ángulos rectos, $AB$ común',
                        'T2.9 (LLL)',
                        'SP (separación del plano)',
                        'T2.2 (isósceles)'
                    ]
                },
                {
                    num: 3,
                    afirmacion: '$DB = CA$.',
                    justificacionFija: 'Paso 2 (lados correspondientes)'
                }
            ]
        },

        // ==================== RETO 93 (Cap. 9 — T5.15) ====================
        {
            id: 'E93',
            numero: 93,
            refLibro: 'T5.15 (Cap. 9, §5)',
            capitulo: 'cap9',
            titulo: 'Las diagonales del rombo',
            metodoCorrecto: 'DIR',
            opcionesMetodo: ['DIR', 'CON', 'BIC', 'EXU'],
            enunciado: 'Trace las diagonales del rombo y compruebe dinámicamente que son perpendiculares y bisecan los ángulos; demuestre el teorema usando la cometa.',
            hipotesis: '$ABCD$ rombo.',
            tesis: '$\\seg{AC} \\perp \\seg{BD}$; $\\overleftrightarrow{AC}$ biseca $\\angle A$ y $\\angle C$.',
            consignaGeoGebra: 'Traza las diagonales $\\seg{AC}$ y $\\seg{BD}$ del rombo; verifica con «Ángulo» que se cortan a $90^\\circ$ y que bisecan los vértices.',
            pistaHerramientas: 'Sugerencia GeoGebra: «Segmento» de $A$ a $C$ y de $B$ a $D$.',
            coordSystem: [-4.5, 4.5, -3, 3],
            initialCommands: [
                'A = (-2.4, 0)',
                'B = (0, -1.4)',
                'C = (2.4, 0)',
                'D = (0, 1.4)',
                'rombo = Polygon(A, B, C, D)'
            ],
            fixedObjects: ['A', 'B', 'C', 'D'],
            initialStyles: {
                rombo: { color: [37, 99, 235], thickness: 3 }
            },
            guideCommands: [
                'diagAC_g = Segment(A, C)',
                'diagBD_g = Segment(B, D)'
            ],
            checks: [
                {
                    id: 'diagonal_AC',
                    label: 'Diagonal AC',
                    type: 'linearThroughTwo',
                    p1: { kind: 'point', name: 'A' },
                    p2: { kind: 'point', name: 'C' },
                    tolerance: 0.14
                },
                {
                    id: 'diagonal_BD',
                    label: 'Diagonal BD',
                    type: 'linearThroughTwo',
                    p1: { kind: 'point', name: 'B' },
                    p2: { kind: 'point', name: 'D' },
                    tolerance: 0.14
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: '$AB = AD$ y $CB = CD$: $\\overleftrightarrow{AC}$ es la mediatriz de $\\seg{BD}$ y biseca $\\angle A$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T2.16 (la cometa)',
                    opciones: [
                        'T2.16 (la cometa)',
                        'T5.4 (diagonales se bisecan)',
                        'PL (par lineal)',
                        'I1 (Incidencia 1)'
                    ]
                },
                {
                    num: 2,
                    afirmacion: 'Luego $\\seg{AC} \\perp \\seg{BD}$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'Def. mediatriz',
                    opciones: [
                        'Def. mediatriz',
                        'T4.4 (perpendiculares)',
                        'LAL',
                        'R (Postulado de la regla)'
                    ]
                },
                {
                    num: 3,
                    afirmacion: 'Con $BA = BC$ y $DA = DC$, $\\overleftrightarrow{BD}$ biseca $\\angle B$; igual en $C$ y $D$.',
                    justificacionFija: 'T2.16'
                }
            ]
        },

        // ==================== RETO 94 (Cap. 9 — T5.19) ====================
        {
            id: 'E94',
            numero: 94,
            refLibro: 'T5.19 (Cap. 9, §5)',
            capitulo: 'cap9',
            titulo: 'Propiedades del cuadrado',
            metodoCorrecto: 'DIR',
            opcionesMetodo: ['DIR', 'CON', 'EXU', 'CAS'],
            enunciado: 'Construya el cuadrado sobre el lado $\\overline{AB}$ (lado $3.2$) y demuestre que sus diagonales son congruentes, perpendiculares, se bisecan y forman $45^\\circ$ con los lados.',
            hipotesis: '$ABCD$ cuadrado.',
            tesis: '$AC = BD$, $\\seg{AC} \\perp \\seg{BD}$, se bisecan; $m\\angle BAC = 45$.',
            consignaGeoGebra: 'Marca los vértices $D$ y $C$ del cuadrado sobre $\\overline{AB}$ (perpendiculares en $A$ y $B$, a distancia $3.2$) y traza el cuadrado con sus diagonales.',
            pistaHerramientas: 'Sugerencia GeoGebra: «Perpendicular» en $A$ y $B$; «Punto» a distancia 3.2 (o D = A + (0, 3.2)); «Segmento» para las diagonales.',
            coordSystem: [-4.5, 4.5, -2, 5],
            initialCommands: [
                'A = (-1.6, 0)',
                'B = (1.6, 0)',
                'sAB = Segment(A, B)'
            ],
            fixedObjects: ['A', 'B'],
            initialStyles: {
                sAB: { color: [37, 99, 235], thickness: 4 }
            },
            guideCommands: [
                'D_g = A + (0, 3.2)',
                'C_g = B + (0, 3.2)',
                'cuad_g = Polygon(A, B, C_g, D_g)',
                'diagAC_g = Segment(A, C_g)',
                'diagBD_g = Segment(B, D_g)'
            ],
            checks: [
                {
                    id: 'vertice_D',
                    label: 'Vértice D del cuadrado (perpendicular en A, lado 3.2)',
                    type: 'pointNear',
                    target: { kind: 'perpOffset', through: 'A', dirFrom: 'A', dirTo: 'B', dist: 3.2 },
                    tolerance: 0.2
                },
                {
                    id: 'vertice_C',
                    label: 'Vértice C del cuadrado (perpendicular en B, lado 3.2)',
                    type: 'pointNear',
                    target: { kind: 'perpOffset', through: 'B', dirFrom: 'A', dirTo: 'B', dist: 3.2 },
                    tolerance: 0.2
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: '$AC = BD$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T5.11 (diagonales del rectángulo)',
                    opciones: [
                        'T5.11 (diagonales del rectángulo)',
                        'T5.4 (se bisecan)',
                        'PL (par lineal)',
                        'I1 (Incidencia 1)'
                    ]
                },
                {
                    num: 2,
                    afirmacion: 'Son perpendiculares y bisectrices de los ángulos.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T5.15 (diagonales del rombo)',
                    opciones: [
                        'T5.15 (diagonales del rombo)',
                        'T4.4 (perpendiculares)',
                        'LAL',
                        'SP (separación del plano)'
                    ]
                },
                {
                    num: 3,
                    afirmacion: 'Se bisecan.',
                    justificacionFija: 'T5.4 (diagonales del paralelogramo)'
                },
                {
                    num: 4,
                    afirmacion: '$m\\angle BAC = \\frac{1}{2} \\cdot 90 = 45$.',
                    justificacionFija: 'Pasos 2 y Def. bisectriz'
                }
            ]
        },

        // ==================== RETO 95 (Cap. 9 — T5.21) ====================
        {
            id: 'E95',
            numero: 95,
            refLibro: 'T5.21 (Cap. 9, §5)',
            capitulo: 'cap9',
            titulo: 'Recíproco de la base media',
            metodoCorrecto: 'DIR',
            opcionesMetodo: ['DIR', 'EXU', 'CON', 'RA'],
            enunciado: 'Por el punto medio $M$ de $\\overline{AB}$ trace la paralela a $\\overleftrightarrow{BC}$ y marque su corte $N$ con $\\overline{AC}$; demuestre que $N$ es el punto medio de $\\overline{AC}$.',
            hipotesis: '$M$ punto medio de $\\seg{AB}$; $r \\ni M$, $r \\parallel \\overleftrightarrow{BC}$; $r \\cap \\seg{AC} = \\{N\'\\}$.',
            tesis: '$N\'$ es el punto medio de $\\seg{AC}$.',
            consignaGeoGebra: 'Traza por $M$ la paralela a $\\overleftrightarrow{BC}$ y marca su intersección $N$ con el lado $\\overline{AC}$.',
            pistaHerramientas: 'Sugerencia GeoGebra: «Paralela» desde $M$ a la recta $BC$; «Intersección» con $\\overline{AC}$.',
            coordSystem: [-4, 5.5, -2, 4.5],
            initialCommands: [
                'A = (0.6, 3)',
                'B = (-1.5, 0)',
                'C = (3, 0)',
                'triABC = Polygon(A, B, C)',
                'M = (-0.45, 1.5)'
            ],
            fixedObjects: ['A', 'B', 'C', 'M'],
            initialStyles: {
                triABC: { color: [37, 99, 235], thickness: 3 }
            },
            guideCommands: [
                'lBC_g = Line(B, C)',
                'r_g = ParallelLine(M, lBC_g)',
                'sAC_g = Segment(A, C)',
                'N_g = Intersect(r_g, sAC_g)'
            ],
            checks: [
                {
                    id: 'paralela_M',
                    label: 'Paralela a BC por el punto medio M',
                    type: 'linearThroughTwo',
                    p1: { kind: 'point', name: 'M' },
                    p2: { kind: 'parallelOffset', through: 'M', dirFrom: 'B', dirTo: 'C', dist: 2.0 },
                    tolerance: 0.14
                },
                {
                    id: 'punto_N',
                    label: 'Punto N = r ∩ AC (punto medio de AC)',
                    type: 'pointNear',
                    target: { kind: 'midpoint', a: 'A', b: 'C' },
                    tolerance: 0.16
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: 'Si $N$ es el punto medio de $\\seg{AC}$, $\\overleftrightarrow{MN} \\parallel \\overleftrightarrow{BC}$.',
                    justificacionFija: 'T5.20 (base media)'
                },
                {
                    num: 2,
                    afirmacion: '$r$ y $\\overleftrightarrow{MN}$ pasan por $M$ y son paralelas a $\\overleftrightarrow{BC}$: $r = \\overleftrightarrow{MN}$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'P (Playfair: unicidad de la paralela)',
                    opciones: [
                        'P (Playfair: unicidad de la paralela)',
                        'I1 (Incidencia 1)',
                        'T4.1 (alternos internos)',
                        'LAL'
                    ]
                },
                {
                    num: 3,
                    afirmacion: '$N\' = r \\cap \\overleftrightarrow{AC} = N$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T1.1 (dos rectas se cortan a lo sumo en un punto)',
                    opciones: [
                        'T1.1 (dos rectas se cortan a lo sumo en un punto)',
                        'T5.20 (base media)',
                        'PL (par lineal)',
                        'SP (separación del plano)'
                    ]
                }
            ]
        },

        // ==================== RETO 96 (Cap. 9 — T5.23) ====================
        {
            id: 'E96',
            numero: 96,
            refLibro: 'T5.23 (Cap. 9, §5)',
            capitulo: 'cap9',
            titulo: 'Paralelogramo y centro de simetría',
            metodoCorrecto: 'DIR',
            opcionesMetodo: ['DIR', 'CON', 'EXU', 'BIC'],
            enunciado: 'Marque el centro $O$ del paralelogramo, elija $E \\in \\seg{AB}$ y trace la recta $EO$ hasta cortar a $\\seg{CD}$ en $F$; demuestre que $O$ biseca a $\\seg{EF}$.',
            hipotesis: 'Paralelogramo; $E \\in \\seg{AB}$, $F \\in \\seg{CD}$, $O \\in \\seg{EF}$.',
            tesis: '$OE = OF$.',
            consignaGeoGebra: 'Marca el centro $O$ (corte de las diagonales), toma $E$ sobre $\\overline{AB}$ (a dos quintos desde $A$) y traza la recta $EO$ hasta el lado $\\overline{CD}$ (punto $F$).',
            pistaHerramientas: 'Sugerencia GeoGebra: «Intersección» de las diagonales para $O$; «Punto» sobre $\\overline{AB}$; «Recta» por $E$ y $O$; «Intersección» con $\\overline{CD}$.',
            coordSystem: [-5, 5.5, -2, 4],
            initialCommands: [
                'A = (-2.5, 0)',
                'B = (2.5, 0)',
                'C = (3.5, 2.2)',
                'D = (-1.5, 2.2)',
                'par = Polygon(A, B, C, D)'
            ],
            fixedObjects: ['A', 'B', 'C', 'D'],
            initialStyles: {
                par: { color: [37, 99, 235], thickness: 3 }
            },
            guideCommands: [
                'O_g = Midpoint(A, C)',
                'E_g = A + (B - A) * 0.4',
                'lEO_g = Line(E_g, O_g)',
                'sCD_g = Segment(C, D)',
                'F_g = Intersect(lEO_g, sCD_g)'
            ],
            checks: [
                {
                    id: 'punto_O',
                    label: 'Centro O del paralelogramo',
                    type: 'pointNear',
                    target: { kind: 'midpoint', a: 'A', b: 'C' },
                    tolerance: 0.16
                },
                {
                    id: 'punto_E',
                    label: 'Punto E sobre AB (dos quintos desde A)',
                    type: 'pointNear',
                    target: { kind: 'lerp', a: 'A', b: 'B', t: 0.4 },
                    tolerance: 0.25
                },
                {
                    id: 'punto_F',
                    label: 'Punto F sobre CD con OE = OF',
                    type: 'pointNear',
                    target: {
                        kind: 'reflectPoint',
                        p: { kind: 'lerp', a: 'A', b: 'B', t: 0.4 },
                        center: { kind: 'midpoint', a: 'A', b: 'C' }
                    },
                    tolerance: 0.25
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: '$OA = OC$.',
                    justificacionFija: 'T5.4 (las diagonales se bisecan)'
                },
                {
                    num: 2,
                    afirmacion: '$\\angle OAE \\cong \\angle OCF$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T4.5 (alternos internos)',
                    opciones: [
                        'T4.5 (alternos internos)',
                        'T1.15 (opuestos por el vértice)',
                        'PL (par lineal)',
                        'I2 (Incidencia 2)'
                    ]
                },
                {
                    num: 3,
                    afirmacion: '$\\angle AOE \\cong \\angle COF$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T1.15 (opuestos por el vértice)',
                    opciones: [
                        'T1.15 (opuestos por el vértice)',
                        'T4.5 (alternos internos)',
                        'LAL',
                        'R (Postulado de la regla)'
                    ]
                },
                {
                    num: 4,
                    afirmacion: '$\\triangle AOE \\cong \\triangle COF$ y $OE = OF$.',
                    justificacionFija: 'T2.4 (ALA)'
                }
            ]
        },

        // ==================== RETO 97 (Cap. 9 — T5.26) ====================
        {
            id: 'E97',
            numero: 97,
            refLibro: 'T5.26 (Cap. 9, §5)',
            capitulo: 'cap9',
            titulo: 'Diagonales del trapecio isósceles',
            metodoCorrecto: 'DIR',
            opcionesMetodo: ['DIR', 'EXU', 'CON', 'CR'],
            enunciado: 'Trace las diagonales del trapecio isósceles, marque su intersección y demuestre que son congruentes.',
            hipotesis: 'Trapecio isósceles $ABCD$ ($\\seg{AB} \\parallel \\seg{CD}$), $AD = BC$.',
            tesis: '$AC = BD$.',
            consignaGeoGebra: 'Traza las diagonales $\\seg{AC}$ y $\\seg{BD}$ del trapecio y marca su punto de corte.',
            pistaHerramientas: 'Sugerencia GeoGebra: «Segmento» de $A$ a $C$ y de $B$ a $D$; «Intersección»; compara longitudes con «Distancia».',
            coordSystem: [-5, 5, -2, 4],
            initialCommands: [
                'A = (-3, 0)',
                'B = (3, 0)',
                'C = (1.8, 2)',
                'D = (-1.8, 2)',
                'trap = Polygon(A, B, C, D)'
            ],
            fixedObjects: ['A', 'B', 'C', 'D'],
            initialStyles: {
                trap: { color: [37, 99, 235], thickness: 3 }
            },
            guideCommands: [
                'diagAC_g = Segment(A, C)',
                'diagBD_g = Segment(B, D)',
                'O_g = Intersect(diagAC_g, diagBD_g)'
            ],
            checks: [
                {
                    id: 'diagonal_AC',
                    label: 'Diagonal AC',
                    type: 'linearThroughTwo',
                    p1: { kind: 'point', name: 'A' },
                    p2: { kind: 'point', name: 'C' },
                    tolerance: 0.14
                },
                {
                    id: 'diagonal_BD',
                    label: 'Diagonal BD',
                    type: 'linearThroughTwo',
                    p1: { kind: 'point', name: 'B' },
                    p2: { kind: 'point', name: 'D' },
                    tolerance: 0.14
                },
                {
                    id: 'punto_O',
                    label: 'Punto de corte de las diagonales',
                    type: 'pointNear',
                    target: { kind: 'lineIntersect', a1: 'A', a2: 'C', b1: 'B', b2: 'D' },
                    tolerance: 0.18
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: '$\\angle DAB \\cong \\angle CBA$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T5.25 (ángulos del trapecio isósceles)',
                    opciones: [
                        'T5.25 (ángulos del trapecio isósceles)',
                        'T2.2 (isósceles)',
                        'PL (par lineal)',
                        'I1 (Incidencia 1)'
                    ]
                },
                {
                    num: 2,
                    afirmacion: '$\\triangle DAB \\cong \\triangle CBA$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'LAL: $AD = BC$, paso 1, $AB$ común',
                    opciones: [
                        'LAL: $AD = BC$, paso 1, $AB$ común',
                        'T2.9 (LLL)',
                        'SP (separación del plano)',
                        'T4.12 (suma 180°)'
                    ]
                },
                {
                    num: 3,
                    afirmacion: '$DB = CA$.',
                    justificacionFija: 'Paso 2 (lados correspondientes)'
                }
            ]
        },

        // ==================== RETO 98 (Cap. 9 — T5.29) ====================
        {
            id: 'E98',
            numero: 98,
            refLibro: 'T5.29 (Cap. 9, §5)',
            capitulo: 'cap9',
            titulo: 'Puntos medios de lados opuestos',
            metodoCorrecto: 'DIR',
            opcionesMetodo: ['DIR', 'CON', 'EXU', 'CAS'],
            enunciado: 'Marque los puntos medios $M$ y $N$ de los lados opuestos $\\seg{AB}$ y $\\seg{CD}$ del paralelogramo y demuestre que $AMCN$ es un paralelogramo.',
            hipotesis: '$ABCD$ paralelogramo; $M$, $N$ puntos medios de $\\seg{AB}$, $\\seg{CD}$.',
            tesis: '$AMCN$ es paralelogramo.',
            consignaGeoGebra: 'Marca el punto medio $M$ de $\\overline{AB}$ y el punto medio $N$ de $\\overline{CD}$; traza el cuadrilátero $AMCN$.',
            pistaHerramientas: 'Sugerencia GeoGebra: «Medio o Centro» sobre $\\overline{AB}$ y $\\overline{CD}$; «Polígono» con $A$, $M$, $C$, $N$.',
            coordSystem: [-5, 5.5, -2, 4],
            initialCommands: [
                'A = (-2.5, 0)',
                'B = (2.5, 0)',
                'C = (3.5, 2.2)',
                'D = (-1.5, 2.2)',
                'par = Polygon(A, B, C, D)'
            ],
            fixedObjects: ['A', 'B', 'C', 'D'],
            initialStyles: {
                par: { color: [37, 99, 235], thickness: 3 }
            },
            guideCommands: [
                'M_g = Midpoint(A, B)',
                'N_g = Midpoint(C, D)',
                'cuadAMCN_g = Polygon(A, M_g, C, N_g)'
            ],
            checks: [
                {
                    id: 'mid_AB',
                    label: 'Punto medio M de AB',
                    type: 'pointNear',
                    target: { kind: 'midpoint', a: 'A', b: 'B' },
                    tolerance: 0.16
                },
                {
                    id: 'mid_CD',
                    label: 'Punto medio N de CD',
                    type: 'pointNear',
                    target: { kind: 'midpoint', a: 'C', b: 'D' },
                    tolerance: 0.16
                },
                {
                    id: 'lado_MC',
                    label: 'Lado MC del cuadrilátero AMCN',
                    type: 'linearThroughTwo',
                    p1: { kind: 'midpoint', a: 'A', b: 'B' },
                    p2: { kind: 'point', name: 'C' },
                    tolerance: 0.14
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: '$AM = \\frac{1}{2}AB = \\frac{1}{2}CD = CN$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T5.2 (lados opuestos congruentes)',
                    opciones: [
                        'T5.2 (lados opuestos congruentes)',
                        'T5.20 (base media)',
                        'PL (par lineal)',
                        'I2 (Incidencia 2)'
                    ]
                },
                {
                    num: 2,
                    afirmacion: '$\\overleftrightarrow{AM} = \\overleftrightarrow{AB} \\parallel \\overleftrightarrow{CD} = \\overleftrightarrow{CN}$.',
                    justificacionFija: 'Def. paralelogramo'
                },
                {
                    num: 3,
                    afirmacion: '$AMCN$ es paralelogramo.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T5.6 (un par de lados paralelos y congruentes)',
                    opciones: [
                        'T5.6 (un par de lados paralelos y congruentes)',
                        'T5.4 (diagonales)',
                        'LAL',
                        'SP (separación del plano)'
                    ]
                }
            ]
        },

        // ==================== RETO 99 (Cap. 9 — T5.30) ====================
        {
            id: 'E99',
            numero: 99,
            refLibro: 'T5.30 (Cap. 9, §5)',
            capitulo: 'cap9',
            titulo: 'Las bisectrices de un paralelogramo',
            metodoCorrecto: 'DIR',
            opcionesMetodo: ['DIR', 'CON', 'CAS', 'EXU'],
            enunciado: 'Trace las bisectrices de dos ángulos consecutivos del paralelogramo (que no es rombo) y demuestre que se cortan formando $90^\\circ$: las cuatro bisectrices determinan un rectángulo.',
            hipotesis: '$ABCD$ paralelogramo no rombo.',
            tesis: 'El cuadrilátero de las bisectrices tiene cuatro ángulos rectos.',
            consignaGeoGebra: 'Traza la bisectriz de $\\angle DAB$ y la de $\\angle ABC$; marca su intersección y comprueba con «Ángulo» que forman $90^\\circ$.',
            pistaHerramientas: 'Sugerencia GeoGebra: «Bisectriz» con $D$, $A$, $B$ y con $A$, $B$, $C$.',
            coordSystem: [-5, 6, -2, 4.5],
            initialCommands: [
                'A = (-2.5, 0)',
                'B = (2.5, 0)',
                'C = (3.6, 2.2)',
                'D = (-1.4, 2.2)',
                'par = Polygon(A, B, C, D)'
            ],
            fixedObjects: ['A', 'B', 'C', 'D'],
            initialStyles: {
                par: { color: [37, 99, 235], thickness: 3 }
            },
            guideCommands: [
                'bisA_g = AngleBisector(D, A, B)',
                'bisB_g = AngleBisector(A, B, C)'
            ],
            checks: [
                {
                    id: 'bisectriz_A',
                    label: 'Bisectriz del ángulo ∠DAB',
                    type: 'linearThroughTwo',
                    p1: { kind: 'point', name: 'A' },
                    p2: { kind: 'bisectorPoint', b: 'D', vertex: 'A', c: 'B', dist: 2.0 },
                    tolerance: 0.14
                },
                {
                    id: 'bisectriz_B',
                    label: 'Bisectriz del ángulo ∠ABC',
                    type: 'linearThroughTwo',
                    p1: { kind: 'point', name: 'B' },
                    p2: { kind: 'bisectorPoint', b: 'A', vertex: 'B', c: 'C', dist: 2.0 },
                    tolerance: 0.14
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: 'Los ángulos consecutivos del paralelogramo son suplementarios.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T5.3 (ángulos del paralelogramo)',
                    opciones: [
                        'T5.3 (ángulos del paralelogramo)',
                        'T4.12 (suma 180°)',
                        'PL (par lineal)',
                        'I1 (Incidencia 1)'
                    ]
                },
                {
                    num: 2,
                    afirmacion: 'Las bisectrices de dos ángulos suplementarios consecutivos se cortan formando $90^\\circ$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T4.31 (bisectrices de conjugados internos)',
                    opciones: [
                        'T4.31 (bisectrices de conjugados internos)',
                        'T1.24 (bisectrices de un par lineal)',
                        'LAL',
                        'SP (separación del plano)'
                    ]
                },
                {
                    num: 3,
                    afirmacion: 'Los cuatro ángulos del cuadrilátero de las bisectrices miden $90^\\circ$ (no es rombo: los cuatro puntos son distintos).',
                    justificacionFija: 'Paso 2 y T5.18'
                },
                {
                    num: 4,
                    afirmacion: 'El cuadrilátero de las bisectrices es un rectángulo.',
                    justificacionFija: 'Def. rectángulo'
                }
            ]
        },

        // ==================== RETO 100 (Cap. 9 — T5.31) ====================
        {
            id: 'E100',
            numero: 100,
            refLibro: 'T5.31 (Cap. 9, §5)',
            capitulo: 'cap9',
            titulo: 'Las bases medias parten el triángulo en cuatro',
            metodoCorrecto: 'DIR',
            opcionesMetodo: ['DIR', 'CON', 'EXU', 'IND'],
            enunciado: 'Marque los puntos medios de los tres lados del triángulo, trace las tres bases medias y demuestre que el triángulo queda dividido en cuatro triángulos congruentes.',
            hipotesis: '$M, N, P$ puntos medios de $\\seg{AB}, \\seg{BC}, \\seg{CA}$.',
            tesis: '$\\triangle AMP \\cong \\triangle MBN \\cong \\triangle PNC \\cong \\triangle NPM$.',
            consignaGeoGebra: 'Marca los puntos medios $M$ (de $\\overline{AB}$), $N$ (de $\\overline{BC}$) y $P$ (de $\\overline{CA}$), y traza los segmentos $\\seg{MN}$, $\\seg{NP}$ y $\\seg{PM}$.',
            pistaHerramientas: 'Sugerencia GeoGebra: «Medio o Centro» en los tres lados; «Segmento» uniendo los puntos medios.',
            coordSystem: [-4.5, 5, -2, 4.5],
            initialCommands: [
                'A = (0.6, 3.2)',
                'B = (-2, 0)',
                'C = (3, 0)',
                'triABC = Polygon(A, B, C)'
            ],
            fixedObjects: ['A', 'B', 'C'],
            initialStyles: {
                triABC: { color: [37, 99, 235], thickness: 3 }
            },
            guideCommands: [
                'M_g = Midpoint(A, B)',
                'N_g = Midpoint(B, C)',
                'P_g = Midpoint(C, A)',
                'triMedios_g = Polygon(M_g, N_g, P_g)'
            ],
            checks: [
                {
                    id: 'mid_AB',
                    label: 'Punto medio M de AB',
                    type: 'pointNear',
                    target: { kind: 'midpoint', a: 'A', b: 'B' },
                    tolerance: 0.16
                },
                {
                    id: 'mid_BC',
                    label: 'Punto medio N de BC',
                    type: 'pointNear',
                    target: { kind: 'midpoint', a: 'B', b: 'C' },
                    tolerance: 0.16
                },
                {
                    id: 'mid_CA',
                    label: 'Punto medio P de CA',
                    type: 'pointNear',
                    target: { kind: 'midpoint', a: 'C', b: 'A' },
                    tolerance: 0.16
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: '$NP = \\frac{1}{2}AB$, $PM = \\frac{1}{2}BC$, $MN = \\frac{1}{2}CA$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T5.20 (base media)',
                    opciones: [
                        'T5.20 (base media)',
                        'T5.2 (lados opuestos)',
                        'PL (par lineal)',
                        'I2 (Incidencia 2)'
                    ]
                },
                {
                    num: 2,
                    afirmacion: 'Cada uno de los cuatro triángulos tiene lados $\\frac{1}{2}AB$, $\\frac{1}{2}BC$, $\\frac{1}{2}CA$.',
                    justificacionFija: 'Paso 1 y Def. punto medio'
                },
                {
                    num: 3,
                    afirmacion: 'Los cuatro triángulos son congruentes.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T2.9 (LLL)',
                    opciones: [
                        'T2.9 (LLL)',
                        'LAL',
                        'T4.12 (suma 180°)',
                        'SP (separación del plano)'
                    ]
                }
            ]
        },

        // ==================== RETO 101 (Cap. 10 — T6.1) ====================
        {
            id: 'E101',
            numero: 101,
            refLibro: 'T6.1 (Cap. 10, §6)',
            capitulo: 'cap10',
            titulo: 'La perpendicular desde el centro biseca la cuerda',
            metodoCorrecto: 'DIR',
            opcionesMetodo: ['DIR', 'CON', 'EXU', 'BIC'],
            enunciado: 'Trace la perpendicular desde el centro $O$ a la cuerda $\\seg{AB}$ y marque su pie $M$; demuestre que $M$ es el punto medio de la cuerda.',
            hipotesis: '$\\seg{AB}$ cuerda de $\\mathcal{C}(O, r)$, $O \\notin \\overleftrightarrow{AB}$; $\\seg{OM} \\perp \\overleftrightarrow{AB}$.',
            tesis: '$AM = MB$.',
            consignaGeoGebra: 'Traza la perpendicular desde $O$ hasta la cuerda $\\overleftrightarrow{AB}$ y marca el pie $M$.',
            pistaHerramientas: 'Sugerencia GeoGebra: «Perpendicular» desde $O$ a la recta $AB$; «Intersección» con la cuerda.',
            coordSystem: [-5, 5, -4, 4.5],
            initialCommands: [
                'O = (0, 0)',
                'c = Circle(O, 3)',
                'A = (-2.4, 1.8)',
                'B = (2.4, 1.8)',
                'sAB = Segment(A, B)'
            ],
            fixedObjects: ['O', 'A', 'B'],
            initialStyles: {
                c: { color: [37, 99, 235], thickness: 2 },
                sAB: { color: [37, 99, 235], thickness: 3 }
            },
            guideCommands: [
                'lAB_g = Line(A, B)',
                'p_g = Perpendicular(O, lAB_g)',
                'M_g = Intersect(p_g, lAB_g)'
            ],
            checks: [
                {
                    id: 'pie_M',
                    label: 'Pie M de la perpendicular desde O a la cuerda',
                    type: 'pointNear',
                    target: { kind: 'foot', p: 'O', a: 'A', b: 'B' },
                    tolerance: 0.16
                },
                {
                    id: 'perp_OM',
                    label: 'Recta perpendicular OM',
                    type: 'linearThroughTwo',
                    p1: { kind: 'point', name: 'O' },
                    p2: { kind: 'perpOffset', through: 'O', dirFrom: 'A', dirTo: 'B', dist: 2.0 },
                    tolerance: 0.14
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: '$OA = OB = r$.',
                    justificacionFija: 'Def. de circunferencia'
                },
                {
                    num: 2,
                    afirmacion: '$\\angle OMA$ y $\\angle OMB$ son rectos.',
                    justificacionFija: 'Hipótesis'
                },
                {
                    num: 3,
                    afirmacion: '$\\triangle OMA \\cong \\triangle OMB$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T3.10 (hipotenusa–cateto, $\\seg{OM}$ común)',
                    opciones: [
                        'T3.10 (hipotenusa–cateto, $\\seg{OM}$ común)',
                        'LAL',
                        'T2.9 (LLL)',
                        'SP (separación del plano)'
                    ]
                },
                {
                    num: 4,
                    afirmacion: '$AM = MB$.',
                    justificacionFija: 'Paso 3 (lados correspondientes)'
                }
            ]
        },

        // ==================== RETO 102 (Cap. 10 — T6.3) ====================
        {
            id: 'E102',
            numero: 102,
            refLibro: 'T6.3 (Cap. 10, §6)',
            capitulo: 'cap10',
            titulo: 'La mediatriz de una cuerda pasa por el centro',
            metodoCorrecto: 'DIR',
            opcionesMetodo: ['DIR', 'BIC', 'CON', 'RA'],
            enunciado: 'Trace la mediatriz de la cuerda $\\seg{AB}$ y compruebe que contiene al centro $O$; demuestre el teorema con el lugar geométrico de T2.10.',
            hipotesis: '$\\seg{AB}$ cuerda de $\\mathcal{C}(O, r)$; $m$ su mediatriz.',
            tesis: '$O \\in m$.',
            consignaGeoGebra: 'Marca el punto medio de la cuerda $\\overline{AB}$ y traza su mediatriz; verifica que pasa por $O$.',
            pistaHerramientas: 'Sugerencia GeoGebra: «Mediatriz» sobre $\\overline{AB}$; comprueba que $O$ está sobre ella.',
            coordSystem: [-5, 5, -4.5, 4.5],
            initialCommands: [
                'O = (0, 0)',
                'c = Circle(O, 3)',
                'A = (-2.5981, -1.5)',
                'B = (2.5981, -1.5)',
                'sAB = Segment(A, B)'
            ],
            fixedObjects: ['O', 'A', 'B'],
            initialStyles: {
                c: { color: [37, 99, 235], thickness: 2 },
                sAB: { color: [37, 99, 235], thickness: 3 }
            },
            guideCommands: [
                'med_g = PerpendicularBisector(A, B)'
            ],
            checks: [
                {
                    id: 'mediatriz',
                    label: 'Mediatriz de la cuerda AB (pasa por O)',
                    type: 'linearThroughTwo',
                    p1: { kind: 'midpoint', a: 'A', b: 'B' },
                    p2: { kind: 'perpOffset', through: { kind: 'midpoint', a: 'A', b: 'B' }, dirFrom: 'A', dirTo: 'B', dist: 2.0 },
                    bidirectional: true,
                    tolerance: 0.14
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: '$OA = OB = r$.',
                    justificacionFija: 'Def. de circunferencia'
                },
                {
                    num: 2,
                    afirmacion: '$O \\in m$ (la mediatriz es el lugar de los puntos equidistantes de $A$ y $B$).',
                    justificacionFija: null,
                    respuestaCorrecta: 'T2.10 (la mediatriz como lugar geométrico)',
                    opciones: [
                        'T2.10 (la mediatriz como lugar geométrico)',
                        'T2.2 (isósceles)',
                        'PL (par lineal)',
                        'I1 (Incidencia 1)'
                    ]
                }
            ]
        },

        // ==================== RETO 103 (Cap. 10 — T6.4) ====================
        {
            id: 'E103',
            numero: 103,
            refLibro: 'T6.4 (Cap. 10, §6)',
            capitulo: 'cap10',
            titulo: 'Tres puntos determinan una circunferencia',
            metodoCorrecto: 'EXU',
            opcionesMetodo: ['EXU', 'DIR', 'CON', 'CAS'],
            enunciado: 'Por los tres puntos no colineales $A$, $B$, $C$ pasa una única circunferencia: construya las mediatrices de $\\seg{AB}$ y $\\seg{BC}$, marque el centro $O$ y trace la circunferencia.',
            hipotesis: '$A$, $B$, $C$ no colineales.',
            tesis: 'Existe una única $\\mathcal{C}(O, r)$ que contiene a $A$, $B$ y $C$.',
            consignaGeoGebra: 'Traza la mediatriz de $\\overline{AB}$ y la de $\\overline{BC}$, marca su intersección $O$ y dibuja la circunferencia de centro $O$ que pasa por $A$.',
            pistaHerramientas: 'Sugerencia GeoGebra: «Mediatriz» en $\\overline{AB}$ y $\\overline{BC}$; «Intersección» para $O$; «Circunferencia (centro-punto)» con centro $O$ y punto $A$.',
            coordSystem: [-5, 5, -5, 4.5],
            initialCommands: [
                'A = (-2.5, -1)',
                'B = (2, -1.8)',
                'C = (0.5, 2.5)'
            ],
            fixedObjects: ['A', 'B', 'C'],
            initialStyles: {},
            guideCommands: [
                'medAB_g = PerpendicularBisector(A, B)',
                'medBC_g = PerpendicularBisector(B, C)',
                'O_g = Intersect(medAB_g, medBC_g)',
                'c_g = Circle(O_g, A)'
            ],
            checks: [
                {
                    id: 'mediatriz_AB',
                    label: 'Mediatriz de AB',
                    type: 'linearThroughTwo',
                    p1: { kind: 'midpoint', a: 'A', b: 'B' },
                    p2: { kind: 'perpOffset', through: { kind: 'midpoint', a: 'A', b: 'B' }, dirFrom: 'A', dirTo: 'B', dist: 2.0 },
                    bidirectional: true,
                    tolerance: 0.14
                },
                {
                    id: 'mediatriz_BC',
                    label: 'Mediatriz de BC',
                    type: 'linearThroughTwo',
                    p1: { kind: 'midpoint', a: 'B', b: 'C' },
                    p2: { kind: 'perpOffset', through: { kind: 'midpoint', a: 'B', b: 'C' }, dirFrom: 'B', dirTo: 'C', dist: 2.0 },
                    bidirectional: true,
                    tolerance: 0.14
                },
                {
                    id: 'centro_O',
                    label: 'Centro O (circuncentro de ABC)',
                    type: 'pointNear',
                    target: { kind: 'circumcenter', a: 'A', b: 'B', c: 'C' },
                    tolerance: 0.18
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: 'Existe $O$ con $OA = OB = OC$; $\\mathcal{C}(O, OA)$ contiene a los tres puntos.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T4.25 (las mediatrices concurren) — existencia',
                    opciones: [
                        'T4.25 (las mediatrices concurren) — existencia',
                        'T2.10 (mediatriz)',
                        'PL (par lineal)',
                        'I1 (Incidencia 1)'
                    ]
                },
                {
                    num: 2,
                    afirmacion: 'Si $\\mathcal{C}(O\', r\')$ los contiene, $O\'$ está en las mediatrices $m_1$ de $\\seg{AB}$ y $m_2$ de $\\seg{BC}$.',
                    justificacionFija: 'T6.3'
                },
                {
                    num: 3,
                    afirmacion: '$m_1 \\neq m_2$: si coincidieran, $\\overleftrightarrow{AB}$ y $\\overleftrightarrow{BC}$ serían perpendiculares a $m_1$ desde $B$, luego iguales, y $A$, $B$, $C$ colineales.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T3.6 (unicidad de la perpendicular)',
                    opciones: [
                        'T3.6 (unicidad de la perpendicular)',
                        'T4.12 (suma 180°)',
                        'LAL',
                        'SP (separación del plano)'
                    ]
                },
                {
                    num: 4,
                    afirmacion: '$m_1 \\cap m_2$ tiene a lo sumo un punto: $O\' = O$ y $r\' = OA$.',
                    justificacionFija: 'T1.1 — unicidad'
                }
            ]
        },

        // ==================== RETO 104 (Cap. 10 — T6.7) ====================
        {
            id: 'E104',
            numero: 104,
            refLibro: 'T6.7 (Cap. 10, §6)',
            capitulo: 'cap10',
            titulo: 'Cuerdas equidistantes del centro',
            metodoCorrecto: 'BIC',
            opcionesMetodo: ['BIC', 'DIR', 'CON', 'EXU'],
            enunciado: 'Trace las perpendiculares desde $O$ a las dos cuerdas y marque los pies $M$ y $N$; demuestre el bicondicional: $AB = CD \\Leftrightarrow OM = ON$.',
            hipotesis: 'Cuerdas $\\seg{AB}$, $\\seg{CD}$ de $\\mathcal{C}(O, r)$; $M$, $N$ pies de las perpendiculares desde $O$.',
            tesis: '$AB = CD \\Leftrightarrow OM = ON$.',
            consignaGeoGebra: 'Marca el pie $M$ de la perpendicular desde $O$ a $\\seg{AB}$ y el pie $N$ de la perpendicular desde $O$ a $\\seg{CD}$.',
            pistaHerramientas: 'Sugerencia GeoGebra: «Perpendicular» desde $O$ a cada cuerda; «Intersección» para los pies; mide $OM$ y $ON$.',
            coordSystem: [-5, 5, -4.5, 4.5],
            initialCommands: [
                'O = (0, 0)',
                'c = Circle(O, 3)',
                'A = (-2.5981, 1.5)',
                'B = (2.5981, 1.5)',
                'sAB = Segment(A, B)',
                'C = (-1.5, -2.5981)',
                'D = (1.5, -2.5981)',
                'sCD = Segment(C, D)'
            ],
            fixedObjects: ['O', 'A', 'B', 'C', 'D'],
            initialStyles: {
                c: { color: [37, 99, 235], thickness: 2 },
                sAB: { color: [37, 99, 235], thickness: 3 },
                sCD: { color: [37, 99, 235], thickness: 3 }
            },
            guideCommands: [
                'pM_g = Perpendicular(O, sAB)',
                'pN_g = Perpendicular(O, sCD)',
                'M_g = Intersect(pM_g, sAB)',
                'N_g = Intersect(pN_g, sCD)'
            ],
            checks: [
                {
                    id: 'pie_M',
                    label: 'Pie M de la perpendicular a AB',
                    type: 'pointNear',
                    target: { kind: 'foot', p: 'O', a: 'A', b: 'B' },
                    tolerance: 0.18
                },
                {
                    id: 'pie_N',
                    label: 'Pie N de la perpendicular a CD',
                    type: 'pointNear',
                    target: { kind: 'foot', p: 'O', a: 'C', b: 'D' },
                    tolerance: 0.18
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: '($\\Leftarrow$) $OM = ON$, $OA = OC$, ángulos rectos: $\\triangle OMA \\cong \\triangle ONC$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T3.10 (hipotenusa–cateto)',
                    opciones: [
                        'T3.10 (hipotenusa–cateto)',
                        'LAL',
                        'T2.9 (LLL)',
                        'SP (separación del plano)'
                    ]
                },
                {
                    num: 2,
                    afirmacion: 'Luego $AM = CN$ y $AB = 2AM = 2CN = CD$.',
                    justificacionFija: 'T6.1 (la perpendicular biseca la cuerda)'
                },
                {
                    num: 3,
                    afirmacion: '($\\Rightarrow$) $AB = CD$ da $AM = CN$; con $OA = OC$: $\\triangle AMO \\cong \\triangle CNO$ y $OM = ON$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T6.1 y T3.10',
                    opciones: [
                        'T6.1 y T3.10',
                        'T2.2 (isósceles)',
                        'PL (par lineal)',
                        'I1 (Incidencia 1)'
                    ]
                },
                {
                    num: 4,
                    afirmacion: 'El bicondicional queda demostrado.',
                    justificacionFija: 'Pasos 2 y 3'
                }
            ]
        },

        // ==================== RETO 105 (Cap. 10 — T6.8) ====================
        {
            id: 'E105',
            numero: 105,
            refLibro: 'T6.8 (Cap. 10, §6)',
            capitulo: 'cap10',
            titulo: 'El diámetro es la cuerda mayor',
            metodoCorrecto: 'CAS',
            opcionesMetodo: ['CAS', 'DIR', 'RA', 'CR'],
            enunciado: 'Trace el diámetro paralelo a la cuerda $\\seg{AB}$ (recta por $O$ paralela a $AB$, con extremos $P$ y $Q$ sobre la circunferencia) y demuestre que toda cuerda mide a lo sumo $2r$.',
            hipotesis: '$\\seg{AB}$ cuerda de $\\mathcal{C}(O, r)$.',
            tesis: '$AB \\le 2r$; $AB = 2r \\Leftrightarrow O \\in \\seg{AB}$.',
            consignaGeoGebra: 'Traza la recta por $O$ paralela a la cuerda $\\overline{AB}$ y marca el extremo $P$ del diámetro sobre la circunferencia (a distancia $r$ de $O$).',
            pistaHerramientas: 'Sugerencia GeoGebra: «Paralela» por $O$ a $AB$; «Intersección» con la circunferencia.',
            coordSystem: [-5, 5, -4.5, 4.5],
            initialCommands: [
                'O = (0, 0)',
                'c = Circle(O, 3)',
                'A = (-2.4, 1.8)',
                'B = (2.4, 1.8)',
                'sAB = Segment(A, B)'
            ],
            fixedObjects: ['O', 'A', 'B'],
            initialStyles: {
                c: { color: [37, 99, 235], thickness: 2 },
                sAB: { color: [37, 99, 235], thickness: 3 }
            },
            guideCommands: [
                'diam_g = ParallelLine(O, sAB)',
                'P_g = O + UnitVector(B - A) * Distance(O, A)'
            ],
            checks: [
                {
                    id: 'diametro',
                    label: 'Recta del diámetro paralela a la cuerda',
                    type: 'linearThroughTwo',
                    p1: { kind: 'point', name: 'O' },
                    p2: { kind: 'parallelOffset', through: 'O', dirFrom: 'A', dirTo: 'B', dist: 2.0 },
                    bidirectional: true,
                    tolerance: 0.14
                },
                {
                    id: 'extremo_P',
                    label: 'Extremo P del diámetro sobre la circunferencia',
                    type: 'pointNear',
                    target: {
                        kind: 'pointOnRayAtDist',
                        origin: 'O',
                        through: { kind: 'parallelOffset', through: 'O', dirFrom: 'A', dirTo: 'B', dist: 1 },
                        distFrom: 'O',
                        distTo: 'A'
                    },
                    tolerance: 0.2
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: 'Caso $O \\in \\seg{AB}$: $AB = AO + OB = 2r$.',
                    justificacionFija: 'T1.7 (adición de segmentos)'
                },
                {
                    num: 2,
                    afirmacion: 'Caso $O \\notin \\seg{AB}$: $O \\notin \\overleftrightarrow{AB}$ (si estuviera en la recta fuera del segmento, $A$ y $B$ estarían en un mismo rayo a distancia $r$: $A = B$).',
                    justificacionFija: null,
                    respuestaCorrecta: 'T1.5 (unicidad sobre el rayo)',
                    opciones: [
                        'T1.5 (unicidad sobre el rayo)',
                        'T (Postulado del transportador)',
                        'PL (par lineal)',
                        'I2 (Incidencia 2)'
                    ]
                },
                {
                    num: 3,
                    afirmacion: 'En $\\triangle OAB$: $AB < OA + OB = 2r$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T3.23 (desigualdad triangular)',
                    opciones: [
                        'T3.23 (desigualdad triangular)',
                        'T3.2 (ángulo externo)',
                        'LAL',
                        'SP (separación del plano)'
                    ]
                },
                {
                    num: 4,
                    afirmacion: 'Los casos se excluyen y lo cubren todo: $AB = 2r$ exactamente cuando es diámetro.',
                    justificacionFija: 'Pasos 1–3 (CAS)'
                }
            ]
        },

        // ==================== RETO 106 (Cap. 10 — T6.11) ====================
        {
            id: 'E106',
            numero: 106,
            refLibro: 'T6.11 (Cap. 10, §6)',
            capitulo: 'cap10',
            titulo: 'La perpendicular desde el centro biseca el arco',
            metodoCorrecto: 'DIR',
            opcionesMetodo: ['DIR', 'CON', 'EXU', 'BIC'],
            enunciado: 'Trace la perpendicular desde $O$ a la cuerda $\\seg{AB}$ y marque el punto $P$ donde el rayo $\\overrightarrow{OM}$ corta al arco menor; demuestre que $P$ biseca el arco $\\widehat{AB}$.',
            hipotesis: '$\\seg{AB}$ cuerda; $M$ pie de la perpendicular desde $O$; $\\overrightarrow{OM}$ corta al arco $\\widehat{AB}$ en $P$.',
            tesis: '$m\\widehat{AP} = m\\widehat{PB}$.',
            consignaGeoGebra: 'Traza la perpendicular desde $O$ a la cuerda, marca el pie $M$ y el punto $P$ donde el rayo $OM$ corta a la circunferencia.',
            pistaHerramientas: 'Sugerencia GeoGebra: «Perpendicular» desde $O$ a $AB$; «Intersección» con la circunferencia (el punto del arco menor).',
            coordSystem: [-5, 5, -4.5, 4.5],
            initialCommands: [
                'O = (0, 0)',
                'c = Circle(O, 3)',
                'A = (-2.4, 1.8)',
                'B = (2.4, 1.8)',
                'sAB = Segment(A, B)'
            ],
            fixedObjects: ['O', 'A', 'B'],
            initialStyles: {
                c: { color: [37, 99, 235], thickness: 2 },
                sAB: { color: [37, 99, 235], thickness: 3 }
            },
            guideCommands: [
                'lAB_g = Line(A, B)',
                'p_g = Perpendicular(O, lAB_g)',
                'M_g = Intersect(p_g, lAB_g)',
                'P_g = O + UnitVector(M_g - O) * Distance(O, A)'
            ],
            checks: [
                {
                    id: 'pie_M',
                    label: 'Pie M de la perpendicular a la cuerda',
                    type: 'pointNear',
                    target: { kind: 'foot', p: 'O', a: 'A', b: 'B' },
                    tolerance: 0.16
                },
                {
                    id: 'punto_P',
                    label: 'Punto P del arco menor sobre el rayo OM',
                    type: 'pointNear',
                    target: {
                        kind: 'pointOnRayAtDist',
                        origin: 'O',
                        through: { kind: 'foot', p: 'O', a: 'A', b: 'B' },
                        distFrom: 'O',
                        distTo: 'A'
                    },
                    tolerance: 0.2
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: '$\\triangle OMA \\cong \\triangle OMB$.',
                    justificacionFija: 'T3.10 (como en T6.1)'
                },
                {
                    num: 2,
                    afirmacion: '$\\angle AOM \\cong \\angle BOM$, es decir, $\\angle AOP \\cong \\angle BOP$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'Paso 1 (ángulos correspondientes)',
                    opciones: [
                        'Paso 1 (ángulos correspondientes)',
                        'T1.15 (opuestos por el vértice)',
                        'PL (par lineal)',
                        'I1 (Incidencia 1)'
                    ]
                },
                {
                    num: 3,
                    afirmacion: '$m\\widehat{AP} = m\\angle AOP = m\\angle BOP = m\\widehat{PB}$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'Def. de medida de arco',
                    opciones: [
                        'Def. de medida de arco',
                        'T6.20 (ángulo inscrito)',
                        'LAL',
                        'SP (separación del plano)'
                    ]
                }
            ]
        },

        // ==================== RETO 107 (Cap. 10 — T6.12) ====================
        {
            id: 'E107',
            numero: 107,
            refLibro: 'T6.12 (Cap. 10, §6)',
            capitulo: 'cap10',
            titulo: 'La perpendicular al radio en su extremo es tangente',
            metodoCorrecto: 'DIR',
            opcionesMetodo: ['DIR', 'EXU', 'CON', 'RA'],
            enunciado: 'Trace la recta perpendicular al radio $\\seg{OP}$ en su extremo $P$ y demuestre que es tangente a la circunferencia (todo otro punto de ella es exterior).',
            hipotesis: '$P \\in \\mathcal{C}(O, r)$; $\\ell \\perp \\seg{OP}$ en $P$.',
            tesis: '$\\ell \\cap \\mathcal{C} = \\{P\\}$ (es tangente).',
            consignaGeoGebra: 'Traza la recta perpendicular al radio $\\seg{OP}$ que pasa por $P$: es la tangente en $P$.',
            pistaHerramientas: 'Sugerencia GeoGebra: «Perpendicular» desde $P$ a la recta $OP$; verifica con «Distancia» que otros puntos de la recta quedan fuera.',
            coordSystem: [-5, 5, -4, 4.5],
            initialCommands: [
                'O = (0, 0)',
                'c = Circle(O, 2.5)',
                'P = (1.5, 2)',
                'sOP = Segment(O, P)'
            ],
            fixedObjects: ['O', 'P'],
            initialStyles: {
                c: { color: [37, 99, 235], thickness: 2 },
                sOP: { color: [37, 99, 235], thickness: 3 }
            },
            guideCommands: [
                'lOP_g = Line(O, P)',
                't_g = Perpendicular(P, lOP_g)'
            ],
            checks: [
                {
                    id: 'tangente_P',
                    label: 'Tangente en P (perpendicular al radio OP)',
                    type: 'linearThroughTwo',
                    p1: { kind: 'point', name: 'P' },
                    p2: { kind: 'perpOffset', through: 'P', dirFrom: 'O', dirTo: 'P', dist: 2.0 },
                    bidirectional: true,
                    tolerance: 0.14
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: 'Sea $Q \\in \\ell$, $Q \\neq P$.',
                    justificacionFija: 'Hipótesis'
                },
                {
                    num: 2,
                    afirmacion: '$OQ > OP = r$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T3.21 (la perpendicular es el camino más corto)',
                    opciones: [
                        'T3.21 (la perpendicular es el camino más corto)',
                        'T3.23 (desigualdad triangular)',
                        'PL (par lineal)',
                        'I1 (Incidencia 1)'
                    ]
                },
                {
                    num: 3,
                    afirmacion: '$Q \\notin \\mathcal{C}$: el único punto común es $P$, y $\\ell$ es tangente.',
                    justificacionFija: 'Def. de tangente'
                }
            ]
        },

        // ==================== RETO 108 (Cap. 10 — T6.13) ====================
        {
            id: 'E108',
            numero: 108,
            refLibro: 'T6.13 (Cap. 10, §6)',
            capitulo: 'cap10',
            titulo: 'La tangente es perpendicular al radio',
            metodoCorrecto: 'RA',
            opcionesMetodo: ['RA', 'DIR', 'CON', 'CEJ'],
            enunciado: 'La recta $t$ es tangente en $P$. Trace el radio $\\seg{OP}$ y compruebe que es perpendicular a $t$; verifique además que cualquier otro punto $R$ de $t$ es exterior; complete la prueba por reducción al absurdo.',
            hipotesis: '$t$ tangente a $\\mathcal{C}(O, r)$ en $P$.',
            tesis: '$t \\perp \\seg{OP}$.',
            consignaGeoGebra: 'Traza el segmento $\\seg{OP}$ (radio al punto de tangencia) y marca un punto $R$ de $t$ distinto de $P$; comprueba con «Distancia» que $OR > OP$.',
            pistaHerramientas: 'Sugerencia GeoGebra: «Segmento» de $O$ a $P$; «Punto» sobre $t$; «Ángulo» para verificar el ángulo recto.',
            coordSystem: [-5, 5, -4, 4.5],
            initialCommands: [
                'O = (0, 0)',
                'c = Circle(O, 2.5)',
                'P = (1.5, 2)',
                'T1 = (-0.5, 3.5)',
                'T2 = (3.5, 0.5)',
                't = Line(T1, T2)'
            ],
            fixedObjects: ['O', 'P', 'T1', 'T2'],
            initialStyles: {
                c: { color: [37, 99, 235], thickness: 2 },
                t: { color: [220, 38, 38], thickness: 3 }
            },
            guideCommands: [
                'sOP_g = Segment(O, P)',
                'R_g = T1 + (T2 - T1) * 0.8'
            ],
            checks: [
                {
                    id: 'radio_OP',
                    label: 'Radio OP perpendicular a la tangente',
                    type: 'linearThroughTwo',
                    p1: { kind: 'point', name: 'O' },
                    p2: { kind: 'point', name: 'P' },
                    tolerance: 0.14
                },
                {
                    id: 'punto_R',
                    label: 'Punto R de la tangente (exterior a la circunferencia)',
                    type: 'pointNear',
                    target: { kind: 'lerp', a: 'T1', b: 'T2', t: 0.8 },
                    tolerance: 0.3
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: '$O \\notin t$: si no, el punto de $t$ a distancia $r$ de $O$ en el rayo opuesto a $\\overrightarrow{OP}$ también estaría en $\\mathcal{C}$.',
                    justificacionFija: 'T1.5'
                },
                {
                    num: 2,
                    afirmacion: 'Supongamos $t \\not\\perp \\seg{OP}$; sea $F$ el pie de la perpendicular desde $O$ a $t$: $F \\neq P$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'Hipótesis de absurdo, T2.12 y T3.6',
                    opciones: [
                        'Hipótesis de absurdo, T2.12 y T3.6',
                        'T6.12 (perpendicular al radio)',
                        'PL (par lineal)',
                        'I1 (Incidencia 1)'
                    ]
                },
                {
                    num: 3,
                    afirmacion: 'Sea $Q$ en el rayo opuesto a $\\overrightarrow{FP}$ con $FQ = FP$: $\\triangle OFP \\cong \\triangle OFQ$, luego $OQ = OP = r$ y $Q \\in \\mathcal{C}$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T1.5 y LAL (rectos en $F$, $\\seg{OF}$ común)',
                    opciones: [
                        'T1.5 y LAL (rectos en $F$, $\\seg{OF}$ común)',
                        'T2.9 (LLL)',
                        'SP (separación del plano)',
                        'T2.2 (isósceles)'
                    ]
                },
                {
                    num: 4,
                    afirmacion: '$t$ corta a $\\mathcal{C}$ en $P$ y en $Q$: no es tangente. Contradicción; luego $t \\perp \\seg{OP}$.',
                    justificacionFija: 'Def. de tangente y RA'
                }
            ]
        },

        // ==================== RETO 109 (Cap. 10 — T6.15) ====================
        {
            id: 'E109',
            numero: 109,
            refLibro: 'T6.15 (Cap. 10, §6)',
            capitulo: 'cap10',
            titulo: 'Existencia y unicidad de la tangente',
            metodoCorrecto: 'EXU',
            opcionesMetodo: ['EXU', 'DIR', 'CON', 'CAS'],
            enunciado: 'Por cada punto de la circunferencia pasa una y solo una tangente: constrúyala en $P$ (perpendicular al radio) y verifique que cualquier otra recta por $P$ es secante.',
            hipotesis: '$P \\in \\mathcal{C}(O, r)$.',
            tesis: 'Existe una única tangente en $P$.',
            consignaGeoGebra: 'Traza la tangente en $P$ (perpendicular al radio $\\seg{OP}$); luego traza otra recta cualquiera por $P$ y comprueba que corta a la circunferencia en otro punto.',
            pistaHerramientas: 'Sugerencia GeoGebra: «Perpendicular» desde $P$ a $OP$; «Recta» por $P$ con otra dirección; «Intersección» con la circunferencia.',
            coordSystem: [-5, 5, -4, 4.5],
            initialCommands: [
                'O = (0, 0)',
                'c = Circle(O, 2.5)',
                'P = (-1.5, 2)',
                'sOP = Segment(O, P)'
            ],
            fixedObjects: ['O', 'P'],
            initialStyles: {
                c: { color: [37, 99, 235], thickness: 2 },
                sOP: { color: [37, 99, 235], thickness: 3 }
            },
            guideCommands: [
                'lOP_g = Line(O, P)',
                't_g = Perpendicular(P, lOP_g)'
            ],
            checks: [
                {
                    id: 'tangente_P',
                    label: 'Tangente única en P (perpendicular al radio)',
                    type: 'linearThroughTwo',
                    p1: { kind: 'point', name: 'P' },
                    p2: { kind: 'perpOffset', through: 'P', dirFrom: 'O', dirTo: 'P', dist: 2.0 },
                    bidirectional: true,
                    tolerance: 0.14
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: 'Existe una única recta $\\ell \\perp \\overleftrightarrow{OP}$ por $P$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T1.23 (perpendicular por un punto de la recta)',
                    opciones: [
                        'T1.23 (perpendicular por un punto de la recta)',
                        'T (Postulado del transportador)',
                        'I1 (Incidencia 1)',
                        'SP (separación del plano)'
                    ]
                },
                {
                    num: 2,
                    afirmacion: '$\\ell$ es tangente (existencia).',
                    justificacionFija: null,
                    respuestaCorrecta: 'T6.12 / T6.14 (perpendicular al radio en su extremo)',
                    opciones: [
                        'T6.12 / T6.14 (perpendicular al radio en su extremo)',
                        'T3.21 (camino más corto)',
                        'LAL',
                        'T2.2 (isósceles)'
                    ]
                },
                {
                    num: 3,
                    afirmacion: 'Toda tangente en $P$ es perpendicular a $\\seg{OP}$ en $P$, luego es $\\ell$ (unicidad).',
                    justificacionFija: 'T6.13 y T1.23'
                }
            ]
        },

        // ==================== RETO 110 (Cap. 10 — T6.16) ====================
        {
            id: 'E110',
            numero: 110,
            refLibro: 'T6.16 (Cap. 10, §6)',
            capitulo: 'cap10',
            titulo: 'Las tangentes desde un punto exterior',
            metodoCorrecto: 'DIR',
            opcionesMetodo: ['DIR', 'CON', 'EXU', 'BIC'],
            enunciado: 'Desde el punto exterior $P$ trace las dos tangentes a la circunferencia y marque los puntos de tangencia $A$ y $B$; demuestre que $PA = PB$ y que $\\overrightarrow{PO}$ biseca $\\angle APB$.',
            hipotesis: '$\\overleftrightarrow{PA}$, $\\overleftrightarrow{PB}$ tangentes en $A$ y $B$.',
            tesis: '$PA = PB$; $\\angle APO \\cong \\angle BPO$.',
            consignaGeoGebra: 'Traza las dos tangentes desde $P$ y marca sus puntos de tangencia $A$ y $B$ (recuerda: el radio al punto de tangencia es perpendicular a la tangente).',
            pistaHerramientas: 'Sugerencia GeoGebra: traza la circunferencia auxiliar de diámetro $OP$; sus intersecciones con la dada son $A$ y $B$ (ángulo inscrito en semicircunferencia).',
            coordSystem: [-5.5, 6.5, -4, 4],
            initialCommands: [
                'O = (0, 0)',
                'c = Circle(O, 2)',
                'P = (4, 0)',
                'R0 = (2, 0)'
            ],
            fixedObjects: ['O', 'P', 'R0'],
            initialStyles: {
                c: { color: [37, 99, 235], thickness: 2 },
                R0: { visible: false }
            },
            guideCommands: [
                'M_g = Midpoint(O, P)',
                'cAux_g = Circle(M_g, Distance(O, P) / 2)',
                'A_g = Intersect(c, cAux_g, 1)',
                'B_g = Intersect(c, cAux_g, 2)',
                'tA_g = Line(P, A_g)',
                'tB_g = Line(P, B_g)'
            ],
            checks: [
                {
                    id: 'tangencia_A',
                    label: 'Punto de tangencia A',
                    type: 'pointNear',
                    target: { kind: 'tangentPoint', center: 'O', on: 'R0', external: 'P', which: 1 },
                    tolerance: 0.2
                },
                {
                    id: 'tangencia_B',
                    label: 'Punto de tangencia B',
                    type: 'pointNear',
                    target: { kind: 'tangentPoint', center: 'O', on: 'R0', external: 'P', which: 2 },
                    tolerance: 0.2
                },
                {
                    id: 'tangente_PA',
                    label: 'Recta tangente PA',
                    type: 'linearThroughTwo',
                    p1: { kind: 'point', name: 'P' },
                    p2: { kind: 'tangentPoint', center: 'O', on: 'R0', external: 'P', which: 1 },
                    tolerance: 0.15
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: '$\\angle OAP$ y $\\angle OBP$ son rectos.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T6.13 (la tangente es perpendicular al radio)',
                    opciones: [
                        'T6.13 (la tangente es perpendicular al radio)',
                        'T6.12 (perpendicular al radio)',
                        'PL (par lineal)',
                        'I1 (Incidencia 1)'
                    ]
                },
                {
                    num: 2,
                    afirmacion: '$OA = OB$ y $\\seg{OP}$ común.',
                    justificacionFija: 'Def. de circunferencia'
                },
                {
                    num: 3,
                    afirmacion: '$\\triangle OAP \\cong \\triangle OBP$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T3.10 (hipotenusa–cateto)',
                    opciones: [
                        'T3.10 (hipotenusa–cateto)',
                        'LAL',
                        'T2.9 (LLL)',
                        'SP (separación del plano)'
                    ]
                },
                {
                    num: 4,
                    afirmacion: '$PA = PB$ y $\\angle APO \\cong \\angle BPO$.',
                    justificacionFija: 'Paso 3 (elementos correspondientes)'
                }
            ]
        },

        // ==================== RETO 111 (Cap. 10 — T6.18) ====================
        {
            id: 'E111',
            numero: 111,
            refLibro: 'T6.18 (Cap. 10, §6)',
            capitulo: 'cap10',
            titulo: 'Tangentes paralelas',
            metodoCorrecto: 'DIR',
            opcionesMetodo: ['DIR', 'CON', 'EXU', 'RA'],
            enunciado: 'La recta $t_1$ es tangente en $P$. Marque el antípoda $Q$ de $P$ y trace la tangente $t_2$ paralela a $t_1$; demuestre que los puntos de tangencia son extremos de un diámetro.',
            hipotesis: '$t_1 \\parallel t_2$ tangentes en $P$ y $Q$.',
            tesis: '$\\seg{PQ}$ es diámetro.',
            consignaGeoGebra: 'Marca el punto $Q$ opuesto a $P$ (extremo del diámetro por $P$) y traza por $Q$ la recta paralela a $t_1$.',
            pistaHerramientas: 'Sugerencia GeoGebra: «Recta» por $O$ y $P$; «Intersección» con la circunferencia da $Q$; «Paralela» por $Q$ a $t_1$.',
            coordSystem: [-5.5, 5.5, -4, 4],
            initialCommands: [
                'O = (0, 0)',
                'c = Circle(O, 2.5)',
                'P = (2.5, 0)',
                'T1 = (2.5, -2)',
                'T2 = (2.5, 2)',
                't1 = Line(T1, T2)'
            ],
            fixedObjects: ['O', 'P', 'T1', 'T2'],
            initialStyles: {
                c: { color: [37, 99, 235], thickness: 2 },
                t1: { color: [220, 38, 38], thickness: 3 }
            },
            guideCommands: [
                'lOP_g = Line(O, P)',
                'Q_g = O - (P - O)',
                't2_g = ParallelLine(Q_g, t1)'
            ],
            checks: [
                {
                    id: 'antipoda_Q',
                    label: 'Punto Q antípoda de P (diámetro)',
                    type: 'pointNear',
                    target: { kind: 'reflectPoint', p: 'P', center: 'O' },
                    tolerance: 0.18
                },
                {
                    id: 'tangente_t2',
                    label: 'Tangente t₂ paralela a t₁ por Q',
                    type: 'linearThroughTwo',
                    p1: { kind: 'reflectPoint', p: 'P', center: 'O' },
                    p2: { kind: 'parallelOffset', through: { kind: 'reflectPoint', p: 'P', center: 'O' }, dirFrom: 'T1', dirTo: 'T2', dist: 2.0 },
                    bidirectional: true,
                    tolerance: 0.15
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: '$\\overleftrightarrow{OP} \\perp t_1$.',
                    justificacionFija: 'T6.13 (la tangente es perpendicular al radio)'
                },
                {
                    num: 2,
                    afirmacion: '$\\overleftrightarrow{OP} \\perp t_2$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T4.10 (perpendicular a una de dos paralelas)',
                    opciones: [
                        'T4.10 (perpendicular a una de dos paralelas)',
                        'T4.5 (alternos internos)',
                        'PL (par lineal)',
                        'I2 (Incidencia 2)'
                    ]
                },
                {
                    num: 3,
                    afirmacion: '$\\overleftrightarrow{OQ} \\perp t_2$; por $O$ hay una sola perpendicular a $t_2$: $Q \\in \\overleftrightarrow{OP}$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T6.13 y T3.6 (unicidad)',
                    opciones: [
                        'T6.13 y T3.6 (unicidad)',
                        'T2.10 (mediatriz)',
                        'LAL',
                        'SP (separación del plano)'
                    ]
                },
                {
                    num: 4,
                    afirmacion: '$Q \\neq P$ y $OQ = OP$: $Q$ no está en $\\overrightarrow{OP}$, así que $P\\text{-}O\\text{-}Q$ y $\\seg{PQ}$ es diámetro.',
                    justificacionFija: 'T1.5'
                }
            ]
        },

        // ==================== RETO 112 (Cap. 10 — T6.19) ====================
        {
            id: 'E112',
            numero: 112,
            refLibro: 'T6.19 (Cap. 10, §6)',
            capitulo: 'cap10',
            titulo: 'Ángulo inscrito con un lado por el centro',
            metodoCorrecto: 'DIR',
            opcionesMetodo: ['DIR', 'CON', 'CAS', 'EXU'],
            enunciado: 'Trace el diámetro $\\seg{BC}$ (marque la antípoda $C$ de $B$) y el radio $\\seg{OA}$; demuestre que el ángulo inscrito $\\angle ABC$ mide la mitad del arco $\\widehat{AC}$.',
            hipotesis: '$\\angle ABC$ inscrito, $O \\in \\seg{BC}$.',
            tesis: '$m\\angle ABC = \\frac{1}{2} m\\widehat{AC}$.',
            consignaGeoGebra: 'Marca la antípoda $C$ de $B$ (extremo del diámetro por $B$) y traza el radio $\\seg{OA}$ y los lados $\\seg{BA}$, $\\seg{BC}$ del ángulo inscrito.',
            pistaHerramientas: 'Sugerencia GeoGebra: «Recta» por $O$ y $B$; «Intersección» con la circunferencia da $C$; «Segmento» para $OA$, $BA$, $BC$.',
            coordSystem: [-5, 5, -4, 4.5],
            initialCommands: [
                'O = (0, 0)',
                'c = Circle(O, 2.5)',
                'B = (2.5, 0)',
                'A = (0.5, 2.4495)'
            ],
            fixedObjects: ['O', 'A', 'B'],
            initialStyles: {
                c: { color: [37, 99, 235], thickness: 2 }
            },
            guideCommands: [
                'lOB_g = Line(O, B)',
                'C_g = O - (B - O)',
                'sOA_g = Segment(O, A)',
                'sBA_g = Segment(B, A)',
                'sBC_g = Segment(B, C_g)'
            ],
            checks: [
                {
                    id: 'antipoda_C',
                    label: 'Punto C antípoda de B (diámetro BC)',
                    type: 'pointNear',
                    target: { kind: 'reflectPoint', p: 'B', center: 'O' },
                    tolerance: 0.18
                },
                {
                    id: 'radio_OA',
                    label: 'Radio OA (lado del ángulo central)',
                    type: 'linearThroughTwo',
                    p1: { kind: 'point', name: 'O' },
                    p2: { kind: 'point', name: 'A' },
                    tolerance: 0.14
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: '$OA = OB$: $\\angle OBA \\cong \\angle OAB$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T2.2 (teorema del isósceles)',
                    opciones: [
                        'T2.2 (teorema del isósceles)',
                        'T6.13 (tangente perpendicular)',
                        'PL (par lineal)',
                        'I1 (Incidencia 1)'
                    ]
                },
                {
                    num: 2,
                    afirmacion: '$\\angle AOC$ es externo de $\\triangle AOB$: $m\\angle AOC = m\\angle OAB + m\\angle OBA = 2\\,m\\angle ABC$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T4.13 (el ángulo externo es la suma) y paso 1',
                    opciones: [
                        'T4.13 (el ángulo externo es la suma) y paso 1',
                        'T4.12 (suma 180°)',
                        'LAL',
                        'SP (separación del plano)'
                    ]
                },
                {
                    num: 3,
                    afirmacion: '$m\\widehat{AC} = m\\angle AOC$, luego $m\\angle ABC = \\frac{1}{2} m\\widehat{AC}$.',
                    justificacionFija: 'Def. de medida de arco'
                }
            ]
        },

        // ==================== RETO 113 (Cap. 10 — T6.20) ====================
        {
            id: 'E113',
            numero: 113,
            refLibro: 'T6.20 (Cap. 10, §6)',
            capitulo: 'cap10',
            titulo: 'Teorema del ángulo inscrito',
            metodoCorrecto: 'CAS',
            opcionesMetodo: ['CAS', 'DIR', 'CON', 'RA'],
            enunciado: 'Demuestre el teorema del ángulo inscrito por casos: trace el diámetro $\\seg{BD}$ (marque la antípoda $D$ de $B$) que reduce cada caso al de T6.19.',
            hipotesis: '$\\angle ABC$ inscrito en $\\mathcal{C}(O, r)$.',
            tesis: '$m\\angle ABC = \\frac{1}{2} m\\widehat{AC}$.',
            consignaGeoGebra: 'Marca la antípoda $D$ de $B$ y traza el diámetro $\\seg{BD}$: divide al ángulo inscrito en dos ángulos con un lado por el centro.',
            pistaHerramientas: 'Sugerencia GeoGebra: «Recta» por $O$ y $B$; «Intersección» con la circunferencia da $D$; «Segmento» $BD$.',
            coordSystem: [-5, 5, -4.5, 4.5],
            initialCommands: [
                'O = (0, 0)',
                'c = Circle(O, 2.5)',
                'B = (2.5, 0)',
                'A = (1.5, 2)',
                'C = (-1, 2.2913)'
            ],
            fixedObjects: ['O', 'A', 'B', 'C'],
            initialStyles: {
                c: { color: [37, 99, 235], thickness: 2 }
            },
            guideCommands: [
                'lOB_g = Line(O, B)',
                'D_g = O - (B - O)',
                'sBD_g = Segment(B, D_g)'
            ],
            checks: [
                {
                    id: 'antipoda_D',
                    label: 'Punto D antípoda de B',
                    type: 'pointNear',
                    target: { kind: 'reflectPoint', p: 'B', center: 'O' },
                    tolerance: 0.18
                },
                {
                    id: 'diametro_BD',
                    label: 'Diámetro BD',
                    type: 'linearThroughTwo',
                    p1: { kind: 'point', name: 'B' },
                    p2: { kind: 'reflectPoint', p: 'B', center: 'O' },
                    tolerance: 0.14
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: 'Caso 1: $O$ en un lado del ángulo.',
                    justificacionFija: 'T6.19'
                },
                {
                    num: 2,
                    afirmacion: 'Caso 2, $O$ interior a $\\angle ABC$: con el diámetro $\\seg{BD}$, $m\\angle ABC = m\\angle ABD + m\\angle DBC$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'AA (adición de ángulos)',
                    opciones: [
                        'AA (adición de ángulos)',
                        'PL (par lineal)',
                        'T (Postulado del transportador)',
                        'I2 (Incidencia 2)'
                    ]
                },
                {
                    num: 3,
                    afirmacion: '$= \\frac{1}{2} m\\widehat{AD} + \\frac{1}{2} m\\widehat{DC} = \\frac{1}{2} m\\widehat{ADC}$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T6.19 y AdA (adición de arcos)',
                    opciones: [
                        'T6.19 y AdA (adición de arcos)',
                        'T6.13 (tangente)',
                        'LAL',
                        'SP (separación del plano)'
                    ]
                },
                {
                    num: 4,
                    afirmacion: 'Caso 3, $O$ exterior: $m\\angle ABC = m\\angle DBC - m\\angle DBA = \\frac{1}{2}(m\\widehat{DC} - m\\widehat{DA}) = \\frac{1}{2} m\\widehat{AC}$.',
                    justificacionFija: 'AA, T6.19 y AdA'
                }
            ]
        },

        // ==================== RETO 114 (Cap. 10 — T6.22) ====================
        {
            id: 'E114',
            numero: 114,
            refLibro: 'T6.22 (Cap. 10, §6)',
            capitulo: 'cap10',
            titulo: 'El ángulo inscrito en una semicircunferencia es recto',
            metodoCorrecto: 'DIR',
            opcionesMetodo: ['DIR', 'CON', 'EXU', 'CEJ'],
            enunciado: 'Con el diámetro $\\seg{AC}$ y el punto $B$ de la circunferencia, trace los lados $\\seg{BA}$ y $\\seg{BC}$ y compruebe con «Ángulo» que $\\angle ABC$ es recto; demuestre el teorema.',
            hipotesis: '$\\seg{AC}$ diámetro; $B \\in \\mathcal{C}$, $B \\neq A, C$.',
            tesis: '$m\\angle ABC = 90$.',
            consignaGeoGebra: 'Traza los segmentos $\\seg{BA}$ y $\\seg{BC}$ y mide $\\angle ABC$ con la herramienta «Ángulo»; arrastra $B$ por la circunferencia y observa la invarianza.',
            pistaHerramientas: 'Sugerencia GeoGebra: «Segmento» de $B$ a $A$ y de $B$ a $C$; «Ángulo» con $A$, $B$, $C$.',
            coordSystem: [-5, 5, -4, 4.5],
            initialCommands: [
                'O = (0, 0)',
                'c = Circle(O, 2.5)',
                'A = (-2.5, 0)',
                'C = (2.5, 0)',
                'B = (0.5, 2.4495)',
                'sAC = Segment(A, C)'
            ],
            fixedObjects: ['O', 'A', 'B', 'C'],
            initialStyles: {
                c: { color: [37, 99, 235], thickness: 2 },
                sAC: { color: [217, 119, 6], thickness: 3 }
            },
            guideCommands: [
                'sBA_g = Segment(B, A)',
                'sBC_g = Segment(B, C)'
            ],
            checks: [
                {
                    id: 'lado_BA',
                    label: 'Lado BA del ángulo inscrito',
                    type: 'linearThroughTwo',
                    p1: { kind: 'point', name: 'B' },
                    p2: { kind: 'point', name: 'A' },
                    tolerance: 0.14
                },
                {
                    id: 'lado_BC',
                    label: 'Lado BC del ángulo inscrito',
                    type: 'linearThroughTwo',
                    p1: { kind: 'point', name: 'B' },
                    p2: { kind: 'point', name: 'C' },
                    tolerance: 0.14
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: '$\\angle ABC$ abarca una semicircunferencia, que mide $180$.',
                    justificacionFija: 'Def. de medida de arco'
                },
                {
                    num: 2,
                    afirmacion: '$m\\angle ABC = \\frac{1}{2} \\cdot 180 = 90$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T6.20 (teorema del ángulo inscrito)',
                    opciones: [
                        'T6.20 (teorema del ángulo inscrito)',
                        'T4.12 (suma 180°)',
                        'PL (par lineal)',
                        'I1 (Incidencia 1)'
                    ]
                }
            ]
        },

        // ==================== RETO 115 (Cap. 10 — T6.24) ====================
        {
            id: 'E115',
            numero: 115,
            refLibro: 'T6.24 (Cap. 10, §6)',
            capitulo: 'cap10',
            titulo: 'Ángulo semiinscrito (tangente y cuerda)',
            metodoCorrecto: 'CAS',
            opcionesMetodo: ['CAS', 'DIR', 'CON', 'EXU'],
            enunciado: 'Trace la tangente en $A$ y la cuerda $\\seg{AB}$: el ángulo semiinscrito mide la mitad del arco $\\widehat{AB}$. Construya ambos y complete la prueba por casos.',
            hipotesis: '$t$ tangente en $A$; cuerda $\\seg{AB}$; ángulo del lado del arco $\\widehat{AB}$.',
            tesis: '$m\\angle(t, \\seg{AB}) = \\frac{1}{2} m\\widehat{AB}$.',
            consignaGeoGebra: 'Traza la tangente $t$ en $A$ (perpendicular al radio $OA$) y la cuerda $\\seg{AB}$; mide el ángulo semiinscrito.',
            pistaHerramientas: 'Sugerencia GeoGebra: «Segmento» $OA$; «Perpendicular» en $A$; «Segmento» $AB$; «Ángulo» entre la tangente y la cuerda.',
            coordSystem: [-4, 6, -4.5, 4.5],
            initialCommands: [
                'O = (0, 0)',
                'c = Circle(O, 2.5)',
                'A = (2.5, 0)',
                'B = (0, 2.5)',
                'sOA = Segment(O, A)'
            ],
            fixedObjects: ['O', 'A', 'B'],
            initialStyles: {
                c: { color: [37, 99, 235], thickness: 2 },
                sOA: { color: [37, 99, 235], thickness: 3 }
            },
            guideCommands: [
                't_g = Perpendicular(A, sOA)',
                'sAB_g = Segment(A, B)'
            ],
            checks: [
                {
                    id: 'tangente_A',
                    label: 'Tangente en A (perpendicular a OA)',
                    type: 'linearThroughTwo',
                    p1: { kind: 'point', name: 'A' },
                    p2: { kind: 'perpOffset', through: 'A', dirFrom: 'O', dirTo: 'A', dist: 2.0 },
                    bidirectional: true,
                    tolerance: 0.14
                },
                {
                    id: 'cuerda_AB',
                    label: 'Cuerda AB',
                    type: 'linearThroughTwo',
                    p1: { kind: 'point', name: 'A' },
                    p2: { kind: 'point', name: 'B' },
                    tolerance: 0.14
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: 'Arco menor: $m\\angle OAB = \\frac{1}{2}(180 - m\\angle AOB)$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T2.2 y T4.12 (isósceles de dos radios)',
                    opciones: [
                        'T2.2 y T4.12 (isósceles de dos radios)',
                        'T6.20 (ángulo inscrito)',
                        'PL (par lineal)',
                        'I2 (Incidencia 2)'
                    ]
                },
                {
                    num: 2,
                    afirmacion: '$t \\perp \\seg{OA}$: $m\\angle(t, \\seg{AB}) = 90 - m\\angle OAB = \\frac{1}{2} m\\angle AOB = \\frac{1}{2} m\\widehat{AB}$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T6.13 y AA',
                    opciones: [
                        'T6.13 y AA',
                        'T4.13 (ángulo externo)',
                        'LAL',
                        'SP (separación del plano)'
                    ]
                },
                {
                    num: 3,
                    afirmacion: 'Semicircunferencia ($\\seg{AB}$ diámetro): el ángulo es recto $= \\frac{1}{2} \\cdot 180$.',
                    justificacionFija: 'T6.13'
                },
                {
                    num: 4,
                    afirmacion: 'Arco mayor: es el suplemento del anterior, $180 - \\frac{1}{2}(360 - m\\widehat{AXB}) = \\frac{1}{2} m\\widehat{AXB}$.',
                    justificacionFija: 'Par lineal y paso 2 (CAS)'
                }
            ]
        },

        // ==================== RETO 116 (Cap. 10 — T6.27) ====================
        {
            id: 'E116',
            numero: 116,
            refLibro: 'T6.27 (Cap. 10, §6)',
            capitulo: 'cap10',
            titulo: 'Cuerdas paralelas abarcan arcos iguales',
            metodoCorrecto: 'DIR',
            opcionesMetodo: ['DIR', 'CON', 'EXU', 'CAS'],
            enunciado: 'Dada la cuerda $\\seg{AB}$ y el punto $C$ de la circunferencia, trace por $C$ la cuerda $\\seg{CD}$ paralela a $\\seg{AB}$ (marque $D$) y demuestre que $m\\widehat{AC} = m\\widehat{BD}$.',
            hipotesis: 'Cuerdas $\\seg{AB} \\parallel \\seg{CD}$, con $A$, $B$, $D$, $C$ en ese orden sobre la circunferencia.',
            tesis: '$m\\widehat{AC} = m\\widehat{BD}$.',
            consignaGeoGebra: 'Traza por $C$ la paralela a la cuerda $\\overline{AB}$ y marca su segunda intersección $D$ con la circunferencia.',
            pistaHerramientas: 'Sugerencia GeoGebra: «Paralela» por $C$ a $AB$; «Intersección» con la circunferencia (el punto distinto de $C$).',
            coordSystem: [-5, 5, -4.5, 4.5],
            initialCommands: [
                'O = (0, 0)',
                'c = Circle(O, 3)',
                'A = (-2.6, 1.5)',
                'B = (2.6, 1.5)',
                'sAB = Segment(A, B)',
                'C = (1.5, -2.5981)'
            ],
            fixedObjects: ['O', 'A', 'B', 'C'],
            initialStyles: {
                c: { color: [37, 99, 235], thickness: 2 },
                sAB: { color: [37, 99, 235], thickness: 3 }
            },
            guideCommands: [
                'r_g = ParallelLine(C, sAB)',
                'lPerp_g = Perpendicular(O, sAB)',
                'D_g = Mirror(C, lPerp_g)',
                'sCD_g = Segment(C, D_g)'
            ],
            checks: [
                {
                    id: 'cuerda_CD',
                    label: 'Cuerda CD paralela a AB',
                    type: 'linearThroughTwo',
                    p1: { kind: 'point', name: 'C' },
                    p2: { kind: 'parallelOffset', through: 'C', dirFrom: 'A', dirTo: 'B', dist: 2.0 },
                    bidirectional: true,
                    tolerance: 0.14
                },
                {
                    id: 'punto_D',
                    label: 'Punto D (segunda intersección con la circunferencia)',
                    type: 'pointNear',
                    target: {
                        kind: 'reflectOverLine',
                        p: 'C',
                        a: 'O',
                        b: { kind: 'perpOffset', through: 'O', dirFrom: 'A', dirTo: 'B', dist: 1 }
                    },
                    tolerance: 0.22
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: '$\\angle BAD \\cong \\angle ADC$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T4.5 (alternos internos, transversal AD)',
                    opciones: [
                        'T4.5 (alternos internos, transversal AD)',
                        'T1.15 (opuestos por el vértice)',
                        'PL (par lineal)',
                        'I1 (Incidencia 1)'
                    ]
                },
                {
                    num: 2,
                    afirmacion: '$\\frac{1}{2} m\\widehat{BD} = \\frac{1}{2} m\\widehat{AC}$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T6.20 (ángulos inscritos)',
                    opciones: [
                        'T6.20 (ángulos inscritos)',
                        'T6.11 (bisecar el arco)',
                        'LAL',
                        'SP (separación del plano)'
                    ]
                },
                {
                    num: 3,
                    afirmacion: '$m\\widehat{AC} = m\\widehat{BD}$.',
                    justificacionFija: 'Paso 2'
                }
            ]
        },

        // ==================== RETO 117 (Cap. 10 — T6.28) ====================
        {
            id: 'E117',
            numero: 117,
            refLibro: 'T6.28 (Cap. 10, §6)',
            capitulo: 'cap10',
            titulo: 'Cuadrilátero cíclico',
            metodoCorrecto: 'DIR',
            opcionesMetodo: ['DIR', 'CON', 'BIC', 'EXU'],
            enunciado: 'Trace las diagonales del cuadrilátero inscrito y verifique con «Ángulo» que los ángulos opuestos suman $180^\\circ$; demuestre el teorema con los arcos que abarcan.',
            hipotesis: '$ABCD$ inscrito en $\\mathcal{C}$.',
            tesis: '$m\\angle A + m\\angle C = 180$ y $m\\angle B + m\\angle D = 180$.',
            consignaGeoGebra: 'Traza los lados del cuadrilátero inscrito $ABCD$ (si no están) y sus diagonales; mide los ángulos opuestos con «Ángulo».',
            pistaHerramientas: 'Sugerencia GeoGebra: «Polígono» con $A$, $B$, $C$, $D$; «Segmento» para las diagonales; «Ángulo» en cada vértice.',
            coordSystem: [-5, 5, -4.5, 4.5],
            initialCommands: [
                'O = (0, 0)',
                'c = Circle(O, 3)',
                'A = (3, 0)',
                'B = (1.5, 2.5981)',
                'C = (-2.5981, 1.5)',
                'D = (-0.5, -2.958)'
            ],
            fixedObjects: ['O', 'A', 'B', 'C', 'D'],
            initialStyles: {
                c: { color: [37, 99, 235], thickness: 2 }
            },
            guideCommands: [
                'cuad_g = Polygon(A, B, C, D)',
                'diagAC_g = Segment(A, C)',
                'diagBD_g = Segment(B, D)'
            ],
            checks: [
                {
                    id: 'diagonal_AC',
                    label: 'Diagonal AC',
                    type: 'linearThroughTwo',
                    p1: { kind: 'point', name: 'A' },
                    p2: { kind: 'point', name: 'C' },
                    tolerance: 0.14
                },
                {
                    id: 'diagonal_BD',
                    label: 'Diagonal BD',
                    type: 'linearThroughTwo',
                    p1: { kind: 'point', name: 'B' },
                    p2: { kind: 'point', name: 'D' },
                    tolerance: 0.14
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: '$m\\angle A = \\frac{1}{2} m\\widehat{BCD}$ y $m\\angle C = \\frac{1}{2} m\\widehat{DAB}$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T6.20 (teorema del ángulo inscrito)',
                    opciones: [
                        'T6.20 (teorema del ángulo inscrito)',
                        'T4.18 (cuadrilátero 360°)',
                        'PL (par lineal)',
                        'I2 (Incidencia 2)'
                    ]
                },
                {
                    num: 2,
                    afirmacion: '$m\\widehat{BCD} + m\\widehat{DAB} = 360$.',
                    justificacionFija: 'AdA y def. de medida de arco'
                },
                {
                    num: 3,
                    afirmacion: '$m\\angle A + m\\angle C = 180$; igual con $\\angle B$ y $\\angle D$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'Pasos 1 y 2',
                    opciones: [
                        'Pasos 1 y 2',
                        'T5.3 (paralelogramo)',
                        'LAL',
                        'SP (separación del plano)'
                    ]
                }
            ]
        },

        // ==================== RETO 118 (Cap. 10 — T6.31) ====================
        {
            id: 'E118',
            numero: 118,
            refLibro: 'T6.31 (Cap. 10, §6)',
            capitulo: 'cap10',
            titulo: 'Paralelogramos inscritos',
            metodoCorrecto: 'DIR',
            opcionesMetodo: ['DIR', 'CON', 'EXU', 'CEJ'],
            enunciado: 'Con tres vértices $A$, $B$, $C$ sobre la circunferencia, complete el paralelogramo $ABCD$ (marque $D$) y compruebe que queda inscrito y es un rectángulo; demuestre ambas afirmaciones.',
            hipotesis: '(a) $ABCD$ paralelogramo inscrito. (b) $ABCD$ rectángulo.',
            tesis: '(a) Es rectángulo. (b) Es cíclico.',
            consignaGeoGebra: 'Marca el vértice $D$ que completa el paralelogramo $ABCD$ (paralelas por $A$ a $BC$ y por $C$ a $AB$) y verifica que cae sobre la circunferencia.',
            pistaHerramientas: 'Sugerencia GeoGebra: «Paralela» por $A$ a $BC$ y por $C$ a $AB$; «Intersección» da $D$.',
            coordSystem: [-5, 5, -4.5, 4.5],
            initialCommands: [
                'O = (0, 0)',
                'c = Circle(O, 3)',
                'A = (-2.4, 1.8)',
                'B = (2.4, 1.8)',
                'C = (2.4, -1.8)'
            ],
            fixedObjects: ['O', 'A', 'B', 'C'],
            initialStyles: {
                c: { color: [37, 99, 235], thickness: 2 }
            },
            guideCommands: [
                'lBC_g = Line(B, C)',
                'lAB_g = Line(A, B)',
                'l1_g = ParallelLine(A, lBC_g)',
                'l2_g = ParallelLine(C, lAB_g)',
                'D_g = Intersect(l1_g, l2_g)'
            ],
            checks: [
                {
                    id: 'vertice_D',
                    label: 'Vértice D que completa el paralelogramo inscrito',
                    type: 'pointNear',
                    target: {
                        kind: 'lineIntersect',
                        a1: 'A',
                        a2: { kind: 'parallelOffset', through: 'A', dirFrom: 'B', dirTo: 'C', dist: 2.0 },
                        b1: 'C',
                        b2: { kind: 'parallelOffset', through: 'C', dirFrom: 'A', dirTo: 'B', dist: 2.0 }
                    },
                    tolerance: 0.2
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: '(a) $\\angle A \\cong \\angle C$ y $m\\angle A + m\\angle C = 180$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T5.3 y T6.28',
                    opciones: [
                        'T5.3 y T6.28',
                        'T4.12 (suma 180°)',
                        'PL (par lineal)',
                        'I1 (Incidencia 1)'
                    ]
                },
                {
                    num: 2,
                    afirmacion: '(a) $\\angle A$ es recto, y $ABCD$ es rectángulo.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T1.30 y T5.13',
                    opciones: [
                        'T1.30 y T5.13',
                        'T5.11 (diagonales del rectángulo)',
                        'LAL',
                        'SP (separación del plano)'
                    ]
                },
                {
                    num: 3,
                    afirmacion: '(b) El rectángulo es un paralelogramo convexo con $m\\angle B + m\\angle D = 180$: es cíclico.',
                    justificacionFija: 'T5.10 y T6.29'
                }
            ]
        },

        // ==================== RETO 119 (Cap. 10 — T6.33) ====================
        {
            id: 'E119',
            numero: 119,
            refLibro: 'T6.33 (Cap. 10, §6)',
            capitulo: 'cap10',
            titulo: 'Cuerdas que se cortan: los ángulos',
            metodoCorrecto: 'DIR',
            opcionesMetodo: ['DIR', 'CON', 'CAS', 'EXU'],
            enunciado: 'Las cuerdas $\\seg{AB}$ y $\\seg{CD}$ se cortan en $P$: márquelo y demuestre que $\\triangle PAC$ y $\\triangle PDB$ tienen sus ángulos respectivamente congruentes.',
            hipotesis: '$\\seg{AB} \\cap \\seg{CD} = \\{P\\}$.',
            tesis: '$\\angle PAC \\cong \\angle PDB$, $\\angle PCA \\cong \\angle PBD$, $\\angle APC \\cong \\angle DPB$.',
            consignaGeoGebra: 'Traza las cuerdas $\\seg{AB}$ y $\\seg{CD}$ y marca su punto de intersección $P$.',
            pistaHerramientas: 'Sugerencia GeoGebra: «Segmento» de $A$ a $B$ y de $C$ a $D$; «Intersección».',
            coordSystem: [-5, 5, -4.5, 4.5],
            initialCommands: [
                'O = (0, 0)',
                'c = Circle(O, 3)',
                'A = (-2.4, 1.8)',
                'B = (2.4, -1.8)',
                'C = (-1.5, -2.5981)',
                'D = (2.5981, 1.5)'
            ],
            fixedObjects: ['O', 'A', 'B', 'C', 'D'],
            initialStyles: {
                c: { color: [37, 99, 235], thickness: 2 }
            },
            guideCommands: [
                'sAB_g = Segment(A, B)',
                'sCD_g = Segment(C, D)',
                'P_g = Intersect(sAB_g, sCD_g)'
            ],
            checks: [
                {
                    id: 'punto_P',
                    label: 'Punto P de corte de las cuerdas',
                    type: 'pointNear',
                    target: { kind: 'lineIntersect', a1: 'A', a2: 'B', b1: 'C', b2: 'D' },
                    tolerance: 0.18
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: '$\\angle BAC \\cong \\angle BDC$ (abarcan el mismo arco $\\widehat{BC}$).',
                    justificacionFija: null,
                    respuestaCorrecta: 'T6.21 (inscritos en el mismo arco)',
                    opciones: [
                        'T6.21 (inscritos en el mismo arco)',
                        'T1.15 (opuestos por el vértice)',
                        'PL (par lineal)',
                        'I1 (Incidencia 1)'
                    ]
                },
                {
                    num: 2,
                    afirmacion: '$\\angle ACD \\cong \\angle ABD$ (abarcan el mismo arco $\\widehat{AD}$).',
                    justificacionFija: 'T6.21'
                },
                {
                    num: 3,
                    afirmacion: '$\\angle APC \\cong \\angle DPB$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T1.15 (opuestos por el vértice)',
                    opciones: [
                        'T1.15 (opuestos por el vértice)',
                        'T6.20 (ángulo inscrito)',
                        'LAL',
                        'SP (separación del plano)'
                    ]
                }
            ]
        },

        // ==================== RETO 120 (Cap. 10 — T6.34) ====================
        {
            id: 'E120',
            numero: 120,
            refLibro: 'T6.34 (Cap. 10, §6)',
            capitulo: 'cap10',
            titulo: 'El arco capaz del ángulo recto',
            metodoCorrecto: 'BIC',
            opcionesMetodo: ['BIC', 'DIR', 'EXU', 'CON'],
            enunciado: 'El lugar de los puntos desde los que $\\seg{AB}$ se ve bajo ángulo recto es la circunferencia de diámetro $\\seg{AB}$: marque el centro $M$, trace esa circunferencia y verifique que el punto $X$ dado está en ella.',
            hipotesis: 'Segmento $\\seg{AB}$, $M$ su punto medio.',
            tesis: '$m\\angle AXB = 90 \\Leftrightarrow X \\in \\mathcal{C}(M, \\frac{1}{2}AB) \\setminus \\{A, B\\}$.',
            consignaGeoGebra: 'Marca el punto medio $M$ de $\\overline{AB}$, traza la circunferencia de centro $M$ y radio $MA$, y los segmentos $\\seg{XA}$ y $\\seg{XB}$; mide $\\angle AXB$.',
            pistaHerramientas: 'Sugerencia GeoGebra: «Medio o Centro» de $\\overline{AB}$; «Circunferencia (centro-radio)» con centro $M$ y radio $MA$; «Segmento» $XA$ y $XB$.',
            coordSystem: [-4.5, 4.5, -3.5, 3.5],
            initialCommands: [
                'A = (-2, 0)',
                'B = (2, 0)',
                'sAB = Segment(A, B)',
                'X = (0.8, 1.833)'
            ],
            fixedObjects: ['A', 'B', 'X'],
            initialStyles: {
                sAB: { color: [37, 99, 235], thickness: 4 }
            },
            guideCommands: [
                'M_g = Midpoint(A, B)',
                'c_g = Circle(M_g, Distance(M_g, A))',
                'sXA_g = Segment(X, A)',
                'sXB_g = Segment(X, B)'
            ],
            checks: [
                {
                    id: 'centro_M',
                    label: 'Centro M (punto medio de AB)',
                    type: 'pointNear',
                    target: { kind: 'midpoint', a: 'A', b: 'B' },
                    tolerance: 0.16
                },
                {
                    id: 'lado_XA',
                    label: 'Segmento XA',
                    type: 'linearThroughTwo',
                    p1: { kind: 'point', name: 'X' },
                    p2: { kind: 'point', name: 'A' },
                    tolerance: 0.14
                },
                {
                    id: 'lado_XB',
                    label: 'Segmento XB',
                    type: 'linearThroughTwo',
                    p1: { kind: 'point', name: 'X' },
                    p2: { kind: 'point', name: 'B' },
                    tolerance: 0.14
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: '($\\Leftarrow$) Si $X$ está en la circunferencia, $\\angle AXB$ abarca una semicircunferencia: es recto.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T6.22 (ángulo en semicircunferencia)',
                    opciones: [
                        'T6.22 (ángulo en semicircunferencia)',
                        'T6.20 (ángulo inscrito)',
                        'PL (par lineal)',
                        'I2 (Incidencia 2)'
                    ]
                },
                {
                    num: 2,
                    afirmacion: '($\\Rightarrow$) Si $\\angle AXB$ es recto, $X$ está en la circunferencia; $X \\neq A, B$ porque el ángulo existe.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T6.23 (recíproco del ángulo en semicircunferencia)',
                    opciones: [
                        'T6.23 (recíproco del ángulo en semicircunferencia)',
                        'T4.27 (mediana de la hipotenusa)',
                        'LAL',
                        'SP (separación del plano)'
                    ]
                },
                {
                    num: 3,
                    afirmacion: 'El bicondicional demuestra que la circunferencia (sin $A$ ni $B$) es el lugar geométrico.',
                    justificacionFija: 'Pasos 1 y 2 (BIC)'
                }
            ]
        },

        // ==================== RETO 121 (Cap. 11 — T7.1) ====================
        {
            id: 'E121',
            numero: 121,
            refLibro: 'T7.1 (Cap. 11, §7)',
            capitulo: 'cap11',
            titulo: 'Paralelas equidistantes (inducción)',
            metodoCorrecto: 'IND',
            opcionesMetodo: ['IND', 'DIR', 'CAS', 'CON'],
            enunciado: 'Cuatro paralelas equidistantes cortan a la transversal vertical en segmentos iguales. Marque los puntos donde cortan a la transversal oblicua y demuestre por inducción que también quedan igualmente espaciados.',
            hipotesis: '$\\ell_0 \\parallel \\dots \\parallel \\ell_q$; $A_{i-1}A_i$ iguales en $t$.',
            tesis: '$A\'_{i-1}A\'_i$ iguales en $t\'$.',
            consignaGeoGebra: 'Marca sobre la transversal oblicua los puntos $A\'_1$ y $A\'_2$ donde la cortan las paralelas intermedias (dividen a $\\seg{B_0B_3}$ en tres partes iguales).',
            pistaHerramientas: 'Sugerencia GeoGebra: «Intersección» de cada paralela con la transversal oblicua, o divide el segmento en tres partes iguales.',
            coordSystem: [-5.5, 5.5, -3.5, 4],
            initialCommands: [
                'L0a = (-4, 2.4)',
                'L0b = (4, 2.4)',
                'l0 = Line(L0a, L0b)',
                'L1a = (-4, 1.2)',
                'L1b = (4, 1.2)',
                'l1 = Line(L1a, L1b)',
                'L2a = (-4, 0)',
                'L2b = (4, 0)',
                'l2 = Line(L2a, L2b)',
                'L3a = (-4, -1.2)',
                'L3b = (4, -1.2)',
                'l3 = Line(L3a, L3b)',
                'A0 = (-1.5, 2.4)',
                'A1 = (-1.5, 1.2)',
                'A2 = (-1.5, 0)',
                'A3 = (-1.5, -1.2)',
                't = Line(A0, A3)',
                'B0 = (-3, 2.4)',
                'B3 = (2.5, -1.2)',
                'tp = Line(B0, B3)'
            ],
            fixedObjects: ['L0a', 'L0b', 'L1a', 'L1b', 'L2a', 'L2b', 'L3a', 'L3b', 'A0', 'A1', 'A2', 'A3', 'B0', 'B3'],
            initialStyles: {
                l0: { color: [37, 99, 235], thickness: 2 },
                l1: { color: [37, 99, 235], thickness: 2 },
                l2: { color: [37, 99, 235], thickness: 2 },
                l3: { color: [37, 99, 235], thickness: 2 },
                t: { color: [148, 163, 184], thickness: 2, lineStyle: 1 },
                tp: { color: [217, 119, 6], thickness: 3 }
            },
            guideCommands: [
                'A1p_g = Intersect(l1, tp)',
                'A2p_g = Intersect(l2, tp)'
            ],
            checks: [
                {
                    id: 'punto_A1p',
                    label: 'Punto A\'₁ (un tercio de B₀B₃)',
                    type: 'pointNear',
                    target: { kind: 'lerp', a: 'B0', b: 'B3', t: 0.3333 },
                    tolerance: 0.22
                },
                {
                    id: 'punto_A2p',
                    label: 'Punto A\'₂ (dos tercios de B₀B₃)',
                    type: 'pointNear',
                    target: { kind: 'lerp', a: 'B0', b: 'B3', t: 0.6667 },
                    tolerance: 0.22
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: 'Base $q = 2$: tres paralelas equidistantes.',
                    justificacionFija: 'T5.32'
                },
                {
                    num: 2,
                    afirmacion: 'Paso: si vale para $\\ell_0, \\dots, \\ell_q$, en $t\'$ los segmentos $A\'_0A\'_1, \\dots, A\'_{q-1}A\'_q$ son iguales.',
                    justificacionFija: 'Hipótesis de inducción'
                },
                {
                    num: 3,
                    afirmacion: 'El trío $\\ell_{q-1}, \\ell_q, \\ell_{q+1}$ da $A\'_{q-1}A\'_q = A\'_qA\'_{q+1}$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T5.32 (paralelas equidistantes)',
                    opciones: [
                        'T5.32 (paralelas equidistantes)',
                        'T7.3 (Tales)',
                        'PL (par lineal)',
                        'I1 (Incidencia 1)'
                    ]
                },
                {
                    num: 4,
                    afirmacion: 'Los $q+1$ segmentos de $t\'$ son iguales: vale $P(q+1)$ para todo $q \\ge 2$.',
                    justificacionFija: 'Pasos 2 y 3 (principio de inducción)'
                }
            ]
        },

        // ==================== RETO 122 (Cap. 11 — T7.3) ====================
        {
            id: 'E122',
            numero: 122,
            refLibro: 'T7.3 (Cap. 11, §7)',
            capitulo: 'cap11',
            titulo: 'Teorema de Tales',
            metodoCorrecto: 'RA',
            opcionesMetodo: ['RA', 'DIR', 'CON', 'IND'],
            enunciado: 'Trace la paralela a $\\overleftrightarrow{BC}$ por $D$ (corta a $\\seg{AC}$ en $E$) y demuestre que $AD/AB = AE/AC$ por reducción al absurdo con un racional intermedio.',
            hipotesis: '$\\overleftrightarrow{DE} \\parallel \\overleftrightarrow{BC}$, $D \\in \\seg{AB}$, $E \\in \\seg{AC}$.',
            tesis: '$AD/AB = AE/AC$.',
            consignaGeoGebra: 'Traza la paralela a $\\overleftrightarrow{BC}$ por el punto $D$ y marca su intersección $E$ con el lado $\\overline{AC}$.',
            pistaHerramientas: 'Sugerencia GeoGebra: «Paralela» desde $D$ a la recta $BC$; «Intersección» con $\\overline{AC}$.',
            coordSystem: [-4, 6, -2, 4.5],
            initialCommands: [
                'A = (0.7, 3.2)',
                'B = (-1, 0)',
                'C = (3.8, 0)',
                'triABC = Polygon(A, B, C)',
                'D = (-0.065, 1.76)'
            ],
            fixedObjects: ['A', 'B', 'C', 'D'],
            initialStyles: {
                triABC: { color: [37, 99, 235], thickness: 3 }
            },
            guideCommands: [
                'lBC_g = Line(B, C)',
                'r_g = ParallelLine(D, lBC_g)',
                'sAC_g = Segment(A, C)',
                'E_g = Intersect(r_g, sAC_g)'
            ],
            checks: [
                {
                    id: 'paralela_D',
                    label: 'Paralela a BC por D',
                    type: 'linearThroughTwo',
                    p1: { kind: 'point', name: 'D' },
                    p2: { kind: 'parallelOffset', through: 'D', dirFrom: 'B', dirTo: 'C', dist: 2.0 },
                    tolerance: 0.14
                },
                {
                    id: 'punto_E',
                    label: 'Punto E = paralela ∩ AC',
                    type: 'pointNear',
                    target: {
                        kind: 'lineIntersect',
                        a1: 'D',
                        a2: { kind: 'parallelOffset', through: 'D', dirFrom: 'B', dirTo: 'C', dist: 2.0 },
                        b1: 'A',
                        b2: 'C'
                    },
                    tolerance: 0.18
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: 'Sean $x = AD/AB$, $y = AE/AC$; supongamos $y < x$ (el otro caso es simétrico).',
                    justificacionFija: 'Hipótesis de absurdo (RA)'
                },
                {
                    num: 2,
                    afirmacion: 'Existe un racional $p/q$ con $y < p/q < x$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'Densidad de los racionales en $\\mathbb{R}$ (R)',
                    opciones: [
                        'Densidad de los racionales en $\\mathbb{R}$ (R)',
                        'T (Postulado del transportador)',
                        'PL (par lineal)',
                        'I2 (Incidencia 2)'
                    ]
                },
                {
                    num: 3,
                    afirmacion: 'Sea $D\' \\in \\seg{AB}$ con $AD\' = \\frac{p}{q}AB$: como $p/q < x$, $A\\text{-}D\'\\text{-}D$; la paralela por $D\'$ corta a $\\seg{AC}$ en $E\'$ con $AE\'/AC = p/q$.',
                    justificacionFija: 'T1.5, R, T4.9 y T7.2 (caso racional)'
                },
                {
                    num: 4,
                    afirmacion: '$\\overleftrightarrow{D\'E\'} \\parallel \\overleftrightarrow{DE}$ deja a $D$ y $E$ del mismo lado: $A\\text{-}E\'\\text{-}E$ y $p/q = AE\'/AC < AE/AC = y$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T4.11 y SP',
                    opciones: [
                        'T4.11 y SP',
                        'T4.5 (alternos internos)',
                        'LAL',
                        'T1.15 (opuestos por el vértice)'
                    ]
                },
                {
                    num: 5,
                    afirmacion: 'Contradice $y < p/q$; luego $AD/AB = AE/AC$.',
                    justificacionFija: 'Pasos 2 y 4 (RA)'
                }
            ]
        },

        // ==================== RETO 123 (Cap. 11 — T7.5) ====================
        {
            id: 'E123',
            numero: 123,
            refLibro: 'T7.5 (Cap. 11, §7)',
            capitulo: 'cap11',
            titulo: 'Recíproco de Tales',
            metodoCorrecto: 'DIR',
            opcionesMetodo: ['DIR', 'RA', 'EXU', 'CAS'],
            enunciado: 'Con $AD/AB = AE/AC$ dados, trace la recta $\\overleftrightarrow{DE}$ y demuestre que es paralela a $\\overleftrightarrow{BC}$.',
            hipotesis: '$D \\in \\seg{AB}$, $E \\in \\seg{AC}$ y $AD/AB = AE/AC$.',
            tesis: '$\\overleftrightarrow{DE} \\parallel \\overleftrightarrow{BC}$.',
            consignaGeoGebra: 'Traza la recta por $D$ y $E$ y comprueba que es paralela a $\\overleftrightarrow{BC}$ (mide las razones con «Distancia»).',
            pistaHerramientas: 'Sugerencia GeoGebra: «Recta» por $D$ y $E$; compara pendientes o usa «Paralela» para verificar.',
            coordSystem: [-4, 6, -2, 4.5],
            initialCommands: [
                'A = (0.7, 3.2)',
                'B = (-1, 0)',
                'C = (3.8, 0)',
                'triABC = Polygon(A, B, C)',
                'D = (-0.065, 1.76)',
                'E = (2.095, 1.76)'
            ],
            fixedObjects: ['A', 'B', 'C', 'D', 'E'],
            initialStyles: {
                triABC: { color: [37, 99, 235], thickness: 3 }
            },
            guideCommands: [
                'lDE_g = Line(D, E)'
            ],
            checks: [
                {
                    id: 'linea_DE',
                    label: 'Recta DE paralela a BC',
                    type: 'linearThroughTwo',
                    p1: { kind: 'point', name: 'D' },
                    p2: { kind: 'parallelOffset', through: 'D', dirFrom: 'B', dirTo: 'C', dist: 2.0 },
                    bidirectional: true,
                    tolerance: 0.14
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: 'La paralela a $\\overleftrightarrow{BC}$ por $D$ corta a $\\seg{AC}$ en $E\'$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'P (Playfair) y T4.9',
                    opciones: [
                        'P (Playfair) y T4.9',
                        'T (Postulado del transportador)',
                        'I1 (Incidencia 1)',
                        'PL (par lineal)'
                    ]
                },
                {
                    num: 2,
                    afirmacion: '$AE\'/AC = AD/AB = AE/AC$, luego $AE\' = AE$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T7.3 (Teorema de Tales)',
                    opciones: [
                        'T7.3 (Teorema de Tales)',
                        'T7.9 (criterio AA)',
                        'LAL',
                        'SP (separación del plano)'
                    ]
                },
                {
                    num: 3,
                    afirmacion: '$E$ y $E\'$ están en $\\overrightarrow{AC}$ a la misma distancia de $A$: $E = E\'$.',
                    justificacionFija: 'T1.5 (unicidad sobre el rayo)'
                },
                {
                    num: 4,
                    afirmacion: '$\\overleftrightarrow{DE} = \\overleftrightarrow{DE\'} \\parallel \\overleftrightarrow{BC}$.',
                    justificacionFija: 'Paso 1'
                }
            ]
        },

        // ==================== RETO 124 (Cap. 11 — T7.9) ====================
        {
            id: 'E124',
            numero: 124,
            refLibro: 'T7.9 (Cap. 11, §7)',
            capitulo: 'cap11',
            titulo: 'Criterio AA de semejanza',
            metodoCorrecto: 'DIR',
            opcionesMetodo: ['DIR', 'CON', 'EXU', 'CAS'],
            enunciado: 'Demuestre AA copiando $\\triangle DEF$ dentro de $\\triangle ABC$: marque $B\'$ sobre $\\seg{AB}$ con $AB\' = DE$ y trace la paralela a $\\overleftrightarrow{BC}$ por $B\'$ hasta $\\seg{AC}$ (punto $C\'$).',
            hipotesis: '$\\angle A \\cong \\angle D$, $\\angle B \\cong \\angle E$.',
            tesis: '$\\triangle ABC \\sim \\triangle DEF$.',
            consignaGeoGebra: 'Marca $B\'$ sobre $\\overline{AB}$ con $AB\' = DE$ (circunferencia de centro $A$ y radio $DE$) y traza por $B\'$ la paralela a $\\overleftrightarrow{BC}$ hasta cortar $\\overline{AC}$ en $C\'$.',
            pistaHerramientas: 'Sugerencia GeoGebra: «Circunferencia (centro-radio)» centro $A$ radio $DE$; «Paralela» por $B\'$ a $BC$; «Intersección» con $\\overline{AC}$.',
            coordSystem: [-6, 5, -4, 4.5],
            initialCommands: [
                'A = (0, 3)',
                'B = (-2, 0)',
                'C = (2, 0)',
                'triABC = Polygon(A, B, C)',
                'D = (-4.5, -2.5)',
                'E = (-3.5, -2.5)',
                'sDE = Segment(D, E)'
            ],
            fixedObjects: ['A', 'B', 'C', 'D', 'E'],
            initialStyles: {
                triABC: { color: [37, 99, 235], thickness: 3 },
                sDE: { color: [217, 119, 6], thickness: 3 }
            },
            guideCommands: [
                'Bp_g = A + UnitVector(B - A) * Distance(D, E)',
                'lBC_g = Line(B, C)',
                'r_g = ParallelLine(Bp_g, lBC_g)',
                'sAC_g = Segment(A, C)',
                'Cp_g = Intersect(r_g, sAC_g)'
            ],
            checks: [
                {
                    id: 'punto_Bp',
                    label: 'Punto B\' sobre AB con AB\' = DE',
                    type: 'pointNear',
                    target: { kind: 'pointOnRayAtDist', origin: 'A', through: 'B', distFrom: 'D', distTo: 'E' },
                    tolerance: 0.2
                },
                {
                    id: 'paralela_Bp',
                    label: 'Paralela a BC por B\' (corta AC en C\')',
                    type: 'linearThroughTwo',
                    p1: { kind: 'pointOnRayAtDist', origin: 'A', through: 'B', distFrom: 'D', distTo: 'E' },
                    p2: { kind: 'parallelOffset', through: { kind: 'pointOnRayAtDist', origin: 'A', through: 'B', distFrom: 'D', distTo: 'E' }, dirFrom: 'B', dirTo: 'C', dist: 2.0 },
                    tolerance: 0.15
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: '$\\angle C \\cong \\angle F$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T4.16 (el tercer ángulo)',
                    opciones: [
                        'T4.16 (el tercer ángulo)',
                        'T4.12 (suma 180°)',
                        'PL (par lineal)',
                        'I1 (Incidencia 1)'
                    ]
                },
                {
                    num: 2,
                    afirmacion: 'Si $DE = AB$, los triángulos son congruentes (ALA), luego semejantes; si no, sea $DE < AB$.',
                    justificacionFija: 'T2.4 y T7.7'
                },
                {
                    num: 3,
                    afirmacion: 'Sea $B\' \\in \\seg{AB}$ con $AB\' = DE$; la paralela a $\\overleftrightarrow{BC}$ por $B\'$ corta a $\\seg{AC}$ en $C\'$.',
                    justificacionFija: 'T1.5 y T4.9'
                },
                {
                    num: 4,
                    afirmacion: '$\\angle AB\'C\' \\cong \\angle B \\cong \\angle E$: $\\triangle AB\'C\' \\cong \\triangle DEF$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T4.6 (correspondientes) y T2.4 (ALA)',
                    opciones: [
                        'T4.6 (correspondientes) y T2.4 (ALA)',
                        'T2.9 (LLL)',
                        'SP (separación del plano)',
                        'T1.15 (opuestos por el vértice)'
                    ]
                },
                {
                    num: 5,
                    afirmacion: '$\\triangle AB\'C\' \\sim \\triangle ABC$, luego $\\triangle DEF \\sim \\triangle ABC$.',
                    justificacionFija: 'T7.8 (lema fundamental) y T7.7 (transitividad)'
                }
            ]
        },

        // ==================== RETO 125 (Cap. 11 — T7.14) ====================
        {
            id: 'E125',
            numero: 125,
            refLibro: 'T7.14 (Cap. 11, §7)',
            capitulo: 'cap11',
            titulo: 'La altura sobre la hipotenusa (semejanza)',
            metodoCorrecto: 'DIR',
            opcionesMetodo: ['DIR', 'CON', 'EXU', 'BIC'],
            enunciado: 'Trace la altura $\\seg{CH}$ sobre la hipotenusa y demuestre que divide al triángulo rectángulo en dos triángulos semejantes entre sí y al original.',
            hipotesis: '$\\angle C$ recto; $\\seg{CH}$ altura.',
            tesis: '$\\triangle ACH \\sim \\triangle ABC \\sim \\triangle CBH$.',
            consignaGeoGebra: 'Marca el pie $H$ de la altura desde $C$ sobre la hipotenusa $\\overline{AB}$ y traza $\\seg{CH}$.',
            pistaHerramientas: 'Sugerencia GeoGebra: «Perpendicular» desde $C$ a la recta $AB$; «Intersección» con $\\overline{AB}$.',
            coordSystem: [-4, 6.5, -2.5, 4],
            initialCommands: [
                'C = (0, 0)',
                'A = (-2, 1.5)',
                'B = (1.2, 1.6)',
                'triABC = Polygon(A, B, C)'
            ],
            fixedObjects: ['A', 'B', 'C'],
            initialStyles: {
                triABC: { color: [37, 99, 235], thickness: 3 }
            },
            guideCommands: [
                'lAB_g = Line(A, B)',
                'p_g = Perpendicular(C, lAB_g)',
                'H_g = Intersect(p_g, lAB_g)'
            ],
            checks: [
                {
                    id: 'pie_H',
                    label: 'Pie H de la altura sobre la hipotenusa',
                    type: 'pointNear',
                    target: { kind: 'foot', p: 'C', a: 'A', b: 'B' },
                    tolerance: 0.18
                },
                {
                    id: 'altura_CH',
                    label: 'Recta altura CH',
                    type: 'linearThroughTwo',
                    p1: { kind: 'point', name: 'C' },
                    p2: { kind: 'perpOffset', through: 'C', dirFrom: 'A', dirTo: 'B', dist: 2.0 },
                    tolerance: 0.14
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: '$\\triangle ACH$ y $\\triangle ABC$: $\\angle A$ común, rectos en $H$ y $C$.',
                    justificacionFija: 'Hipótesis'
                },
                {
                    num: 2,
                    afirmacion: '$\\triangle ACH \\sim \\triangle ABC$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T7.9 (criterio AA)',
                    opciones: [
                        'T7.9 (criterio AA)',
                        'T7.8 (lema fundamental)',
                        'LAL',
                        'SP (separación del plano)'
                    ]
                },
                {
                    num: 3,
                    afirmacion: '$\\triangle CBH \\sim \\triangle ACB$ ($\\angle B$ común y rectos).',
                    justificacionFija: 'T7.9 (criterio AA)'
                },
                {
                    num: 4,
                    afirmacion: '$\\triangle ACH \\sim \\triangle CBH$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T7.7 (transitividad de la semejanza)',
                    opciones: [
                        'T7.7 (transitividad de la semejanza)',
                        'T2.1 (congruencia)',
                        'PL (par lineal)',
                        'I2 (Incidencia 2)'
                    ]
                }
            ]
        },

        // ==================== RETO 126 (Cap. 11 — T7.15) ====================
        {
            id: 'E126',
            numero: 126,
            refLibro: 'T7.15 (Cap. 11, §7)',
            capitulo: 'cap11',
            titulo: 'La altura es media proporcional',
            metodoCorrecto: 'DIR',
            opcionesMetodo: ['DIR', 'CON', 'EXU', 'CAS'],
            enunciado: 'Trace la altura $\\seg{CH}$ y verifique con «Distancia» que $CH^2 = AH \\cdot HB$; demuestre que la altura es media proporcional entre las proyecciones.',
            hipotesis: '$\\angle C$ recto; $\\seg{CH}$ altura sobre la hipotenusa.',
            tesis: '$CH^2 = AH \\cdot HB$.',
            consignaGeoGebra: 'Marca el pie $H$ de la altura desde $C$ y comprueba con «Distancia» que $CH \\cdot CH = AH \\cdot HB$ (escribe la expresión en la barra de entrada).',
            pistaHerramientas: 'Sugerencia GeoGebra: «Perpendicular» desde $C$ a $AB$; en la barra escribe: Distance(C,H)^2 y Distance(A,H)*Distance(H,B).',
            coordSystem: [-4, 6.5, -2.5, 4],
            initialCommands: [
                'C = (0, 0)',
                'A = (-2, 1.5)',
                'B = (1.2, 1.6)',
                'triABC = Polygon(A, B, C)'
            ],
            fixedObjects: ['A', 'B', 'C'],
            initialStyles: {
                triABC: { color: [37, 99, 235], thickness: 3 }
            },
            guideCommands: [
                'lAB_g = Line(A, B)',
                'p_g = Perpendicular(C, lAB_g)',
                'H_g = Intersect(p_g, lAB_g)',
                'sCH_g = Segment(C, H_g)'
            ],
            checks: [
                {
                    id: 'pie_H',
                    label: 'Pie H de la altura (CH² = AH·HB)',
                    type: 'pointNear',
                    target: { kind: 'foot', p: 'C', a: 'A', b: 'B' },
                    tolerance: 0.18
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: '$\\triangle AHC \\sim \\triangle CHB$ (correspondencia $A \\to C$, $H \\to H$, $C \\to B$).',
                    justificacionFija: 'T7.14 (la altura sobre la hipotenusa)'
                },
                {
                    num: 2,
                    afirmacion: '$AH/CH = CH/HB$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'Def. de semejanza (lados correspondientes)',
                    opciones: [
                        'Def. de semejanza (lados correspondientes)',
                        'T7.3 (Tales)',
                        'PL (par lineal)',
                        'I1 (Incidencia 1)'
                    ]
                },
                {
                    num: 3,
                    afirmacion: '$CH^2 = AH \\cdot HB$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'Paso 2 (multiplicar en cruz)',
                    opciones: [
                        'Paso 2 (multiplicar en cruz)',
                        'T7.17 (Pitágoras)',
                        'LAL',
                        'SP (separación del plano)'
                    ]
                }
            ]
        },

        // ==================== RETO 127 (Cap. 11 — T7.16) ====================
        {
            id: 'E127',
            numero: 127,
            refLibro: 'T7.16 (Cap. 11, §7)',
            capitulo: 'cap11',
            titulo: 'Teorema del cateto',
            metodoCorrecto: 'DIR',
            opcionesMetodo: ['DIR', 'CON', 'EXU', 'CR'],
            enunciado: 'Trace la altura $\\seg{CH}$ y verifique con «Distancia» que $AC^2 = AH \\cdot AB$; demuestre que cada cateto es media proporcional entre la hipotenusa y su proyección.',
            hipotesis: '$\\angle C$ recto; $\\seg{CH}$ altura.',
            tesis: '$AC^2 = AH \\cdot AB$ y $BC^2 = BH \\cdot AB$.',
            consignaGeoGebra: 'Marca el pie $H$ de la altura desde $C$ sobre la hipotenusa y comprueba con «Distancia» la relación $AC^2 = AH \\cdot AB$.',
            pistaHerramientas: 'Sugerencia GeoGebra: «Perpendicular» desde $C$ a $AB$; «Intersección» para $H$; escribe Distance(A,C)^2 y Distance(A,H)*Distance(A,B).',
            coordSystem: [-4, 6.5, -2.5, 4],
            initialCommands: [
                'C = (0, 0)',
                'A = (-2, 1.5)',
                'B = (1.2, 1.6)',
                'triABC = Polygon(A, B, C)'
            ],
            fixedObjects: ['A', 'B', 'C'],
            initialStyles: {
                triABC: { color: [37, 99, 235], thickness: 3 }
            },
            guideCommands: [
                'lAB_g = Line(A, B)',
                'p_g = Perpendicular(C, lAB_g)',
                'H_g = Intersect(p_g, lAB_g)'
            ],
            checks: [
                {
                    id: 'pie_H',
                    label: 'Pie H de la altura (AC² = AH·AB)',
                    type: 'pointNear',
                    target: { kind: 'foot', p: 'C', a: 'A', b: 'B' },
                    tolerance: 0.18
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: '$\\triangle AHC \\sim \\triangle ACB$: $AH/AC = AC/AB$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T7.14 (altura sobre la hipotenusa)',
                    opciones: [
                        'T7.14 (altura sobre la hipotenusa)',
                        'T7.3 (Tales)',
                        'PL (par lineal)',
                        'I2 (Incidencia 2)'
                    ]
                },
                {
                    num: 2,
                    afirmacion: '$AC^2 = AH \\cdot AB$.',
                    justificacionFija: 'Paso 1 (multiplicar en cruz)'
                },
                {
                    num: 3,
                    afirmacion: 'Igual con $\\triangle BHC \\sim \\triangle BCA$: $BC^2 = BH \\cdot AB$.',
                    justificacionFija: 'T7.14'
                }
            ]
        },

        // ==================== RETO 128 (Cap. 11 — T7.17) ====================
        {
            id: 'E128',
            numero: 128,
            refLibro: 'T7.17 (Cap. 11, §7)',
            capitulo: 'cap11',
            titulo: 'Teorema de Pitágoras (por semejanza)',
            metodoCorrecto: 'DIR',
            opcionesMetodo: ['DIR', 'CON', 'EXU', 'IND'],
            enunciado: 'Trace la altura $\\seg{CH}$ y demuestre el teorema de Pitágoras sumando las dos relaciones del cateto; verifique con «Distancia» que $c^2 = a^2 + b^2$.',
            hipotesis: '$\\angle C$ recto; $a = BC$, $b = AC$, $c = AB$.',
            tesis: '$c^2 = a^2 + b^2$.',
            consignaGeoGebra: 'Marca el pie $H$ de la altura sobre la hipotenusa y verifica con «Distancia» que $AB^2 = BC^2 + AC^2$; arrastra los vértices y observa la invarianza.',
            pistaHerramientas: 'Sugerencia GeoGebra: «Perpendicular» desde $C$ a $AB$; en la barra escribe Distance(A,B)^2 y Distance(B,C)^2 + Distance(A,C)^2.',
            coordSystem: [-4, 6.5, -2.5, 4],
            initialCommands: [
                'C = (0, 0)',
                'A = (-2, 1.5)',
                'B = (1.2, 1.6)',
                'triABC = Polygon(A, B, C)'
            ],
            fixedObjects: ['A', 'B', 'C'],
            initialStyles: {
                triABC: { color: [37, 99, 235], thickness: 3 }
            },
            guideCommands: [
                'lAB_g = Line(A, B)',
                'p_g = Perpendicular(C, lAB_g)',
                'H_g = Intersect(p_g, lAB_g)'
            ],
            checks: [
                {
                    id: 'pie_H',
                    label: 'Pie H de la altura (clave de la demostración)',
                    type: 'pointNear',
                    target: { kind: 'foot', p: 'C', a: 'A', b: 'B' },
                    tolerance: 0.18
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: '$\\angle A$ y $\\angle B$ son agudos.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T4.14 (agudos complementarios)',
                    opciones: [
                        'T4.14 (agudos complementarios)',
                        'T3.4 (a lo sumo un no agudo)',
                        'PL (par lineal)',
                        'I1 (Incidencia 1)'
                    ]
                },
                {
                    num: 2,
                    afirmacion: '$A\\text{-}H\\text{-}B$: si fuera, p. ej., $A\\text{-}B\\text{-}H$, $\\triangle CBH$ tendría un recto en $H$ y un obtuso en $B$.',
                    justificacionFija: 'T3.4 y T1.28'
                },
                {
                    num: 3,
                    afirmacion: '$a^2 + b^2 = BH \\cdot c + AH \\cdot c = c(AH + HB)$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T7.16 (teorema del cateto)',
                    opciones: [
                        'T7.16 (teorema del cateto)',
                        'T7.15 (altura media proporcional)',
                        'LAL',
                        'SP (separación del plano)'
                    ]
                },
                {
                    num: 4,
                    afirmacion: '$= c \\cdot c = c^2$.',
                    justificacionFija: 'T1.7 y paso 2'
                }
            ]
        },

        // ==================== RETO 129 (Cap. 11 — T7.20) ====================
        {
            id: 'E129',
            numero: 129,
            refLibro: 'T7.20 (Cap. 11, §7)',
            capitulo: 'cap11',
            titulo: 'Potencia: cuerdas que se cortan',
            metodoCorrecto: 'DIR',
            opcionesMetodo: ['DIR', 'CON', 'EXU', 'CAS'],
            enunciado: 'Marque el punto $P$ donde se cortan las cuerdas y demuestre que $PA \\cdot PB = PC \\cdot PD$; verifíquelo con «Distancia».',
            hipotesis: '$\\seg{AB} \\cap \\seg{CD} = \\{P\\}$.',
            tesis: '$PA \\cdot PB = PC \\cdot PD$.',
            consignaGeoGebra: 'Traza las cuerdas $\\seg{AB}$ y $\\seg{CD}$, marca su intersección $P$ y comprueba con «Distancia» que $PA \\cdot PB = PC \\cdot PD$.',
            pistaHerramientas: 'Sugerencia GeoGebra: «Segmento» $AB$ y $CD$; «Intersección»; escribe Distance(P,A)*Distance(P,B) y Distance(P,C)*Distance(P,D).',
            coordSystem: [-5, 5, -4.5, 4.5],
            initialCommands: [
                'O = (0, 0)',
                'c = Circle(O, 3)',
                'A = (-2.4, 1.8)',
                'B = (2.4, -1.8)',
                'C = (-1.5, -2.5981)',
                'D = (2.5981, 1.5)'
            ],
            fixedObjects: ['O', 'A', 'B', 'C', 'D'],
            initialStyles: {
                c: { color: [37, 99, 235], thickness: 2 }
            },
            guideCommands: [
                'sAB_g = Segment(A, B)',
                'sCD_g = Segment(C, D)',
                'P_g = Intersect(sAB_g, sCD_g)'
            ],
            checks: [
                {
                    id: 'punto_P',
                    label: 'Punto P de corte de las cuerdas',
                    type: 'pointNear',
                    target: { kind: 'lineIntersect', a1: 'A', a2: 'B', b1: 'C', b2: 'D' },
                    tolerance: 0.18
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: '$\\triangle PAC$ y $\\triangle PDB$ tienen los ángulos respectivamente congruentes.',
                    justificacionFija: 'T6.33 (cuerdas que se cortan: los ángulos)'
                },
                {
                    num: 2,
                    afirmacion: '$\\triangle PAC \\sim \\triangle PDB$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T7.9 (criterio AA)',
                    opciones: [
                        'T7.9 (criterio AA)',
                        'T2.9 (LLL)',
                        'PL (par lineal)',
                        'I2 (Incidencia 2)'
                    ]
                },
                {
                    num: 3,
                    afirmacion: '$PA/PD = PC/PB$, es decir, $PA \\cdot PB = PC \\cdot PD$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'Def. de semejanza (multiplicar en cruz)',
                    opciones: [
                        'Def. de semejanza (multiplicar en cruz)',
                        'T7.3 (Tales)',
                        'LAL',
                        'SP (separación del plano)'
                    ]
                }
            ]
        },

        // ==================== RETO 130 (Cap. 11 — T7.25) ====================
        {
            id: 'E130',
            numero: 130,
            refLibro: 'T7.25 (Cap. 11, §7)',
            capitulo: 'cap11',
            titulo: 'Teorema de la bisectriz',
            metodoCorrecto: 'DIR',
            opcionesMetodo: ['DIR', 'CON', 'EXU', 'CAS'],
            enunciado: 'Trace la bisectriz $\\seg{AD}$ del ángulo $A$ y demuestre que $BD/DC = AB/AC$ construyendo la paralela a la bisectriz por $C$ (punto $E$ sobre la prolongación de $BA$).',
            hipotesis: '$\\overrightarrow{AD}$ bisectriz de $\\angle A$, $D \\in \\seg{BC}$.',
            tesis: '$BD/DC = AB/AC$.',
            consignaGeoGebra: 'Traza la bisectriz de $\\angle BAC$ y marca $D = $ bisectriz $\\cap \\overline{BC}$; luego traza por $C$ la paralela a la bisectriz hasta cortar la prolongación de $BA$ en $E$.',
            pistaHerramientas: 'Sugerencia GeoGebra: «Bisectriz» con $B$, $A$, $C$; «Intersección» con $\\overline{BC}$; «Paralela» por $C$; «Recta» por $B$ y $A$.',
            coordSystem: [-5, 6, -2.5, 5.5],
            initialCommands: [
                'A = (0.6, 2.4)',
                'B = (-1.8, 0)',
                'C = (3, 0)',
                'triABC = Polygon(A, B, C)'
            ],
            fixedObjects: ['A', 'B', 'C'],
            initialStyles: {
                triABC: { color: [37, 99, 235], thickness: 3 }
            },
            guideCommands: [
                'bis_g = AngleBisector(B, A, C)',
                'sBC_g = Segment(B, C)',
                'D_g = Intersect(bis_g, sBC_g)',
                'r_g = ParallelLine(C, bis_g)',
                'lBA_g = Line(B, A)',
                'E_g = Intersect(r_g, lBA_g)'
            ],
            checks: [
                {
                    id: 'bisectriz_A',
                    label: 'Bisectriz de ∠BAC',
                    type: 'linearThroughTwo',
                    p1: { kind: 'point', name: 'A' },
                    p2: { kind: 'bisectorPoint', b: 'B', vertex: 'A', c: 'C', dist: 2.0 },
                    tolerance: 0.14
                },
                {
                    id: 'punto_D',
                    label: 'Punto D = bisectriz ∩ BC',
                    type: 'pointNear',
                    target: {
                        kind: 'lineIntersect',
                        a1: 'A',
                        a2: { kind: 'bisectorPoint', b: 'B', vertex: 'A', c: 'C', dist: 2.0 },
                        b1: 'B',
                        b2: 'C'
                    },
                    tolerance: 0.18
                },
                {
                    id: 'punto_E',
                    label: 'Punto E en la prolongación de BA con AE = AC',
                    type: 'pointNear',
                    target: { kind: 'pointOnRayBeyond', from: 'B', through: 'A', distFrom: 'A', distTo: 'C' },
                    tolerance: 0.25
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: 'La paralela a $\\overleftrightarrow{AD}$ por $C$ corta a $\\overleftrightarrow{BA}$ en $E$, con $B\\text{-}A\\text{-}E$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'P (Playfair) y T4.9',
                    opciones: [
                        'P (Playfair) y T4.9',
                        'T (Postulado del transportador)',
                        'I1 (Incidencia 1)',
                        'PL (par lineal)'
                    ]
                },
                {
                    num: 2,
                    afirmacion: '$\\angle AEC \\cong \\angle BAD$ (correspondientes) y $\\angle ACE \\cong \\angle CAD$ (alternos internos).',
                    justificacionFija: 'T4.6 y T4.5'
                },
                {
                    num: 3,
                    afirmacion: '$\\angle AEC \\cong \\angle ACE$ y $AE = AC$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'Hipótesis (bisectriz) y T2.5 (recíproco del isósceles)',
                    opciones: [
                        'Hipótesis (bisectriz) y T2.5 (recíproco del isósceles)',
                        'T2.2 (isósceles)',
                        'LAL',
                        'SP (separación del plano)'
                    ]
                },
                {
                    num: 4,
                    afirmacion: 'En $\\triangle BEC$, $\\overleftrightarrow{AD} \\parallel \\overleftrightarrow{EC}$: $BD/DC = BA/AE = AB/AC$.',
                    justificacionFija: 'T7.4 (Tales en segmentos)'
                }
            ]
        },

        // ==================== RETO 131 (Cap. 11 — T7.32) ====================
        {
            id: 'E131',
            numero: 131,
            refLibro: 'T7.32 (Cap. 11, §7)',
            capitulo: 'cap11',
            titulo: 'Construir la media proporcional',
            metodoCorrecto: 'CON',
            opcionesMetodo: ['CON', 'AS', 'EXU', 'DIR'],
            enunciado: 'Dados $a = AH$ y $b = HB$ sobre una recta, construya con regla y compás el segmento $x$ con $x^2 = ab$: semicircunferencia sobre $\\seg{AB}$ y perpendicular en $H$.',
            hipotesis: 'Segmentos $a$ y $b$ ($A\\text{-}H\\text{-}B$ con $AH = a$, $HB = b$).',
            tesis: 'Existe un segmento $x$ construido con $x^2 = ab$.',
            consignaGeoGebra: 'Traza la circunferencia de diámetro $\\seg{AB}$, la perpendicular a $\\overleftrightarrow{AB}$ por $H$ y marca su intersección $C$ con la circunferencia: $x = CH$.',
            pistaHerramientas: 'Sugerencia GeoGebra: «Medio o Centro» de $\\overline{AB}$; «Circunferencia (centro-punto)»; «Perpendicular» en $H$; «Intersección» con la circunferencia.',
            coordSystem: [-6, 4, -4.5, 4],
            initialCommands: [
                'A = (-3.5, 0)',
                'H = (-0.5, 0)',
                'B = (1.5, 0)',
                'sAB = Segment(A, B)',
                'M0 = (A + B) / 2',
                'Rm = M0 + (B - A) / 2',
                'Rc = H + (0, 2.4495)'
            ],
            fixedObjects: ['A', 'H', 'B', 'M0', 'Rm', 'Rc'],
            initialStyles: {
                sAB: { color: [37, 99, 235], thickness: 4 },
                M0: { visible: false },
                Rm: { visible: false },
                Rc: { visible: false }
            },
            guideCommands: [
                'c_g = Circle(M0, Distance(M0, A))',
                'p_g = Perpendicular(H, sAB)',
                'C_g = H + UnitVector(Rotate(B - A, 90°)) * sqrt(Distance(M0, A)^2 - Distance(H, M0)^2)'
            ],
            checks: [
                {
                    id: 'perpendicular_H',
                    label: 'Perpendicular a AB por H',
                    type: 'linearThroughTwo',
                    p1: { kind: 'point', name: 'H' },
                    p2: { kind: 'perpOffset', through: 'H', dirFrom: 'A', dirTo: 'B', dist: 2.0 },
                    bidirectional: true,
                    tolerance: 0.14
                },
                {
                    id: 'punto_C',
                    label: 'Punto C sobre la semicircunferencia (x = CH)',
                    type: 'pointNear',
                    target: { kind: 'circleCircle', c1: 'M0', r1: 'Rm', c2: 'H', r2: 'Rc', which: 1 },
                    tolerance: 0.2
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: 'En una recta, $A\\text{-}H\\text{-}B$ con $AH = a$, $HB = b$; circunferencia de diámetro $\\seg{AB}$.',
                    justificacionFija: 'T1.5 y T1.6'
                },
                {
                    num: 2,
                    afirmacion: 'La perpendicular a $\\overleftrightarrow{AB}$ por $H$ corta a la circunferencia en $C$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T1.23 y RC ($H$ es interior, T6.6)',
                    opciones: [
                        'T1.23 y RC ($H$ es interior, T6.6)',
                        'T (Postulado del transportador)',
                        'PL (par lineal)',
                        'I1 (Incidencia 1)'
                    ]
                },
                {
                    num: 3,
                    afirmacion: '$\\angle ACB$ es recto y $\\seg{CH}$ es su altura sobre la hipotenusa.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T6.22 (ángulo en semicircunferencia)',
                    opciones: [
                        'T6.22 (ángulo en semicircunferencia)',
                        'T6.20 (ángulo inscrito)',
                        'LAL',
                        'SP (separación del plano)'
                    ]
                },
                {
                    num: 4,
                    afirmacion: '$CH^2 = AH \\cdot HB = ab$: $x = CH$.',
                    justificacionFija: 'T7.15 (la altura es media proporcional)'
                }
            ]
        },

        // ==================== RETO 132 (Cap. 11 — T7.33) ====================
        {
            id: 'E132',
            numero: 132,
            refLibro: 'T7.33 (Cap. 11, §7)',
            capitulo: 'cap11',
            titulo: 'Construir la cuarta proporcional',
            metodoCorrecto: 'AS',
            opcionesMetodo: ['AS', 'CON', 'EXU', 'DIR'],
            enunciado: 'Dados $a = OA$, $b = OB$ y $c = OC$, construya $x = OX$ con $a/b = c/x$ por análisis y síntesis: trace por $B$ la paralela a $\\overleftrightarrow{AC}$ hasta el segundo rayo.',
            hipotesis: 'Segmentos $a$, $b$, $c$ ($OA = a$, $OB = b$ en un rayo; $OC = c$ en otro).',
            tesis: 'Existe $X$ con $OA/OB = OC/OX$.',
            consignaGeoGebra: 'Traza la recta $\\overleftrightarrow{AC}$ y por $B$ su paralela; marca la intersección $X$ con el rayo $\\overrightarrow{OC}$.',
            pistaHerramientas: 'Sugerencia GeoGebra: «Recta» por $A$ y $C$; «Paralela» por $B$; «Intersección» con el rayo $\\overrightarrow{OC}$.',
            coordSystem: [-3, 6, -2, 5.5],
            initialCommands: [
                'O = (0, 0)',
                'A = (1.5, 0)',
                'B = (3, 0)',
                'C = (1.2856, 1.5321)',
                'rOC = Ray(O, C)'
            ],
            fixedObjects: ['O', 'A', 'B', 'C'],
            initialStyles: {
                rOC: { color: [37, 99, 235], thickness: 3 }
            },
            guideCommands: [
                'lAC_g = Line(A, C)',
                'r_g = ParallelLine(B, lAC_g)',
                'X_g = Intersect(r_g, rOC)'
            ],
            checks: [
                {
                    id: 'paralela_B',
                    label: 'Paralela a AC por B',
                    type: 'linearThroughTwo',
                    p1: { kind: 'point', name: 'B' },
                    p2: { kind: 'parallelOffset', through: 'B', dirFrom: 'A', dirTo: 'C', dist: 2.0 },
                    tolerance: 0.14
                },
                {
                    id: 'punto_X',
                    label: 'Punto X = paralela ∩ rayo OC (cuarta proporcional)',
                    type: 'pointNear',
                    target: {
                        kind: 'lineIntersect',
                        a1: 'B',
                        a2: { kind: 'parallelOffset', through: 'B', dirFrom: 'A', dirTo: 'C', dist: 2.0 },
                        b1: 'O',
                        b2: 'C'
                    },
                    tolerance: 0.22
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: 'Análisis: si $X$ existiera con $\\overleftrightarrow{AC} \\parallel \\overleftrightarrow{BX}$, Tales daría $OA/OB = OC/OX$.',
                    justificacionFija: 'T7.3 (análisis: suponer resuelto)'
                },
                {
                    num: 2,
                    afirmacion: 'Síntesis: tomar $OA = a$, $OB = b$ en un rayo y $OC = c$ en otro.',
                    justificacionFija: 'T1.5'
                },
                {
                    num: 3,
                    afirmacion: 'Por $B$, la paralela a $\\overleftrightarrow{AC}$ corta al segundo rayo en $X$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'P (Playfair) y T4.9',
                    opciones: [
                        'P (Playfair) y T4.9',
                        'T (Postulado del transportador)',
                        'I1 (Incidencia 1)',
                        'PL (par lineal)'
                    ]
                },
                {
                    num: 4,
                    afirmacion: '$OA/OB = OC/OX$: $x = OX$ es la cuarta proporcional.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T7.3 (Teorema de Tales)',
                    opciones: [
                        'T7.3 (Teorema de Tales)',
                        'T7.9 (criterio AA)',
                        'LAL',
                        'SP (separación del plano)'
                    ]
                }
            ]
        },

        // ==================== RETO 133 (Cap. 12 — T8.3) ====================
        {
            id: 'E133',
            numero: 133,
            refLibro: 'T8.3 (Cap. 12, §8)',
            capitulo: 'cap12',
            titulo: 'Área del triángulo',
            metodoCorrecto: 'CAS',
            opcionesMetodo: ['CAS', 'DIR', 'CON', 'RA'],
            enunciado: 'Marque el pie $H$ de la altura desde $A$ y verifique con la herramienta «Área» que $[ABC] = \\frac{1}{2} \\cdot BC \\cdot AH$; complete la prueba por casos según la posición de $H$.',
            hipotesis: '$\\triangle ABC$; $H$ pie de la altura desde $A$; $h = AH$, $a = BC$.',
            tesis: '$[ABC] = \\frac{1}{2}ah$.',
            consignaGeoGebra: 'Marca el pie $H$ de la perpendicular desde $A$ hasta $\\overleftrightarrow{BC}$, traza $\\seg{AH}$ y calcula el área con la herramienta «Área» sobre el polígono.',
            pistaHerramientas: 'Sugerencia GeoGebra: «Perpendicular» desde $A$ a $BC$; «Intersección» para $H$; «Área» sobre el triángulo.',
            coordSystem: [-4, 6, -2.5, 4.5],
            initialCommands: [
                'A = (0.8, 2.6)',
                'B = (-1.5, 0)',
                'C = (3.5, 0)',
                'triABC = Polygon(A, B, C)'
            ],
            fixedObjects: ['A', 'B', 'C'],
            initialStyles: {
                triABC: { color: [37, 99, 235], thickness: 3 }
            },
            guideCommands: [
                'lBC_g = Line(B, C)',
                'p_g = Perpendicular(A, lBC_g)',
                'H_g = Intersect(p_g, lBC_g)',
                'sAH_g = Segment(A, H_g)'
            ],
            checks: [
                {
                    id: 'pie_H',
                    label: 'Pie H de la altura desde A',
                    type: 'pointNear',
                    target: { kind: 'foot', p: 'A', a: 'B', b: 'C' },
                    tolerance: 0.18
                },
                {
                    id: 'altura_AH',
                    label: 'Recta altura AH perpendicular a BC',
                    type: 'linearThroughTwo',
                    p1: { kind: 'point', name: 'A' },
                    p2: { kind: 'perpOffset', through: 'A', dirFrom: 'B', dirTo: 'C', dist: 2.0 },
                    tolerance: 0.14
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: 'Caso $H = B$ (o $H = C$): el triángulo es rectángulo con catetos $a$ y $h$.',
                    justificacionFija: 'T8.2 (área del triángulo rectángulo)'
                },
                {
                    num: 2,
                    afirmacion: 'Caso $B\\text{-}H\\text{-}C$: $[ABC] = [ABH] + [AHC] = \\frac{1}{2}h \\cdot BH + \\frac{1}{2}h \\cdot HC = \\frac{1}{2}ah$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'Ar3 (adición), T8.2 y T1.7',
                    opciones: [
                        'Ar3 (adición), T8.2 y T1.7',
                        'T8.5 (paralelogramo)',
                        'PL (par lineal)',
                        'I1 (Incidencia 1)'
                    ]
                },
                {
                    num: 3,
                    afirmacion: 'Caso $B\\text{-}C\\text{-}H$: $[ABH] = [ABC] + [ACH]$, luego $[ABC] = \\frac{1}{2}h(BH - CH) = \\frac{1}{2}ah$.',
                    justificacionFija: 'Ar3, T8.2 y T1.7'
                },
                {
                    num: 4,
                    afirmacion: 'Los casos son exhaustivos (de tres puntos colineales, exactamente uno está entre los otros dos).',
                    justificacionFija: null,
                    respuestaCorrecta: 'T1.3',
                    opciones: [
                        'T1.3',
                        'T4.12 (suma 180°)',
                        'LAL',
                        'SP (separación del plano)'
                    ]
                }
            ]
        },

        // ==================== RETO 134 (Cap. 12 — T8.5) ====================
        {
            id: 'E134',
            numero: 134,
            refLibro: 'T8.5 (Cap. 12, §8)',
            capitulo: 'cap12',
            titulo: 'Área del paralelogramo',
            metodoCorrecto: 'DIR',
            opcionesMetodo: ['DIR', 'CON', 'EXU', 'CAS'],
            enunciado: 'Trace la diagonal $\\seg{AC}$ del paralelogramo y la altura desde $C$ hasta $\\overleftrightarrow{AB}$; verifique con «Área» que $[ABCD] = b \\cdot h$.',
            hipotesis: 'Paralelogramo $ABCD$; $b = AB$; $h$ distancia entre $\\overleftrightarrow{AB}$ y $\\overleftrightarrow{CD}$.',
            tesis: '$[ABCD] = bh$.',
            consignaGeoGebra: 'Traza la diagonal $\\seg{AC}$, marca el pie $H$ de la perpendicular desde $C$ a $\\overleftrightarrow{AB}$ y calcula el área del paralelogramo.',
            pistaHerramientas: 'Sugerencia GeoGebra: «Segmento» $AC$; «Perpendicular» desde $C$ a $AB$; «Área» sobre el polígono.',
            coordSystem: [-5, 6, -2, 4.5],
            initialCommands: [
                'A = (-2.5, 0)',
                'B = (2.5, 0)',
                'C = (3.5, 2.2)',
                'D = (-1.5, 2.2)',
                'par = Polygon(A, B, C, D)'
            ],
            fixedObjects: ['A', 'B', 'C', 'D'],
            initialStyles: {
                par: { color: [37, 99, 235], thickness: 3 }
            },
            guideCommands: [
                'diagAC_g = Segment(A, C)',
                'lAB_g = Line(A, B)',
                'p_g = Perpendicular(C, lAB_g)',
                'H_g = Intersect(p_g, lAB_g)'
            ],
            checks: [
                {
                    id: 'diagonal_AC',
                    label: 'Diagonal AC',
                    type: 'linearThroughTwo',
                    p1: { kind: 'point', name: 'A' },
                    p2: { kind: 'point', name: 'C' },
                    tolerance: 0.14
                },
                {
                    id: 'pie_H',
                    label: 'Pie H de la altura desde C a AB',
                    type: 'pointNear',
                    target: { kind: 'foot', p: 'C', a: 'A', b: 'B' },
                    tolerance: 0.18
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: '$\\triangle ABC \\cong \\triangle CDA$.',
                    justificacionFija: 'T5.1 (la diagonal divide al paralelogramo)'
                },
                {
                    num: 2,
                    afirmacion: 'La altura de $\\triangle ABC$ desde $C$ es la distancia $h$ entre las paralelas.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T4.22 (distancia entre paralelas constante)',
                    opciones: [
                        'T4.22 (distancia entre paralelas constante)',
                        'T4.5 (alternos internos)',
                        'PL (par lineal)',
                        'I2 (Incidencia 2)'
                    ]
                },
                {
                    num: 3,
                    afirmacion: '$[ABCD] = [ABC] + [CDA] = 2 \\cdot \\frac{1}{2}bh = bh$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'Ar3, Ar2 y T8.3',
                    opciones: [
                        'Ar3, Ar2 y T8.3',
                        'T8.6 (trapecio)',
                        'LAL',
                        'SP (separación del plano)'
                    ]
                }
            ]
        },

        // ==================== RETO 135 (Cap. 12 — T8.6) ====================
        {
            id: 'E135',
            numero: 135,
            refLibro: 'T8.6 (Cap. 12, §8)',
            capitulo: 'cap12',
            titulo: 'Área del trapecio',
            metodoCorrecto: 'DIR',
            opcionesMetodo: ['DIR', 'CON', 'EXU', 'BIC'],
            enunciado: 'Trace la diagonal $\\seg{AC}$ del trapecio y la altura desde $C$ a la base mayor; verifique con «Área» que $[ABCD] = \\frac{1}{2}(b_1 + b_2)h$.',
            hipotesis: '$\\seg{AB} \\parallel \\seg{CD}$, $AB = b_1$, $CD = b_2$, altura $h$.',
            tesis: '$[ABCD] = \\frac{1}{2}(b_1 + b_2)h$.',
            consignaGeoGebra: 'Traza la diagonal $\\seg{AC}$, marca el pie $H$ de la perpendicular desde $C$ a $\\overleftrightarrow{AB}$ y calcula el área del trapecio.',
            pistaHerramientas: 'Sugerencia GeoGebra: «Segmento» $AC$; «Perpendicular» desde $C$ a $AB$; «Área» sobre el polígono.',
            coordSystem: [-5, 5, -2, 4],
            initialCommands: [
                'A = (-3, 0)',
                'B = (3, 0)',
                'C = (1.8, 2)',
                'D = (-1.8, 2)',
                'trap = Polygon(A, B, C, D)'
            ],
            fixedObjects: ['A', 'B', 'C', 'D'],
            initialStyles: {
                trap: { color: [37, 99, 235], thickness: 3 }
            },
            guideCommands: [
                'diagAC_g = Segment(A, C)',
                'lAB_g = Line(A, B)',
                'p_g = Perpendicular(C, lAB_g)',
                'H_g = Intersect(p_g, lAB_g)'
            ],
            checks: [
                {
                    id: 'diagonal_AC',
                    label: 'Diagonal AC',
                    type: 'linearThroughTwo',
                    p1: { kind: 'point', name: 'A' },
                    p2: { kind: 'point', name: 'C' },
                    tolerance: 0.14
                },
                {
                    id: 'pie_H',
                    label: 'Pie H de la altura desde C a AB',
                    type: 'pointNear',
                    target: { kind: 'foot', p: 'C', a: 'A', b: 'B' },
                    tolerance: 0.18
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: '$[ABCD] = [ABC] + [ACD]$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'Ar3 (adición de áreas)',
                    opciones: [
                        'Ar3 (adición de áreas)',
                        'T8.3 (área del triángulo)',
                        'PL (par lineal)',
                        'I1 (Incidencia 1)'
                    ]
                },
                {
                    num: 2,
                    afirmacion: 'Las dos alturas (desde $C$ sobre $\\overleftrightarrow{AB}$ y desde $A$ sobre $\\overleftrightarrow{CD}$) miden $h$.',
                    justificacionFija: 'T4.22 (distancia entre paralelas)'
                },
                {
                    num: 3,
                    afirmacion: '$[ABCD] = \\frac{1}{2}b_1h + \\frac{1}{2}b_2h = \\frac{1}{2}(b_1 + b_2)h$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T8.3 (área del triángulo)',
                    opciones: [
                        'T8.3 (área del triángulo)',
                        'T8.5 (paralelogramo)',
                        'LAL',
                        'SP (separación del plano)'
                    ]
                }
            ]
        },

        // ==================== RETO 136 (Cap. 12 — T8.8) ====================
        {
            id: 'E136',
            numero: 136,
            refLibro: 'T8.8 (Cap. 12, §8)',
            capitulo: 'cap12',
            titulo: 'Misma base y vértices en una paralela',
            metodoCorrecto: 'DIR',
            opcionesMetodo: ['DIR', 'CON', 'BIC', 'EXU'],
            enunciado: 'Deslice el vértice $A$ por la paralela a $\\overleftrightarrow{BC}$ hasta $A\'$ (a distancia $BC$ de $A$) y verifique con «Área» que $[ABC] = [A\'BC]$: la altura no cambia.',
            hipotesis: '$\\triangle ABC$, $\\triangle A\'BC$; $\\overleftrightarrow{AA\'} \\parallel \\overleftrightarrow{BC}$.',
            tesis: '$[ABC] = [A\'BC]$.',
            consignaGeoGebra: 'Traza la paralela a $\\overleftrightarrow{BC}$ por $A$, marca $A\'$ sobre ella a distancia $BC$ de $A$ y traza los lados $\\seg{A\'B}$ y $\\seg{A\'C}$.',
            pistaHerramientas: 'Sugerencia GeoGebra: «Paralela» por $A$ a $BC$; «Circunferencia (centro-radio)» centro $A$ radio $BC$; «Segmento» $A\'B$ y $A\'C$.',
            coordSystem: [-5, 6, -2, 4.5],
            initialCommands: [
                'A = (0.5, 2)',
                'B = (-2, 0)',
                'C = (2.5, 0)',
                'triABC = Polygon(A, B, C)'
            ],
            fixedObjects: ['A', 'B', 'C'],
            initialStyles: {
                triABC: { color: [37, 99, 235], thickness: 3 }
            },
            guideCommands: [
                'lBC_g = Line(B, C)',
                'r_g = ParallelLine(A, lBC_g)',
                'Ap_g = A + UnitVector(C - B) * Distance(B, C)',
                'sApB_g = Segment(Ap_g, B)',
                'sApC_g = Segment(Ap_g, C)'
            ],
            checks: [
                {
                    id: 'paralela_A',
                    label: 'Paralela a BC por A (lugar de A\')',
                    type: 'linearThroughTwo',
                    p1: { kind: 'point', name: 'A' },
                    p2: { kind: 'parallelOffset', through: 'A', dirFrom: 'B', dirTo: 'C', dist: 2.0 },
                    bidirectional: true,
                    tolerance: 0.14
                },
                {
                    id: 'punto_Ap',
                    label: 'Vértice A\' sobre la paralela (a distancia BC de A)',
                    type: 'pointNear',
                    target: {
                        kind: 'pointOnRayAtDist',
                        origin: 'A',
                        through: { kind: 'parallelOffset', through: 'A', dirFrom: 'B', dirTo: 'C', dist: 1 },
                        distFrom: 'B',
                        distTo: 'C'
                    },
                    tolerance: 0.25
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: 'Las alturas desde $A$ y desde $A\'$ miden la distancia entre $\\overleftrightarrow{AA\'}$ y $\\overleftrightarrow{BC}$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T4.22 (la distancia entre paralelas es constante)',
                    opciones: [
                        'T4.22 (la distancia entre paralelas es constante)',
                        'T4.5 (alternos internos)',
                        'PL (par lineal)',
                        'I2 (Incidencia 2)'
                    ]
                },
                {
                    num: 2,
                    afirmacion: '$[ABC] = \\frac{1}{2} \\cdot BC \\cdot h = [A\'BC]$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T8.3 (área del triángulo)',
                    opciones: [
                        'T8.3 (área del triángulo)',
                        'T8.5 (paralelogramo)',
                        'LAL',
                        'SP (separación del plano)'
                    ]
                }
            ]
        },

        // ==================== RETO 137 (Cap. 12 — T8.10) ====================
        {
            id: 'E137',
            numero: 137,
            refLibro: 'T8.10 (Cap. 12, §8)',
            capitulo: 'cap12',
            titulo: 'La mediana parte el área',
            metodoCorrecto: 'DIR',
            opcionesMetodo: ['DIR', 'CON', 'EXU', 'CAS'],
            enunciado: 'Marque el punto medio $M$ de $\\overline{BC}$, trace la mediana $\\seg{AM}$ y verifique con «Área» que $[ABM] = [AMC]$.',
            hipotesis: '$M$ punto medio de $\\seg{BC}$.',
            tesis: '$[ABM] = [AMC]$.',
            consignaGeoGebra: 'Marca el punto medio $M$ de $\\overline{BC}$, traza la mediana $\\seg{AM}$ y compara las áreas de los dos triángulos con «Área».',
            pistaHerramientas: 'Sugerencia GeoGebra: «Medio o Centro» de $\\overline{BC}$; «Segmento» $AM$; «Área» en cada triángulo.',
            coordSystem: [-4.5, 5, -2, 4.5],
            initialCommands: [
                'A = (0.6, 3)',
                'B = (-2, 0)',
                'C = (3, 0)',
                'triABC = Polygon(A, B, C)'
            ],
            fixedObjects: ['A', 'B', 'C'],
            initialStyles: {
                triABC: { color: [37, 99, 235], thickness: 3 }
            },
            guideCommands: [
                'M_g = Midpoint(B, C)',
                'mAM_g = Segment(A, M_g)'
            ],
            checks: [
                {
                    id: 'mid_BC',
                    label: 'Punto medio M de BC',
                    type: 'pointNear',
                    target: { kind: 'midpoint', a: 'B', b: 'C' },
                    tolerance: 0.16
                },
                {
                    id: 'mediana_AM',
                    label: 'Mediana AM',
                    type: 'linearThroughTwo',
                    p1: { kind: 'point', name: 'A' },
                    p2: { kind: 'midpoint', a: 'B', b: 'C' },
                    tolerance: 0.14
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: '$BM = MC$.',
                    justificacionFija: 'Hipótesis (punto medio)'
                },
                {
                    num: 2,
                    afirmacion: 'Los dos triángulos tienen la misma altura $h$ desde $A$ sobre $\\overleftrightarrow{BC}$.',
                    justificacionFija: 'Def. de altura'
                },
                {
                    num: 3,
                    afirmacion: '$[ABM] = \\frac{1}{2} \\cdot BM \\cdot h = \\frac{1}{2} \\cdot MC \\cdot h = [AMC]$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T8.3 (área del triángulo)',
                    opciones: [
                        'T8.3 (área del triángulo)',
                        'T8.8 (misma base y paralela)',
                        'PL (par lineal)',
                        'I1 (Incidencia 1)'
                    ]
                }
            ]
        },

        // ==================== RETO 138 (Cap. 12 — T8.22) ====================
        {
            id: 'E138',
            numero: 138,
            refLibro: 'T8.22 (Cap. 12, §8)',
            capitulo: 'cap12',
            titulo: 'Las bases medias cuartean el área',
            metodoCorrecto: 'DIR',
            opcionesMetodo: ['DIR', 'CON', 'EXU', 'IND'],
            enunciado: 'Trace las tres bases medias del triángulo y verifique con «Área» que los cuatro triángulos tienen área $\\frac{1}{4}[ABC]$.',
            hipotesis: '$M$, $N$, $L$ puntos medios de los lados.',
            tesis: 'Cada uno de los cuatro triángulos tiene área $\\frac{1}{4}[ABC]$.',
            consignaGeoGebra: 'Marca los puntos medios de los tres lados y traza los tres segmentos que los unen (bases medias); compara las cuatro áreas.',
            pistaHerramientas: 'Sugerencia GeoGebra: «Medio o Centro» en cada lado; «Segmento» uniendo los puntos medios; «Área» en cada triángulo.',
            coordSystem: [-4.5, 5, -2, 4.5],
            initialCommands: [
                'A = (0.6, 3.2)',
                'B = (-2, 0)',
                'C = (3, 0)',
                'triABC = Polygon(A, B, C)'
            ],
            fixedObjects: ['A', 'B', 'C'],
            initialStyles: {
                triABC: { color: [37, 99, 235], thickness: 3 }
            },
            guideCommands: [
                'M_g = Midpoint(A, B)',
                'N_g = Midpoint(B, C)',
                'L_g = Midpoint(C, A)',
                'bm1_g = Segment(M_g, N_g)',
                'bm2_g = Segment(N_g, L_g)',
                'bm3_g = Segment(L_g, M_g)'
            ],
            checks: [
                {
                    id: 'base_media_MN',
                    label: 'Base media MN (une medios de AB y BC)',
                    type: 'linearThroughTwo',
                    p1: { kind: 'midpoint', a: 'A', b: 'B' },
                    p2: { kind: 'midpoint', a: 'B', b: 'C' },
                    tolerance: 0.14
                },
                {
                    id: 'base_media_NL',
                    label: 'Base media NL (une medios de BC y CA)',
                    type: 'linearThroughTwo',
                    p1: { kind: 'midpoint', a: 'B', b: 'C' },
                    p2: { kind: 'midpoint', a: 'C', b: 'A' },
                    tolerance: 0.14
                },
                {
                    id: 'base_media_LM',
                    label: 'Base media LM (une medios de CA y AB)',
                    type: 'linearThroughTwo',
                    p1: { kind: 'midpoint', a: 'C', b: 'A' },
                    p2: { kind: 'midpoint', a: 'A', b: 'B' },
                    tolerance: 0.14
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: 'Los cuatro triángulos son congruentes.',
                    justificacionFija: 'T5.31 (las bases medias parten el triángulo en cuatro)'
                },
                {
                    num: 2,
                    afirmacion: 'Tienen la misma área $S$, y $4S = [ABC]$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'Ar2 (congruencia) y Ar3 (adición)',
                    opciones: [
                        'Ar2 (congruencia) y Ar3 (adición)',
                        'Ar1 (existencia) y Ar4 (rectángulo)',
                        'T8.3 (área del triángulo)',
                        'SP (separación del plano)'
                    ]
                },
                {
                    num: 3,
                    afirmacion: 'Cada triángulo tiene área $S = \\frac{1}{4}[ABC]$.',
                    justificacionFija: 'Paso 2 (despeje)'
                }
            ]
        },

        // ==================== RETO 139 (Cap. 12 — T8.24) ====================
        {
            id: 'E139',
            numero: 139,
            refLibro: 'T8.24 (Cap. 12, §8)',
            capitulo: 'cap12',
            titulo: 'Un punto interior del paralelogramo',
            metodoCorrecto: 'DIR',
            opcionesMetodo: ['DIR', 'CON', 'EXU', 'BIC'],
            enunciado: 'Desde el punto interior $P$ trace la perpendicular a $\\overleftrightarrow{AB}$ (corta a $\\seg{AB}$ en $X$ y a $\\seg{CD}$ en $Y$) y verifique con «Área» que $[PAB] + [PCD] = \\frac{1}{2}[ABCD]$.',
            hipotesis: '$P$ interior al paralelogramo $ABCD$.',
            tesis: '$[PAB] + [PCD] = \\frac{1}{2}[ABCD]$.',
            consignaGeoGebra: 'Traza la perpendicular por $P$ a $\\overleftrightarrow{AB}$, marca los pies $X$ (en $\\overline{AB}$) e $Y$ (en $\\overline{CD}$), y calcula las tres áreas con «Área».',
            pistaHerramientas: 'Sugerencia GeoGebra: «Perpendicular» por $P$ a $AB$; «Intersección» con $\\overline{AB}$ y $\\overline{CD}$; «Área» en cada triángulo.',
            coordSystem: [-5, 6, -2, 4.5],
            initialCommands: [
                'A = (-2.5, 0)',
                'B = (2.5, 0)',
                'C = (3.5, 2.2)',
                'D = (-1.5, 2.2)',
                'par = Polygon(A, B, C, D)',
                'P = (0.5, 1)'
            ],
            fixedObjects: ['A', 'B', 'C', 'D', 'P'],
            initialStyles: {
                par: { color: [37, 99, 235], thickness: 3 }
            },
            guideCommands: [
                'lAB_g = Line(A, B)',
                'p_g = Perpendicular(P, lAB_g)',
                'sAB_g = Segment(A, B)',
                'sCD_g = Segment(C, D)',
                'X_g = Intersect(p_g, sAB_g)',
                'Y_g = Intersect(p_g, sCD_g)'
            ],
            checks: [
                {
                    id: 'pie_X',
                    label: 'Pie X de la perpendicular en AB',
                    type: 'pointNear',
                    target: { kind: 'foot', p: 'P', a: 'A', b: 'B' },
                    tolerance: 0.18
                },
                {
                    id: 'pie_Y',
                    label: 'Pie Y de la perpendicular en CD',
                    type: 'pointNear',
                    target: { kind: 'foot', p: 'P', a: 'C', b: 'D' },
                    tolerance: 0.18
                },
                {
                    id: 'perp_P',
                    label: 'Recta perpendicular por P a AB',
                    type: 'linearThroughTwo',
                    p1: { kind: 'point', name: 'P' },
                    p2: { kind: 'perpOffset', through: 'P', dirFrom: 'A', dirTo: 'B', dist: 2.0 },
                    tolerance: 0.14
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: 'La perpendicular por $P$ a $\\overleftrightarrow{AB}$ es perpendicular a $\\overleftrightarrow{CD}$; corta en $X$, $Y$ con $X\\text{-}P\\text{-}Y$ y $PX + PY = XY = h$.',
                    justificacionFija: 'T4.10 y T1.7'
                },
                {
                    num: 2,
                    afirmacion: '$[PAB] + [PCD] = \\frac{1}{2} \\cdot AB \\cdot PX + \\frac{1}{2} \\cdot CD \\cdot PY = \\frac{1}{2} \\cdot AB \\cdot h$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T8.3 y T5.2 ($AB = CD$)',
                    opciones: [
                        'T8.3 y T5.2 ($AB = CD$)',
                        'T8.5 (paralelogramo)',
                        'PL (par lineal)',
                        'I2 (Incidencia 2)'
                    ]
                },
                {
                    num: 3,
                    afirmacion: '$= \\frac{1}{2}[ABCD]$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T8.5 (área del paralelogramo)',
                    opciones: [
                        'T8.5 (área del paralelogramo)',
                        'T8.6 (trapecio)',
                        'LAL',
                        'SP (separación del plano)'
                    ]
                }
            ]
        },

        // ==================== RETO 140 (Cap. 12 — T8.31) ====================
        {
            id: 'E140',
            numero: 140,
            refLibro: 'T8.31 (Cap. 12, §8)',
            capitulo: 'cap12',
            titulo: 'División del área en una razón dada',
            metodoCorrecto: 'EXU',
            opcionesMetodo: ['EXU', 'CON', 'AS', 'DIR'],
            enunciado: 'Construya el único punto $D \\in \\seg{BC}$ con $[ABD] : [ADC] = 2 : 1$ (es decir, $BD = \\frac{2}{3}BC$) y verifique las áreas con «Área».',
            hipotesis: '$\\triangle ABC$; $m = 2$, $n = 1$.',
            tesis: '$\\exists!\\, D \\in \\seg{BC}$ con $[ABD]/[ADC] = m/n$.',
            consignaGeoGebra: 'Marca el punto $D$ sobre $\\overline{BC}$ con $BD = \\frac{2}{3}BC$ y traza la ceviana $\\seg{AD}$; comprueba que $[ABD] = 2[ADC]$.',
            pistaHerramientas: 'Sugerencia GeoGebra: «Punto» sobre $\\overline{BC}$ arrastrado a los dos tercios, o escribe D = B + (C - B)*2/3.',
            coordSystem: [-4.5, 5, -2, 4.5],
            initialCommands: [
                'A = (0.6, 3)',
                'B = (-2, 0)',
                'C = (3, 0)',
                'triABC = Polygon(A, B, C)'
            ],
            fixedObjects: ['A', 'B', 'C'],
            initialStyles: {
                triABC: { color: [37, 99, 235], thickness: 3 }
            },
            guideCommands: [
                'D_g = B + (C - B) * 2 / 3',
                'sAD_g = Segment(A, D_g)'
            ],
            checks: [
                {
                    id: 'punto_D',
                    label: 'Punto D con BD = (2/3)BC',
                    type: 'pointNear',
                    target: { kind: 'lerp', a: 'B', b: 'C', t: 0.6667 },
                    tolerance: 0.22
                },
                {
                    id: 'ceviana_AD',
                    label: 'Ceviana AD',
                    type: 'linearThroughTwo',
                    p1: { kind: 'point', name: 'A' },
                    p2: { kind: 'lerp', a: 'B', b: 'C', t: 0.6667 },
                    tolerance: 0.15
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: 'Para $D \\in \\seg{BC}$: $[ABD]/[ADC] = BD/DC$.',
                    justificacionFija: 'T8.11 (misma altura: razón de las bases)'
                },
                {
                    num: 2,
                    afirmacion: 'Existe un único $D$ con $BD/DC = m/n$: $BD = \\frac{m}{m+n}BC$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'R (Postulado de la regla) y T1.5',
                    opciones: [
                        'R (Postulado de la regla) y T1.5',
                        'T (Postulado del transportador)',
                        'PL (par lineal)',
                        'I2 (Incidencia 2)'
                    ]
                },
                {
                    num: 3,
                    afirmacion: 'Existencia y unicidad del punto que divide el área en la razón dada.',
                    justificacionFija: 'Pasos 1 y 2 (EXU)'
                }
            ]
        },

        // ==================== RETO 141 (Cap. 12 — T8.32) ====================
        {
            id: 'E141',
            numero: 141,
            refLibro: 'T8.32 (Cap. 12, §8)',
            capitulo: 'cap12',
            titulo: 'Transformar un cuadrilátero en un triángulo equivalente',
            metodoCorrecto: 'CON',
            opcionesMetodo: ['CON', 'AS', 'DIR', 'EXU'],
            enunciado: 'Transforme el cuadrilátero $ABCD$ en un triángulo de la misma área: trace por $D$ la paralela a $\\overleftrightarrow{AC}$ hasta cortar a $\\overleftrightarrow{BC}$ en $E$; entonces $[ABE] = [ABCD]$.',
            hipotesis: '$ABCD$ convexo.',
            tesis: '$\\triangle ABE$ con $[ABE] = [ABCD]$ (construido).',
            consignaGeoGebra: 'Traza la diagonal $\\seg{AC}$, la paralela a $\\overleftrightarrow{AC}$ por $D$ y marca su intersección $E$ con la prolongación de $\\overline{BC}$; verifica las áreas con «Área».',
            pistaHerramientas: 'Sugerencia GeoGebra: «Segmento» $AC$; «Paralela» por $D$; «Recta» por $B$ y $C$; «Intersección» da $E$.',
            coordSystem: [-4, 7, -2.5, 5],
            initialCommands: [
                'A = (0, 0)',
                'B = (3.7, 0)',
                'C = (4.3, 2.2)',
                'D = (1, 2.8)',
                'cuad = Polygon(A, B, C, D)'
            ],
            fixedObjects: ['A', 'B', 'C', 'D'],
            initialStyles: {
                cuad: { color: [37, 99, 235], thickness: 3 }
            },
            guideCommands: [
                'diagAC_g = Segment(A, C)',
                'r_g = ParallelLine(D, diagAC_g)',
                'lBC_g = Line(B, C)',
                'E_g = Intersect(r_g, lBC_g)',
                'triABE_g = Polygon(A, B, E_g)'
            ],
            checks: [
                {
                    id: 'diagonal_AC',
                    label: 'Diagonal AC',
                    type: 'linearThroughTwo',
                    p1: { kind: 'point', name: 'A' },
                    p2: { kind: 'point', name: 'C' },
                    tolerance: 0.14
                },
                {
                    id: 'paralela_D',
                    label: 'Paralela a AC por D',
                    type: 'linearThroughTwo',
                    p1: { kind: 'point', name: 'D' },
                    p2: { kind: 'parallelOffset', through: 'D', dirFrom: 'A', dirTo: 'C', dist: 2.0 },
                    tolerance: 0.14
                },
                {
                    id: 'punto_E',
                    label: 'Punto E = paralela ∩ recta BC',
                    type: 'pointNear',
                    target: {
                        kind: 'lineIntersect',
                        a1: 'D',
                        a2: { kind: 'parallelOffset', through: 'D', dirFrom: 'A', dirTo: 'C', dist: 2.0 },
                        b1: 'B',
                        b2: 'C'
                    },
                    tolerance: 0.22
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: 'La paralela a $\\overleftrightarrow{AC}$ por $D$ corta a $\\overleftrightarrow{BC}$ en $E$, con $B\\text{-}C\\text{-}E$.',
                    justificacionFija: 'P, T4.9 y convexidad'
                },
                {
                    num: 2,
                    afirmacion: '$[ACD] = [ACE]$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T8.8 (misma base, vértices en una paralela)',
                    opciones: [
                        'T8.8 (misma base, vértices en una paralela)',
                        'T8.3 (área del triángulo)',
                        'PL (par lineal)',
                        'I1 (Incidencia 1)'
                    ]
                },
                {
                    num: 3,
                    afirmacion: '$[ABCD] = [ABC] + [ACD] = [ABC] + [ACE] = [ABE]$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'Ar3 (adición de áreas)',
                    opciones: [
                        'Ar3 (adición de áreas)',
                        'Ar4 (rectángulo)',
                        'T8.5 (paralelogramo)',
                        'SP (separación del plano)'
                    ]
                }
            ]
        },

        // ==================== RETO 142 (Cap. 12 — T8.34) ====================
        {
            id: 'E142',
            numero: 142,
            refLibro: 'T8.34 (Cap. 12, §8)',
            capitulo: 'cap12',
            titulo: 'Puntos de la mediana (caracterización por áreas)',
            metodoCorrecto: 'BIC',
            opcionesMetodo: ['BIC', 'DIR', 'EXU', 'CAS'],
            enunciado: 'El punto interior $P$ cumple $[PAB] = [PAC]$: trace la recta $AP$ hasta cortar a $\\overline{BC}$ en $X$ y demuestre que $X$ es el punto medio (es decir, $P$ está en la mediana).',
            hipotesis: '$P$ interior; $M$ punto medio de $\\seg{BC}$.',
            tesis: '$P \\in \\seg{AM} \\Leftrightarrow [PAB] = [PAC]$.',
            consignaGeoGebra: 'Traza la recta $AP$, marca su intersección $X$ con $\\overline{BC}$ y el punto medio $M$ de $\\overline{BC}$; comprueba que $X = M$.',
            pistaHerramientas: 'Sugerencia GeoGebra: «Recta» por $A$ y $P$; «Intersección» con $\\overline{BC}$; «Medio o Centro» de $\\overline{BC}$.',
            coordSystem: [-4.5, 5, -2, 4.5],
            initialCommands: [
                'A = (0.6, 3.2)',
                'B = (-2, 0)',
                'C = (3, 0)',
                'triABC = Polygon(A, B, C)',
                'P = (0.55, 1.6)'
            ],
            fixedObjects: ['A', 'B', 'C', 'P'],
            initialStyles: {
                triABC: { color: [37, 99, 235], thickness: 3 }
            },
            guideCommands: [
                'lAP_g = Line(A, P)',
                'sBC_g = Segment(B, C)',
                'X_g = Intersect(lAP_g, sBC_g)',
                'M_g = Midpoint(B, C)'
            ],
            checks: [
                {
                    id: 'punto_X',
                    label: 'Punto X = recta AP ∩ BC',
                    type: 'pointNear',
                    target: { kind: 'lineIntersect', a1: 'A', a2: 'P', b1: 'B', b2: 'C' },
                    tolerance: 0.18
                },
                {
                    id: 'punto_M',
                    label: 'Punto medio M de BC (X = M)',
                    type: 'pointNear',
                    target: { kind: 'midpoint', a: 'B', b: 'C' },
                    tolerance: 0.16
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: '$[PAB] = [PAC] \\Leftrightarrow d(B, \\overleftrightarrow{AP}) = d(C, \\overleftrightarrow{AP})$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T8.3 (misma base AP)',
                    opciones: [
                        'T8.3 (misma base AP)',
                        'T8.8 (vértices en una paralela)',
                        'PL (par lineal)',
                        'I2 (Incidencia 2)'
                    ]
                },
                {
                    num: 2,
                    afirmacion: '$\\overleftrightarrow{AP}$ corta a $\\seg{BC}$ en $X$; con los pies $B\'$, $C\'$: $\\triangle BXB\' \\cong \\triangle CXC\'$ (LAA) $\\Leftrightarrow XB = XC$.',
                    justificacionFija: 'T3.1, T4.17 y T1.15'
                },
                {
                    num: 3,
                    afirmacion: '$XB = XC \\Leftrightarrow X = M \\Leftrightarrow P \\in \\seg{AM}$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T1.6 (unicidad del punto medio)',
                    opciones: [
                        'T1.6 (unicidad del punto medio)',
                        'T2.10 (mediatriz)',
                        'LAL',
                        'SP (separación del plano)'
                    ]
                },
                {
                    num: 4,
                    afirmacion: 'El bicondicional queda demostrado.',
                    justificacionFija: 'Pasos 1–3 (BIC)'
                }
            ]
        },

        // ==================== RETO 143 (Cap. 13 — T9.1) ====================
        {
            id: 'E143',
            numero: 143,
            refLibro: 'T9.1 (Cap. 13, §9)',
            capitulo: 'cap13',
            titulo: 'Las bisectrices concurren: el incentro',
            metodoCorrecto: 'DIR',
            opcionesMetodo: ['DIR', 'CON', 'EXU', 'BIC'],
            enunciado: 'Trace las bisectrices de $\\angle A$ y $\\angle B$, marque su intersección $I$ y demuestre que también está en la bisectriz de $\\angle C$ (equidista de los tres lados).',
            hipotesis: '$\\triangle ABC$.',
            tesis: 'Las bisectrices concurren en $I$ interior con $d(I, \\overleftrightarrow{BC}) = d(I, \\overleftrightarrow{CA}) = d(I, \\overleftrightarrow{AB})$.',
            consignaGeoGebra: 'Traza la bisectriz de $\\angle BAC$ y la de $\\angle ABC$; marca su intersección $I$ (el incentro) y verifica con «Distancia» que equidista de los tres lados.',
            pistaHerramientas: 'Sugerencia GeoGebra: «Bisectriz» con $B$, $A$, $C$ y con $A$, $B$, $C$; «Intersección» para $I$.',
            coordSystem: [-4.5, 5.5, -2, 4.5],
            initialCommands: [
                'A = (0.6, 3.2)',
                'B = (-2, 0)',
                'C = (3.2, 0)',
                'triABC = Polygon(A, B, C)'
            ],
            fixedObjects: ['A', 'B', 'C'],
            initialStyles: {
                triABC: { color: [37, 99, 235], thickness: 3 }
            },
            guideCommands: [
                'bisA_g = AngleBisector(B, A, C)',
                'bisB_g = AngleBisector(A, B, C)',
                'I_g = Intersect(bisA_g, bisB_g)'
            ],
            checks: [
                {
                    id: 'bisectriz_A',
                    label: 'Bisectriz de ∠BAC',
                    type: 'linearThroughTwo',
                    p1: { kind: 'point', name: 'A' },
                    p2: { kind: 'bisectorPoint', b: 'B', vertex: 'A', c: 'C', dist: 2.0 },
                    tolerance: 0.14
                },
                {
                    id: 'bisectriz_B',
                    label: 'Bisectriz de ∠ABC',
                    type: 'linearThroughTwo',
                    p1: { kind: 'point', name: 'B' },
                    p2: { kind: 'bisectorPoint', b: 'A', vertex: 'B', c: 'C', dist: 2.0 },
                    tolerance: 0.14
                },
                {
                    id: 'punto_I',
                    label: 'Incentro I (intersección de las bisectrices)',
                    type: 'pointNear',
                    target: { kind: 'incenter', a: 'A', b: 'B', c: 'C' },
                    tolerance: 0.18
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: 'La bisectriz de $\\angle A$ corta a $\\seg{BC}$ en $D$; la de $\\angle B$ corta a $\\seg{AD}$ en un punto $I$.',
                    justificacionFija: 'T3.1 (barra transversal, dos veces)'
                },
                {
                    num: 2,
                    afirmacion: '$I$ equidista de $\\overleftrightarrow{AB}$ y $\\overleftrightarrow{AC}$, y de $\\overleftrightarrow{BA}$ y $\\overleftrightarrow{BC}$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T3.14 (puntos de la bisectriz equidistan)',
                    opciones: [
                        'T3.14 (puntos de la bisectriz equidistan)',
                        'T2.10 (mediatriz)',
                        'PL (par lineal)',
                        'I1 (Incidencia 1)'
                    ]
                },
                {
                    num: 3,
                    afirmacion: 'Luego equidista de $\\overleftrightarrow{CA}$ y $\\overleftrightarrow{CB}$, y es interior a $\\angle C$.',
                    justificacionFija: 'Paso 2 e $I$ interior'
                },
                {
                    num: 4,
                    afirmacion: '$I$ está en la bisectriz de $\\angle C$: las tres concurren.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T3.15 (recíproco: equidistar de los lados)',
                    opciones: [
                        'T3.15 (recíproco: equidistar de los lados)',
                        'T3.14 (bisectriz equidista)',
                        'LAL',
                        'SP (separación del plano)'
                    ]
                }
            ]
        },

        // ==================== RETO 144 (Cap. 13 — T9.2) ====================
        {
            id: 'E144',
            numero: 144,
            refLibro: 'T9.2 (Cap. 13, §9)',
            capitulo: 'cap13',
            titulo: 'La circunferencia inscrita',
            metodoCorrecto: 'EXU',
            opcionesMetodo: ['EXU', 'CON', 'DIR', 'CAS'],
            enunciado: 'Construya el incentro $I$, el pie $D$ de la perpendicular a $\\overleftrightarrow{BC}$ y la circunferencia de centro $I$ y radio $ID$: la única tangente a los tres lados.',
            hipotesis: '$\\triangle ABC$.',
            tesis: 'Existe una única circunferencia interior tangente a los tres lados: $\\mathcal{C}(I, r)$ con $r = d(I, \\overleftrightarrow{BC})$.',
            consignaGeoGebra: 'Marca el incentro $I$ (intersección de dos bisectrices), el pie $D$ de la perpendicular desde $I$ a $\\overleftrightarrow{BC}$ y traza la circunferencia de centro $I$ por $D$.',
            pistaHerramientas: 'Sugerencia GeoGebra: «Bisectriz» dos veces; «Perpendicular» desde $I$ a $BC$; «Circunferencia (centro-punto)» con centro $I$ y punto $D$.',
            coordSystem: [-4.5, 5.5, -2, 4.5],
            initialCommands: [
                'A = (0.6, 3.2)',
                'B = (-2, 0)',
                'C = (3.2, 0)',
                'triABC = Polygon(A, B, C)'
            ],
            fixedObjects: ['A', 'B', 'C'],
            initialStyles: {
                triABC: { color: [37, 99, 235], thickness: 3 }
            },
            guideCommands: [
                'bisA_g = AngleBisector(B, A, C)',
                'bisB_g = AngleBisector(A, B, C)',
                'I_g = Intersect(bisA_g, bisB_g)',
                'lBC_g = Line(B, C)',
                'p_g = Perpendicular(I_g, lBC_g)',
                'D_g = Intersect(p_g, lBC_g)',
                'inc_g = Circle(I_g, D_g)'
            ],
            checks: [
                {
                    id: 'punto_I',
                    label: 'Incentro I',
                    type: 'pointNear',
                    target: { kind: 'incenter', a: 'A', b: 'B', c: 'C' },
                    tolerance: 0.18
                },
                {
                    id: 'pie_D',
                    label: 'Pie D de la perpendicular desde I a BC (radio del incírculo)',
                    type: 'pointNear',
                    target: { kind: 'foot', p: { kind: 'incenter', a: 'A', b: 'B', c: 'C' }, a: 'B', b: 'C' },
                    tolerance: 0.18
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: 'Sean $D$, $E$, $F$ los pies de las perpendiculares desde $I$: $ID = IE = IF = r$.',
                    justificacionFija: 'T2.12 y T9.1'
                },
                {
                    num: 2,
                    afirmacion: 'Cada lado es perpendicular en su pie al radio: $\\mathcal{C}(I, r)$ es tangente a los tres.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T6.12 (perpendicular al radio en su extremo) — existencia',
                    opciones: [
                        'T6.12 (perpendicular al radio en su extremo) — existencia',
                        'T6.13 (tangente perpendicular)',
                        'PL (par lineal)',
                        'I2 (Incidencia 2)'
                    ]
                },
                {
                    num: 3,
                    afirmacion: 'Si $\\mathcal{C}(J, \\rho)$ interior es tangente a los tres lados, $J$ está a distancia $\\rho$ de cada uno.',
                    justificacionFija: 'T6.13 y T3.22'
                },
                {
                    num: 4,
                    afirmacion: '$J$ está en las tres bisectrices: $J = I$ y $\\rho = r$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T3.15 y T1.1 — unicidad',
                    opciones: [
                        'T3.15 y T1.1 — unicidad',
                        'T2.10 (mediatriz)',
                        'LAL',
                        'SP (separación del plano)'
                    ]
                }
            ]
        },

        // ==================== RETO 145 (Cap. 13 — T9.5) ====================
        {
            id: 'E145',
            numero: 145,
            refLibro: 'T9.5 (Cap. 13, §9)',
            capitulo: 'cap13',
            titulo: 'Los excentros',
            metodoCorrecto: 'DIR',
            opcionesMetodo: ['DIR', 'CON', 'EXU', 'CAS'],
            enunciado: 'Trace las bisectrices exteriores en $B$ y en $C$ y marque su intersección $E_a$ (el excentro opuesto a $A$); demuestre que también está en la bisectriz interior de $\\angle A$.',
            hipotesis: '$\\triangle ABC$.',
            tesis: 'Las bisectrices exteriores en $B$, $C$ y la interior de $\\angle A$ concurren en $E_a$.',
            consignaGeoGebra: 'Traza la bisectriz del ángulo exterior en $B$ (entre $BA$ y la prolongación de $CB$) y la del exterior en $C$; marca su intersección $E_a$.',
            pistaHerramientas: 'Sugerencia GeoGebra: prolonga $CB$ más allá de $B$ con «Semirrecta»; «Bisectriz» entre $BA$ y esa prolongación; igual en $C$.',
            coordSystem: [-5.5, 6.5, -5.5, 5],
            initialCommands: [
                'A = (0.6, 2.6)',
                'B = (-1.6, 0)',
                'C = (2.6, 0)',
                'triABC = Polygon(A, B, C)'
            ],
            fixedObjects: ['A', 'B', 'C'],
            initialStyles: {
                triABC: { color: [37, 99, 235], thickness: 3 }
            },
            guideCommands: [
                'Ap2_g = B - UnitVector(A - B) * Distance(A, B)',
                'eB_g = AngleBisector(Ap2_g, B, C)',
                'Ap3_g = C - UnitVector(A - C) * Distance(A, C)',
                'eC_g = AngleBisector(Ap3_g, C, B)',
                'Ea_g = Intersect(eB_g, eC_g)'
            ],
            checks: [
                {
                    id: 'bisectriz_ext_B',
                    label: 'Bisectriz exterior en B',
                    type: 'linearThroughTwo',
                    p1: { kind: 'point', name: 'B' },
                    p2: { kind: 'bisectorPoint', b: 'A', vertex: 'B', c: { kind: 'pointOnRayBeyond', from: 'C', through: 'B', distFrom: 'B', distTo: 'C' }, dist: 2.0 },
                    bidirectional: true,
                    tolerance: 0.15
                },
                {
                    id: 'bisectriz_ext_C',
                    label: 'Bisectriz exterior en C',
                    type: 'linearThroughTwo',
                    p1: { kind: 'point', name: 'C' },
                    p2: { kind: 'bisectorPoint', b: 'A', vertex: 'C', c: { kind: 'pointOnRayBeyond', from: 'B', through: 'C', distFrom: 'B', distTo: 'C' }, dist: 2.0 },
                    bidirectional: true,
                    tolerance: 0.15
                },
                {
                    id: 'punto_Ea',
                    label: 'Excentro Eₐ (intersección de las exteriores)',
                    type: 'pointNear',
                    target: {
                        kind: 'lineIntersect',
                        a1: 'B',
                        a2: { kind: 'bisectorPoint', b: 'A', vertex: 'B', c: { kind: 'pointOnRayBeyond', from: 'C', through: 'B', distFrom: 'B', distTo: 'C' }, dist: 2.0 },
                        b1: 'C',
                        b2: { kind: 'bisectorPoint', b: 'A', vertex: 'C', c: { kind: 'pointOnRayBeyond', from: 'B', through: 'C', distFrom: 'B', distTo: 'C' }, dist: 2.0 }
                    },
                    tolerance: 0.22
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: '$e_B$ y $e_C$ se cortan en $E_a$, del lado de $\\overleftrightarrow{BC}$ opuesto a $A$.',
                    justificacionFija: 'T9.4 (las bisectrices exteriores se cortan)'
                },
                {
                    num: 2,
                    afirmacion: '$E_a$ equidista de $\\overleftrightarrow{BA}$ y $\\overleftrightarrow{BC}$, y de $\\overleftrightarrow{CB}$ y $\\overleftrightarrow{CA}$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T3.14 (puntos de la bisectriz equidistan)',
                    opciones: [
                        'T3.14 (puntos de la bisectriz equidistan)',
                        'T2.10 (mediatriz)',
                        'PL (par lineal)',
                        'I1 (Incidencia 1)'
                    ]
                },
                {
                    num: 3,
                    afirmacion: 'Equidista de $\\overleftrightarrow{AB}$ y $\\overleftrightarrow{AC}$ y es interior a $\\angle A$: está en su bisectriz.',
                    justificacionFija: 'T3.15'
                },
                {
                    num: 4,
                    afirmacion: 'Con $r_a$ esa distancia, la circunferencia es tangente a las tres rectas.',
                    justificacionFija: 'T6.12'
                }
            ]
        },

        // ==================== RETO 146 (Cap. 13 — T9.6) ====================
        {
            id: 'E146',
            numero: 146,
            refLibro: 'T9.6 (Cap. 13, §9)',
            capitulo: 'cap13',
            titulo: 'Segmentos de tangencia del incírculo',
            metodoCorrecto: 'DIR',
            opcionesMetodo: ['DIR', 'CON', 'EXU', 'BIC'],
            enunciado: 'Con el incentro $I$ dado, marque los puntos de tangencia $D$, $E$, $F$ del incírculo con los lados (los pies de las perpendiculares) y demuestre que $AE = AF = s - a$, etc.',
            hipotesis: 'Incírculo de centro $I$ tangente en $D$, $E$, $F$.',
            tesis: '$AE = AF = s - a$, $BF = BD = s - b$, $CD = CE = s - c$.',
            consignaGeoGebra: 'Marca los pies $D$ (en $\\overline{BC}$), $E$ (en $\\overline{CA}$) y $F$ (en $\\overline{AB}$) de las perpendiculares desde $I$: son los puntos de tangencia.',
            pistaHerramientas: 'Sugerencia GeoGebra: «Perpendicular» desde $I$ a cada lado; «Intersección» para cada pie; verifica $AE = AF$ con «Distancia».',
            coordSystem: [-4.5, 5.5, -2, 4.5],
            initialCommands: [
                'A = (0.6, 3.2)',
                'B = (-2, 0)',
                'C = (3.2, 0)',
                'triABC = Polygon(A, B, C)',
                'I = (0.6, 1.2376)',
                'inc = Circle(I, 1.2376)'
            ],
            fixedObjects: ['A', 'B', 'C', 'I'],
            initialStyles: {
                triABC: { color: [37, 99, 235], thickness: 3 },
                inc: { color: [8, 145, 178], thickness: 2 }
            },
            guideCommands: [
                'lBC_g = Line(B, C)',
                'lCA_g = Line(C, A)',
                'lAB_g = Line(A, B)',
                'pD_g = Perpendicular(I, lBC_g)',
                'pE_g = Perpendicular(I, lCA_g)',
                'pF_g = Perpendicular(I, lAB_g)',
                'D_g = Intersect(pD_g, lBC_g)',
                'E_g = Intersect(pE_g, lCA_g)',
                'F_g = Intersect(pF_g, lAB_g)'
            ],
            checks: [
                {
                    id: 'tangencia_D',
                    label: 'Punto de tangencia D en BC',
                    type: 'pointNear',
                    target: { kind: 'foot', p: 'I', a: 'B', b: 'C' },
                    tolerance: 0.16
                },
                {
                    id: 'tangencia_E',
                    label: 'Punto de tangencia E en CA',
                    type: 'pointNear',
                    target: { kind: 'foot', p: 'I', a: 'C', b: 'A' },
                    tolerance: 0.16
                },
                {
                    id: 'tangencia_F',
                    label: 'Punto de tangencia F en AB',
                    type: 'pointNear',
                    target: { kind: 'foot', p: 'I', a: 'A', b: 'B' },
                    tolerance: 0.16
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: '$AE = AF = x$, $BF = BD = y$, $CD = CE = z$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T6.16 (tangentes desde un punto exterior)',
                    opciones: [
                        'T6.16 (tangentes desde un punto exterior)',
                        'T2.10 (mediatriz)',
                        'PL (par lineal)',
                        'I1 (Incidencia 1)'
                    ]
                },
                {
                    num: 2,
                    afirmacion: '$x + y = c$, $y + z = a$, $z + x = b$.',
                    justificacionFija: 'T1.7 (adición de segmentos)'
                },
                {
                    num: 3,
                    afirmacion: 'Sumando, $x + y + z = s$; luego $x = s - a$, $y = s - b$, $z = s - c$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'Paso 2 (sistema de ecuaciones)',
                    opciones: [
                        'Paso 2 (sistema de ecuaciones)',
                        'T8.3 (área del triángulo)',
                        'LAL',
                        'SP (separación del plano)'
                    ]
                }
            ]
        },

        // ==================== RETO 147 (Cap. 13 — T9.7) ====================
        {
            id: 'E147',
            numero: 147,
            refLibro: 'T9.7 (Cap. 13, §9)',
            capitulo: 'cap13',
            titulo: 'Las alturas concurren: el ortocentro',
            metodoCorrecto: 'DIR',
            opcionesMetodo: ['DIR', 'CON', 'EXU', 'RA'],
            enunciado: 'Trace las alturas desde $A$ y desde $B$ y marque su intersección $H$ (el ortocentro); demuestre la concurrencia con el triángulo anticomplementario.',
            hipotesis: '$\\triangle ABC$.',
            tesis: 'Las rectas de las tres alturas concurren en $H$.',
            consignaGeoGebra: 'Traza la perpendicular desde $A$ a $\\overleftrightarrow{BC}$ y la perpendicular desde $B$ a $\\overleftrightarrow{AC}$; marca su intersección $H$.',
            pistaHerramientas: 'Sugerencia GeoGebra: «Perpendicular» desde $A$ a $BC$ y desde $B$ a $AC$; «Intersección» para $H$.',
            coordSystem: [-4.5, 5.5, -2.5, 4.5],
            initialCommands: [
                'A = (0.8, 3)',
                'B = (-2, 0)',
                'C = (3, 0)',
                'triABC = Polygon(A, B, C)'
            ],
            fixedObjects: ['A', 'B', 'C'],
            initialStyles: {
                triABC: { color: [37, 99, 235], thickness: 3 }
            },
            guideCommands: [
                'lBC_g = Line(B, C)',
                'lAC_g = Line(A, C)',
                'hA_g = Perpendicular(A, lBC_g)',
                'hB_g = Perpendicular(B, lAC_g)',
                'H_g = Intersect(hA_g, hB_g)'
            ],
            checks: [
                {
                    id: 'altura_A',
                    label: 'Altura desde A (perpendicular a BC)',
                    type: 'linearThroughTwo',
                    p1: { kind: 'point', name: 'A' },
                    p2: { kind: 'perpOffset', through: 'A', dirFrom: 'B', dirTo: 'C', dist: 2.0 },
                    tolerance: 0.14
                },
                {
                    id: 'altura_B',
                    label: 'Altura desde B (perpendicular a AC)',
                    type: 'linearThroughTwo',
                    p1: { kind: 'point', name: 'B' },
                    p2: { kind: 'perpOffset', through: 'B', dirFrom: 'A', dirTo: 'C', dist: 2.0 },
                    tolerance: 0.14
                },
                {
                    id: 'punto_H',
                    label: 'Ortocentro H (intersección de las alturas)',
                    type: 'pointNear',
                    target: { kind: 'orthocenter', a: 'A', b: 'B', c: 'C' },
                    tolerance: 0.2
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: 'Por cada vértice, la paralela al lado opuesto; se cortan en $A\'$, $B\'$, $C\'$.',
                    justificacionFija: 'P (Playfair) y T4.9'
                },
                {
                    num: 2,
                    afirmacion: '$ABCB\'$ y $ACBC\'$ son paralelogramos: $AB\' = BC = AC\'$, y $A$ es el punto medio de $\\seg{B\'C\'}$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T5.2 (lados opuestos del paralelogramo)',
                    opciones: [
                        'T5.2 (lados opuestos del paralelogramo)',
                        'T5.4 (diagonales)',
                        'PL (par lineal)',
                        'I2 (Incidencia 2)'
                    ]
                },
                {
                    num: 3,
                    afirmacion: 'La altura desde $A$ es perpendicular a $\\overleftrightarrow{BC} \\parallel \\overleftrightarrow{B\'C\'}$ en $A$: es la mediatriz de $\\seg{B\'C\'}$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T4.10 (perpendicular a una de dos paralelas)',
                    opciones: [
                        'T4.10 (perpendicular a una de dos paralelas)',
                        'T4.5 (alternos internos)',
                        'LAL',
                        'SP (separación del plano)'
                    ]
                },
                {
                    num: 4,
                    afirmacion: 'Las tres alturas son las mediatrices de $\\triangle A\'B\'C\'$: concurren.',
                    justificacionFija: 'T4.25 (las mediatrices concurren)'
                }
            ]
        },

        // ==================== RETO 148 (Cap. 13 — T9.8) ====================
        {
            id: 'E148',
            numero: 148,
            refLibro: 'T9.8 (Cap. 13, §9)',
            capitulo: 'cap13',
            titulo: 'Las medianas concurren: el baricentro',
            metodoCorrecto: 'DIR',
            opcionesMetodo: ['DIR', 'CON', 'EXU', 'CAS'],
            enunciado: 'Trace dos medianas del triángulo y marque su intersección $G$; demuestre que las tres concurren y que $G$ divide a cada mediana en la razón $2:1$.',
            hipotesis: '$L$, $M$, $N$ puntos medios de $\\seg{BC}$, $\\seg{CA}$, $\\seg{AB}$.',
            tesis: 'Las medianas concurren en $G$; $AG = 2GL$, etc.',
            consignaGeoGebra: 'Marca los puntos medios $L$ de $\\overline{BC}$ y $M$ de $\\overline{CA}$, traza las medianas $\\seg{AL}$ y $\\seg{BM}$ y marca su intersección $G$; verifica que $AG = 2GL$ con «Distancia».',
            pistaHerramientas: 'Sugerencia GeoGebra: «Medio o Centro» en dos lados; «Segmento» para las medianas; «Intersección» para $G$.',
            coordSystem: [-4.5, 5, -2, 4.5],
            initialCommands: [
                'A = (0.6, 3)',
                'B = (-2, 0)',
                'C = (3, 0)',
                'triABC = Polygon(A, B, C)'
            ],
            fixedObjects: ['A', 'B', 'C'],
            initialStyles: {
                triABC: { color: [37, 99, 235], thickness: 3 }
            },
            guideCommands: [
                'L_g = Midpoint(B, C)',
                'M_g = Midpoint(C, A)',
                'mAL_g = Segment(A, L_g)',
                'mBM_g = Segment(B, M_g)',
                'G_g = Intersect(mAL_g, mBM_g)'
            ],
            checks: [
                {
                    id: 'mediana_AL',
                    label: 'Mediana AL (L punto medio de BC)',
                    type: 'linearThroughTwo',
                    p1: { kind: 'point', name: 'A' },
                    p2: { kind: 'midpoint', a: 'B', b: 'C' },
                    tolerance: 0.14
                },
                {
                    id: 'mediana_BM',
                    label: 'Mediana BM (M punto medio de CA)',
                    type: 'linearThroughTwo',
                    p1: { kind: 'point', name: 'B' },
                    p2: { kind: 'midpoint', a: 'C', b: 'A' },
                    tolerance: 0.14
                },
                {
                    id: 'punto_G',
                    label: 'Baricentro G (intersección de las medianas)',
                    type: 'pointNear',
                    target: { kind: 'centroid', a: 'A', b: 'B', c: 'C' },
                    tolerance: 0.18
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: '$\\seg{BM}$ y $\\seg{CN}$ se cortan en un punto $G$.',
                    justificacionFija: 'T3.1 (barra transversal)'
                },
                {
                    num: 2,
                    afirmacion: '$\\overleftrightarrow{NM} \\parallel \\overleftrightarrow{BC}$ y $NM = \\frac{1}{2}BC$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T5.20 (base media)',
                    opciones: [
                        'T5.20 (base media)',
                        'T5.2 (lados opuestos)',
                        'PL (par lineal)',
                        'I1 (Incidencia 1)'
                    ]
                },
                {
                    num: 3,
                    afirmacion: '$\\triangle GMN \\sim \\triangle GBC$ con razón $\\frac{1}{2}$: $BG = 2GM$.',
                    justificacionFija: 'T4.5, T1.15 y T7.9 (AA)'
                },
                {
                    num: 4,
                    afirmacion: 'Igual, $\\seg{AL}$ corta a $\\seg{BM}$ en un $G\'$ con $BG\' = 2G\'M$; hay un único punto con esa razón: $G = G\'$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'R y T1.5 (unicidad sobre el rayo)',
                    opciones: [
                        'R y T1.5 (unicidad sobre el rayo)',
                        'T2.10 (mediatriz)',
                        'LAL',
                        'SP (separación del plano)'
                    ]
                }
            ]
        },

        // ==================== RETO 149 (Cap. 13 — T9.9) ====================
        {
            id: 'E149',
            numero: 149,
            refLibro: 'T9.9 (Cap. 13, §9)',
            capitulo: 'cap13',
            titulo: 'Las medianas parten el área en seis',
            metodoCorrecto: 'DIR',
            opcionesMetodo: ['DIR', 'CON', 'EXU', 'IND'],
            enunciado: 'Trace las tres medianas del triángulo y verifique con «Área» que los seis triángulos pequeños tienen la misma área $\\frac{1}{6}[ABC]$.',
            hipotesis: 'Medianas concurrentes en $G$.',
            tesis: 'Los seis triángulos tienen área $\\frac{1}{6}[ABC]$.',
            consignaGeoGebra: 'Marca los puntos medios de los tres lados, traza las tres medianas y calcula con «Área» la superficie de cada uno de los seis triángulos.',
            pistaHerramientas: 'Sugerencia GeoGebra: «Medio o Centro» en los tres lados; «Segmento» para las medianas; «Área» en cada triángulo pequeño.',
            coordSystem: [-4.5, 5, -2, 4.5],
            initialCommands: [
                'A = (0.6, 3)',
                'B = (-2, 0)',
                'C = (3, 0)',
                'triABC = Polygon(A, B, C)'
            ],
            fixedObjects: ['A', 'B', 'C'],
            initialStyles: {
                triABC: { color: [37, 99, 235], thickness: 3 }
            },
            guideCommands: [
                'L_g = Midpoint(B, C)',
                'M_g = Midpoint(C, A)',
                'N_g = Midpoint(A, B)',
                'mAL_g = Segment(A, L_g)',
                'mBM_g = Segment(B, M_g)',
                'mCN_g = Segment(C, N_g)'
            ],
            checks: [
                {
                    id: 'mediana_AL',
                    label: 'Mediana AL',
                    type: 'linearThroughTwo',
                    p1: { kind: 'point', name: 'A' },
                    p2: { kind: 'midpoint', a: 'B', b: 'C' },
                    tolerance: 0.14
                },
                {
                    id: 'mediana_BM',
                    label: 'Mediana BM',
                    type: 'linearThroughTwo',
                    p1: { kind: 'point', name: 'B' },
                    p2: { kind: 'midpoint', a: 'C', b: 'A' },
                    tolerance: 0.14
                },
                {
                    id: 'mediana_CN',
                    label: 'Mediana CN',
                    type: 'linearThroughTwo',
                    p1: { kind: 'point', name: 'C' },
                    p2: { kind: 'midpoint', a: 'A', b: 'B' },
                    tolerance: 0.14
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: 'En $\\triangle GBC$, $\\seg{GL}$ es mediana: $[GBL] = [GLC] = x$; igual $[GCM] = [GMA] = y$, $[GAN] = [GNB] = z$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T9.8 y T8.10 (la mediana parte el área)',
                    opciones: [
                        'T9.8 y T8.10 (la mediana parte el área)',
                        'T8.3 (área del triángulo)',
                        'PL (par lineal)',
                        'I2 (Incidencia 2)'
                    ]
                },
                {
                    num: 2,
                    afirmacion: '$[ABL] = [ALC]$: $2z + x = 2y + x$, luego $y = z$; igual $x = y$.',
                    justificacionFija: 'T8.10 y Ar3'
                },
                {
                    num: 3,
                    afirmacion: 'Los seis triángulos valen $\\frac{1}{6}[ABC]$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'Ar3 (adición de áreas)',
                    opciones: [
                        'Ar3 (adición de áreas)',
                        'Ar4 (rectángulo)',
                        'T8.5 (paralelogramo)',
                        'SP (separación del plano)'
                    ]
                }
            ]
        },

        // ==================== RETO 150 (Cap. 13 — T9.10) ====================
        {
            id: 'E150',
            numero: 150,
            refLibro: 'T9.10 (Cap. 13, §9)',
            capitulo: 'cap13',
            titulo: 'La recta de Euler',
            metodoCorrecto: 'DIR',
            opcionesMetodo: ['DIR', 'CON', 'EXU', 'CAS'],
            enunciado: 'Marque el circuncentro $O$, el baricentro $G$ y el ortocentro $H$ del triángulo; compruebe que están alineados y que $GH = 2\\,OG$.',
            hipotesis: '$\\triangle ABC$ no equilátero; $L$ punto medio de $\\seg{BC}$.',
            tesis: '$O$, $G$, $H$ colineales; $GH = 2\\,OG$.',
            consignaGeoGebra: 'Construye $O$ (mediatrices), $G$ (medianas) y $H$ (alturas); traza la recta $OG$ y comprueba que pasa por $H$ y que $GH = 2\\,OG$.',
            pistaHerramientas: 'Sugerencia GeoGebra: «Mediatriz» dos veces para $O$; «Medio o Centro» y medianas para $G$; «Perpendicular» para las alturas de $H$.',
            coordSystem: [-5, 6, -3.5, 5],
            initialCommands: [
                'A = (0.8, 3.4)',
                'B = (-2.2, 0)',
                'C = (3.2, 0)',
                'triABC = Polygon(A, B, C)'
            ],
            fixedObjects: ['A', 'B', 'C'],
            initialStyles: {
                triABC: { color: [37, 99, 235], thickness: 3 }
            },
            guideCommands: [
                'medAB_g = PerpendicularBisector(A, B)',
                'medBC_g = PerpendicularBisector(B, C)',
                'O_g = Intersect(medAB_g, medBC_g)',
                'G_g = (A + B + C) / 3',
                'lBC_g = Line(B, C)',
                'lAC_g = Line(A, C)',
                'hA_g = Perpendicular(A, lBC_g)',
                'hB_g = Perpendicular(B, lAC_g)',
                'H_g = Intersect(hA_g, hB_g)',
                'lEuler_g = Line(O_g, G_g)'
            ],
            checks: [
                {
                    id: 'punto_O',
                    label: 'Circuncentro O',
                    type: 'pointNear',
                    target: { kind: 'circumcenter', a: 'A', b: 'B', c: 'C' },
                    tolerance: 0.18
                },
                {
                    id: 'punto_G',
                    label: 'Baricentro G',
                    type: 'pointNear',
                    target: { kind: 'centroid', a: 'A', b: 'B', c: 'C' },
                    tolerance: 0.18
                },
                {
                    id: 'punto_H',
                    label: 'Ortocentro H (colineal con O y G)',
                    type: 'pointNear',
                    target: { kind: 'orthocenter', a: 'A', b: 'B', c: 'C' },
                    tolerance: 0.2
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: '$O \\neq G$ (si $O = G$, cada mediana sería mediatriz y el triángulo equilátero). Sea $H\'$ en el rayo opuesto a $\\overrightarrow{GO}$ con $GH\' = 2\\,GO$.',
                    justificacionFija: 'T2.18 y T1.5'
                },
                {
                    num: 2,
                    afirmacion: '$\\triangle GOL \\sim \\triangle GH\'A$: $GA = 2\\,GL$, $GH\' = 2\\,GO$ y ángulos opuestos por el vértice en $G$.',
                    justificacionFija: 'T9.8, T1.15 y T7.10 (LAL de semejanza)'
                },
                {
                    num: 3,
                    afirmacion: '$\\angle GLO \\cong \\angle GAH\'$ (alternos internos): $\\overleftrightarrow{AH\'} \\parallel \\overleftrightarrow{OL}$; como $\\overleftrightarrow{OL} \\perp \\overleftrightarrow{BC}$, $H\'$ está en la altura desde $A$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'Paso 2, T4.1 y T4.10',
                    opciones: [
                        'Paso 2, T4.1 y T4.10',
                        'T4.5 (alternos internos)',
                        'PL (par lineal)',
                        'I1 (Incidencia 1)'
                    ]
                },
                {
                    num: 4,
                    afirmacion: 'Igual, $H\'$ está en la altura desde $B$; dos alturas se cortan en un solo punto: $H\' = H$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T1.1 y T9.7',
                    opciones: [
                        'T1.1 y T9.7',
                        'T2.10 (mediatriz)',
                        'LAL',
                        'SP (separación del plano)'
                    ]
                }
            ]
        },

        // ==================== RETO 151 (Cap. 13 — T9.11) ====================
        {
            id: 'E151',
            numero: 151,
            refLibro: 'T9.11 (Cap. 13, §9)',
            capitulo: 'cap13',
            titulo: 'Distancia del ortocentro a un vértice',
            metodoCorrecto: 'DIR',
            opcionesMetodo: ['DIR', 'CON', 'EXU', 'BIC'],
            enunciado: 'Con el circuncentro $O$ dado, marque el punto medio $L$ de $\\overline{BC}$, trace $\\seg{OL}$ y la altura desde $A$; compruebe que $AH = 2\\,OL$ y $\\overleftrightarrow{AH} \\parallel \\overleftrightarrow{OL}$.',
            hipotesis: '$\\triangle ABC$ no equilátero; $O$ circuncentro.',
            tesis: '$AH = 2\\,OL$ y $\\overleftrightarrow{AH} \\parallel \\overleftrightarrow{OL}$.',
            consignaGeoGebra: 'Marca el punto medio $L$ de $\\overline{BC}$, traza el segmento $\\seg{OL}$ (perpendicular a $BC$) y la altura desde $A$; compara $AH$ con $2\\,OL$ usando «Distancia».',
            pistaHerramientas: 'Sugerencia GeoGebra: «Medio o Centro» de $\\overline{BC}$; «Segmento» $OL$; «Perpendicular» desde $A$ a $BC$.',
            coordSystem: [-5, 6, -3, 5],
            initialCommands: [
                'A = (0.8, 3.4)',
                'B = (-2.2, 0)',
                'C = (3.2, 0)',
                'triABC = Polygon(A, B, C)',
                'O = (0.5, 0.6412)'
            ],
            fixedObjects: ['A', 'B', 'C', 'O'],
            initialStyles: {
                triABC: { color: [37, 99, 235], thickness: 3 }
            },
            guideCommands: [
                'L_g = Midpoint(B, C)',
                'sOL_g = Segment(O, L_g)',
                'lBC_g = Line(B, C)',
                'hA_g = Perpendicular(A, lBC_g)'
            ],
            checks: [
                {
                    id: 'punto_L',
                    label: 'Punto medio L de BC',
                    type: 'pointNear',
                    target: { kind: 'midpoint', a: 'B', b: 'C' },
                    tolerance: 0.16
                },
                {
                    id: 'segmento_OL',
                    label: 'Segmento OL (perpendicular a BC)',
                    type: 'linearThroughTwo',
                    p1: { kind: 'point', name: 'O' },
                    p2: { kind: 'midpoint', a: 'B', b: 'C' },
                    tolerance: 0.14
                },
                {
                    id: 'altura_AH',
                    label: 'Altura AH paralela a OL',
                    type: 'linearThroughTwo',
                    p1: { kind: 'point', name: 'A' },
                    p2: { kind: 'orthocenter', a: 'A', b: 'B', c: 'C' },
                    tolerance: 0.15
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: '$\\triangle GOL \\sim \\triangle GHA$ con razón $2$.',
                    justificacionFija: 'T9.10 (la recta de Euler)'
                },
                {
                    num: 2,
                    afirmacion: '$AH = 2\\,OL$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'Def. de semejanza (razón 2)',
                    opciones: [
                        'Def. de semejanza (razón 2)',
                        'T7.3 (Tales)',
                        'PL (par lineal)',
                        'I2 (Incidencia 2)'
                    ]
                },
                {
                    num: 3,
                    afirmacion: '$\\overleftrightarrow{AH} \\parallel \\overleftrightarrow{OL}$.',
                    justificacionFija: 'T9.10 (paso 3: alternos internos)'
                }
            ]
        },

        // ==================== RETO 152 (Cap. 13 — T9.12) ====================
        {
            id: 'E152',
            numero: 152,
            refLibro: 'T9.12 (Cap. 13, §9)',
            capitulo: 'cap13',
            titulo: 'La circunferencia de los nueve puntos',
            metodoCorrecto: 'DIR',
            opcionesMetodo: ['DIR', 'CON', 'EXU', 'CAS'],
            enunciado: 'Marque los puntos medios $L$, $M$, $N$ de los lados y el punto medio $P$ de $\\seg{AH}$; demuestre que están en una misma circunferencia (la de los nueve puntos) y verifíquelo con «Circunferencia por tres puntos».',
            hipotesis: '$L, M, N$ puntos medios de los lados; $P$ punto medio de $\\seg{AH}$ ($H$ ortocentro).',
            tesis: 'Los nueve puntos (medios, pies, medios de $\\seg{AH}$, $\\seg{BH}$, $\\seg{CH}$) son concíclicos.',
            consignaGeoGebra: 'Marca los puntos medios $L$, $M$, $N$ de los lados, el ortocentro $H$ (intersección de dos alturas) y el punto medio $P$ de $\\seg{AH}$; traza la circunferencia por $L$, $M$, $N$ y comprueba que pasa por $P$.',
            pistaHerramientas: 'Sugerencia GeoGebra: «Medio o Centro» en los lados y en $\\seg{AH}$; «Circunferencia por tres puntos» con $L$, $M$, $N$.',
            coordSystem: [-5, 6, -3, 5],
            initialCommands: [
                'A = (0.8, 3.4)',
                'B = (-2.2, 0)',
                'C = (3.2, 0)',
                'triABC = Polygon(A, B, C)'
            ],
            fixedObjects: ['A', 'B', 'C'],
            initialStyles: {
                triABC: { color: [37, 99, 235], thickness: 3 }
            },
            guideCommands: [
                'L_g = Midpoint(B, C)',
                'M_g = Midpoint(C, A)',
                'N_g = Midpoint(A, B)',
                'lBC_g = Line(B, C)',
                'lAC_g = Line(A, C)',
                'hA_g = Perpendicular(A, lBC_g)',
                'hB_g = Perpendicular(B, lAC_g)',
                'H_g = Intersect(hA_g, hB_g)',
                'P_g = Midpoint(A, H_g)',
                'c9_g = Circle(L_g, M_g, N_g)'
            ],
            checks: [
                {
                    id: 'mid_L',
                    label: 'Punto medio L de BC',
                    type: 'pointNear',
                    target: { kind: 'midpoint', a: 'B', b: 'C' },
                    tolerance: 0.16
                },
                {
                    id: 'mid_M',
                    label: 'Punto medio M de CA',
                    type: 'pointNear',
                    target: { kind: 'midpoint', a: 'C', b: 'A' },
                    tolerance: 0.16
                },
                {
                    id: 'mid_P',
                    label: 'Punto medio P de AH (H ortocentro)',
                    type: 'pointNear',
                    target: { kind: 'midpoint', a: 'A', b: { kind: 'orthocenter', a: 'A', b: 'B', c: 'C' } },
                    tolerance: 0.2
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: '$\\overleftrightarrow{MN} \\parallel \\overleftrightarrow{BC} \\parallel \\overleftrightarrow{QR}$ y $\\overleftrightarrow{NQ} \\parallel \\overleftrightarrow{AH} \\parallel \\overleftrightarrow{MR}$; como $\\overleftrightarrow{AH} \\perp \\overleftrightarrow{BC}$, $MNQR$ es un rectángulo.',
                    justificacionFija: 'T5.20, T4.10 y T5.13'
                },
                {
                    num: 2,
                    afirmacion: 'Las diagonales $\\seg{LP}$, $\\seg{MQ}$, $\\seg{NR}$ son congruentes y comparten el punto medio $U$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T5.11 (diagonales del rectángulo) y T5.4',
                    opciones: [
                        'T5.11 (diagonales del rectángulo) y T5.4',
                        'T5.2 (lados opuestos)',
                        'PL (par lineal)',
                        'I1 (Incidencia 1)'
                    ]
                },
                {
                    num: 3,
                    afirmacion: '$L, M, N, P, Q, R$ están en $\\mathcal{C}(U, \\frac{1}{2}LP)$.',
                    justificacionFija: 'Paso 2'
                },
                {
                    num: 4,
                    afirmacion: '$\\angle PDL$ es recto: $D$ (y igual $E$, $F$) está en la circunferencia de diámetro $\\seg{LP}$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T6.23 (recíproco del ángulo en semicircunferencia)',
                    opciones: [
                        'T6.23 (recíproco del ángulo en semicircunferencia)',
                        'T6.22 (ángulo en semicircunferencia)',
                        'LAL',
                        'SP (separación del plano)'
                    ]
                }
            ]
        },

        // ==================== RETO 153 (Cap. 13 — T9.13) ====================
        {
            id: 'E153',
            numero: 153,
            refLibro: 'T9.13 (Cap. 13, §9)',
            capitulo: 'cap13',
            titulo: 'Teorema de Ceva',
            metodoCorrecto: 'DIR',
            opcionesMetodo: ['DIR', 'CON', 'EXU', 'CAS'],
            enunciado: 'Las cevianas $\\seg{AD}$, $\\seg{BE}$, $\\seg{CF}$ concurren en el punto interior $P$: trace las tres cevianas, marque los pies $D$, $E$, $F$ y verifique con «Distancia» que $\\frac{AF}{FB} \\cdot \\frac{BD}{DC} \\cdot \\frac{CE}{EA} = 1$.',
            hipotesis: 'Cevianas concurrentes en $P$ interior.',
            tesis: '$\\dfrac{AF}{FB} \\cdot \\dfrac{BD}{DC} \\cdot \\dfrac{CE}{EA} = 1$.',
            consignaGeoGebra: 'Traza las rectas $AP$, $BP$ y $CP$ y marca sus intersecciones $D$ (con $\\overline{BC}$), $E$ (con $\\overline{CA}$) y $F$ (con $\\overline{AB}$); calcula el producto de las tres razones.',
            pistaHerramientas: 'Sugerencia GeoGebra: «Recta» por cada vértice y $P$; «Intersección» con el lado opuesto; «Distancia» para cada segmento.',
            coordSystem: [-4.5, 5, -2, 4.5],
            initialCommands: [
                'A = (0.6, 3.2)',
                'B = (-2, 0)',
                'C = (3.2, 0)',
                'triABC = Polygon(A, B, C)',
                'P = (0.7, 1.15)'
            ],
            fixedObjects: ['A', 'B', 'C', 'P'],
            initialStyles: {
                triABC: { color: [37, 99, 235], thickness: 3 }
            },
            guideCommands: [
                'lAP_g = Line(A, P)',
                'lBP_g = Line(B, P)',
                'lCP_g = Line(C, P)',
                'sBC_g = Segment(B, C)',
                'sCA_g = Segment(C, A)',
                'sAB_g = Segment(A, B)',
                'D_g = Intersect(lAP_g, sBC_g)',
                'E_g = Intersect(lBP_g, sCA_g)',
                'F_g = Intersect(lCP_g, sAB_g)'
            ],
            checks: [
                {
                    id: 'pie_D',
                    label: 'Pie D = AP ∩ BC',
                    type: 'pointNear',
                    target: { kind: 'lineIntersect', a1: 'A', a2: 'P', b1: 'B', b2: 'C' },
                    tolerance: 0.18
                },
                {
                    id: 'pie_E',
                    label: 'Pie E = BP ∩ CA',
                    type: 'pointNear',
                    target: { kind: 'lineIntersect', a1: 'B', a2: 'P', b1: 'C', b2: 'A' },
                    tolerance: 0.18
                },
                {
                    id: 'pie_F',
                    label: 'Pie F = CP ∩ AB',
                    type: 'pointNear',
                    target: { kind: 'lineIntersect', a1: 'C', a2: 'P', b1: 'A', b2: 'B' },
                    tolerance: 0.18
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: '$\\dfrac{BD}{DC} = \\dfrac{[ABD]}{[ADC]} = \\dfrac{[PBD]}{[PDC]}$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T8.11 (misma altura: razón de las bases)',
                    opciones: [
                        'T8.11 (misma altura: razón de las bases)',
                        'T8.3 (área del triángulo)',
                        'PL (par lineal)',
                        'I2 (Incidencia 2)'
                    ]
                },
                {
                    num: 2,
                    afirmacion: 'Si $x/y = u/v = k$, también $(x - u)/(y - v) = k$: $\\dfrac{BD}{DC} = \\dfrac{[ABP]}{[ACP]}$.',
                    justificacionFija: 'Ar3 y paso 1'
                },
                {
                    num: 3,
                    afirmacion: 'Igual, $\\dfrac{CE}{EA} = \\dfrac{[BCP]}{[BAP]}$ y $\\dfrac{AF}{FB} = \\dfrac{[CAP]}{[CBP]}$.',
                    justificacionFija: 'T8.11 y Ar3'
                },
                {
                    num: 4,
                    afirmacion: 'El producto de las tres fracciones es $1$ (se cancelan las áreas).',
                    justificacionFija: null,
                    respuestaCorrecta: 'Pasos 2 y 3',
                    opciones: [
                        'Pasos 2 y 3',
                        'T7.3 (Tales)',
                        'LAL',
                        'SP (separación del plano)'
                    ]
                }
            ]
        },

        // ==================== RETO 154 (Cap. 13 — T9.16) ====================
        {
            id: 'E154',
            numero: 154,
            refLibro: 'T9.16 (Cap. 13, §9)',
            capitulo: 'cap13',
            titulo: 'El punto de Gergonne',
            metodoCorrecto: 'DIR',
            opcionesMetodo: ['DIR', 'CON', 'EXU', 'BIC'],
            enunciado: 'Con el incentro $I$ dado, marque los puntos de tangencia $D$, $E$, $F$ del incírculo y trace las cevianas $AD$, $BE$, $CF$: concurren en el punto de Gergonne.',
            hipotesis: 'Incírculo tangente en $D$, $E$, $F$.',
            tesis: '$\\seg{AD}$, $\\seg{BE}$, $\\seg{CF}$ concurren.',
            consignaGeoGebra: 'Marca los puntos de tangencia $D$, $E$, $F$ (pies de las perpendiculares desde $I$) y traza las cevianas $\\seg{AD}$, $\\seg{BE}$, $\\seg{CF}$; verifica que concurren.',
            pistaHerramientas: 'Sugerencia GeoGebra: «Perpendicular» desde $I$ a cada lado; «Segmento» desde cada vértice a su punto de tangencia.',
            coordSystem: [-4.5, 5.5, -2, 4.5],
            initialCommands: [
                'A = (0.6, 3.2)',
                'B = (-2, 0)',
                'C = (3.2, 0)',
                'triABC = Polygon(A, B, C)',
                'I = (0.6, 1.2376)'
            ],
            fixedObjects: ['A', 'B', 'C', 'I'],
            initialStyles: {
                triABC: { color: [37, 99, 235], thickness: 3 }
            },
            guideCommands: [
                'lBC_g = Line(B, C)',
                'lCA_g = Line(C, A)',
                'lAB_g = Line(A, B)',
                'pD_g = Perpendicular(I, lBC_g)',
                'pE_g = Perpendicular(I, lCA_g)',
                'pF_g = Perpendicular(I, lAB_g)',
                'D_g = Intersect(pD_g, lBC_g)',
                'E_g = Intersect(pE_g, lCA_g)',
                'F_g = Intersect(pF_g, lAB_g)',
                'sAD_g = Segment(A, D_g)',
                'sBE_g = Segment(B, E_g)',
                'sCF_g = Segment(C, F_g)'
            ],
            checks: [
                {
                    id: 'tangencia_D',
                    label: 'Punto de tangencia D en BC',
                    type: 'pointNear',
                    target: { kind: 'foot', p: 'I', a: 'B', b: 'C' },
                    tolerance: 0.16
                },
                {
                    id: 'tangencia_E',
                    label: 'Punto de tangencia E en CA',
                    type: 'pointNear',
                    target: { kind: 'foot', p: 'I', a: 'C', b: 'A' },
                    tolerance: 0.16
                },
                {
                    id: 'tangencia_F',
                    label: 'Punto de tangencia F en AB',
                    type: 'pointNear',
                    target: { kind: 'foot', p: 'I', a: 'A', b: 'B' },
                    tolerance: 0.16
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: '$\\dfrac{AF}{FB} \\cdot \\dfrac{BD}{DC} \\cdot \\dfrac{CE}{EA} = \\dfrac{s-a}{s-b} \\cdot \\dfrac{s-b}{s-c} \\cdot \\dfrac{s-c}{s-a} = 1$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T9.6 (segmentos de tangencia)',
                    opciones: [
                        'T9.6 (segmentos de tangencia)',
                        'T8.11 (razón de bases)',
                        'PL (par lineal)',
                        'I1 (Incidencia 1)'
                    ]
                },
                {
                    num: 2,
                    afirmacion: 'Las tres cevianas concurren en el punto de Gergonne.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T9.14 (recíproco de Ceva)',
                    opciones: [
                        'T9.14 (recíproco de Ceva)',
                        'T9.13 (Ceva)',
                        'LAL',
                        'SP (separación del plano)'
                    ]
                }
            ]
        },

        // ==================== RETO 155 (Cap. 13 — T9.19) ====================
        {
            id: 'E155',
            numero: 155,
            refLibro: 'T9.19 (Cap. 13, §9)',
            capitulo: 'cap13',
            titulo: 'El arco capaz',
            metodoCorrecto: 'BIC',
            opcionesMetodo: ['BIC', 'DIR', 'EXU', 'CON'],
            enunciado: 'Construya el arco capaz de $60^\\circ$ sobre $\\seg{AB}$: marque el vértice $X$ del triángulo equilátero y el centro $O$ de la circunferencia por $A$, $B$, $X$; todo punto de ese arco ve a $\\seg{AB}$ bajo $60^\\circ$.',
            hipotesis: '$\\seg{AB}$, semiplano $\\mathcal{H}$, $\\alpha = 60$.',
            tesis: '$\\{X \\in \\mathcal{H} : m\\angle AXB = 60\\} = \\Gamma \\cap \\mathcal{H}$ para una circunferencia $\\Gamma$ fija.',
            consignaGeoGebra: 'Construye el triángulo equilátero sobre $\\overline{AB}$ (vértice $X$), traza las mediatrices de $\\overline{AB}$ y $\\overline{AX}$ para hallar el centro $O$ y dibuja la circunferencia $\\Gamma$.',
            pistaHerramientas: 'Sugerencia GeoGebra: «Circunferencia (centro-radio)» con radio $AB$ desde $A$ y $B$; «Mediatriz» de $\\overline{AB}$ y $\\overline{AX}$; «Circunferencia por tres puntos».',
            coordSystem: [-4, 4, -2.5, 4.5],
            initialCommands: [
                'A = (-1.5, 0)',
                'B = (1.5, 0)',
                'sAB = Segment(A, B)'
            ],
            fixedObjects: ['A', 'B'],
            initialStyles: {
                sAB: { color: [37, 99, 235], thickness: 4 }
            },
            guideCommands: [
                'X_g = A + UnitVector(Rotate(B - A, 60°)) * Distance(A, B)',
                'medAB_g = PerpendicularBisector(A, B)',
                'medAX_g = PerpendicularBisector(A, X_g)',
                'O_g = Intersect(medAB_g, medAX_g)',
                'c_g = Circle(O_g, A)'
            ],
            checks: [
                {
                    id: 'punto_X',
                    label: 'Vértice X del equilátero (ve AB bajo 60°)',
                    type: 'pointNear',
                    target: { kind: 'circleCircle', c1: 'A', r1: 'B', c2: 'B', r2: 'A', which: 1 },
                    tolerance: 0.2
                },
                {
                    id: 'centro_O',
                    label: 'Centro O de la circunferencia del arco capaz',
                    type: 'pointNear',
                    target: {
                        kind: 'circumcenter',
                        a: 'A',
                        b: 'B',
                        c: { kind: 'circleCircle', c1: 'A', r1: 'B', c2: 'B', r2: 'A', which: 1 }
                    },
                    tolerance: 0.2
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: 'Sea $X$ del lugar y $\\Gamma_X$ la circunferencia por $A$, $B$, $X$.',
                    justificacionFija: 'T6.4 (tres puntos determinan una circunferencia)'
                },
                {
                    num: 2,
                    afirmacion: 'La tangente a $\\Gamma_X$ en $A$ forma con $\\overrightarrow{AB}$ el ángulo $\\frac{1}{2}m\\widehat{AB} = m\\angle AXB = \\alpha$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T6.24 (semiinscrito) y T6.20',
                    opciones: [
                        'T6.24 (semiinscrito) y T6.20',
                        'T6.13 (tangente perpendicular)',
                        'PL (par lineal)',
                        'I2 (Incidencia 2)'
                    ]
                },
                {
                    num: 3,
                    afirmacion: 'Ese rayo es único: todas las $\\Gamma_X$ tienen la misma tangente $t$ en $A$; el centro está en la perpendicular a $t$ en $A$ y en la mediatriz de $\\seg{AB}$: es fijo.',
                    justificacionFija: 'T (unicidad), T6.13, T6.3 y T1.1'
                },
                {
                    num: 4,
                    afirmacion: 'Recíprocamente, todo $X \\in \\Gamma \\cap \\mathcal{H}$ ve a $\\seg{AB}$ bajo $\\frac{1}{2}m\\widehat{AB} = \\alpha$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T6.20 (teorema del ángulo inscrito)',
                    opciones: [
                        'T6.20 (teorema del ángulo inscrito)',
                        'T6.22 (semicircunferencia)',
                        'LAL',
                        'SP (separación del plano)'
                    ]
                }
            ]
        },

        // ==================== RETO 156 (Cap. 13 — T9.20) ====================
        {
            id: 'E156',
            numero: 156,
            refLibro: 'T9.20 (Cap. 13, §9)',
            capitulo: 'cap13',
            titulo: 'La circunferencia de Apolonio',
            metodoCorrecto: 'DIR',
            opcionesMetodo: ['DIR', 'CON', 'EXU', 'BIC'],
            enunciado: 'Para $k = 2$, construya los puntos $D \\in \\seg{AB}$ y $E$ exterior que dividen a $\\seg{AB}$ en la razón $2:1$: el lugar de los puntos $P$ con $PA/PB = 2$ es la circunferencia de diámetro $\\seg{DE}$.',
            hipotesis: '$PA/PB = k = 2 \\neq 1$.',
            tesis: '$P$ está en la circunferencia de diámetro $\\seg{DE}$.',
            consignaGeoGebra: 'Marca $D$ sobre $\\overline{AB}$ con $AD/DB = 2$ y $E$ en la prolongación con $AE/EB = 2$; traza la circunferencia de diámetro $\\seg{DE}$ y comprueba que $P$ está sobre ella.',
            pistaHerramientas: 'Sugerencia GeoGebra: $D = A + (B - A)*2/3$; $E = B + (B - A)$; «Medio o Centro» de $\\overline{DE}$ y «Circunferencia (centro-punto)».',
            coordSystem: [-4, 7, -3.5, 3.5],
            initialCommands: [
                'A = (-1.5, 0)',
                'B = (1.5, 0)',
                'sAB = Segment(A, B)',
                'P = (2.5, 2)'
            ],
            fixedObjects: ['A', 'B', 'P'],
            initialStyles: {
                sAB: { color: [37, 99, 235], thickness: 4 }
            },
            guideCommands: [
                'D_g = A + (B - A) * 2 / 3',
                'E_g = B + (B - A)',
                'M_g = Midpoint(D_g, E_g)',
                'c_g = Circle(M_g, D_g)'
            ],
            checks: [
                {
                    id: 'punto_D',
                    label: 'Punto D interior con AD/DB = 2',
                    type: 'pointNear',
                    target: { kind: 'lerp', a: 'A', b: 'B', t: 0.6667 },
                    tolerance: 0.2
                },
                {
                    id: 'punto_E',
                    label: 'Punto E exterior con AE/EB = 2',
                    type: 'pointNear',
                    target: { kind: 'pointOnRayBeyond', from: 'A', through: 'B', distFrom: 'A', distTo: 'B' },
                    tolerance: 0.22
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: 'La bisectriz interior de $\\angle APB$ corta a $\\seg{AB}$ en el punto con razón $PA/PB = k$, que es $D$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T7.25 y T7.26 (teorema de la bisectriz)',
                    opciones: [
                        'T7.25 y T7.26 (teorema de la bisectriz)',
                        'T7.3 (Tales)',
                        'PL (par lineal)',
                        'I1 (Incidencia 1)'
                    ]
                },
                {
                    num: 2,
                    afirmacion: 'La bisectriz exterior corta a $\\overleftrightarrow{AB}$ en el punto exterior con razón $k$, que es $E$.',
                    justificacionFija: 'T7.25 (misma demostración) y R'
                },
                {
                    num: 3,
                    afirmacion: 'Las dos bisectrices son perpendiculares: $\\angle DPE$ es recto.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T1.24 (bisectrices de un par lineal)',
                    opciones: [
                        'T1.24 (bisectrices de un par lineal)',
                        'T1.26 (bisectrices de opuestos)',
                        'LAL',
                        'SP (separación del plano)'
                    ]
                },
                {
                    num: 4,
                    afirmacion: '$P$ está en la circunferencia de diámetro $\\seg{DE}$.',
                    justificacionFija: 'T6.23 (recíproco del ángulo en semicircunferencia)'
                }
            ]
        },

        // ==================== RETO 157 (Cap. 13 — T9.22) ====================
        {
            id: 'E157',
            numero: 157,
            refLibro: 'T9.22 (Cap. 13, §9)',
            capitulo: 'cap13',
            titulo: 'Lugar de los puntos equidistantes de dos rectas secantes',
            metodoCorrecto: 'BIC',
            opcionesMetodo: ['BIC', 'DIR', 'EXU', 'CAS'],
            enunciado: 'Trace las dos bisectrices de los ángulos que forman $\\ell$ y $m$ en $V$: su unión es el lugar de los puntos que equidistan de ambas rectas.',
            hipotesis: 'Rectas $\\ell$, $m$ secantes en $V$.',
            tesis: '$d(X, \\ell) = d(X, m) \\Leftrightarrow X \\in b_1 \\cup b_2$.',
            consignaGeoGebra: 'Traza la bisectriz del ángulo entre las rectas $\\ell$ y $m$ y la bisectriz del ángulo adyacente (la otra pareja); verifica que son perpendiculares.',
            pistaHerramientas: 'Sugerencia GeoGebra: «Bisectriz» con $L_1$, $V$, $M_1$; para la otra, prolonga un rayo y vuelve a usar «Bisectriz».',
            coordSystem: [-5, 5, -4, 4],
            initialCommands: [
                'V = (0, 0)',
                'L1 = (3, 0.6)',
                'l = Line(V, L1)',
                'M1 = (0.8, 2.6)',
                'm = Line(V, M1)'
            ],
            fixedObjects: ['V', 'L1', 'M1'],
            initialStyles: {
                l: { color: [37, 99, 235], thickness: 3 },
                m: { color: [37, 99, 235], thickness: 3 }
            },
            guideCommands: [
                'b1_g = AngleBisector(L1, V, M1)',
                'M2_g = V - UnitVector(M1 - V) * Distance(V, M1)',
                'b2_g = AngleBisector(L1, V, M2_g)'
            ],
            checks: [
                {
                    id: 'bisectriz_1',
                    label: 'Bisectriz b₁ de un par de ángulos opuestos',
                    type: 'linearThroughTwo',
                    p1: { kind: 'point', name: 'V' },
                    p2: { kind: 'bisectorPoint', b: 'L1', vertex: 'V', c: 'M1', dist: 2.0 },
                    bidirectional: true,
                    tolerance: 0.15
                },
                {
                    id: 'bisectriz_2',
                    label: 'Bisectriz b₂ (perpendicular a b₁)',
                    type: 'linearThroughTwo',
                    p1: { kind: 'point', name: 'V' },
                    p2: { kind: 'bisectorPoint', b: 'L1', vertex: 'V', c: { kind: 'pointOnRayBeyond', from: 'M1', through: 'V', distFrom: 'V', distTo: 'M1' }, dist: 2.0 },
                    bidirectional: true,
                    tolerance: 0.15
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: '($\\Rightarrow$) Si $X \\neq V$ equidista, $X$ es interior a uno de los cuatro ángulos y está en su bisectriz.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T3.15 (recíproco: equidistar de los lados)',
                    opciones: [
                        'T3.15 (recíproco: equidistar de los lados)',
                        'T3.14 (bisectriz equidista)',
                        'PL (par lineal)',
                        'I1 (Incidencia 1)'
                    ]
                },
                {
                    num: 2,
                    afirmacion: '($\\Leftarrow$) Todo punto de la bisectriz de un ángulo equidista de sus lados.',
                    justificacionFija: 'T3.14'
                },
                {
                    num: 3,
                    afirmacion: 'Las bisectrices de ángulos opuestos por el vértice forman una recta $b_1$ (o $b_2$), y $b_1 \\perp b_2$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T1.26 y T1.24',
                    opciones: [
                        'T1.26 y T1.24',
                        'T1.15 (opuestos por el vértice)',
                        'LAL',
                        'SP (separación del plano)'
                    ]
                }
            ]
        },

        // ==================== RETO 158 (Cap. 13 — T9.26) ====================
        {
            id: 'E158',
            numero: 158,
            refLibro: 'T9.26 (Cap. 13, §9)',
            capitulo: 'cap13',
            titulo: 'Construir un triángulo dados $a$, $h_a$ y $m_a$',
            metodoCorrecto: 'AS',
            opcionesMetodo: ['AS', 'CON', 'EXU', 'DIR'],
            enunciado: 'Construya un triángulo con $a = BC = 4$, altura $h_a = 1.8$ y mediana $m_a = 2.4$ sobre ese lado: trace la paralela a distancia $1.8$, la circunferencia de centro $L$ y radio $2.4$, y marque el vértice $A$.',
            hipotesis: 'Segmentos $a$, $h_a \\le m_a$.',
            tesis: 'Existe $\\triangle ABC$ con esos datos (construido).',
            consignaGeoGebra: 'Marca el punto medio $L$ de $\\overline{BC}$, traza la paralela a $\\overleftrightarrow{BC}$ a distancia $1.8$ y la circunferencia de centro $L$ y radio $2.4$; marca la intersección $A$ (la del lado izquierdo).',
            pistaHerramientas: 'Sugerencia GeoGebra: «Medio o Centro» de $\\overline{BC}$; «Paralela» a distancia 1.8 (punto auxiliar en $(0, 1.8)$); «Circunferencia (centro-radio)» radio 2.4; «Intersección».',
            coordSystem: [-4.5, 4.5, -2.5, 3.5],
            initialCommands: [
                'B = (-2, 0)',
                'C = (2, 0)',
                'sBC = Segment(B, C)',
                'Rm = (2.4, 0)',
                'Hl = (0, 1.8)',
                'Rh = (1.5875, 1.8)'
            ],
            fixedObjects: ['B', 'C', 'Rm', 'Hl', 'Rh'],
            initialStyles: {
                sBC: { color: [37, 99, 235], thickness: 4 },
                Rm: { visible: false },
                Hl: { visible: false },
                Rh: { visible: false }
            },
            guideCommands: [
                'L_g = Midpoint(B, C)',
                'r_g = ParallelLine(Hl, sBC)',
                'c_g = Circle(L_g, 2.4)',
                'A_g = Hl - UnitVector(C - B) * sqrt(2.4^2 - Distance(L_g, Hl)^2)'
            ],
            checks: [
                {
                    id: 'punto_L',
                    label: 'Punto medio L de BC',
                    type: 'pointNear',
                    target: { kind: 'midpoint', a: 'B', b: 'C' },
                    tolerance: 0.16
                },
                {
                    id: 'paralela_h',
                    label: 'Paralela a BC a distancia hₐ = 1.8',
                    type: 'linearThroughTwo',
                    p1: { kind: 'point', name: 'Hl' },
                    p2: { kind: 'parallelOffset', through: 'Hl', dirFrom: 'B', dirTo: 'C', dist: 2.0 },
                    bidirectional: true,
                    tolerance: 0.15
                },
                {
                    id: 'vertice_A',
                    label: 'Vértice A (intersección de la paralela y la circunferencia)',
                    type: 'pointNear',
                    target: { kind: 'circleCircle', c1: { kind: 'midpoint', a: 'B', b: 'C' }, r1: 'Rm', c2: 'Hl', r2: 'Rh', which: 1 },
                    tolerance: 0.2
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: 'Análisis: $A$ está a distancia $h_a$ de $\\overleftrightarrow{BC}$ y a distancia $m_a$ del punto medio $L$.',
                    justificacionFija: 'T4.24 (la paralela como lugar) y def. de circunferencia'
                },
                {
                    num: 2,
                    afirmacion: 'Síntesis: trazar $\\seg{BC}$, su punto medio $L$, una paralela $\\ell$ a distancia $h_a$ y $\\mathcal{C}(L, m_a)$.',
                    justificacionFija: 'T1.5, T1.6 y T4.24'
                },
                {
                    num: 3,
                    afirmacion: '$d(L, \\ell) = h_a \\le m_a$: $\\ell$ corta (o toca) a la circunferencia en $A$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T6.17 (posición de una recta y una circunferencia)',
                    opciones: [
                        'T6.17 (posición de una recta y una circunferencia)',
                        'T6.12 (tangente)',
                        'PL (par lineal)',
                        'I1 (Incidencia 1)'
                    ]
                },
                {
                    num: 4,
                    afirmacion: '$\\triangle ABC$ tiene los datos pedidos.',
                    justificacionFija: 'Pasos 1 y 3 (síntesis AS)'
                }
            ]
        },

        // ==================== RETO 159 (Cap. 13 — T9.28) ====================
        {
            id: 'E159',
            numero: 159,
            refLibro: 'T9.28 (Cap. 13, §9)',
            capitulo: 'cap13',
            titulo: 'Construir la circunferencia inscrita',
            metodoCorrecto: 'CON',
            opcionesMetodo: ['CON', 'EXU', 'AS', 'DIR'],
            enunciado: 'Construya el incírculo del triángulo con regla y compás: dos bisectrices, el pie de una perpendicular y un compás.',
            hipotesis: '$\\triangle ABC$.',
            tesis: 'El incírculo construido.',
            consignaGeoGebra: 'Traza las bisectrices de $\\angle A$ y $\\angle B$ (se cortan en $I$), marca el pie $D$ de la perpendicular desde $I$ a $\\overleftrightarrow{BC}$ y dibuja la circunferencia de centro $I$ por $D$.',
            pistaHerramientas: 'Sugerencia GeoGebra: «Bisectriz» dos veces; «Perpendicular» desde $I$ a $BC$; «Circunferencia (centro-punto)».',
            coordSystem: [-4.5, 5.5, -2, 4.5],
            initialCommands: [
                'A = (0.6, 3.2)',
                'B = (-2, 0)',
                'C = (3.2, 0)',
                'triABC = Polygon(A, B, C)'
            ],
            fixedObjects: ['A', 'B', 'C'],
            initialStyles: {
                triABC: { color: [37, 99, 235], thickness: 3 }
            },
            guideCommands: [
                'bisA_g = AngleBisector(B, A, C)',
                'bisB_g = AngleBisector(A, B, C)',
                'I_g = Intersect(bisA_g, bisB_g)',
                'lBC_g = Line(B, C)',
                'p_g = Perpendicular(I_g, lBC_g)',
                'D_g = Intersect(p_g, lBC_g)',
                'inc_g = Circle(I_g, D_g)'
            ],
            checks: [
                {
                    id: 'bisectriz_A',
                    label: 'Bisectriz de ∠BAC',
                    type: 'linearThroughTwo',
                    p1: { kind: 'point', name: 'A' },
                    p2: { kind: 'bisectorPoint', b: 'B', vertex: 'A', c: 'C', dist: 2.0 },
                    tolerance: 0.14
                },
                {
                    id: 'bisectriz_B',
                    label: 'Bisectriz de ∠ABC',
                    type: 'linearThroughTwo',
                    p1: { kind: 'point', name: 'B' },
                    p2: { kind: 'bisectorPoint', b: 'A', vertex: 'B', c: 'C', dist: 2.0 },
                    tolerance: 0.14
                },
                {
                    id: 'pie_D',
                    label: 'Pie D de la perpendicular desde I a BC',
                    type: 'pointNear',
                    target: { kind: 'foot', p: { kind: 'incenter', a: 'A', b: 'B', c: 'C' }, a: 'B', b: 'C' },
                    tolerance: 0.18
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: 'Construir las bisectrices de $\\angle A$ y $\\angle B$; se cortan en $I$.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T1.22 (bisectriz) y T9.1 (incentro)',
                    opciones: [
                        'T1.22 (bisectriz) y T9.1 (incentro)',
                        'T2.10 (mediatriz)',
                        'PL (par lineal)',
                        'I1 (Incidencia 1)'
                    ]
                },
                {
                    num: 2,
                    afirmacion: 'Construir el pie $D$ de la perpendicular desde $I$ a $\\overleftrightarrow{BC}$.',
                    justificacionFija: 'T2.12 (perpendicular desde un punto exterior)'
                },
                {
                    num: 3,
                    afirmacion: '$\\mathcal{C}(I, ID)$ es el incírculo.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T9.2 (la circunferencia inscrita)',
                    opciones: [
                        'T9.2 (la circunferencia inscrita)',
                        'T6.12 (tangente)',
                        'LAL',
                        'SP (separación del plano)'
                    ]
                }
            ]
        },

        // ==================== RETO 160 (Cap. 13 — T9.30) ====================
        {
            id: 'E160',
            numero: 160,
            refLibro: 'T9.30 (Cap. 13, §9)',
            capitulo: 'cap13',
            titulo: 'Posición del circuncentro',
            metodoCorrecto: 'CAS',
            opcionesMetodo: ['CAS', 'DIR', 'EXU', 'CR'],
            enunciado: 'En el triángulo obtusángulo dado, trace las mediatrices de dos lados y marque el circuncentro $O$; compruebe que cae fuera del triángulo y complete la prueba por casos.',
            hipotesis: '$\\triangle ABC$ con circuncentro $O$ (obtusángulo en $C$).',
            tesis: 'La posición de $O$ según el tipo: interior (acutángulo), en el lado (rectángulo) o exterior (obtusángulo).',
            consignaGeoGebra: 'Traza la mediatriz de $\\overline{AB}$ y la de $\\overline{BC}$; marca su intersección $O$ y observa que queda fuera del triángulo (lado opuesto a $C$ respecto de $\\overleftrightarrow{AB}$).',
            pistaHerramientas: 'Sugerencia GeoGebra: «Mediatriz» en dos lados; «Intersección» para $O$; compara con la posición de $C$.',
            coordSystem: [-5, 5.5, -3, 4.5],
            initialCommands: [
                'A = (-2.4, 0)',
                'B = (2.4, 0)',
                'C = (1.2, 0.9)',
                'triABC = Polygon(A, B, C)'
            ],
            fixedObjects: ['A', 'B', 'C'],
            initialStyles: {
                triABC: { color: [37, 99, 235], thickness: 3 }
            },
            guideCommands: [
                'medAB_g = PerpendicularBisector(A, B)',
                'medBC_g = PerpendicularBisector(B, C)',
                'O_g = Intersect(medAB_g, medBC_g)'
            ],
            checks: [
                {
                    id: 'mediatriz_AB',
                    label: 'Mediatriz de AB',
                    type: 'linearThroughTwo',
                    p1: { kind: 'midpoint', a: 'A', b: 'B' },
                    p2: { kind: 'perpOffset', through: { kind: 'midpoint', a: 'A', b: 'B' }, dirFrom: 'A', dirTo: 'B', dist: 2.0 },
                    bidirectional: true,
                    tolerance: 0.14
                },
                {
                    id: 'punto_O',
                    label: 'Circuncentro O (exterior al triángulo obtusángulo)',
                    type: 'pointNear',
                    target: { kind: 'circumcenter', a: 'A', b: 'B', c: 'C' },
                    tolerance: 0.2
                }
            ],
            tablaPrueba: [
                {
                    num: 1,
                    afirmacion: '$m\\angle C = \\frac{1}{2} m\\widehat{AB}$, el arco que no contiene a $C$.',
                    justificacionFija: 'T6.20 (ángulo inscrito)'
                },
                {
                    num: 2,
                    afirmacion: '$\\angle C$ agudo $\\Leftrightarrow$ ese arco es menor $\\Leftrightarrow$ $O$ y $C$ del mismo lado de $\\overleftrightarrow{AB}$.',
                    justificacionFija: 'Def. de arco menor'
                },
                {
                    num: 3,
                    afirmacion: 'Acutángulo: $O$ está del lado del vértice opuesto para los tres lados: interior.',
                    justificacionFija: null,
                    respuestaCorrecta: 'Paso 2 (aplicado a los tres lados)',
                    opciones: [
                        'Paso 2 (aplicado a los tres lados)',
                        'T4.25 (mediatrices concurren)',
                        'PL (par lineal)',
                        'I1 (Incidencia 1)'
                    ]
                },
                {
                    num: 4,
                    afirmacion: 'Rectángulo en $C$: $O$ es el punto medio de la hipotenusa. Obtusángulo en $C$: $O$ y $C$ en lados opuestos de $\\overleftrightarrow{AB}$: exterior.',
                    justificacionFija: null,
                    respuestaCorrecta: 'T6.23, T6.4 y paso 2 (CAS)',
                    opciones: [
                        'T6.23, T6.4 y paso 2 (CAS)',
                        'T9.10 (recta de Euler)',
                        'LAL',
                        'SP (separación del plano)'
                    ]
                }
            ]
        }
    ];

    /*
     * Clasificación temática de los 160 retos (subpestañas dentro de cada capítulo).
     * Cada reto pertenece a una categoría según el tema del teorema del libro del que se extrajo.
     */
    const SUBTEMAS = {
        // Cap. 5 — Elementos básicos
        E1: 'Puntos medios y segmentos', E11: 'Puntos medios y segmentos', E24: 'Puntos medios y segmentos',
        E43: 'Puntos medios y segmentos', E44: 'Puntos medios y segmentos', E45: 'Puntos medios y segmentos',
        E52: 'Puntos medios y segmentos',
        E2: 'Bisectrices y ángulos', E21: 'Bisectrices y ángulos', E22: 'Bisectrices y ángulos',
        E23: 'Bisectrices y ángulos', E41: 'Bisectrices y ángulos', E42: 'Bisectrices y ángulos',
        E47: 'Bisectrices y ángulos', E48: 'Bisectrices y ángulos', E49: 'Bisectrices y ángulos',
        E51: 'Bisectrices y ángulos',
        E12: 'Rectas, perpendiculares e incidencia', E46: 'Rectas, perpendiculares e incidencia',
        E50: 'Rectas, perpendiculares e incidencia',
        // Cap. 6 — Congruencia de triángulos
        E14: 'Isósceles y sus cevianas', E25: 'Isósceles y sus cevianas', E26: 'Isósceles y sus cevianas',
        E27: 'Isósceles y sus cevianas', E53: 'Isósceles y sus cevianas', E57: 'Isósceles y sus cevianas',
        E58: 'Isósceles y sus cevianas', E59: 'Isósceles y sus cevianas', E60: 'Isósceles y sus cevianas',
        E61: 'Isósceles y sus cevianas', E62: 'Isósceles y sus cevianas',
        E4: 'Criterios de congruencia', E28: 'Criterios de congruencia', E54: 'Criterios de congruencia',
        E55: 'Criterios de congruencia', E64: 'Criterios de congruencia',
        E3: 'Mediatriz y puntos equidistantes', E13: 'Mediatriz y puntos equidistantes',
        E56: 'Mediatriz y puntos equidistantes', E63: 'Mediatriz y puntos equidistantes',
        // Cap. 7 — Desigualdades en el triángulo
        E5: 'Ángulo externo y desigualdades', E6: 'Ángulo externo y desigualdades',
        E15: 'Ángulo externo y desigualdades', E16: 'Ángulo externo y desigualdades',
        E29: 'Ángulo externo y desigualdades', E30: 'Ángulo externo y desigualdades',
        E65: 'Ángulo externo y desigualdades', E73: 'Ángulo externo y desigualdades',
        E74: 'Ángulo externo y desigualdades',
        E66: 'Perpendiculares y alturas', E69: 'Perpendiculares y alturas', E72: 'Perpendiculares y alturas',
        E31: 'Congruencia y lugares geométricos', E32: 'Congruencia y lugares geométricos',
        E67: 'Congruencia y lugares geométricos', E68: 'Congruencia y lugares geométricos',
        E70: 'Congruencia y lugares geométricos', E71: 'Congruencia y lugares geométricos',
        // Cap. 8 — Paralelismo
        E7: 'Construcción de paralelas', E8: 'Construcción de paralelas', E36: 'Construcción de paralelas',
        E75: 'Construcción de paralelas', E76: 'Construcción de paralelas', E77: 'Construcción de paralelas',
        E83: 'Construcción de paralelas',
        E33: 'Ángulos en triángulos y polígonos', E35: 'Ángulos en triángulos y polígonos',
        E78: 'Ángulos en triángulos y polígonos', E79: 'Ángulos en triángulos y polígonos',
        E80: 'Ángulos en triángulos y polígonos', E81: 'Ángulos en triángulos y polígonos',
        E17: 'Distancias y triángulo rectángulo', E18: 'Distancias y triángulo rectángulo',
        E34: 'Distancias y triángulo rectángulo', E82: 'Distancias y triángulo rectángulo',
        E84: 'Distancias y triángulo rectángulo', E85: 'Distancias y triángulo rectángulo',
        E86: 'Distancias y triángulo rectángulo',
        // Cap. 9 — Cuadriláteros
        E37: 'Paralelogramos y centro de simetría', E87: 'Paralelogramos y centro de simetría',
        E88: 'Paralelogramos y centro de simetría', E89: 'Paralelogramos y centro de simetría',
        E90: 'Paralelogramos y centro de simetría', E96: 'Paralelogramos y centro de simetría',
        E98: 'Paralelogramos y centro de simetría', E99: 'Paralelogramos y centro de simetría',
        E91: 'Rectángulos, rombos y cuadrados', E92: 'Rectángulos, rombos y cuadrados',
        E93: 'Rectángulos, rombos y cuadrados', E94: 'Rectángulos, rombos y cuadrados',
        E9: 'Trapecios y bases medias', E10: 'Trapecios y bases medias', E19: 'Trapecios y bases medias',
        E20: 'Trapecios y bases medias', E38: 'Trapecios y bases medias', E39: 'Trapecios y bases medias',
        E40: 'Trapecios y bases medias', E95: 'Trapecios y bases medias', E97: 'Trapecios y bases medias',
        E100: 'Trapecios y bases medias',
        // Cap. 10 — Circunferencia
        E101: 'Cuerdas y arcos', E102: 'Cuerdas y arcos', E104: 'Cuerdas y arcos',
        E105: 'Cuerdas y arcos', E106: 'Cuerdas y arcos', E116: 'Cuerdas y arcos',
        E107: 'Tangentes', E108: 'Tangentes', E109: 'Tangentes',
        E110: 'Tangentes', E111: 'Tangentes', E115: 'Tangentes',
        E112: 'Ángulos inscritos', E113: 'Ángulos inscritos', E114: 'Ángulos inscritos', E119: 'Ángulos inscritos',
        E103: 'Circunferencias y lugares geométricos', E117: 'Circunferencias y lugares geométricos',
        E118: 'Circunferencias y lugares geométricos', E120: 'Circunferencias y lugares geométricos',
        // Cap. 11 — Semejanza
        E121: 'Proporcionalidad y Tales', E122: 'Proporcionalidad y Tales',
        E123: 'Proporcionalidad y Tales', E132: 'Proporcionalidad y Tales',
        E124: 'Semejanza y potencia', E129: 'Semejanza y potencia', E130: 'Semejanza y potencia',
        E125: 'Pitágoras y construcciones métricas', E126: 'Pitágoras y construcciones métricas',
        E127: 'Pitágoras y construcciones métricas', E128: 'Pitágoras y construcciones métricas',
        E131: 'Pitágoras y construcciones métricas',
        // Cap. 12 — Áreas
        E133: 'Áreas de figuras básicas', E134: 'Áreas de figuras básicas',
        E135: 'Áreas de figuras básicas', E138: 'Áreas de figuras básicas',
        E136: 'Transformaciones que conservan el área', E139: 'Transformaciones que conservan el área',
        E141: 'Transformaciones que conservan el área',
        E137: 'Razones y lugares por áreas', E140: 'Razones y lugares por áreas', E142: 'Razones y lugares por áreas',
        // Cap. 13 — Puntos notables
        E143: 'Incentro y círculos tangentes', E144: 'Incentro y círculos tangentes',
        E145: 'Incentro y círculos tangentes', E146: 'Incentro y círculos tangentes',
        E159: 'Incentro y círculos tangentes',
        E147: 'Ortocentro, baricentro y recta de Euler', E148: 'Ortocentro, baricentro y recta de Euler',
        E149: 'Ortocentro, baricentro y recta de Euler', E150: 'Ortocentro, baricentro y recta de Euler',
        E151: 'Ortocentro, baricentro y recta de Euler', E152: 'Ortocentro, baricentro y recta de Euler',
        E153: 'Cevianas: Ceva y Gergonne', E154: 'Cevianas: Ceva y Gergonne',
        E155: 'Lugares geométricos y construcciones', E156: 'Lugares geométricos y construcciones',
        E157: 'Lugares geométricos y construcciones', E158: 'Lugares geométricos y construcciones',
        E160: 'Lugares geométricos y construcciones'
    };

    root.Evaluacion02Data = {
        TITULO_02: 'Evaluación Constructiva 02 — 120 retos adicionales (Caps. 5 a 13)',
        FUENTE: 'Demostraciones en geometría euclidiana con los métodos de la lógica (Proyecto Yam Lecum)',
        RETOS: EVALUACION_02,
        SUBTEMAS
    };
})(window);
