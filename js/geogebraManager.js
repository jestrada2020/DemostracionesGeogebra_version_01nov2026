/*
 * Gestor del Applet GeoGebra y Motor de Verificación Constructiva.
 * - Mantiene una única instancia reutilizable de GeoGebra Geometría (cambio instantáneo entre teoremas y retos).
 * - Ejecuta construcciones paso a paso con estilos de color por rol lógico (hipótesis, auxiliar, tesis).
 * - Verifica construcciones estudiantiles independientemente de los nombres asignados por GeoGebra.
 * - Soporta persistencia base64 por reto y exportación PNG para evidencias combinadas con el Pincel.
 */
(function (root) {
    'use strict';

    class GeoGebraManager {
        constructor(containerId, options = {}) {
            this.containerId = containerId;
            this.onReady = options.onReady || (() => {});
            this.onError = options.onError || (() => {});
            this.onDynamicUpdate = options.onDynamicUpdate || (() => {});

            this.api = null;
            this.isReady = false;
            this.initialObjectNames = new Set();
            this.savedStates = new Map();
            this.showAxes = false;
            this.showGrid = true;
            this._updateScheduled = false;
            this._suppressUpdate = false;
        }

        init(attempt = 0) {
            const container = document.getElementById(this.containerId);
            if (!container) return;

            if (typeof GGBApplet === 'undefined') {
                if (attempt < 35) {
                    setTimeout(() => this.init(attempt + 1), 400);
                } else {
                    this.onError('No se pudo cargar GeoGebra desde geogebra.org. Verifique su conexión a internet.');
                }
                return;
            }

            const width = Math.max(container.clientWidth, 420);
            const height = Math.max(container.clientHeight, 480);

            const params = {
                id: 'ggbPincelApplet',
                appName: 'geometry',
                width,
                height,
                showToolBar: true,
                showAlgebraInput: true,
                showMenuBar: false,
                showKeyboardOnFocus: false,
                enableLabelDrags: true,
                enableShiftDragZoom: true,
                enableRightClick: true,
                showResetIcon: false,
                useBrowserForJS: true,
                language: 'es',
                allowStyleBar: true,
                errorDialogsActive: false,
                appletOnLoad: (api) => {
                    this.api = api;
                    this.isReady = true;
                    try {
                        if (typeof api.setErrorDialogsActive === 'function') {
                            api.setErrorDialogsActive(false);
                        }
                    } catch (_) { /* noop */ }
                    this._configureView();
                    this._bindUpdateListener();
                    this.onReady(api);
                }
            };

            try {
                container.innerHTML = '';
                new GGBApplet(params, true).inject(this.containerId);
            } catch (e) {
                console.error('Error al inicializar GeoGebra:', e);
                this.onError('Error al inicializar el applet de GeoGebra.');
            }
        }

        _configureView() {
            if (!this.api) return;
            try {
                this.api.setAxesVisible(this.showAxes, this.showAxes);
                this.api.setGridVisible(this.showGrid);
            } catch (e) {
                // Algunas versiones varían la firma
            }
        }

        _bindUpdateListener() {
            if (!this.api || typeof this.api.registerUpdateListener !== 'function') return;
            window.__ggbPincelOnUpdate = () => {
                if (this._suppressUpdate || this._updateScheduled) return;
                this._updateScheduled = true;
                requestAnimationFrame(() => {
                    this._updateScheduled = false;
                    this.onDynamicUpdate();
                });
            };
            try {
                this.api.registerUpdateListener('__ggbPincelOnUpdate');
            } catch (e) {
                // Silencioso si no aplica
            }
        }

        resize() {
            if (!this.api) return;
            const container = document.getElementById(this.containerId);
            if (!container) return;
            const w = Math.max(container.clientWidth, 320);
            const h = Math.max(container.clientHeight, 360);
            try {
                this.api.setSize(w, h);
            } catch (e) {
                // noop
            }
        }

        toggleAxes() {
            this.showAxes = !this.showAxes;
            if (this.api) this.api.setAxesVisible(this.showAxes, this.showAxes);
            return this.showAxes;
        }

        toggleGrid() {
            this.showGrid = !this.showGrid;
            if (this.api) this.api.setGridVisible(this.showGrid);
            return this.showGrid;
        }

        resetBoard(coordSystem) {
            if (!this.api) return;
            this._suppressUpdate = true;
            try {
                this.api.newConstruction();
                this._configureView();
                if (Array.isArray(coordSystem) && coordSystem.length === 4) {
                    this.api.setCoordSystem(coordSystem[0], coordSystem[1], coordSystem[2], coordSystem[3]);
                }
            } finally {
                this._suppressUpdate = false;
            }
        }

        runCommands(commands = [], styles = {}, fixedNames = []) {
            if (!this.api) return [];
            const failed = [];
            this._suppressUpdate = true;
            try {
                for (const cmd of commands) {
                    const ok = this.api.evalCommand(cmd);
                    if (!ok) failed.push(cmd);
                }
                this.applyStyles(styles);
                for (const name of fixedNames) {
                    if (this.api.exists(name)) {
                        this.api.setFixed(name, true, false);
                    }
                }
            } finally {
                this._suppressUpdate = false;
            }
            return failed;
        }

        applyStyles(styles = {}) {
            if (!this.api || !styles) return;
            for (const [name, cfg] of Object.entries(styles)) {
                if (!this.api.exists(name)) continue;
                try {
                    if (cfg.color && cfg.color.length === 3) {
                        this.api.setColor(name, cfg.color[0], cfg.color[1], cfg.color[2]);
                    }
                    if (typeof cfg.lineStyle === 'number') {
                        this.api.setLineStyle(name, cfg.lineStyle);
                    }
                    if (typeof cfg.thickness === 'number') {
                        this.api.setLineThickness(name, cfg.thickness);
                    }
                    if (typeof cfg.visible === 'boolean') {
                        this.api.setVisible(name, cfg.visible);
                    }
                    if (typeof cfg.labelVisible === 'boolean') {
                        this.api.setLabelVisible(name, cfg.labelVisible);
                    }
                } catch (e) {
                    // Ignorar propiedades no aplicables al tipo de objeto
                }
            }
        }

        /**
         * Carga un teorema del laboratorio hasta el paso indicado (0 = solo hipótesis).
         */
        loadTheorem(theorem, stepCount = 0) {
            if (!this.api) return;
            this.resetBoard(theorem.coordSystem);
            this.runCommands(theorem.baseCommands || [], theorem.baseStyles || {});
            const limit = Math.min(stepCount, (theorem.pasos || []).length);
            for (let i = 0; i < limit; i++) {
                const paso = theorem.pasos[i];
                if (paso.ggbCommands && paso.ggbCommands.length) {
                    this.runCommands(paso.ggbCommands, paso.styles || {});
                }
            }
            this.onDynamicUpdate();
        }

        /**
         * Carga un reto de la Evaluación 01 (restaura progreso si ya existe en memoria).
         */
        loadChallenge(challenge, forceFresh = false) {
            if (!this.api) return;
            this._suppressUpdate = true;
            try {
                // Primero computar el conjunto de objetos iniciales canónicos
                this.resetBoard(challenge.coordSystem);
                this.runCommands(
                    challenge.initialCommands || [],
                    challenge.initialStyles || {},
                    challenge.fixedObjects || []
                );
                this.initialObjectNames = new Set(this.getAllObjectNames());

                if (!forceFresh && this.savedStates.has(challenge.id)) {
                    this.api.setBase64(this.savedStates.get(challenge.id));
                    this._configureView();
                } else if (forceFresh) {
                    this.savedStates.delete(challenge.id);
                }
            } finally {
                this._suppressUpdate = false;
            }
            this.onDynamicUpdate();
        }

        saveChallengeState(challengeId) {
            if (!this.api || !challengeId) return null;
            try {
                const b64 = this.api.getBase64();
                this.savedStates.set(challengeId, b64);
                return b64;
            } catch (e) {
                return null;
            }
        }

        applyGuideConstruction(challenge) {
            if (!this.api || !challenge) return;
            this.loadChallenge(challenge, true);
            const guideStyles = {};
            (challenge.guideCommands || []).forEach((cmd) => {
                const eqIdx = cmd.indexOf('=');
                if (eqIdx > 0) {
                    const name = cmd.slice(0, eqIdx).trim();
                    guideStyles[name] = { color: [16, 185, 129], thickness: 3 };
                }
            });
            this.runCommands(challenge.guideCommands || [], guideStyles);
            this.saveChallengeState(challenge.id);
        }

        getAllObjectNames() {
            if (!this.api) return [];
            const raw = this.api.getAllObjectNames();
            return Array.isArray(raw) ? raw : [];
        }

        getPointCoords(name) {
            if (!this.api || !this.api.exists(name)) return null;
            const x = this.api.getXcoord(name);
            const y = this.api.getYcoord(name);
            if (!Number.isFinite(x) || !Number.isFinite(y)) return null;
            return { x, y };
        }

        resolveTargetPoint(spec) {
            if (!spec) return null;
            if (typeof spec === 'string') return this.getPointCoords(spec);
            const pt = (n) => (typeof n === 'string' ? this.getPointCoords(n) : this.resolveTargetPoint(n));
            const sub = (u, v) => ({ x: u.x - v.x, y: u.y - v.y });
            const add = (u, v) => ({ x: u.x + v.x, y: u.y + v.y });
            const scale = (u, k) => ({ x: u.x * k, y: u.y * k });
            const len = (u) => Math.hypot(u.x, u.y);
            const norm = (u) => {
                const l = len(u);
                return l > 1e-9 ? { x: u.x / l, y: u.y / l } : { x: 1, y: 0 };
            };

            switch (spec.kind) {
                case 'point':
                    return pt(spec.name);

                case 'midpoint': {
                    const A = pt(spec.a), B = pt(spec.b);
                    if (!A || !B) return null;
                    return { x: (A.x + B.x) / 2, y: (A.y + B.y) / 2 };
                }

                case 'lerp': {
                    const A = pt(spec.a), B = pt(spec.b);
                    if (!A || !B) return null;
                    return {
                        x: A.x + spec.t * (B.x - A.x),
                        y: A.y + spec.t * (B.y - A.y)
                    };
                }

                case 'bisectorPoint': {
                    const B = pt(spec.b), V = pt(spec.vertex), C = pt(spec.c);
                    if (!B || !V || !C) return null;
                    const u1 = norm(sub(B, V));
                    const u2 = norm(sub(C, V));
                    const uBis = norm(add(u1, u2));
                    return add(V, scale(uBis, spec.dist || 2.0));
                }

                case 'foot': {
                    const P = pt(spec.p), A = pt(spec.a), B = pt(spec.b);
                    if (!P || !A || !B) return null;
                    const ab = sub(B, A);
                    const ab2 = ab.x * ab.x + ab.y * ab.y;
                    if (ab2 < 1e-9) return null;
                    const ap = sub(P, A);
                    const t = (ap.x * ab.x + ap.y * ab.y) / ab2;
                    return add(A, scale(ab, t));
                }

                case 'reflectPoint': {
                    const P = pt(spec.p), M = pt(spec.center);
                    if (!P || !M) return null;
                    return { x: 2 * M.x - P.x, y: 2 * M.y - P.y };
                }

                case 'reflectOverLine': {
                    const P = pt(spec.p), A = pt(spec.a), B = pt(spec.b);
                    if (!P || !A || !B) return null;
                    const ab = sub(B, A);
                    const ab2 = ab.x * ab.x + ab.y * ab.y;
                    if (ab2 < 1e-9) return null;
                    const ap = sub(P, A);
                    const t = (ap.x * ab.x + ap.y * ab.y) / ab2;
                    const H = add(A, scale(ab, t));
                    return { x: 2 * H.x - P.x, y: 2 * H.y - P.y };
                }

                case 'reflectMid': {
                    const P = pt(spec.p), A = pt(spec.a), B = pt(spec.b);
                    if (!P || !A || !B) return null;
                    const M = { x: (A.x + B.x) / 2, y: (A.y + B.y) / 2 };
                    return { x: 2 * M.x - P.x, y: 2 * M.y - P.y };
                }

                case 'reflectMidOfMids': {
                    const A = pt(spec.a), B = pt(spec.b), C = pt(spec.c);
                    if (!A || !B || !C) return null;
                    const M = { x: (A.x + B.x) / 2, y: (A.y + B.y) / 2 };
                    const N = { x: (A.x + C.x) / 2, y: (A.y + C.y) / 2 };
                    return { x: 2 * N.x - M.x, y: 2 * N.y - M.y };
                }

                case 'pointOnRayAtDist': {
                    const O = pt(spec.origin), T = pt(spec.through);
                    const D1 = pt(spec.distFrom), D2 = pt(spec.distTo);
                    if (!O || !T || !D1 || !D2) return null;
                    const r = len(sub(D2, D1));
                    const u = norm(sub(T, O));
                    return add(O, scale(u, r));
                }

                case 'pointOnRayBeyond': {
                    const F = pt(spec.from), T = pt(spec.through);
                    const D1 = pt(spec.distFrom), D2 = pt(spec.distTo);
                    if (!F || !T || !D1 || !D2) return null;
                    const r = len(sub(D2, D1));
                    const u = norm(sub(T, F));
                    return add(T, scale(u, r));
                }

                case 'parallelOffset': {
                    const T = pt(spec.through), F = pt(spec.dirFrom), To = pt(spec.dirTo);
                    if (!T || !F || !To) return null;
                    const u = norm(sub(To, F));
                    return add(T, scale(u, spec.dist || 2.0));
                }

                case 'perpOffset': {
                    const T = pt(spec.through), F = pt(spec.dirFrom), To = pt(spec.dirTo);
                    if (!T || !F || !To) return null;
                    const u = norm(sub(To, F));
                    const p = { x: -u.y, y: u.x };
                    return add(T, scale(p, spec.dist || 2.0));
                }

                case 'lineIntersect': {
                    const A1 = pt(spec.a1), A2 = pt(spec.a2), B1 = pt(spec.b1), B2 = pt(spec.b2);
                    if (!A1 || !A2 || !B1 || !B2) return null;
                    const d1 = sub(A2, A1);
                    const d2 = sub(B2, B1);
                    const denom = d1.x * d2.y - d1.y * d2.x;
                    if (Math.abs(denom) < 1e-9) return null;
                    const diff = sub(B1, A1);
                    const t = (diff.x * d2.y - diff.y * d2.x) / denom;
                    return add(A1, scale(d1, t));
                }

                case 'circumcenter': {
                    const A = pt(spec.a), B = pt(spec.b), C = pt(spec.c);
                    if (!A || !B || !C) return null;
                    const d = 2 * (A.x * (B.y - C.y) + B.x * (C.y - A.y) + C.x * (A.y - B.y));
                    if (Math.abs(d) < 1e-9) return null;
                    const a2 = A.x * A.x + A.y * A.y;
                    const b2 = B.x * B.x + B.y * B.y;
                    const c2 = C.x * C.x + C.y * C.y;
                    return {
                        x: (a2 * (B.y - C.y) + b2 * (C.y - A.y) + c2 * (A.y - B.y)) / d,
                        y: (a2 * (C.x - B.x) + b2 * (A.x - C.x) + c2 * (B.x - A.x)) / d
                    };
                }

                case 'centroid': {
                    const A = pt(spec.a), B = pt(spec.b), C = pt(spec.c);
                    if (!A || !B || !C) return null;
                    return { x: (A.x + B.x + C.x) / 3, y: (A.y + B.y + C.y) / 3 };
                }

                case 'incenter': {
                    const A = pt(spec.a), B = pt(spec.b), C = pt(spec.c);
                    if (!A || !B || !C) return null;
                    const a = len(sub(B, C));
                    const b = len(sub(A, C));
                    const c = len(sub(A, B));
                    const p = a + b + c;
                    if (p < 1e-9) return null;
                    return {
                        x: (a * A.x + b * B.x + c * C.x) / p,
                        y: (a * A.y + b * B.y + c * C.y) / p
                    };
                }

                case 'orthocenter': {
                    const A = pt(spec.a), B = pt(spec.b), C = pt(spec.c);
                    if (!A || !B || !C) return null;
                    const O = this.resolveTargetPoint({ kind: 'circumcenter', a: spec.a, b: spec.b, c: spec.c });
                    if (!O) return null;
                    return { x: A.x + B.x + C.x - 2 * O.x, y: A.y + B.y + C.y - 2 * O.y };
                }

                case 'circleCircle': {
                    // Intersección de la circunferencia (c1, radio |c1-r1|) con (c2, radio |c2-r2|);
                    // 'which' (1|2) elige una de las dos intersecciones.
                    const O1 = pt(spec.c1), R1 = pt(spec.r1), O2 = pt(spec.c2), R2 = pt(spec.r2);
                    if (!O1 || !R1 || !O2 || !R2) return null;
                    const r1 = len(sub(R1, O1));
                    const r2 = len(sub(R2, O2));
                    const d = len(sub(O2, O1));
                    if (d < 1e-9 || d > r1 + r2 + 1e-9 || d < Math.abs(r1 - r2) - 1e-9) return null;
                    const a = (r1 * r1 - r2 * r2 + d * d) / (2 * d);
                    const h = Math.sqrt(Math.max(r1 * r1 - a * a, 0));
                    const u = norm(sub(O2, O1));
                    const base = add(O1, scale(u, a));
                    const perp = { x: -u.y, y: u.x };
                    const sign = spec.which === 2 ? -1 : 1;
                    return add(base, scale(perp, sign * h));
                }

                case 'rotatedPoint': {
                    // Imagen de 'through' al rotar el vector center→through un ángulo angleDeg (antihorario, grados).
                    const O = pt(spec.center), T = pt(spec.through);
                    if (!O || !T) return null;
                    const rad = (spec.angleDeg || 0) * Math.PI / 180;
                    const v = sub(T, O);
                    const cs = Math.cos(rad), sn = Math.sin(rad);
                    return {
                        x: O.x + v.x * cs - v.y * sn,
                        y: O.y + v.x * sn + v.y * cs
                    };
                }

                case 'tangentPoint': {
                    // Punto de tangencia desde un punto exterior P a la circunferencia de
                    // centro O y radio |O - on|; 'which' (1|2) elige una de las dos tangentes.
                    const O = pt(spec.center), R = pt(spec.on), P = pt(spec.external);
                    if (!O || !R || !P) return null;
                    const r = len(sub(R, O));
                    const op = sub(P, O);
                    const d2 = op.x * op.x + op.y * op.y;
                    if (d2 <= r * r + 1e-9) return null;
                    const base = scale(op, (r * r) / d2);
                    const perp = { x: -op.y, y: op.x };
                    const h = (r * Math.sqrt(d2 - r * r)) / d2;
                    const sign = spec.which === 2 ? -1 : 1;
                    return add(O, add(base, scale(perp, sign * h)));
                }

                default:
                    return null;
            }
        }

        _distancePointToObject(pt, objName) {
            const tmp = 'zzTmpDistCheck';
            this._suppressUpdate = true;
            try {
                const ok = this.api.evalCommand(`${tmp} = Distance((${pt.x.toFixed(6)}, ${pt.y.toFixed(6)}), ${objName})`);
                if (!ok) return Infinity;
                const val = this.api.getValue(tmp);
                return Number.isFinite(val) ? val : Infinity;
            } catch (e) {
                return Infinity;
            } finally {
                try {
                    if (this.api.exists(tmp)) this.api.deleteObject(tmp);
                } catch (_) { /* noop */ }
                this._suppressUpdate = false;
            }
        }

        /**
         * Verifica cada condición constructiva de un reto de Evaluación 01.
         * Devuelve { allPassed, passedCount, totalCount, details: [{ id, label, passed, matchedObject, isDynamic }] }.
         */
        verifyChallenge(challenge) {
            if (!this.api || !challenge) {
                return { allPassed: false, passedCount: 0, totalCount: 0, details: [], error: 'GeoGebra aún no está listo.' };
            }

            const allNames = this.getAllObjectNames();
            const newNames = allNames.filter((n) => !this.initialObjectNames.has(n) && !n.startsWith('zzTmp'));
            const newPoints = newNames.filter((n) => this.api.getObjectType(n) === 'point');
            const newLinears = newNames.filter((n) => {
                const t = this.api.getObjectType(n);
                return t === 'line' || t === 'ray' || t === 'segment';
            });

            const details = [];

            for (const chk of challenge.checks || []) {
                let passed = false;
                let matchedObject = null;
                let isDynamic = false;

                if (chk.type === 'pointNear') {
                    const target = this.resolveTargetPoint(chk.target);
                    if (target) {
                        const tol = chk.tolerance || 0.18;
                        for (const pName of newPoints) {
                            const p = this.getPointCoords(pName);
                            if (!p) continue;
                            if (Math.hypot(p.x - target.x, p.y - target.y) <= tol) {
                                passed = true;
                                matchedObject = pName;
                                try {
                                    isDynamic = !this.api.isIndependent(pName);
                                } catch (_) {
                                    isDynamic = false;
                                }
                                break;
                            }
                        }
                    }
                } else if (chk.type === 'linearThroughTwo') {
                    const p1 = this.resolveTargetPoint(chk.p1);
                    const p2 = this.resolveTargetPoint(chk.p2);
                    if (p1 && p2) {
                        const tol = chk.tolerance || 0.15;
                        const dx = p2.x - p1.x;
                        const dy = p2.y - p1.y;
                        const d = Math.hypot(dx, dy) || 1;
                        const ux = dx / d, uy = dy / d;

                        // Puntos de prueba a lo largo de la dirección para aceptar rectas, rayos o segmentos de cualquier longitud razonable
                        const isBidirectional = chk.bidirectional === true ||
                            (chk.p2 && (chk.p2.kind === 'parallelOffset' || chk.p2.kind === 'perpOffset'));
                        const probePoints = [
                            p2,
                            { x: p1.x + 0.75 * ux, y: p1.y + 0.75 * uy }
                        ];
                        if (isBidirectional) {
                            probePoints.push({ x: p1.x - 0.75 * ux, y: p1.y - 0.75 * uy });
                            probePoints.push({ x: p1.x - 2.0 * ux, y: p1.y - 2.0 * uy });
                        }

                        for (const lName of newLinears) {
                            const d1 = this._distancePointToObject(p1, lName);
                            if (d1 > tol) continue;
                            let hitSecond = false;
                            for (const probe of probePoints) {
                                if (this._distancePointToObject(probe, lName) <= tol) {
                                    hitSecond = true;
                                    break;
                                }
                            }
                            if (hitSecond) {
                                passed = true;
                                matchedObject = lName;
                                try {
                                    isDynamic = !this.api.isIndependent(lName);
                                } catch (_) {
                                    isDynamic = true;
                                }
                                break;
                            }
                        }
                    }
                }

                details.push({
                    id: chk.id,
                    label: chk.label,
                    passed,
                    matchedObject,
                    isDynamic
                });
            }

            const passedCount = details.filter((d) => d.passed).length;
            const totalCount = details.length;

            return {
                allPassed: totalCount > 0 && passedCount === totalCount,
                passedCount,
                totalCount,
                newObjectCount: newNames.length,
                details
            };
        }

        /**
         * Evalúa métricas numéricas vivas para la verificación dinámica del Laboratorio (Paso 5 Yam Lecum).
         */
        evaluateMeasurements(specs = []) {
            if (!this.api || !specs.length) return [];
            const BUILTINS = new Set(['Distance', 'Area', 'Angle', 'abs', 'sqrt', 'sin', 'cos', 'tan']);
            const results = [];
            const tmp = 'zzTmpMeasure';
            this._suppressUpdate = true;
            try {
                if (typeof this.api.setErrorDialogsActive === 'function') {
                    this.api.setErrorDialogsActive(false);
                }
                for (const item of specs) {
                    const tokens = (item.expr.match(/[A-Za-z][A-Za-z0-9_]*/g) || []).filter((t) => !BUILTINS.has(t));
                    const allExist = tokens.every((t) => this.api.exists(t));
                    if (!allExist) {
                        results.push({ label: item.label, value: '—' });
                        continue;
                    }

                    let display = '—';
                    try {
                        const ok = this.api.evalCommand(`${tmp} = ${item.expr}`);
                        if (ok) {
                            const val = this.api.getValue(tmp);
                            if (Number.isFinite(val)) {
                                display = Number.isInteger(val) ? String(val) : val.toFixed(2);
                            }
                        }
                    } catch (_) {
                        display = '—';
                    } finally {
                        try {
                            if (this.api.exists(tmp)) this.api.deleteObject(tmp);
                        } catch (_) { /* noop */ }
                    }
                    results.push({ label: item.label, value: display });
                }
            } finally {
                this._suppressUpdate = false;
            }
            return results;
        }

        getPNGBase64() {
            if (!this.api) return null;
            try {
                if (typeof this.api.getPNGBase64 === 'function') {
                    return this.api.getPNGBase64(1, false, 72);
                }
            } catch (e) {
                console.warn('No se pudo capturar PNG de GeoGebra:', e);
            }
            return null;
        }
    }

    root.GeoGebraManager = GeoGebraManager;
})(window);
