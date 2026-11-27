/*
 * Biblioteca interactiva de Teoremas Constructivos (Capítulos 5 al 9)
 * Fiel a: "Demostraciones en geometría euclidiana con los métodos de la lógica"
 * (libro_demostraciones_geometria.pdf).
 *
 * Cada paso de la demostración en dos columnas incluye comandos de GeoGebra
 * para construir y resaltar progresivamente los objetos auxiliares,
 * manteniendo los puntos base libres para comprobar invarianza dinámica.
 */
(function (root) {
    'use strict';

    const CAPITULOS = [
        { id: 'cap5', numero: 5, seccion: '§1', titulo: 'Elementos básicos', color: '#2563eb' },
        { id: 'cap6', numero: 6, seccion: '§2', titulo: 'Congruencia de triángulos', color: '#7c3aed' },
        { id: 'cap7', numero: 7, seccion: '§3', titulo: 'Desigualdades en el triángulo', color: '#d97706' },
        { id: 'cap8', numero: 8, seccion: '§4', titulo: 'Paralelismo', color: '#059669' },
        { id: 'cap9', numero: 9, seccion: '§5', titulo: 'Cuadriláteros', color: '#dc2626' },
        { id: 'cap10', numero: 10, seccion: '§6', titulo: 'Circunferencia', color: '#0891b2' },
        { id: 'cap11', numero: 11, seccion: '§7', titulo: 'Semejanza', color: '#65a30d' },
        { id: 'cap12', numero: 12, seccion: '§8', titulo: 'Áreas', color: '#c026d3' },
        { id: 'cap13', numero: 13, seccion: '§9', titulo: 'Puntos notables', color: '#ea580c' }
    ];

    const TEOREMAS_CONSTRUCTIVOS = [
        // ==================== CAPÍTULO 5 (§1) ====================
        {
            id: 'T1.5',
            capitulo: 'cap5',
            pagina: 11,
            titulo: 'Construcción de segmentos',
            metodo: 'EXU',
            metodoNombre: 'Existencia y unicidad',
            formaLogica: '$\\exists!$',
            enunciado: 'Dados un segmento $\\overline{AB}$ y un rayo $\\overrightarrow{CD}$, existe un único punto $E$ en $\\overrightarrow{CD}$ tal que $CE = AB$.',
            hipotesis: 'Segmento $\\overline{AB}$ y rayo $\\overrightarrow{CD}$.',
            tesis: '$\\exists!\\, E \\in \\overrightarrow{CD}$ con $CE = AB$.',
            estrategia: '«Existe un único» se prueba en dos partes; la regla con origen en $C$ y la circunferencia de radio $AB$ lo construyen y garantizan unicidad.',
            coordSystem: [-6, 8, -4, 5],
            baseCommands: [
                'A = (-4.5, 2.5)',
                'B = (-1, 3.2)',
                'sAB = Segment(A, B)',
                'C = (-3, -1.2)',
                'D = (3.5, -0.5)',
                'rCD = Ray(C, D)'
            ],
            baseStyles: {
                sAB: { color: [37, 99, 235], thickness: 4 },
                rCD: { color: [37, 99, 235], thickness: 3 }
            },
            pasos: [
                {
                    num: 1,
                    afirmacion: 'Se coloca la regla en $\\overleftrightarrow{CD}$ con $C \\mapsto 0$ y $D$ positivo; el rayo $\\overrightarrow{CD}$ corresponde a las coordenadas $x \\ge 0$.',
                    justificacion: 'R (colocación de la regla)',
                    ggbCommands: ['cAux = Circle(C, Distance(A, B))'],
                    styles: { cAux: { color: [16, 185, 129], lineStyle: 1, thickness: 2 } }
                },
                {
                    num: 2,
                    afirmacion: 'Sea $E$ el punto del rayo $\\overrightarrow{CD}$ de coordenada $AB > 0$: se cumple $E \\in \\overrightarrow{CD}$ y $CE = |AB - 0| = AB$.',
                    justificacion: 'R (biyección) — existencia',
                    ggbCommands: ['E = Intersect(rCD, cAux)', 'sCE = Segment(C, E)'],
                    styles: { E: { color: [220, 38, 38] }, sCE: { color: [220, 38, 38], thickness: 5 } }
                },
                {
                    num: 3,
                    afirmacion: 'Si $E\' \\in \\overrightarrow{CD}$ también cumple $CE\' = AB$, su coordenada $x$ satisface $x \\ge 0$ y $|x| = AB$.',
                    justificacion: 'Supuesto de unicidad, R',
                    ggbCommands: []
                },
                {
                    num: 4,
                    afirmacion: 'Entonces $x = AB$, luego $E\' = E$ (unicidad).',
                    justificacion: 'Paso 3; biyección de R',
                    ggbCommands: []
                }
            ],
            verificacionDinamica: [
                { label: 'Longitud AB', expr: 'Distance(A, B)' },
                { label: 'Longitud CE', expr: 'Distance(C, E)' }
            ],
            segundaVia: null
        },

        {
            id: 'T1.6',
            capitulo: 'cap5',
            pagina: 11,
            titulo: 'Existencia y unicidad del punto medio',
            metodo: 'EXU',
            metodoNombre: 'Existencia y unicidad',
            formaLogica: '$\\exists!$',
            enunciado: 'Todo segmento $\\overline{AB}$ tiene un único punto medio.',
            hipotesis: 'Segmento $\\overline{AB}$, con $A \\neq B$.',
            tesis: '$\\exists!\\, M : A\\text{-}M\\text{-}B$ y $AM = MB$.',
            estrategia: 'Se construye el candidato $M$ (con coordenada $b/2$, o con arcos congruentes desde $A$ y $B$) y se muestra que cualquier otro coincide con él.',
            coordSystem: [-6, 6, -4.5, 4.5],
            baseCommands: [
                'A = (-3.5, -0.5)',
                'B = (3.5, 0.5)',
                'sAB = Segment(A, B)'
            ],
            baseStyles: {
                sAB: { color: [37, 99, 235], thickness: 4 }
            },
            pasos: [
                {
                    num: 1,
                    afirmacion: 'Asignamos coordenadas sobre $\\overleftrightarrow{AB}$: $A \\mapsto 0$ y $B \\mapsto b > 0$. (En regla y compás: trazamos circunferencias congruentes centradas en $A$ y $B$).',
                    justificacion: 'R (colocación)',
                    ggbCommands: [
                        'c1 = Circle(A, B)',
                        'c2 = Circle(B, A)'
                    ],
                    styles: {
                        c1: { color: [16, 185, 129], lineStyle: 1, thickness: 2 },
                        c2: { color: [16, 185, 129], lineStyle: 1, thickness: 2 }
                    }
                },
                {
                    num: 2,
                    afirmacion: 'Sea $M$ el punto de coordenada $b/2$ (intersección de $\\overline{AB}$ con la recta que une los cortes de ambas circunferencias): $AM = b/2$, $MB = b/2$ y $AM + MB = b = AB$.',
                    justificacion: 'R',
                    ggbCommands: [
                        'P1 = Intersect(c1, c2, 1)',
                        'P2 = Intersect(c1, c2, 2)',
                        'lMed = Line(P1, P2)',
                        'M = Midpoint(A, B)'
                    ],
                    styles: {
                        lMed: { color: [217, 119, 6], lineStyle: 2, thickness: 2 },
                        M: { color: [220, 38, 38] }
                    }
                },
                {
                    num: 3,
                    afirmacion: 'Por tanto $A\\text{-}M\\text{-}B$ y $AM = MB$: $M$ es punto medio de $\\overline{AB}$.',
                    justificacion: 'Paso 2, Def. E, Def. punto medio — existencia',
                    ggbCommands: [
                        'sAM = Segment(A, M)',
                        'sMB = Segment(M, B)'
                    ],
                    styles: {
                        sAM: { color: [220, 38, 38], thickness: 5 },
                        sMB: { color: [16, 185, 129], thickness: 5 }
                    }
                },
                {
                    num: 4,
                    afirmacion: 'Si $M\'$ (de coordenada $x$) es otro punto medio, entonces $0 < x < b$ y $x = b - x$.',
                    justificacion: 'Def. punto medio, E con coordenadas',
                    ggbCommands: []
                },
                {
                    num: 5,
                    afirmacion: 'Resolviendo: $x = b/2$, luego $M\' = M$ (unicidad).',
                    justificacion: 'Paso 4, biyección de R — unicidad',
                    ggbCommands: []
                }
            ],
            verificacionDinamica: [
                { label: 'AM', expr: 'Distance(A, M)' },
                { label: 'MB', expr: 'Distance(M, B)' },
                { label: 'AB', expr: 'Distance(A, B)' }
            ],
            segundaVia: 'RA para la unicidad: si $M \\neq M\'$ fueran puntos medios, digamos con $A\\text{-}M\\text{-}M\'$, entonces $AM < AM\'$ (T1.4) y $MB > M\'B$, de modo que $AM = MB > M\'B = AM\' > AM$: contradicción.'
        },

        {
            id: 'T1.22',
            capitulo: 'cap5',
            pagina: 16,
            titulo: 'Existencia y unicidad de la bisectriz',
            metodo: 'EXU',
            metodoNombre: 'Existencia y unicidad',
            formaLogica: '$\\exists!$',
            enunciado: 'Todo ángulo $\\angle BAC$ tiene una y solo una bisectriz.',
            hipotesis: '$\\angle BAC$ con $m\\angle BAC = r$.',
            tesis: '$\\exists!\\, \\overrightarrow{AD}$ interior con $m\\angle BAD = m\\angle DAC$.',
            estrategia: 'Existencia con el transportador (medida $r/2$); unicidad porque el transportador T garantiza un único rayo por medida y semiplano.',
            coordSystem: [-4, 7, -3, 6],
            baseCommands: [
                'A = (-2, -1)',
                'B = (5, -1)',
                'C = (1.5, 4.2)',
                'rAB = Ray(A, B)',
                'rAC = Ray(A, C)'
            ],
            baseStyles: {
                rAB: { color: [37, 99, 235], thickness: 3 },
                rAC: { color: [37, 99, 235], thickness: 3 }
            },
            pasos: [
                {
                    num: 1,
                    afirmacion: 'Sea $\\overrightarrow{AD}$ el rayo en el lado de $C$ respecto de $\\overleftrightarrow{AB}$ tal que $m\\angle BAD = r/2$.',
                    justificacion: 'T (Postulado del transportador)',
                    ggbCommands: [
                        'bLine = AngleBisector(B, A, C)',
                        'cRef = Circle(A, 3)',
                        'D = Intersect(Ray(A, A + UnitVector(B - A) + UnitVector(C - A)), cRef)',
                        'rAD = Ray(A, D)'
                    ],
                    styles: {
                        bLine: { visible: false },
                        cRef: { color: [148, 163, 184], lineStyle: 2, thickness: 1 },
                        rAD: { color: [16, 185, 129], thickness: 4 },
                        D: { color: [16, 185, 129] }
                    }
                },
                {
                    num: 2,
                    afirmacion: 'Como $r/2 < r$, el punto $D$ está en el interior de $\\angle BAC$.',
                    justificacion: 'TI (medida e interior)',
                    ggbCommands: ['ang1 = Angle(B, A, D)'],
                    styles: { ang1: { color: [217, 119, 6] } }
                },
                {
                    num: 3,
                    afirmacion: 'Por adición de ángulos, $m\\angle DAC = r - r/2 = r/2 = m\\angle BAD$; así $\\overrightarrow{AD}$ es bisectriz.',
                    justificacion: 'AA, Def. bisectriz — existencia',
                    ggbCommands: ['ang2 = Angle(D, A, C)'],
                    styles: { ang2: { color: [220, 38, 38] } }
                },
                {
                    num: 4,
                    afirmacion: 'Si $\\overrightarrow{AD\'}$ es cualquier bisectriz, $D\'$ es interior (lado de $C$) y $m\\angle BAD\' + m\\angle D\'AC = r$ con ambos iguales, luego $m\\angle BAD\' = r/2$.',
                    justificacion: 'Def. bisectriz, Def. interior, AA',
                    ggbCommands: []
                },
                {
                    num: 5,
                    afirmacion: 'Por unicidad del transportador en ese semiplano, $\\overrightarrow{AD\'} = \\overrightarrow{AD}$.',
                    justificacion: 'T (un solo rayo con medida $r/2$ en ese lado) — unicidad',
                    ggbCommands: []
                }
            ],
            verificacionDinamica: [
                { label: 'm∠BAD (°)', expr: 'ang1 / 1°' },
                { label: 'm∠DAC (°)', expr: 'ang2 / 1°' }
            ],
            segundaVia: null
        },

        {
            id: 'T1.23',
            capitulo: 'cap5',
            pagina: 17,
            titulo: 'Perpendicular por un punto de una recta',
            metodo: 'EXU',
            metodoNombre: 'Existencia y unicidad',
            formaLogica: '$\\exists!$',
            enunciado: 'Por un punto $P$ de una recta $\\ell$ pasa, en el plano, una y solo una recta perpendicular a $\\ell$.',
            hipotesis: '$P \\in \\ell$.',
            tesis: '$\\exists!\\, m$ con $P \\in m$ y $m \\perp \\ell$.',
            estrategia: 'Se fija uno de los dos semiplanos $H$ de borde $\\ell$; en $H$, el transportador T determina un único rayo a $90^\\circ$.',
            coordSystem: [-6, 6, -4, 5],
            baseCommands: [
                'A = (-4, -1)',
                'B = (4, 1)',
                'l = Line(A, B)',
                'P = Point(l)'
            ],
            baseStyles: {
                l: { color: [37, 99, 235], thickness: 3 },
                P: { color: [220, 38, 38] }
            },
            pasos: [
                {
                    num: 1,
                    afirmacion: 'Tomamos $B \\in \\ell$, $B \\neq P$, y fijamos uno de los dos semiplanos $H$ de borde $\\ell$.',
                    justificacion: 'I2, SP',
                    ggbCommands: ['cP = Circle(P, 2.2)'],
                    styles: { cP: { color: [148, 163, 184], lineStyle: 2, thickness: 1 } }
                },
                {
                    num: 2,
                    afirmacion: 'En el semiplano $H$ existe un único rayo $\\overrightarrow{PC}$ tal que $m\\angle BPC = 90^\\circ$.',
                    justificacion: 'T',
                    ggbCommands: [
                        'm = PerpendicularLine(P, l)',
                        'C = Intersect(m, cP, 2)',
                        'angR = Angle(B, P, C)'
                    ],
                    styles: {
                        m: { color: [16, 185, 129], thickness: 4 },
                        angR: { color: [220, 38, 38] }
                    }
                },
                {
                    num: 3,
                    afirmacion: 'La recta $m = \\overleftrightarrow{PC}$ pasa por $P$ y cumple $m \\perp \\ell$.',
                    justificacion: 'Def. perpendicular — existencia',
                    ggbCommands: []
                },
                {
                    num: 4,
                    afirmacion: 'Si otra recta $m\' \\perp \\ell$ pasa por $P$, entonces $m\'$ tiene un rayo $\\overrightarrow{PC\'}$ en $H$ con $m\\angle BPC\' = 90^\\circ$.',
                    justificacion: 'T1.19 (cuatro ángulos rectos)',
                    ggbCommands: []
                },
                {
                    num: 5,
                    afirmacion: 'Por la unicidad del transportador, $\\overrightarrow{PC\'} = \\overrightarrow{PC}$, y por I1 resulta $m\' = m$.',
                    justificacion: 'T, I1 — unicidad',
                    ggbCommands: []
                }
            ],
            verificacionDinamica: [
                { label: 'm∠BPC (°)', expr: 'angR / 1°' }
            ],
            segundaVia: null
        },

        {
            id: 'T1.29',
            capitulo: 'cap5',
            pagina: 19,
            titulo: 'El complemento de un ángulo agudo',
            metodo: 'CON',
            metodoNombre: 'Constructiva y auxiliares',
            formaLogica: '$\\exists$ y propiedad',
            enunciado: 'Todo ángulo agudo tiene complemento, y ese complemento también es agudo.',
            hipotesis: '$0 < m\\alpha < 90^\\circ$.',
            tesis: '$\\exists\\, \\beta$ con $m\\alpha + m\\beta = 90^\\circ$ y $m\\beta < 90^\\circ$.',
            estrategia: 'Existencia por construcción con el transportador T (levantando la perpendicular en el vértice $O$); la agudeza de $\\beta$ sale por desigualdades.',
            coordSystem: [-3, 6, -2, 5.5],
            baseCommands: [
                'O = (-1, -0.5)',
                'A = (4.5, -0.5)',
                'B = (2.8, 2.2)',
                'rOA = Ray(O, A)',
                'rOB = Ray(O, B)',
                'angA = Angle(A, O, B)'
            ],
            baseStyles: {
                rOA: { color: [37, 99, 235], thickness: 3 },
                rOB: { color: [37, 99, 235], thickness: 3 },
                angA: { color: [37, 99, 235] }
            },
            pasos: [
                {
                    num: 1,
                    afirmacion: 'Como $0 < m\\alpha < 90^\\circ$, se cumple $0 < 90^\\circ - m\\alpha < 90^\\circ$.',
                    justificacion: 'Hipótesis, orden de $\\mathbb{R}$',
                    ggbCommands: []
                },
                {
                    num: 2,
                    afirmacion: 'Construimos la perpendicular $\\overrightarrow{OC} \\perp \\overrightarrow{OA}$ en el mismo semiplano que $B$: el rayo $\\overrightarrow{OB}$ queda en el interior de $\\angle AOC$ y define $\\beta = \\angle BOC$ con $m\\beta = 90^\\circ - m\\alpha$.',
                    justificacion: 'T, TI',
                    ggbCommands: [
                        'pOC = PerpendicularLine(O, rOA)',
                        'C = O + (0, 4)',
                        'rOC = Ray(O, C)',
                        'angB = Angle(B, O, C)'
                    ],
                    styles: {
                        pOC: { visible: false },
                        rOC: { color: [16, 185, 129], lineStyle: 1, thickness: 3 },
                        angB: { color: [220, 38, 38] }
                    }
                },
                {
                    num: 3,
                    afirmacion: '$m\\alpha + m\\beta = m\\alpha + (90^\\circ - m\\alpha) = 90^\\circ$: $\\beta$ es complemento de $\\alpha$.',
                    justificacion: 'AA, Def. complementarios',
                    ggbCommands: []
                },
                {
                    num: 4,
                    afirmacion: 'Como $m\\beta = 90^\\circ - m\\alpha < 90^\\circ$, el complemento $\\beta$ también es agudo.',
                    justificacion: 'Paso 1, Def. ángulo agudo',
                    ggbCommands: []
                }
            ],
            verificacionDinamica: [
                { label: 'm(α) (°)', expr: 'angA / 1°' },
                { label: 'm(β) (°)', expr: 'angB / 1°' },
                { label: 'α + β (°)', expr: '(angA + angB) / 1°' }
            ],
            segundaVia: null
        },

        // ==================== CAPÍTULO 6 (§2) ====================
        {
            id: 'T2.4',
            capitulo: 'cap6',
            pagina: 34,
            titulo: 'Criterio ALA (Ángulo–Lado–Ángulo)',
            metodo: 'CON',
            metodoNombre: 'Constructiva y auxiliares',
            formaLogica: '$p \\Rightarrow q$',
            enunciado: 'Si $\\angle A \\cong \\angle D$, $AB = DE$ y $\\angle B \\cong \\angle E$, entonces $\\triangle ABC \\cong \\triangle DEF$.',
            hipotesis: '$\\angle A \\cong \\angle D$, $AB = DE$, $\\angle B \\cong \\angle E$.',
            tesis: '$\\triangle ABC \\cong \\triangle DEF$.',
            estrategia: 'Solo disponemos del axioma LAL: construimos un punto auxiliar $C\' \\in \\overrightarrow{AC}$ con $AC\' = DF$ que activa LAL, y luego demostramos por unicidad que $C\' = C$.',
            coordSystem: [-6, 8, -3, 5.5],
            baseCommands: [
                'A = (-5, -1)',
                'B = (-1, -1)',
                'C = (-2.2, 3.2)',
                'tri1 = Polygon(A, B, C)',
                'D = (2, -1)',
                'E = D + (B - A)',
                'F = D + (C - A)',
                'tri2 = Polygon(D, E, F)'
            ],
            baseStyles: {
                tri1: { color: [37, 99, 235] },
                tri2: { color: [124, 58, 237] }
            },
            pasos: [
                {
                    num: 1,
                    afirmacion: 'Sobre el rayo $\\overrightarrow{AC}$ construimos el punto $C\'$ tal que $AC\' = DF$.',
                    justificacion: 'T1.5',
                    ggbCommands: [
                        'rAC = Ray(A, C)',
                        'cDF = Circle(A, Distance(D, F))',
                        'Cp = Intersect(rAC, cDF)'
                    ],
                    styles: {
                        rAC: { color: [148, 163, 184], lineStyle: 2 },
                        cDF: { color: [16, 185, 129], lineStyle: 1 },
                        Cp: { color: [220, 38, 38] }
                    }
                },
                {
                    num: 2,
                    afirmacion: 'Entonces $\\triangle ABC\' \\cong \\triangle DEF$ (tienen $AB = DE$, $\\angle BAC\' \\cong \\angle D$ y $AC\' = DF$).',
                    justificacion: 'LAL',
                    ggbCommands: ['sBCp = Segment(B, Cp)'],
                    styles: { sBCp: { color: [16, 185, 129], thickness: 4 } }
                },
                {
                    num: 3,
                    afirmacion: 'De la congruencia anterior, $\\angle ABC\' \\cong \\angle E \\cong \\angle ABC$.',
                    justificacion: 'Paso 2, hipótesis',
                    ggbCommands: ['angB = Angle(C, B, A)', 'angE = Angle(F, E, D)'],
                    styles: { angB: { color: [217, 119, 6] }, angE: { color: [217, 119, 6] } }
                },
                {
                    num: 4,
                    afirmacion: 'Como $C\'$ y $C$ están del mismo lado de $\\overleftrightarrow{AB}$, por unicidad del transportador $\\overrightarrow{BC\'} = \\overrightarrow{BC}$.',
                    justificacion: '$C\' \\in \\overrightarrow{AC}$, SP; unicidad de T',
                    ggbCommands: []
                },
                {
                    num: 5,
                    afirmacion: '$C\'$ pertenece a $\\overleftrightarrow{AC}$ y a $\\overleftrightarrow{BC}$, rectas distintas que se cortan solo en $C$; luego $C\' = C$.',
                    justificacion: 'T1.1',
                    ggbCommands: []
                },
                {
                    num: 6,
                    afirmacion: 'Sustituyendo $C\' = C$ en el paso 2: $\\triangle ABC \\cong \\triangle DEF$.',
                    justificacion: 'Pasos 2, 5',
                    ggbCommands: []
                }
            ],
            verificacionDinamica: [
                { label: 'Distancia C a C\'', expr: 'Distance(C, Cp)' },
                { label: 'Área △ABC', expr: 'Area(tri1)' },
                { label: 'Área △DEF', expr: 'Area(tri2)' }
            ],
            segundaVia: 'RA: si $AC \\neq DF$, por ejemplo $AC > DF$, el punto $C\'$ con $AC\' = DF$ queda entre $A$ y $C$, y LAL da $\\angle ABC\' \\cong \\angle E \\cong \\angle ABC$ con $C\'$ interior a $\\angle ABC$: contradice TI.'
        },

        {
            id: 'T2.12',
            capitulo: 'cap6',
            pagina: 37,
            titulo: 'Existe la perpendicular desde un punto exterior',
            metodo: 'CON',
            metodoNombre: 'Constructiva y auxiliares',
            formaLogica: '$\\exists$',
            enunciado: 'Si $P \\notin \\ell$, existe una recta que pasa por $P$ y es perpendicular a $\\ell$.',
            hipotesis: '$P \\notin \\ell$.',
            tesis: '$\\exists\\, m \\ni P$ con $m \\perp \\ell$.',
            estrategia: 'Se refleja $P$ al otro lado de $\\ell$ copiando el ángulo $\\angle BAP$ y la distancia $AP$ para obtener $Q$; la recta $\\overleftrightarrow{PQ}$ es la perpendicular buscada.',
            coordSystem: [-6, 6, -5, 5],
            baseCommands: [
                'A = (-3.5, 0)',
                'B = (4, 0)',
                'l = Line(A, B)',
                'P = (0.8, 3.2)'
            ],
            baseStyles: {
                l: { color: [37, 99, 235], thickness: 3 },
                P: { color: [220, 38, 38] }
            },
            pasos: [
                {
                    num: 1,
                    afirmacion: 'Tomamos $A, B \\in \\ell$; construimos $Q$ al otro lado de $\\ell$ con $\\angle BAQ \\cong \\angle BAP$ y $AQ = AP$.',
                    justificacion: 'I2, T, T1.5',
                    ggbCommands: [
                        'Q = Reflect(P, l)',
                        'sAP = Segment(A, P)',
                        'sAQ = Segment(A, Q)'
                    ],
                    styles: {
                        Q: { color: [16, 185, 129] },
                        sAP: { color: [217, 119, 6], lineStyle: 1, thickness: 2 },
                        sAQ: { color: [217, 119, 6], lineStyle: 1, thickness: 2 }
                    }
                },
                {
                    num: 2,
                    afirmacion: 'Como $P$ y $Q$ están en semiplanos opuestos respecto de $\\ell$, el segmento $\\overline{PQ}$ corta a $\\ell$ en un punto $R$.',
                    justificacion: 'SP (separación del plano)',
                    ggbCommands: [
                        'mPQ = Line(P, Q)',
                        'R = Intersect(mPQ, l)'
                    ],
                    styles: {
                        mPQ: { color: [16, 185, 129], thickness: 4 },
                        R: { color: [220, 38, 38] }
                    }
                },
                {
                    num: 3,
                    afirmacion: 'Si $R = A$, $\\angle BAP$ y $\\angle BAQ$ son congruentes y forman par lineal, luego son rectos.',
                    justificacion: 'PL, Def. ángulo recto',
                    ggbCommands: []
                },
                {
                    num: 4,
                    afirmacion: 'Si $R \\neq A$, los triángulos $\\triangle PAR \\cong \\triangle QAR$ ($AP = AQ$, $\\angle PAR \\cong \\angle QAR$, $AR$ común).',
                    justificacion: 'LAL',
                    ggbCommands: [
                        'tri1 = Polygon(P, A, R)',
                        'tri2 = Polygon(Q, A, R)'
                    ],
                    styles: {
                        tri1: { color: [124, 58, 237] },
                        tri2: { color: [16, 185, 129] }
                    }
                },
                {
                    num: 5,
                    afirmacion: 'Luego $\\angle PRA \\cong \\angle QRA$, que forman un par lineal; por tanto ambos miden $90^\\circ$.',
                    justificacion: 'Paso 4, PL',
                    ggbCommands: ['angPRB = Angle(B, R, P)'],
                    styles: { angPRB: { color: [220, 38, 38] } }
                },
                {
                    num: 6,
                    afirmacion: 'En ambos casos $\\overleftrightarrow{PQ} \\perp \\ell$ y pasa por $P$.',
                    justificacion: 'Def. perpendicular',
                    ggbCommands: []
                }
            ],
            verificacionDinamica: [
                { label: 'AP', expr: 'Distance(A, P)' },
                { label: 'AQ', expr: 'Distance(A, Q)' },
                { label: 'm∠BRP (°)', expr: 'angPRB / 1°' }
            ],
            segundaVia: null
        },

        {
            id: 'T2.19',
            capitulo: 'cap6',
            pagina: 40,
            titulo: 'Duplicar la mediana',
            metodo: 'CON',
            metodoNombre: 'Constructiva y auxiliares',
            formaLogica: '$p \\Rightarrow q$',
            enunciado: 'Sea $M$ el punto medio de $\\overline{BC}$ y $A\'$ el punto con $A\\text{-}M\\text{-}A\'$ y $MA\' = MA$. Entonces $CA\' = BA$, $\\angle MCA\' \\cong \\angle MBA$ y $\\angle MA\'C \\cong \\angle MAB$.',
            hipotesis: '$M$ punto medio de $\\overline{BC}$; $A\\text{-}M\\text{-}A\'$, $MA\' = MA$.',
            tesis: '$CA\' = BA$; $\\angle MCA\' \\cong \\angle MBA$; $\\angle MA\'C \\cong \\angle MAB$.',
            estrategia: 'Construcción auxiliar clásica que aparecerá una y otra vez en el libro: los ángulos opuestos por el vértice en $M$ producen congruencia por LAL.',
            coordSystem: [-6, 6, -5, 5],
            baseCommands: [
                'A = (-1.5, 3.4)',
                'B = (-4, -0.5)',
                'C = (3.5, -0.5)',
                'tri = Polygon(A, B, C)',
                'M = Midpoint(B, C)',
                'sAM = Segment(A, M)'
            ],
            baseStyles: {
                tri: { color: [37, 99, 235] },
                sAM: { color: [217, 119, 6], thickness: 3 }
            },
            pasos: [
                {
                    num: 1,
                    afirmacion: 'Duplicamos la mediana: sea $A\'$ en la prolongación de $\\overline{AM}$ tal que $A\\text{-}M\\text{-}A\'$ y $MA\' = MA$; trazamos $\\overline{CA\'}$. Los ángulos $\\angle AMB \\cong \\angle A\'MC$ son opuestos por el vértice.',
                    justificacion: 'T1.5, T1.15 (opuestos por el vértice)',
                    ggbCommands: [
                        'Ap = Reflect(A, M)',
                        'sMAp = Segment(M, Ap)',
                        'sCAp = Segment(C, Ap)',
                        'ang1 = Angle(A, M, B)',
                        'ang2 = Angle(Ap, M, C)'
                    ],
                    styles: {
                        Ap: { color: [220, 38, 38] },
                        sMAp: { color: [16, 185, 129], lineStyle: 1, thickness: 3 },
                        sCAp: { color: [16, 185, 129], thickness: 3 },
                        ang1: { color: [217, 119, 6] },
                        ang2: { color: [217, 119, 6] }
                    }
                },
                {
                    num: 2,
                    afirmacion: 'Se cumple $\\triangle AMB \\cong \\triangle A\'MC$ ($MA = MA\'$, $\\angle AMB \\cong \\angle A\'MC$, $MB = MC$).',
                    justificacion: 'LAL: $MA = MA\'$, paso 1, $MB = MC$',
                    ggbCommands: [
                        'triL = Polygon(A, M, B)',
                        'triR = Polygon(Ap, M, C)'
                    ],
                    styles: {
                        triL: { color: [124, 58, 237] },
                        triR: { color: [16, 185, 129] }
                    }
                },
                {
                    num: 3,
                    afirmacion: 'Por correspondencia de triángulos congruentes: $CA\' = BA$, $\\angle MCA\' \\cong \\angle MBA$ y $\\angle MA\'C \\cong \\angle MAB$.',
                    justificacion: 'Paso 2 (Def. congruencia)',
                    ggbCommands: []
                }
            ],
            verificacionDinamica: [
                { label: 'BA', expr: 'Distance(B, A)' },
                { label: 'CA\'', expr: 'Distance(C, Ap)' },
                { label: 'MA = MA\'', expr: 'Distance(M, Ap)' }
            ],
            segundaVia: null
        },

        {
            id: 'T2.20',
            capitulo: 'cap6',
            pagina: 40,
            titulo: 'Mediana que es bisectriz',
            metodo: 'CON',
            metodoNombre: 'Constructiva y auxiliares',
            formaLogica: '$p \\Rightarrow q$',
            enunciado: 'Si en $\\triangle ABC$ la mediana $\\overline{AM}$ es también bisectriz de $\\angle A$, el triángulo es isósceles con $AB = AC$.',
            hipotesis: '$M$ punto medio de $\\overline{BC}$; $\\angle BAM \\cong \\angle CAM$.',
            tesis: '$AB = AC$.',
            estrategia: 'Con la mediana y la bisectriz no hay LAL directo (el ángulo igual no está entre los lados conocidos). Al duplicar la mediana aparece un triángulo isósceles $\\triangle ACA\'$.',
            coordSystem: [-6, 6, -5, 5],
            baseCommands: [
                'A = (0, 3.6)',
                'B = (-3, -0.5)',
                'C = (3, -0.5)',
                'tri = Polygon(A, B, C)',
                'M = Midpoint(B, C)',
                'sAM = Segment(A, M)'
            ],
            baseStyles: {
                tri: { color: [37, 99, 235] },
                sAM: { color: [217, 119, 6], thickness: 3 }
            },
            pasos: [
                {
                    num: 1,
                    afirmacion: 'Duplicamos la mediana: sea $A\'$ con $A\\text{-}M\\text{-}A\'$ y $MA\' = MA$. Por T2.19, $CA\' = AB$ y $\\angle MA\'C \\cong \\angle MAB$.',
                    justificacion: 'T2.19 (duplicar la mediana)',
                    ggbCommands: [
                        'Ap = Reflect(A, M)',
                        'sMAp = Segment(M, Ap)',
                        'sCAp = Segment(C, Ap)'
                    ],
                    styles: {
                        Ap: { color: [220, 38, 38] },
                        sMAp: { color: [16, 185, 129], lineStyle: 1, thickness: 3 },
                        sCAp: { color: [16, 185, 129], thickness: 3 }
                    }
                },
                {
                    num: 2,
                    afirmacion: 'Por hipótesis de bisectriz, $\\angle MAB \\cong \\angle MAC$.',
                    justificacion: 'Hipótesis',
                    ggbCommands: [
                        'ang1 = Angle(B, A, M)',
                        'ang2 = Angle(M, A, C)'
                    ],
                    styles: { ang1: { color: [217, 119, 6] }, ang2: { color: [217, 119, 6] } }
                },
                {
                    num: 3,
                    afirmacion: 'En el triángulo $\\triangle ACA\'$: $\\angle CA\'A = \\angle MA\'C \\cong \\angle MAB \\cong \\angle MAC = \\angle CAA\'$.',
                    justificacion: 'Pasos 1, 2 (transitividad)',
                    ggbCommands: [
                        'triIso = Polygon(A, C, Ap)',
                        'angAp = Angle(C, Ap, A)'
                    ],
                    styles: {
                        triIso: { color: [124, 58, 237] },
                        angAp: { color: [220, 38, 38] }
                    }
                },
                {
                    num: 4,
                    afirmacion: 'Como $\\triangle ACA\'$ tiene dos ángulos congruentes, es isósceles: $CA = CA\'$.',
                    justificacion: 'T2.5 (recíproco del isósceles)',
                    ggbCommands: []
                },
                {
                    num: 5,
                    afirmacion: 'Por tanto $AB = CA\' = CA$.',
                    justificacion: 'Pasos 1, 4 (sustitución)',
                    ggbCommands: []
                }
            ],
            verificacionDinamica: [
                { label: 'AB', expr: 'Distance(A, B)' },
                { label: 'AC', expr: 'Distance(A, C)' },
                { label: 'CA\'', expr: 'Distance(C, Ap)' }
            ],
            segundaVia: null
        },

        {
            id: 'T2.31',
            capitulo: 'cap6',
            pagina: 44,
            titulo: 'Cuadrilátero con lados opuestos congruentes',
            metodo: 'CON',
            metodoNombre: 'Constructiva y auxiliares',
            formaLogica: '$p \\Rightarrow q_1 \\land q_2$',
            enunciado: 'En un cuadrilátero convexo $ABCD$ con $AB = CD$ y $BC = DA$, los ángulos opuestos son congruentes ($\\angle A \\cong \\angle C$ y $\\angle B \\cong \\angle D$).',
            hipotesis: '$ABCD$ convexo; $AB = CD$; $BC = DA$.',
            tesis: '$\\angle A \\cong \\angle C$ y $\\angle B \\cong \\angle D$.',
            estrategia: 'La diagonal auxiliar $\\overline{BD}$ parte el cuadrilátero en dos triángulos con tres lados correspondientes iguales (criterio LLL).',
            coordSystem: [-5.5, 6, -2.5, 4.5],
            baseCommands: [
                'A = (-3.5, -1)',
                'B = (2, -1)',
                'D = (-1.8, 2.8)',
                'C = B + (D - A)',
                'quad = Polygon(A, B, C, D)'
            ],
            baseStyles: {
                quad: { color: [37, 99, 235] }
            },
            pasos: [
                {
                    num: 1,
                    afirmacion: 'Trazamos la diagonal auxiliar $\\overline{BD}$. Entonces $\\triangle ABD \\cong \\triangle CDB$ ($AB = CD$, $BD$ común, $DA = BC$).',
                    justificacion: 'T2.9 (LLL)',
                    ggbCommands: [
                        'diagBD = Segment(B, D)',
                        'tri1 = Polygon(A, B, D)',
                        'tri2 = Polygon(C, D, B)'
                    ],
                    styles: {
                        diagBD: { color: [16, 185, 129], lineStyle: 1, thickness: 4 },
                        tri1: { color: [124, 58, 237] },
                        tri2: { color: [16, 185, 129] }
                    }
                },
                {
                    num: 2,
                    afirmacion: 'Por ángulos correspondientes de la congruencia: $\\angle A \\cong \\angle C$.',
                    justificacion: 'Paso 1',
                    ggbCommands: [
                        'angA = Angle(B, A, D)',
                        'angC = Angle(D, C, B)'
                    ],
                    styles: { angA: { color: [220, 38, 38] }, angC: { color: [220, 38, 38] } }
                },
                {
                    num: 3,
                    afirmacion: 'También $\\angle ABD \\cong \\angle CDB$ y $\\angle ADB \\cong \\angle CBD$.',
                    justificacion: 'Paso 1',
                    ggbCommands: []
                },
                {
                    num: 4,
                    afirmacion: 'Como $ABCD$ es convexo, la diagonal es interior: $m\\angle B = m\\angle ABD + m\\angle DBC$ y $m\\angle D = m\\angle CDB + m\\angle BDA$.',
                    justificacion: 'AA (convexo)',
                    ggbCommands: [
                        'angB = Angle(C, B, A)',
                        'angD = Angle(A, D, C)'
                    ],
                    styles: { angB: { color: [217, 119, 6] }, angD: { color: [217, 119, 6] } }
                },
                {
                    num: 5,
                    afirmacion: 'Sumando las igualdades del paso 3 en el paso 4: $\\angle B \\cong \\angle D$.',
                    justificacion: 'Pasos 3, 4',
                    ggbCommands: []
                }
            ],
            verificacionDinamica: [
                { label: 'm∠A (°)', expr: 'angA / 1°' },
                { label: 'm∠C (°)', expr: 'angC / 1°' },
                { label: 'm∠B (°)', expr: 'angB / 1°' },
                { label: 'm∠D (°)', expr: 'angD / 1°' }
            ],
            segundaVia: null
        },

        // ==================== CAPÍTULO 7 (§3) ====================
        {
            id: 'T3.2',
            capitulo: 'cap7',
            pagina: 57,
            titulo: 'Teorema del ángulo externo',
            metodo: 'CON',
            metodoNombre: 'Constructiva y auxiliares',
            formaLogica: '$p \\Rightarrow q_1 \\land q_2$',
            enunciado: 'Un ángulo externo de un triángulo es mayor que cada uno de los ángulos interiores no adyacentes.',
            hipotesis: '$\\triangle ABC$; $B\\text{-}C\\text{-}D$.',
            tesis: '$\\angle ACD > \\angle A$ y $\\angle ACD > \\angle B$.',
            estrategia: 'No usa el postulado de las paralelas. Se duplica la mediana desde $B$ hacia el punto medio $E$ de $\\overline{AC}$: aparece una copia de $\\angle A$ estrictamente contenida dentro del ángulo externo $\\angle ACD$.',
            coordSystem: [-5, 8, -2.5, 5.5],
            baseCommands: [
                'A = (0, 3.6)',
                'B = (-3.5, -1)',
                'C = (2, -1)',
                'D = (6.5, -1)',
                'tri = Polygon(A, B, C)',
                'rCD = Ray(C, D)'
            ],
            baseStyles: {
                tri: { color: [37, 99, 235] },
                rCD: { color: [37, 99, 235], thickness: 3 }
            },
            pasos: [
                {
                    num: 1,
                    afirmacion: 'Sea $E$ el punto medio de $\\overline{AC}$ y construimos $F$ tal que $B\\text{-}E\\text{-}F$ con $EF = EB$.',
                    justificacion: 'T1.6, T1.5',
                    ggbCommands: [
                        'E = Midpoint(A, C)',
                        'F = Reflect(B, E)',
                        'sBF = Segment(B, F)',
                        'sCF = Segment(C, F)'
                    ],
                    styles: {
                        E: { color: [217, 119, 6] },
                        F: { color: [220, 38, 38] },
                        sBF: { color: [16, 185, 129], lineStyle: 1, thickness: 3 },
                        sCF: { color: [16, 185, 129], thickness: 3 }
                    }
                },
                {
                    num: 2,
                    afirmacion: 'Entonces $\\triangle AEB \\cong \\triangle CEF$, de donde $\\angle BAE \\cong \\angle FCE$.',
                    justificacion: 'LAL con T1.15 (como en T2.19)',
                    ggbCommands: [
                        'tri1 = Polygon(A, E, B)',
                        'tri2 = Polygon(C, E, F)',
                        'angA = Angle(B, A, C)',
                        'angACF = Angle(F, C, A)'
                    ],
                    styles: {
                        tri1: { color: [124, 58, 237] },
                        tri2: { color: [16, 185, 129] },
                        angA: { color: [217, 119, 6] },
                        angACF: { color: [217, 119, 6] }
                    }
                },
                {
                    num: 3,
                    afirmacion: 'El punto $F$ queda en el interior del ángulo externo $\\angle ACD$.',
                    justificacion: 'SP ($F$ y $D$ del lado opuesto a $B$ respecto de $\\overleftrightarrow{AC}$; $F$ y $A$ del mismo lado de $\\overleftrightarrow{BC}$)',
                    ggbCommands: ['angExt = Angle(D, C, A)'],
                    styles: { angExt: { color: [220, 38, 38] } }
                },
                {
                    num: 4,
                    afirmacion: 'Por adición de ángulos: $m\\angle ACD = m\\angle ACF + m\\angle FCD > m\\angle ACF = m\\angle A$.',
                    justificacion: 'AA, paso 2',
                    ggbCommands: []
                },
                {
                    num: 5,
                    afirmacion: 'Para $\\angle B$: prolongando $\\overline{AC}$ más allá de $C$ hasta $G$ y repitiendo el argumento con el punto medio de $\\overline{BC}$, se obtiene $\\angle BCG > \\angle B$.',
                    justificacion: 'Pasos 1–4 cambiando los papeles',
                    ggbCommands: []
                },
                {
                    num: 6,
                    afirmacion: 'Como $\\angle ACD \\cong \\angle BCG$ (opuestos por el vértice), resulta $\\angle ACD > \\angle B$.',
                    justificacion: 'T1.15',
                    ggbCommands: []
                }
            ],
            verificacionDinamica: [
                { label: 'm∠A (°)', expr: 'angA / 1°' },
                { label: 'm∠ACF (°)', expr: 'angACF / 1°' },
                { label: 'm∠ACD externo (°)', expr: 'angExt / 1°' }
            ],
            segundaVia: 'RA (idea de Euclides I.16 vista al revés): si fuera $m\\angle ACD \\le m\\angle A$, el rayo que forma con $\\overrightarrow{CA}$ el ángulo $\\angle A$ quedaría fuera del ángulo externo, contradiciendo el paso 3.'
        },

        {
            id: 'T3.8',
            capitulo: 'cap7',
            pagina: 59,
            titulo: 'Existencia de paralelas sin el quinto postulado',
            metodo: 'CON',
            metodoNombre: 'Constructiva y auxiliares',
            formaLogica: '$\\exists$',
            enunciado: 'Por un punto $P \\notin \\ell$ pasa al menos una recta que no corta a $\\ell$.',
            hipotesis: '$P \\notin \\ell$.',
            tesis: '$\\exists\\, n \\ni P$ con $n \\cap \\ell = \\emptyset$.',
            estrategia: 'Se construye la perpendicular a la perpendicular. Esto demuestra existencia en geometría neutra; la unicidad requerirá el postulado P (§4).',
            coordSystem: [-6, 6, -3, 5.5],
            baseCommands: [
                'A = (-4.5, -1)',
                'B = (4.5, -0.5)',
                'l = Line(A, B)',
                'P = (0.5, 3)'
            ],
            baseStyles: {
                l: { color: [37, 99, 235], thickness: 3 },
                P: { color: [220, 38, 38] }
            },
            pasos: [
                {
                    num: 1,
                    afirmacion: 'Trazamos la perpendicular $m$ a $\\ell$ que pasa por $P$ (pie $H \\in \\ell$).',
                    justificacion: 'T3.6 (existencia y unicidad de la perpendicular desde punto exterior)',
                    ggbCommands: [
                        'm = PerpendicularLine(P, l)',
                        'H = Intersect(m, l)',
                        'ang1 = Angle(B, H, P)'
                    ],
                    styles: {
                        m: { color: [217, 119, 6], lineStyle: 1, thickness: 3 },
                        H: { color: [217, 119, 6] },
                        ang1: { color: [217, 119, 6] }
                    }
                },
                {
                    num: 2,
                    afirmacion: 'Trazamos la perpendicular $n$ a $m$ que pasa por $P$.',
                    justificacion: 'T1.23 (perpendicular por un punto de una recta)',
                    ggbCommands: [
                        'n = PerpendicularLine(P, m)',
                        'Q = P + (B - A)',
                        'ang2 = Angle(H, P, Q)'
                    ],
                    styles: {
                        n: { color: [16, 185, 129], thickness: 4 },
                        Q: { visible: false },
                        ang2: { color: [16, 185, 129] }
                    }
                },
                {
                    num: 3,
                    afirmacion: '$\\ell$ y $n$ son dos rectas distintas ($P \\in n$, $P \\notin \\ell$), ambas perpendiculares a la misma recta $m$.',
                    justificacion: 'Pasos 1, 2',
                    ggbCommands: []
                },
                {
                    num: 4,
                    afirmacion: 'Dos perpendiculares a una misma recta no se cortan (si se cortaran en $X$, habría dos perpendiculares a $m$ desde $X$): $n \\cap \\ell = \\emptyset$.',
                    justificacion: 'T3.7',
                    ggbCommands: []
                }
            ],
            verificacionDinamica: [
                { label: 'm∠BHP (°)', expr: 'ang1 / 1°' },
                { label: 'm∠HPQ (°)', expr: 'ang2 / 1°' }
            ],
            segundaVia: null
        },

        {
            id: 'T3.17',
            capitulo: 'cap7',
            pagina: 62,
            titulo: 'A mayor lado, mayor ángulo',
            metodo: 'CON',
            metodoNombre: 'Constructiva y auxiliares',
            formaLogica: '$p \\Rightarrow q$',
            enunciado: 'Si en $\\triangle ABC$ se tiene $AB > AC$, entonces $\\angle C > \\angle B$.',
            hipotesis: '$AB > AC$.',
            tesis: '$m\\angle ACB > m\\angle ABC$.',
            estrategia: 'Se recorta sobre el lado mayor $\\overline{AB}$ un segmento $\\overline{AD}$ igual al lado menor $\\overline{AC}$: el triángulo isósceles $\\triangle ADC$ que aparece pone en juego el teorema del ángulo externo.',
            coordSystem: [-5, 6, -2.5, 5],
            baseCommands: [
                'A = (-3.5, -1)',
                'B = (4.5, -1)',
                'C = (-1.2, 2.8)',
                'tri = Polygon(A, B, C)'
            ],
            baseStyles: {
                tri: { color: [37, 99, 235] }
            },
            pasos: [
                {
                    num: 1,
                    afirmacion: 'Como $AC < AB$, construimos el punto $D$ con $A\\text{-}D\\text{-}B$ tal que $AD = AC$ (intersección de $\\overline{AB}$ con la circunferencia de centro $A$ y radio $AC$).',
                    justificacion: 'T1.5, hipótesis $AC < AB$',
                    ggbCommands: [
                        'cAC = Circle(A, C)',
                        'D = Intersect(Segment(A, B), cAC)',
                        'sCD = Segment(C, D)'
                    ],
                    styles: {
                        cAC: { color: [148, 163, 184], lineStyle: 2, thickness: 1 },
                        D: { color: [220, 38, 38] },
                        sCD: { color: [16, 185, 129], thickness: 4 }
                    }
                },
                {
                    num: 2,
                    afirmacion: 'El triángulo $\\triangle ADC$ es isósceles ($AD = AC$), por tanto $\\angle ADC \\cong \\angle ACD$.',
                    justificacion: 'T2.2 en $\\triangle ADC$',
                    ggbCommands: [
                        'triIso = Polygon(A, D, C)',
                        'angADC = Angle(C, D, A)',
                        'angACD = Angle(A, C, D)'
                    ],
                    styles: {
                        triIso: { color: [16, 185, 129] },
                        angADC: { color: [217, 119, 6] },
                        angACD: { color: [217, 119, 6] }
                    }
                },
                {
                    num: 3,
                    afirmacion: 'Como $D$ está en el interior de $\\angle ACB$, se cumple $m\\angle ACB > m\\angle ACD$.',
                    justificacion: 'AA, $D$ interior de $\\angle ACB$',
                    ggbCommands: ['angC = Angle(A, C, B)'],
                    styles: { angC: { color: [220, 38, 38] } }
                },
                {
                    num: 4,
                    afirmacion: 'En $\\triangle DBC$, $\\angle ADC$ es ángulo externo en $D$, por lo que $m\\angle ADC > m\\angle B$.',
                    justificacion: 'T3.2 (ángulo externo de $\\triangle DBC$ en $D$)',
                    ggbCommands: ['angB = Angle(C, B, A)'],
                    styles: { angB: { color: [37, 99, 235] } }
                },
                {
                    num: 5,
                    afirmacion: 'Encadenando: $m\\angle ACB > m\\angle ACD = m\\angle ADC > m\\angle ABC$.',
                    justificacion: 'Pasos 2–4 (transitividad)',
                    ggbCommands: []
                }
            ],
            verificacionDinamica: [
                { label: 'AB', expr: 'Distance(A, B)' },
                { label: 'AC = AD', expr: 'Distance(A, C)' },
                { label: 'm∠ACB (°)', expr: 'angC / 1°' },
                { label: 'm∠ABC (°)', expr: 'angB / 1°' }
            ],
            segundaVia: null
        },

        {
            id: 'T3.23',
            capitulo: 'cap7',
            pagina: 65,
            titulo: 'Desigualdad triangular',
            metodo: 'CON',
            metodoNombre: 'Constructiva y auxiliares',
            formaLogica: '$p \\Rightarrow q$',
            enunciado: 'En todo triángulo $\\triangle ABC$, se cumple $AB + BC > AC$.',
            hipotesis: '$\\triangle ABC$.',
            tesis: '$AB + BC > AC$.',
            estrategia: 'Se «endereza» el camino quebrado $A \\to B \\to C$ prolongando $\\overline{AB}$ hasta $D$ con $BD = BC$; el triángulo isósceles $\\triangle BCD$ permite comparar ángulos en $\\triangle ACD$.',
            coordSystem: [-5, 6, -2.5, 6.5],
            baseCommands: [
                'A = (-3.5, -1)',
                'B = (-1, 2.2)',
                'C = (3.5, -1)',
                'tri = Polygon(A, B, C)'
            ],
            baseStyles: {
                tri: { color: [37, 99, 235] }
            },
            pasos: [
                {
                    num: 1,
                    afirmacion: 'Prolongamos $\\overline{AB}$ más allá de $B$ hasta $D$ con $A\\text{-}B\\text{-}D$ y $BD = BC$; así $AD = AB + BC$.',
                    justificacion: 'T1.5, E',
                    ggbCommands: [
                        'rAB = Ray(A, B)',
                        'cBC = Circle(B, C)',
                        'D = Intersect(Ray(B, B + (B - A)), cBC)',
                        'sBD = Segment(B, D)',
                        'sCD = Segment(C, D)'
                    ],
                    styles: {
                        rAB: { visible: false },
                        cBC: { color: [148, 163, 184], lineStyle: 2, thickness: 1 },
                        D: { color: [220, 38, 38] },
                        sBD: { color: [16, 185, 129], lineStyle: 1, thickness: 4 },
                        sCD: { color: [16, 185, 129], thickness: 3 }
                    }
                },
                {
                    num: 2,
                    afirmacion: 'Como $BD = BC$, el triángulo $\\triangle BCD$ es isósceles: $\\angle BCD \\cong \\angle BDC$.',
                    justificacion: 'T2.2 en $\\triangle BCD$',
                    ggbCommands: [
                        'angBDC = Angle(B, D, C)',
                        'angBCD = Angle(D, C, B)'
                    ],
                    styles: {
                        angBDC: { color: [217, 119, 6] },
                        angBCD: { color: [217, 119, 6] }
                    }
                },
                {
                    num: 3,
                    afirmacion: 'Como $B$ está en el interior de $\\angle ACD$, se cumple $m\\angle ACD > m\\angle BCD$.',
                    justificacion: 'AA, $B$ interior de $\\angle ACD$',
                    ggbCommands: ['angACD = Angle(D, C, A)'],
                    styles: { angACD: { color: [220, 38, 38] } }
                },
                {
                    num: 4,
                    afirmacion: 'En $\\triangle ACD$: $\\angle ACD > \\angle BCD \\cong \\angle ADC$.',
                    justificacion: 'Pasos 2, 3',
                    ggbCommands: []
                },
                {
                    num: 5,
                    afirmacion: 'A mayor ángulo se opone mayor lado: $AD > AC$, es decir, $AB + BC > AC$.',
                    justificacion: 'T3.18, paso 1',
                    ggbCommands: []
                }
            ],
            verificacionDinamica: [
                { label: 'AB + BC (= AD)', expr: 'Distance(A, D)' },
                { label: 'AC', expr: 'Distance(A, C)' }
            ],
            segundaVia: 'DIR con la perpendicular: si $H$ es el pie de la perpendicular desde $B$ a $\\overleftrightarrow{AC}$, entonces $AB \\ge AH$ y $BC \\ge HC$ (T3.21), y $AH + HC \\ge AC$ (R); al menos una desigualdad es estricta.'
        },

        {
            id: 'T3.28',
            capitulo: 'cap7',
            pagina: 66,
            titulo: 'La mediana es menor que la semisuma de los lados',
            metodo: 'CON',
            metodoNombre: 'Constructiva y auxiliares',
            formaLogica: '$p \\Rightarrow q$',
            enunciado: 'Si $\\overline{AM}$ es la mediana desde $A$ de $\\triangle ABC$, entonces $AM < \\frac{1}{2}(AB + AC)$.',
            hipotesis: '$M$ punto medio de $\\overline{BC}$.',
            tesis: '$2AM < AB + AC$.',
            estrategia: 'Duplicar la mediana $\\overline{AM}$ hasta $A\'$ convierte $2AM$ en un lado de $\\triangle ACA\'$ donde aplicar la desigualdad triangular.',
            coordSystem: [-5.5, 6, -5, 4.5],
            baseCommands: [
                'A = (-1, 3.2)',
                'B = (-4, -0.6)',
                'C = (3.6, -0.6)',
                'tri = Polygon(A, B, C)',
                'M = Midpoint(B, C)',
                'sAM = Segment(A, M)'
            ],
            baseStyles: {
                tri: { color: [37, 99, 235] },
                sAM: { color: [217, 119, 6], thickness: 4 }
            },
            pasos: [
                {
                    num: 1,
                    afirmacion: 'Construimos $A\'$ con $A\\text{-}M\\text{-}A\'$ y $MA\' = MA$: por T2.19, $CA\' = AB$ y $AA\' = 2AM$.',
                    justificacion: 'T2.19 (duplicar la mediana)',
                    ggbCommands: [
                        'Ap = Reflect(A, M)',
                        'sMAp = Segment(M, Ap)',
                        'sCAp = Segment(C, Ap)'
                    ],
                    styles: {
                        Ap: { color: [220, 38, 38] },
                        sMAp: { color: [16, 185, 129], lineStyle: 1, thickness: 4 },
                        sCAp: { color: [16, 185, 129], thickness: 3 }
                    }
                },
                {
                    num: 2,
                    afirmacion: 'Aplicando la desigualdad triangular en $\\triangle ACA\'$: $AA\' < AC + CA\'$.',
                    justificacion: 'T3.23 (desigualdad triangular)',
                    ggbCommands: ['triAux = Polygon(A, C, Ap)'],
                    styles: { triAux: { color: [124, 58, 237] } }
                },
                {
                    num: 3,
                    afirmacion: 'Sustituyendo $AA\' = 2AM$ y $CA\' = AB$: $2AM < AC + AB$, luego $AM < \\frac{1}{2}(AB + AC)$.',
                    justificacion: 'Pasos 1, 2 (sustitución)',
                    ggbCommands: []
                }
            ],
            verificacionDinamica: [
                { label: 'AM', expr: 'Distance(A, M)' },
                { label: '(AB + AC) / 2', expr: '(Distance(A, B) + Distance(A, C)) / 2' }
            ],
            segundaVia: null
        },

        {
            id: 'T3.32',
            capitulo: 'cap7',
            pagina: 67,
            titulo: 'La bisectriz corta más del lado mayor',
            metodo: 'CON',
            metodoNombre: 'Constructiva y auxiliares',
            formaLogica: '$p \\Rightarrow q$',
            enunciado: 'Si en $\\triangle ABC$ se tiene $AB > AC$ y $\\overline{AD}$ es la bisectriz de $\\angle A$ ($D \\in \\overline{BC}$), entonces $BD > DC$.',
            hipotesis: '$AB > AC$; $\\angle BAD \\cong \\angle DAC$.',
            tesis: '$BD > DC$.',
            estrategia: 'Se refleja $C$ sobre el lado mayor $\\overline{AB}$ tomando $AE = AC$; la congruencia $\\triangle AED \\cong \\triangle ACD$ traslada $DC$ a $ED$ dentro de $\\triangle BED$.',
            coordSystem: [-5, 6, -2.5, 4.5],
            baseCommands: [
                'A = (-3.5, -1)',
                'B = (4.5, -1)',
                'C = (-1.2, 2.8)',
                'tri = Polygon(A, B, C)',
                'bis = AngleBisector(B, A, C)',
                'D = Intersect(bis, Segment(B, C))',
                'sAD = Segment(A, D)'
            ],
            baseStyles: {
                tri: { color: [37, 99, 235] },
                bis: { visible: false },
                sAD: { color: [217, 119, 6], thickness: 3 }
            },
            pasos: [
                {
                    num: 1,
                    afirmacion: 'Como $AC < AB$, construimos $E \\in \\overline{AB}$ tal que $AE = AC$ y trazamos $\\overline{ED}$.',
                    justificacion: 'T1.5, $AC < AB$',
                    ggbCommands: [
                        'cAC = Circle(A, C)',
                        'E = Intersect(Segment(A, B), cAC)',
                        'sED = Segment(E, D)'
                    ],
                    styles: {
                        cAC: { color: [148, 163, 184], lineStyle: 2, thickness: 1 },
                        E: { color: [220, 38, 38] },
                        sED: { color: [16, 185, 129], thickness: 4 }
                    }
                },
                {
                    num: 2,
                    afirmacion: '$\\triangle AED \\cong \\triangle ACD$, por lo que $ED = CD$ y $\\angle AED \\cong \\angle C$.',
                    justificacion: 'LAL ($AE = AC$, bisectriz, $AD$ común)',
                    ggbCommands: [
                        'tri1 = Polygon(A, E, D)',
                        'tri2 = Polygon(A, C, D)'
                    ],
                    styles: { tri1: { color: [16, 185, 129] }, tri2: { color: [124, 58, 237] } }
                },
                {
                    num: 3,
                    afirmacion: '$m\\angle BED = 180^\\circ - m\\angle AED = 180^\\circ - m\\angle C$.',
                    justificacion: 'PL, paso 2',
                    ggbCommands: ['angBED = Angle(B, E, D)'],
                    styles: { angBED: { color: [220, 38, 38] } }
                },
                {
                    num: 4,
                    afirmacion: 'Como la suma de dos ángulos del triángulo es menor que $180^\\circ$: $m\\angle B < 180^\\circ - m\\angle C = m\\angle BED$.',
                    justificacion: 'T3.3, paso 3',
                    ggbCommands: ['angB = Angle(C, B, A)'],
                    styles: { angB: { color: [37, 99, 235] } }
                },
                {
                    num: 5,
                    afirmacion: 'En $\\triangle BED$, a mayor ángulo se opone mayor lado: $BD > ED = CD$.',
                    justificacion: 'T3.18, paso 2',
                    ggbCommands: []
                }
            ],
            verificacionDinamica: [
                { label: 'BD', expr: 'Distance(B, D)' },
                { label: 'DC (= ED)', expr: 'Distance(D, C)' },
                { label: 'm∠BED (°)', expr: 'angBED / 1°' },
                { label: 'm∠B (°)', expr: 'angB / 1°' }
            ],
            segundaVia: null
        },

        // ==================== CAPÍTULO 8 (§4) ====================
        {
            id: 'T4.12',
            capitulo: 'cap8',
            pagina: 81,
            titulo: 'La suma de los ángulos de un triángulo es 180°',
            metodo: 'CON',
            metodoNombre: 'Constructiva y auxiliares',
            formaLogica: '$\\forall (p \\Rightarrow q)$',
            enunciado: 'En todo triángulo $\\triangle ABC$, se cumple $m\\angle A + m\\angle B + m\\angle C = 180^\\circ$.',
            hipotesis: '$\\triangle ABC$.',
            tesis: '$m\\angle A + m\\angle B + m\\angle C = 180^\\circ$.',
            estrategia: 'La paralela auxiliar por $A$ al lado opuesto $\\overline{BC}$ (única por Playfair P) «transporta» $\\angle B$ y $\\angle C$ hasta el vértice $A$, donde los tres ángulos llenan un ángulo llano.',
            coordSystem: [-6, 6, -2.5, 5.5],
            baseCommands: [
                'A = (0.4, 3.2)',
                'B = (-3.8, -1)',
                'C = (3.8, -1)',
                'tri = Polygon(A, B, C)'
            ],
            baseStyles: {
                tri: { color: [37, 99, 235] }
            },
            pasos: [
                {
                    num: 1,
                    afirmacion: 'Trazamos la recta $\\overleftrightarrow{DE}$ paralela a $\\overleftrightarrow{BC}$ por el vértice $A$, con $D$ del lado de $B$ y $E$ del lado de $C$.',
                    justificacion: 'T3.8, P (Playfair)',
                    ggbCommands: [
                        'lPar = Line(A, Segment(B, C))',
                        'D = A - 0.5 * (C - B)',
                        'E = A + 0.5 * (C - B)'
                    ],
                    styles: {
                        lPar: { color: [16, 185, 129], lineStyle: 1, thickness: 4 },
                        D: { color: [16, 185, 129] },
                        E: { color: [16, 185, 129] }
                    }
                },
                {
                    num: 2,
                    afirmacion: 'Por alternos internos entre paralelas: $\\angle DAB \\cong \\angle B$ y $\\angle EAC \\cong \\angle C$.',
                    justificacion: 'T4.5 (alternos internos)',
                    ggbCommands: [
                        'angB = Angle(C, B, A)',
                        'angDAB = Angle(D, A, B)',
                        'angC = Angle(A, C, B)',
                        'angEAC = Angle(C, A, E)'
                    ],
                    styles: {
                        angB: { color: [217, 119, 6] },
                        angDAB: { color: [217, 119, 6] },
                        angC: { color: [124, 58, 237] },
                        angEAC: { color: [124, 58, 237] }
                    }
                },
                {
                    num: 3,
                    afirmacion: 'Como $D\\text{-}A\\text{-}E$ es una recta, los tres ángulos en $A$ forman un ángulo llano: $m\\angle DAB + m\\angle BAC + m\\angle CAE = 180^\\circ$.',
                    justificacion: 'AA, PL ($D\\text{-}A\\text{-}E$)',
                    ggbCommands: ['angA = Angle(B, A, C)'],
                    styles: { angA: { color: [220, 38, 38] } }
                },
                {
                    num: 4,
                    afirmacion: 'Sustituyendo el paso 2 en el paso 3: $m\\angle B + m\\angle A + m\\angle C = 180^\\circ$.',
                    justificacion: 'Pasos 2, 3 (sustitución)',
                    ggbCommands: []
                }
            ],
            verificacionDinamica: [
                { label: 'm∠A (°)', expr: 'angA / 1°' },
                { label: 'm∠B (°)', expr: 'angB / 1°' },
                { label: 'm∠C (°)', expr: 'angC / 1°' },
                { label: 'Suma (°)', expr: '(angA + angB + angC) / 1°' }
            ],
            segundaVia: 'CON por el ángulo externo: sea $B\\text{-}C\\text{-}F$ y $\\overrightarrow{CG}$ paralela a $\\overrightarrow{BA}$ dentro de $\\angle ACF$. Entonces $\\angle ACG \\cong \\angle A$ (alternos) y $\\angle GCF \\cong \\angle B$ (correspondientes), luego $m\\angle ACF = m\\angle A + m\\angle B$ y PL da $180^\\circ$.'
        },

        {
            id: 'T4.22',
            capitulo: 'cap8',
            pagina: 85,
            titulo: 'La distancia entre paralelas es constante',
            metodo: 'CON',
            metodoNombre: 'Constructiva y auxiliares',
            formaLogica: '$p \\Rightarrow q$',
            enunciado: 'Si $\\ell \\parallel m$, todos los puntos de $m$ están a la misma distancia de $\\ell$.',
            hipotesis: '$\\ell \\parallel m$ ($\\ell \\neq m$); $P, Q \\in m$; pies $P\', Q\'$ de las perpendiculares en $\\ell$.',
            tesis: '$PP\' = QQ\'$.',
            estrategia: 'La diagonal auxiliar $\\overline{PQ\'}$ del cuadrilátero formado por las perpendiculares divide la figura en dos triángulos rectángulos congruentes por LAA.',
            coordSystem: [-6, 6, -3, 5],
            baseCommands: [
                'A = (-5, -1)',
                'B = (5, -0.5)',
                'l = Line(A, B)',
                'P = (-2.2, 2.6)',
                'm = Line(P, l)',
                'Q = P + 0.45 * (B - A)',
                'Pp = Intersect(PerpendicularLine(P, l), l)',
                'Qp = Intersect(PerpendicularLine(Q, l), l)',
                'sPPp = Segment(P, Pp)',
                'sQQp = Segment(Q, Qp)'
            ],
            baseStyles: {
                l: { color: [37, 99, 235], thickness: 3 },
                m: { color: [37, 99, 235], thickness: 3 },
                sPPp: { color: [220, 38, 38], thickness: 3 },
                sQQp: { color: [220, 38, 38], thickness: 3 }
            },
            pasos: [
                {
                    num: 1,
                    afirmacion: 'Como $\\ell \\parallel m$ y $PP\' \\perp \\ell$, $QQ\' \\perp \\ell$, también $PP\' \\perp m$ y $QQ\' \\perp m$.',
                    justificacion: 'T4.10',
                    ggbCommands: [
                        'angPp = Angle(Qp, Pp, P)',
                        'angQ = Angle(P, Q, Qp)'
                    ],
                    styles: { angPp: { color: [217, 119, 6] }, angQ: { color: [217, 119, 6] } }
                },
                {
                    num: 2,
                    afirmacion: 'Trazamos la diagonal auxiliar $\\overline{PQ\'}$. Por alternos internos de $m \\parallel \\ell$ con la transversal $\\overleftrightarrow{PQ\'}$: $\\angle PQ\'P\' \\cong \\angle Q\'PQ$.',
                    justificacion: 'T4.5',
                    ggbCommands: [
                        'dAux = Segment(P, Qp)',
                        'angAlt1 = Angle(P, Qp, Pp)',
                        'angAlt2 = Angle(Qp, P, Q)'
                    ],
                    styles: {
                        dAux: { color: [16, 185, 129], lineStyle: 1, thickness: 4 },
                        angAlt1: { color: [16, 185, 129] },
                        angAlt2: { color: [16, 185, 129] }
                    }
                },
                {
                    num: 3,
                    afirmacion: 'Resulta $\\triangle PP\'Q\' \\cong \\triangle Q\'QP$ (rectos en $P\'$ y $Q$, paso 2, hipotenusa $PQ\'$ común).',
                    justificacion: 'T3.9 (LAA)',
                    ggbCommands: [
                        'tri1 = Polygon(P, Pp, Qp)',
                        'tri2 = Polygon(Qp, Q, P)'
                    ],
                    styles: {
                        tri1: { color: [124, 58, 237] },
                        tri2: { color: [16, 185, 129] }
                    }
                },
                {
                    num: 4,
                    afirmacion: 'Por correspondencia de lados: $PP\' = Q\'Q = QQ\'$.',
                    justificacion: 'Paso 3',
                    ggbCommands: []
                }
            ],
            verificacionDinamica: [
                { label: 'Distancia PP\'', expr: 'Distance(P, Pp)' },
                { label: 'Distancia QQ\'', expr: 'Distance(Q, Qp)' }
            ],
            segundaVia: null
        },

        {
            id: 'T4.27',
            capitulo: 'cap8',
            pagina: 87,
            titulo: 'La mediana de la hipotenusa',
            metodo: 'CON',
            metodoNombre: 'Constructiva y auxiliares',
            formaLogica: '$p \\Rightarrow q$',
            enunciado: 'En un triángulo rectángulo, la mediana relativa a la hipotenusa mide la mitad de la hipotenusa.',
            hipotesis: '$\\triangle ABC$ con $\\angle C$ recto; $M$ punto medio de la hipotenusa $\\overline{AB}$.',
            tesis: '$CM = \\frac{1}{2} AB$.',
            estrategia: 'Se construye desde $C$ el rayo que forma con $\\overrightarrow{CA}$ un ángulo congruente con $\\angle A$; aparecen dos triángulos isósceles y el punto de corte $M\'$ resulta coincidir con $M$.',
            coordSystem: [-5, 6, -2.5, 5],
            baseCommands: [
                'C = (-2.5, -1)',
                'A = (3.5, -1)',
                'B = (-2.5, 3.2)',
                'tri = Polygon(A, B, C)',
                'angC = Angle(A, C, B)'
            ],
            baseStyles: {
                tri: { color: [37, 99, 235] },
                angC: { color: [220, 38, 38] }
            },
            pasos: [
                {
                    num: 1,
                    afirmacion: 'Sea $\\overrightarrow{CM\'}$ interior a $\\angle ACB$ tal que $\\angle ACM\' \\cong \\angle A$, cortando a la hipotenusa $\\overline{AB}$ en $M\'$.',
                    justificacion: 'T, T4.13 ($m\\angle A < 90^\\circ$), T3.1 (barra transversal)',
                    ggbCommands: [
                        'M = Midpoint(A, B)',
                        'sCM = Segment(C, M)',
                        'angA = Angle(B, A, C)',
                        'angACM = Angle(A, C, M)'
                    ],
                    styles: {
                        M: { color: [220, 38, 38] },
                        sCM: { color: [16, 185, 129], thickness: 4 },
                        angA: { color: [217, 119, 6] },
                        angACM: { color: [217, 119, 6] }
                    }
                },
                {
                    num: 2,
                    afirmacion: 'Como $\\angle ACM\' \\cong \\angle A$, el triángulo $\\triangle AM\'C$ es isósceles: $M\'A = M\'C$.',
                    justificacion: 'T2.5 (recíproco del isósceles)',
                    ggbCommands: ['tri1 = Polygon(A, M, C)'],
                    styles: { tri1: { color: [217, 119, 6] } }
                },
                {
                    num: 3,
                    afirmacion: 'Como los agudos de un rectángulo son complementarios: $m\\angle M\'CB = 90^\\circ - m\\angle A = m\\angle B$.',
                    justificacion: 'AA, T4.13',
                    ggbCommands: [
                        'angB = Angle(C, B, A)',
                        'angMCB = Angle(M, C, B)'
                    ],
                    styles: { angB: { color: [124, 58, 237] }, angMCB: { color: [124, 58, 237] } }
                },
                {
                    num: 4,
                    afirmacion: 'Por tanto $\\triangle BM\'C$ también es isósceles: $M\'C = M\'B$.',
                    justificacion: 'T2.5',
                    ggbCommands: ['tri2 = Polygon(B, M, C)'],
                    styles: { tri2: { color: [124, 58, 237] } }
                },
                {
                    num: 5,
                    afirmacion: 'De pasos 2 y 4: $M\'A = M\'C = M\'B$, luego $M\'$ es el único punto medio de $\\overline{AB}$ ($M\' = M$) y $CM = MA = \\frac{1}{2}AB$.',
                    justificacion: 'T1.6 (unicidad del punto medio)',
                    ggbCommands: []
                }
            ],
            verificacionDinamica: [
                { label: 'CM', expr: 'Distance(C, M)' },
                { label: 'AB / 2', expr: 'Distance(A, B) / 2' }
            ],
            segundaVia: null
        },

        {
            id: 'T4.18',
            capitulo: 'cap8',
            pagina: 83,
            titulo: 'Los ángulos de un cuadrilátero convexo suman 360°',
            metodo: 'CON',
            metodoNombre: 'Constructiva y auxiliares',
            formaLogica: '$p \\Rightarrow q$',
            enunciado: 'En todo cuadrilátero convexo $ABCD$, la suma de las medidas de sus cuatro ángulos interiores es $360^\\circ$.',
            hipotesis: '$ABCD$ cuadrilátero convexo.',
            tesis: '$m\\angle A + m\\angle B + m\\angle C + m\\angle D = 360^\\circ$.',
            estrategia: 'La diagonal auxiliar $\\overline{AC}$ divide el cuadrilátero convexo en dos triángulos cuya suma de ángulos es $180^\\circ$ cada uno.',
            coordSystem: [-5.5, 5.5, -2.5, 4.5],
            baseCommands: [
                'A = (-3.5, -1.2)',
                'B = (3.2, -1.5)',
                'C = (3.8, 2.4)',
                'D = (-2, 3.1)',
                'quad = Polygon(A, B, C, D)'
            ],
            baseStyles: {
                quad: { color: [37, 99, 235] }
            },
            pasos: [
                {
                    num: 1,
                    afirmacion: 'Trazamos la diagonal auxiliar $\\overline{AC}$: por convexidad, $C$ es interior a $\\angle DAB$ y $A$ es interior a $\\angle BCD$.',
                    justificacion: 'Def. de cuadrilátero convexo',
                    ggbCommands: ['diagAC = Segment(A, C)'],
                    styles: { diagAC: { color: [16, 185, 129], lineStyle: 1, thickness: 4 } }
                },
                {
                    num: 2,
                    afirmacion: 'Por adición de ángulos: $m\\angle A = m\\angle BAC + m\\angle CAD$ y $m\\angle C = m\\angle BCA + m\\angle ACD$.',
                    justificacion: 'AA (adición de ángulos)',
                    ggbCommands: [
                        'angA = Angle(B, A, D)',
                        'angB = Angle(C, B, A)',
                        'angC = Angle(D, C, B)',
                        'angD = Angle(A, D, C)'
                    ],
                    styles: {
                        angA: { color: [220, 38, 38] },
                        angB: { color: [217, 119, 6] },
                        angC: { color: [124, 58, 237] },
                        angD: { color: [16, 185, 129] }
                    }
                },
                {
                    num: 3,
                    afirmacion: 'En $\\triangle ABC$ y $\\triangle ACD$, los ángulos interiores de cada triángulo suman $180^\\circ$.',
                    justificacion: 'T4.12 (suma de ángulos del triángulo)',
                    ggbCommands: [
                        'tri1 = Polygon(A, B, C)',
                        'tri2 = Polygon(A, C, D)'
                    ],
                    styles: { tri1: { color: [217, 119, 6] }, tri2: { color: [16, 185, 129] } }
                },
                {
                    num: 4,
                    afirmacion: 'Sumando ambas ecuaciones y aplicando el paso 2: $m\\angle A + m\\angle B + m\\angle C + m\\angle D = 180^\\circ + 180^\\circ = 360^\\circ$.',
                    justificacion: 'Pasos 2, 3 (álgebra)',
                    ggbCommands: []
                }
            ],
            verificacionDinamica: [
                { label: 'm∠A + m∠B + m∠C + m∠D (°)', expr: '(angA + angB + angC + angD) / 1°' }
            ],
            segundaVia: null
        },

        // ==================== CAPÍTULO 9 (§5) ====================
        {
            id: 'T5.20',
            capitulo: 'cap9',
            pagina: 106,
            titulo: 'Teorema de la base media del triángulo',
            metodo: 'CON',
            metodoNombre: 'Constructiva y auxiliares',
            formaLogica: '$p \\Rightarrow q_1 \\land q_2$',
            enunciado: 'El segmento que une los puntos medios de dos lados de un triángulo es paralelo al tercer lado y mide su mitad.',
            hipotesis: '$M, N$ puntos medios de $\\overline{AB}$ y $\\overline{AC}$.',
            tesis: '$\\overleftrightarrow{MN} \\parallel \\overleftrightarrow{BC}$ y $MN = \\frac{1}{2} BC$.',
            estrategia: 'Se duplica la base media $\\overline{MN}$ más allá de $N$ hasta $P$: aparece un paralelogramo $MBCP$ cuyo lado opuesto a $\\overline{BC}$ es $\\overline{MP}$ de longitud $2MN$.',
            coordSystem: [-5.5, 7.5, -2.5, 5],
            baseCommands: [
                'A = (-0.5, 3.6)',
                'B = (-4, -1.2)',
                'C = (3.5, -1.2)',
                'tri = Polygon(A, B, C)',
                'M = Midpoint(A, B)',
                'N = Midpoint(A, C)',
                'sMN = Segment(M, N)'
            ],
            baseStyles: {
                tri: { color: [37, 99, 235] },
                sMN: { color: [220, 38, 38], thickness: 4 }
            },
            pasos: [
                {
                    num: 1,
                    afirmacion: 'Construimos el punto auxiliar $P$ tal que $M\\text{-}N\\text{-}P$ y $NP = NM$; trazamos $\\overline{CP}$.',
                    justificacion: 'T1.5',
                    ggbCommands: [
                        'P = Reflect(M, N)',
                        'sNP = Segment(N, P)',
                        'sCP = Segment(C, P)'
                    ],
                    styles: {
                        P: { color: [16, 185, 129] },
                        sNP: { color: [16, 185, 129], lineStyle: 1, thickness: 4 },
                        sCP: { color: [16, 185, 129], thickness: 3 }
                    }
                },
                {
                    num: 2,
                    afirmacion: 'Se cumple $\\triangle ANM \\cong \\triangle CNP$, de donde $CP = AM = MB$ y $\\angle NAM \\cong \\angle NCP$.',
                    justificacion: 'LAL con T1.15',
                    ggbCommands: [
                        'tri1 = Polygon(A, N, M)',
                        'tri2 = Polygon(C, N, P)'
                    ],
                    styles: {
                        tri1: { color: [217, 119, 6] },
                        tri2: { color: [16, 185, 129] }
                    }
                },
                {
                    num: 3,
                    afirmacion: 'Por alternos internos congruentes, $\\overleftrightarrow{CP} \\parallel \\overleftrightarrow{AB}$.',
                    justificacion: 'T4.1',
                    ggbCommands: []
                },
                {
                    num: 4,
                    afirmacion: 'El cuadrilátero $MBCP$ tiene un par de lados opuestos ($\\overline{MB}$ y $\\overline{PC}$) paralelos y congruentes: es un paralelogramo.',
                    justificacion: 'T5.8 (criterio del paralelogramo)',
                    ggbCommands: ['parMBCP = Polygon(M, B, C, P)'],
                    styles: { parMBCP: { color: [124, 58, 237] } }
                },
                {
                    num: 5,
                    afirmacion: 'Por propiedad del paralelogramo: $\\overleftrightarrow{MP} \\parallel \\overleftrightarrow{BC}$ y $MP = BC$.',
                    justificacion: 'Def. paralelogramo, T5.2',
                    ggbCommands: []
                },
                {
                    num: 6,
                    afirmacion: 'Como $MN = \\frac{1}{2} MP$, concluimos $\\overleftrightarrow{MN} \\parallel \\overleftrightarrow{BC}$ y $MN = \\frac{1}{2} BC$.',
                    justificacion: 'Paso 1, paso 5',
                    ggbCommands: []
                }
            ],
            verificacionDinamica: [
                { label: 'MN', expr: 'Distance(M, N)' },
                { label: 'BC / 2', expr: 'Distance(B, C) / 2' },
                { label: 'MP (= BC)', expr: 'Distance(M, P)' }
            ],
            segundaVia: null
        },

        {
            id: 'T5.24',
            capitulo: 'cap9',
            pagina: 108,
            titulo: 'La base media del trapecio',
            metodo: 'CON',
            metodoNombre: 'Constructiva y auxiliares',
            formaLogica: '$p \\Rightarrow q$',
            enunciado: 'La base media de un trapecio es paralela a las bases y mide su semisuma.',
            hipotesis: '$\\overleftrightarrow{AB} \\parallel \\overleftrightarrow{DC}$; $M, N$ puntos medios de $\\overline{AD}$ y $\\overline{BC}$.',
            tesis: '$\\overleftrightarrow{MN} \\parallel \\overleftrightarrow{AB}$ y $MN = \\frac{1}{2}(AB + DC)$.',
            estrategia: 'La diagonal auxiliar $\\overline{AC}$ parte el trapecio en dos triángulos; sus bases medias confluyen en el punto medio $P$ de $\\overline{AC}$ y se alinean por Playfair.',
            coordSystem: [-5.5, 6.5, -2.5, 5],
            baseCommands: [
                'A = (-4, -1.2)',
                'B = (4.5, -1.2)',
                'D = (-2, 3)',
                'C = (2.2, 3)',
                'trap = Polygon(A, B, C, D)',
                'M = Midpoint(A, D)',
                'N = Midpoint(B, C)'
            ],
            baseStyles: {
                trap: { color: [37, 99, 235] },
                M: { color: [220, 38, 38] },
                N: { color: [220, 38, 38] }
            },
            pasos: [
                {
                    num: 1,
                    afirmacion: 'Trazamos la diagonal $\\overline{AC}$ y sea $P$ su punto medio.',
                    justificacion: 'T1.6',
                    ggbCommands: [
                        'diag = Segment(A, C)',
                        'P = Midpoint(A, C)'
                    ],
                    styles: {
                        diag: { color: [217, 119, 6], lineStyle: 1, thickness: 3 },
                        P: { color: [16, 185, 129] }
                    }
                },
                {
                    num: 2,
                    afirmacion: 'En $\\triangle ACD$: $\\overleftrightarrow{MP} \\parallel \\overleftrightarrow{DC}$ y $MP = \\frac{1}{2}DC$. En $\\triangle CAB$: $\\overleftrightarrow{PN} \\parallel \\overleftrightarrow{AB}$ y $PN = \\frac{1}{2}AB$.',
                    justificacion: 'T5.20 (base media en $\\triangle ACD$ y $\\triangle CAB$)',
                    ggbCommands: [
                        'sMP = Segment(M, P)',
                        'sPN = Segment(P, N)'
                    ],
                    styles: {
                        sMP: { color: [16, 185, 129], thickness: 4 },
                        sPN: { color: [220, 38, 38], thickness: 4 }
                    }
                },
                {
                    num: 3,
                    afirmacion: 'Como $\\overleftrightarrow{DC} \\parallel \\overleftrightarrow{AB}$, tanto $\\overleftrightarrow{MP}$ como $\\overleftrightarrow{PN}$ son paralelas a $\\overleftrightarrow{AB}$ por $P$: coinciden.',
                    justificacion: 'T4.11, P (unicidad de paralela)',
                    ggbCommands: []
                },
                {
                    num: 4,
                    afirmacion: 'Como $M$ y $N$ están en lados opuestos de $\\overleftrightarrow{AC}$, el punto $P$ está entre $M$ y $N$.',
                    justificacion: 'SP',
                    ggbCommands: []
                },
                {
                    num: 5,
                    afirmacion: 'Por tanto $\\overleftrightarrow{MN} \\parallel \\overleftrightarrow{AB}$ y $MN = MP + PN = \\frac{1}{2}(DC + AB)$.',
                    justificacion: 'E, paso 2',
                    ggbCommands: []
                }
            ],
            verificacionDinamica: [
                { label: 'MN', expr: 'Distance(M, N)' },
                { label: '(AB + DC) / 2', expr: '(Distance(A, B) + Distance(D, C)) / 2' }
            ],
            segundaVia: null
        },

        {
            id: 'T5.25',
            capitulo: 'cap9',
            pagina: 109,
            titulo: 'Ángulos del trapecio isósceles',
            metodo: 'CON',
            metodoNombre: 'Constructiva y auxiliares',
            formaLogica: '$p \\Rightarrow q$',
            enunciado: 'En un trapecio isósceles, los ángulos adyacentes a cada base son congruentes.',
            hipotesis: '$\\overleftrightarrow{AB} \\parallel \\overleftrightarrow{DC}$, $AB > DC$, $AD = BC$.',
            tesis: '$\\angle A \\cong \\angle B$.',
            estrategia: 'Una paralela auxiliar a $\\overline{AD}$ trazada por $C$ recorta un paralelogramo $AECD$ y deja a la derecha un triángulo isósceles $\\triangle EBC$.',
            coordSystem: [-5.5, 5.5, -2.5, 4.8],
            baseCommands: [
                'A = (-4, -1.2)',
                'B = (4, -1.2)',
                'D = (-2.2, 2.8)',
                'C = (2.2, 2.8)',
                'trap = Polygon(A, B, C, D)'
            ],
            baseStyles: {
                trap: { color: [37, 99, 235] }
            },
            pasos: [
                {
                    num: 1,
                    afirmacion: 'Trazamos la paralela a $\\overleftrightarrow{AD}$ por $C$, que corta a $\\overline{AB}$ en $E$ con $A\\text{-}E\\text{-}B$.',
                    justificacion: 'P, T4.9, $AB > DC$',
                    ggbCommands: [
                        'lPar = Line(C, Segment(A, D))',
                        'E = Intersect(lPar, Segment(A, B))',
                        'sCE = Segment(C, E)'
                    ],
                    styles: {
                        lPar: { color: [148, 163, 184], lineStyle: 2 },
                        E: { color: [220, 38, 38] },
                        sCE: { color: [16, 185, 129], thickness: 4 }
                    }
                },
                {
                    num: 2,
                    afirmacion: '$AECD$ es un paralelogramo, luego $EC = AD = BC$.',
                    justificacion: 'Def., T5.2, hipótesis',
                    ggbCommands: ['par = Polygon(A, E, C, D)'],
                    styles: { par: { color: [124, 58, 237] } }
                },
                {
                    num: 3,
                    afirmacion: 'El triángulo $\\triangle EBC$ es isósceles ($EC = BC$), por tanto $\\angle CEB \\cong \\angle B$.',
                    justificacion: 'T2.2 en $\\triangle EBC$',
                    ggbCommands: [
                        'triIso = Polygon(E, B, C)',
                        'angCEB = Angle(B, E, C)',
                        'angB = Angle(C, B, A)'
                    ],
                    styles: {
                        triIso: { color: [16, 185, 129] },
                        angCEB: { color: [217, 119, 6] },
                        angB: { color: [217, 119, 6] }
                    }
                },
                {
                    num: 4,
                    afirmacion: 'Como $\\overleftrightarrow{EC} \\parallel \\overleftrightarrow{AD}$, los correspondientes son congruentes: $\\angle CEB \\cong \\angle A$.',
                    justificacion: 'T4.6 (correspondientes)',
                    ggbCommands: ['angA = Angle(B, A, D)'],
                    styles: { angA: { color: [220, 38, 38] } }
                },
                {
                    num: 5,
                    afirmacion: 'Por transitividad: $\\angle A \\cong \\angle B$.',
                    justificacion: 'Pasos 3, 4',
                    ggbCommands: []
                }
            ],
            verificacionDinamica: [
                { label: 'm∠A (°)', expr: 'angA / 1°' },
                { label: 'm∠B (°)', expr: 'angB / 1°' },
                { label: 'AD = EC = BC', expr: 'Distance(E, C)' }
            ],
            segundaVia: null
        },

        {
            id: 'T5.33',
            capitulo: 'cap9',
            pagina: 112,
            titulo: 'Dividir un segmento en n partes iguales (n = 3)',
            metodo: 'CON',
            metodoNombre: 'Constructiva y auxiliares',
            formaLogica: '$\\exists$',
            enunciado: 'Todo segmento $\\overline{AB}$ puede dividirse en $n$ partes congruentes con regla y paralelas (ilustrado aquí para $n = 3$, Propuesto P5.25).',
            hipotesis: 'Segmento $\\overline{AB}$; $n = 3$.',
            tesis: '$\\exists\\, P_1, P_2 \\in \\overline{AB}$ con $AP_1 = P_1 P_2 = P_2 B$.',
            estrategia: 'Se marcan 3 segmentos congruentes $AQ_1 = Q_1 Q_2 = Q_2 Q_3$ sobre un rayo auxiliar desde $A$ y se transporta la división a $\\overline{AB}$ mediante paralelas a $\\overleftrightarrow{Q_3 B}$.',
            coordSystem: [-5.5, 6.5, -2.5, 5.5],
            baseCommands: [
                'A = (-4, -1)',
                'B = (5, -1)',
                'sAB = Segment(A, B)'
            ],
            baseStyles: {
                sAB: { color: [37, 99, 235], thickness: 4 }
            },
            pasos: [
                {
                    num: 1,
                    afirmacion: 'Trazamos un rayo auxiliar $\\overrightarrow{AX}$ no colineal con $\\overline{AB}$ y marcamos $Q_1, Q_2, Q_3$ con $AQ_1 = Q_1 Q_2 = Q_2 Q_3$.',
                    justificacion: 'I2, T1.5',
                    ggbCommands: [
                        'Q1 = (-2.6, 0.4)',
                        'rAX = Ray(A, Q1)',
                        'Q2 = A + 2 * (Q1 - A)',
                        'Q3 = A + 3 * (Q1 - A)'
                    ],
                    styles: {
                        rAX: { color: [217, 119, 6], lineStyle: 1, thickness: 2 },
                        Q1: { color: [217, 119, 6] },
                        Q2: { color: [217, 119, 6] },
                        Q3: { color: [217, 119, 6] }
                    }
                },
                {
                    num: 2,
                    afirmacion: 'Unimos $Q_3$ con $B$ y trazamos por $Q_1$ y $Q_2$ las rectas paralelas a $\\overleftrightarrow{Q_3 B}$, que cortan a $\\overline{AB}$ en $P_1$ y $P_2$.',
                    justificacion: 'I1, P, T4.9',
                    ggbCommands: [
                        'sQ3B = Segment(Q3, B)',
                        'l1 = Line(Q1, sQ3B)',
                        'l2 = Line(Q2, sQ3B)',
                        'P1 = Intersect(l1, sAB)',
                        'P2 = Intersect(l2, sAB)'
                    ],
                    styles: {
                        sQ3B: { color: [16, 185, 129], thickness: 3 },
                        l1: { color: [16, 185, 129], lineStyle: 1, thickness: 2 },
                        l2: { color: [16, 185, 129], lineStyle: 1, thickness: 2 },
                        P1: { color: [220, 38, 38] },
                        P2: { color: [220, 38, 38] }
                    }
                },
                {
                    num: 3,
                    afirmacion: 'Las paralelas equidistantes $\\overleftrightarrow{Q_1 P_1} \\parallel \\overleftrightarrow{Q_2 P_2} \\parallel \\overleftrightarrow{Q_3 B}$ cortan segmentos iguales en la transversal $\\overrightarrow{AX}$.',
                    justificacion: 'Paso 1, paso 2',
                    ggbCommands: []
                },
                {
                    num: 4,
                    afirmacion: 'Por el teorema de paralelas equidistantes, determinan segmentos congruentes en la transversal $\\overline{AB}$: $AP_1 = P_1 P_2 = P_2 B$.',
                    justificacion: 'T5.32 (paralelas equidistantes)',
                    ggbCommands: [
                        'seg1 = Segment(A, P1)',
                        'seg2 = Segment(P1, P2)',
                        'seg3 = Segment(P2, B)'
                    ],
                    styles: {
                        seg1: { color: [220, 38, 38], thickness: 5 },
                        seg2: { color: [124, 58, 237], thickness: 5 },
                        seg3: { color: [16, 185, 129], thickness: 5 }
                    }
                }
            ],
            verificacionDinamica: [
                { label: 'AP1', expr: 'Distance(A, P1)' },
                { label: 'P1P2', expr: 'Distance(P1, P2)' },
                { label: 'P2B', expr: 'Distance(P2, B)' }
            ],
            segundaVia: null
        },

        {
            id: 'T5.32',
            capitulo: 'cap9',
            pagina: 111,
            titulo: 'Paralelas equidistantes cortan segmentos iguales',
            metodo: 'CON',
            metodoNombre: 'Constructiva y auxiliares',
            formaLogica: '$p \\Rightarrow q$',
            enunciado: 'Si tres paralelas $\\ell_1 \\parallel \\ell_2 \\parallel \\ell_3$ determinan segmentos congruentes ($AB = BC$) en una transversal $t$, también determinan segmentos congruentes ($A\'B\' = B\'C\'$) en cualquier otra transversal $t\'$.',
            hipotesis: '$\\ell_1 \\parallel \\ell_2 \\parallel \\ell_3$; $t$ corta en $A, B, C$ con $AB = BC$; $t\'$ corta en $A\', B\', C\'$.',
            tesis: '$A\'B\' = B\'C\'$.',
            estrategia: 'Paralelas auxiliares a $t$ por $A\'$ y $B\'$ trasladan las longitudes $AB$ y $BC$ mediante paralelogramos hasta la otra transversal; LAA cierra.',
            coordSystem: [-6, 6.5, -2.5, 5],
            baseCommands: [
                'A = (-4, -1.2)',
                'B = (-3.2, 1.2)',
                'C = A + 2 * (B - A)',
                't = Line(A, C)',
                'Ap = (1.5, -1.2)',
                'l1 = Line(A, Ap)',
                'l2 = Line(B, l1)',
                'l3 = Line(C, l1)',
                'Cp = (4.5, 3.6)',
                'tp = Line(Ap, Cp)',
                'Bp = Intersect(tp, l2)'
            ],
            baseStyles: {
                l1: { color: [37, 99, 235], thickness: 2 },
                l2: { color: [37, 99, 235], thickness: 2 },
                l3: { color: [37, 99, 235], thickness: 2 },
                t: { color: [15, 23, 42], thickness: 3 },
                tp: { color: [220, 38, 38], thickness: 3 }
            },
            pasos: [
                {
                    num: 1,
                    afirmacion: 'Por $A\'$ y $B\'$ trazamos paralelas a la transversal $t$, que cortan a $\\ell_2$ en $P$ y a $\\ell_3$ en $Q$.',
                    justificacion: 'P, T4.9',
                    ggbCommands: [
                        'pA = Line(Ap, t)',
                        'pB = Line(Bp, t)',
                        'P = Intersect(pA, l2)',
                        'Q = Intersect(pB, l3)',
                        'sApP = Segment(Ap, P)',
                        'sBpQ = Segment(Bp, Q)'
                    ],
                    styles: {
                        pA: { color: [148, 163, 184], lineStyle: 2 },
                        pB: { color: [148, 163, 184], lineStyle: 2 },
                        sApP: { color: [16, 185, 129], thickness: 4 },
                        sBpQ: { color: [16, 185, 129], thickness: 4 }
                    }
                },
                {
                    num: 2,
                    afirmacion: '$ABPA\'$ y $BCQB\'$ son paralelogramos: $A\'P = AB$ y $B\'Q = BC$; como $AB = BC$, resulta $A\'P = B\'Q$.',
                    justificacion: 'T5.2 (lados opuestos del paralelogramo)',
                    ggbCommands: [],
                    styles: {}
                },
                {
                    num: 3,
                    afirmacion: 'Por ángulos correspondientes entre paralelas: $\\angle PA\'B\' \\cong \\angle QB\'C\'$ y $\\angle A\'PB\' \\cong \\angle B\'QC\'$.',
                    justificacion: 'T4.6 (correspondientes)',
                    ggbCommands: [
                        'tri1 = Polygon(Ap, P, Bp)',
                        'tri2 = Polygon(Bp, Q, Cp)'
                    ],
                    styles: { tri1: { color: [217, 119, 6] }, tri2: { color: [124, 58, 237] } }
                },
                {
                    num: 4,
                    afirmacion: '$\\triangle A\'PB\' \\cong \\triangle B\'QC\'$, de donde $A\'B\' = B\'C\'$.',
                    justificacion: 'T3.9 (criterio LAA)',
                    ggbCommands: []
                }
            ],
            verificacionDinamica: [
                { label: 'AB = BC', expr: 'Distance(A, B)' },
                { label: 'A\'B\'', expr: 'Distance(Ap, Bp)' },
                { label: 'B\'C\'', expr: 'Distance(Bp, Cp)' }
            ],
            segundaVia: null
        }
    ];

    root.LibroTeoremas = {
        CAPITULOS,
        TEOREMAS_CONSTRUCTIVOS
    };
})(window);
