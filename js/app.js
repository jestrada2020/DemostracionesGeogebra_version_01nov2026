/*
 * Controlador principal de GeoGebra PINCEL · Evaluación 01 + 02
 * Integra:
 *   - Evaluación Constructiva (160 retos verificables en GeoGebra + tabla en dos columnas:
 *     E1–E40 de la Evaluación 01 y E41–E160 de la Evaluación 02, Caps. 5 a 13 del libro)
 *   - Laboratorio del Libro (25 teoremas constructivos paso a paso con verificación dinámica)
 *   - Capa Pincel sobre GeoGebra con persistencia por contexto y captura combinada
 *   - Base de Referencia (Capítulos 1 a 4: Axiomas, Métodos, Reglas de Inferencia, Protocolo Yam Lecum)
 *   - Resultados detallados con exportación a PDF (impresión), CSV y JSON
 */
(function () {
    'use strict';

    const { AXIOMAS, METODOS, REGLAS_INFERENCIA, PROTOCOLO_YAM_LECUM, DEFINICIONES } = window.LibroAxiomas;
    const { CAPITULOS, TEOREMAS_CONSTRUCTIVOS } = window.LibroTeoremas;
    const { RETOS: RETOS_01, TITULO, FUENTE } = window.Evaluacion01Data;
    const RETOS = RETOS_01.concat(window.Evaluacion02Data ? window.Evaluacion02Data.RETOS : []);
    const SUBTEMAS = (window.Evaluacion02Data && window.Evaluacion02Data.SUBTEMAS) || {};
    const getSubtema = (r) => SUBTEMAS[r.id] || 'General';

    const METODO_BY_SIGLA = Object.fromEntries(METODOS.map((m) => [m.sigla, m]));
    const CAP_BY_ID = Object.fromEntries(CAPITULOS.map((c) => [c.id, c]));

    // ==================== ESTADO DE LA APLICACIÓN ====================
    const state = {
        activeView: 'evaluacion',     // evaluacion | laboratorio | referencia | resultados
        evalMode: 'practica',         // practica | examen
        evalSubmitted: false,
        evalChapterFilter: 'all',     // all | cap5..cap13
        evalSubFilter: 'all',         // all | subtema del capítulo seleccionado
        currentChallengeIdx: 0,
        evalData: {},                 // id -> { ggbResult, selectedMethod, proofAnswers, proofChecked, evidenceDataUrl, usedGuide }
        labChapterFilter: 'all',
        currentTheoremId: TEOREMAS_CONSTRUCTIVOS[0].id,
        labStep: 0,
        viewportHeight: 540,
        drawerTab: 'axiomas',
        studentName: '',
        studentId: ''
    };

    RETOS.forEach((r) => {
        state.evalData[r.id] = {
            ggbResult: null,
            selectedMethod: null,
            proofAnswers: {},
            proofChecked: false,
            evidenceDataUrl: null,
            usedGuide: false
        };
    });

    let ggb = null;
    let pincel = null;
    let toastTimer = null;

    // ==================== UTILIDADES ====================
    function $(id) { return document.getElementById(id); }

    function escapeHtml(str) {
        return String(str ?? '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    /** Limpia sintaxis LaTeX simple para textos dentro de <option> */
    function plainMathText(str) {
        return String(str ?? '')
            .replace(/\$/g, '')
            .replace(/\\triangle/g, '△')
            .replace(/\\angle/g, '∠')
            .replace(/\\cong/g, '≅')
            .replace(/\\parallel/g, '∥')
            .replace(/\\perp/g, '⊥')
            .replace(/\\text\{-\}/g, '-')
            .replace(/\\overline\{([^}]+)\}/g, '$1')
            .replace(/\\overleftrightarrow\{([^}]+)\}/g, '$1')
            .replace(/\\overrightarrow\{([^}]+)\}/g, '$1')
            .replace(/\^\\circ/g, '°');
    }

    function renderMath(el) {
        if (!el || typeof window.renderMathInElement !== 'function') return;
        try {
            window.renderMathInElement(el, {
                delimiters: [
                    { left: '$$', right: '$$', display: true },
                    { left: '$', right: '$', display: false }
                ],
                throwOnError: false
            });
        } catch (e) {
            console.warn('KaTeX render warning:', e);
        }
    }

    function showToast(msg, duration = 2600) {
        const el = $('toast');
        if (!el) return;
        el.textContent = msg;
        el.classList.remove('hidden');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => el.classList.add('hidden'), duration);
    }

    // ==================== CÁLCULO DE PUNTAJE ====================
    function scoreChallenge(challenge) {
        const d = state.evalData[challenge.id];
        // Parte A: GeoGebra (5 pts)
        let ggbPts = 0;
        if (d.ggbResult && d.ggbResult.totalCount > 0) {
            const ratio = d.ggbResult.passedCount / d.ggbResult.totalCount;
            const maxGgb = d.usedGuide ? 3 : 5;
            ggbPts = Number((ratio * maxGgb).toFixed(2));
        }

        // Parte B: Método (1 pt) + Justificaciones en dos columnas (4 pts)
        const methodPts = d.selectedMethod === challenge.metodoCorrecto ? 1 : 0;
        const blanks = challenge.tablaPrueba.filter((row) => !row.justificacionFija);
        let blanksRight = 0;
        blanks.forEach((row) => {
            if (d.proofAnswers[row.num] === row.respuestaCorrecta) blanksRight++;
        });
        const proofTablePts = blanks.length > 0 ? Number(((blanksRight / blanks.length) * 4).toFixed(2)) : 4;
        const logicPts = Number((methodPts + proofTablePts).toFixed(2));
        const total = Number((ggbPts + logicPts).toFixed(2));

        const answeredProofCount = blanks.filter((row) => Boolean(d.proofAnswers[row.num])).length;
        const hasAnyWork = Boolean(d.ggbResult) || Boolean(d.selectedMethod) || answeredProofCount > 0;
        const isComplete = Boolean(d.ggbResult && d.ggbResult.allPassed) &&
            d.selectedMethod === challenge.metodoCorrecto &&
            blanksRight === blanks.length;

        return {
            ggbPts,
            methodPts,
            proofTablePts,
            logicPts,
            total,
            blanksRight,
            blanksTotal: blanks.length,
            hasAnyWork,
            isComplete
        };
    }

    function computeOverallScore() {
        let totalGgb = 0;
        let totalLogic = 0;
        let completed = 0;
        let started = 0;

        RETOS.forEach((r) => {
            const s = scoreChallenge(r);
            totalGgb += s.ggbPts;
            totalLogic += s.logicPts;
            if (s.isComplete) completed++;
            if (s.hasAnyWork) started++;
        });

        const maxPoints = RETOS.length * 10;
        const maxGgb = RETOS.length * 5;
        const maxLogic = RETOS.length * 5;
        const total = Number((totalGgb + totalLogic).toFixed(1));
        const nota5 = maxPoints > 0 ? Number(((total / maxPoints) * 5).toFixed(2)) : 0;
        return {
            totalGgb: Number(totalGgb.toFixed(1)),
            totalLogic: Number(totalLogic.toFixed(1)),
            total,
            maxPoints,
            maxGgb,
            maxLogic,
            nota5,
            completed,
            started,
            totalChallenges: RETOS.length
        };
    }

    // ==================== NAVEGACIÓN PRINCIPAL ====================
    function switchView(view) {
        // Guardar estado actual si salimos de evaluación
        if (state.activeView === 'evaluacion' && view !== 'evaluacion') {
            const current = RETOS[state.currentChallengeIdx];
            if (ggb && ggb.isReady) {
                ggb.saveChallengeState(current.id);
                captureEvidenceAsync(current.id);
            }
        }

        state.activeView = view;

        document.querySelectorAll('.nav-tab').forEach((btn) => {
            btn.classList.toggle('active', btn.dataset.view === view);
        });

        const isWorkspace = view === 'evaluacion' || view === 'laboratorio';
        $('workspace-view').classList.toggle('hidden', !isWorkspace);
        $('referencia-view').classList.toggle('hidden', view !== 'referencia');
        $('resultados-view').classList.toggle('hidden', view !== 'resultados');

        if (isWorkspace) {
            $('panel-evaluacion').classList.toggle('hidden', view !== 'evaluacion');
            $('panel-laboratorio').classList.toggle('hidden', view !== 'laboratorio');
            $('eval-verify-bar').classList.toggle('hidden', view !== 'evaluacion');
            $('lab-playback-bar').classList.toggle('hidden', view !== 'laboratorio');

            setTimeout(() => {
                if (ggb) ggb.resize();
                if (pincel) pincel.resize();
            }, 60);

            if (view === 'evaluacion') {
                loadCurrentChallengeIntoStage();
            } else {
                loadCurrentTheoremIntoStage();
            }
        } else if (view === 'referencia') {
            renderReferenceView();
        } else if (view === 'resultados') {
            renderResultsView();
        }
    }

    // ==================== MODO PINCEL ↔ GEOGEBRA ====================
    function setInteractionMode(mode) {
        const isPincel = mode === 'pincel';
        if (pincel) pincel.setActive(isPincel);

        $('btn-mode-ggb').classList.toggle('active', !isPincel);
        $('btn-mode-pincel').classList.toggle('active', isPincel);
        $('pincel-controls').classList.toggle('dimmed', !isPincel);

        const pill = $('stage-mode-pill');
        if (isPincel) {
            pill.className = 'stage-mode-pill mode-pincel';
            pill.textContent = '🎨 Modo Pincel activo · Traza sobre el lienzo (Alt+G vuelve a GeoGebra)';
        } else {
            pill.className = 'stage-mode-pill mode-ggb';
            pill.textContent = '📐 Modo GeoGebra · Construye o arrastra puntos (Alt+P activa Pincel)';
        }
    }

    async function captureEvidenceAsync(challengeId) {
        if (!ggb || !ggb.isReady || !pincel) return;
        const ggbPng = ggb.getPNGBase64();
        if (!ggbPng) return;
        const composite = await pincel.exportComposite(ggbPng);
        if (state.evalData[challengeId]) {
            state.evalData[challengeId].evidenceDataUrl = composite;
        }
    }

    // ==================== EVALUACIÓN 01 ====================
    function getCurrentChallenge() {
        return RETOS[state.currentChallengeIdx];
    }

    function loadCurrentChallengeIntoStage(forceFresh = false) {
        const challenge = getCurrentChallenge();
        if (pincel) pincel.switchContext('eval_' + challenge.id);
        if (ggb && ggb.isReady) {
            ggb.loadChallenge(challenge, forceFresh);
        }
        $('ggb-hint-box').classList.add('hidden');
        renderChallengePills();
        renderChallengeCard();
        renderVerifyResults();
        updateHeaderScore();
    }

    function selectChallenge(index) {
        if (index < 0 || index >= RETOS.length) return;
        const prev = getCurrentChallenge();
        if (ggb && ggb.isReady) {
            ggb.saveChallengeState(prev.id);
            captureEvidenceAsync(prev.id);
        }
        state.currentChallengeIdx = index;
        loadCurrentChallengeIntoStage(false);
    }

    function updateHeaderScore() {
        const overall = computeOverallScore();
        $('eval-progress-text').textContent = `Progreso: ${overall.started} / ${overall.totalChallenges} iniciados · ${overall.completed} completos`;

        const showScore = state.evalMode === 'practica' || state.evalSubmitted;
        $('eval-live-score').textContent = showScore
            ? `Puntaje: ${overall.total} / ${overall.maxPoints} pts (Nota: ${overall.nota5.toFixed(2)})`
            : 'Modo Examen · Calificación al finalizar';

        const guideBtn = $('btn-load-guide');
        const hintBtn = $('btn-show-hint');
        if (state.evalMode === 'examen' && !state.evalSubmitted) {
            guideBtn.disabled = true;
            guideBtn.title = 'Deshabilitado en Modo Examen';
            hintBtn.disabled = true;
            hintBtn.title = 'Deshabilitado en Modo Examen';
        } else {
            guideBtn.disabled = false;
            guideBtn.title = 'Carga la construcción auxiliar guía en GeoGebra';
            hintBtn.disabled = false;
            hintBtn.title = 'Ver sugerencia de herramientas de GeoGebra';
        }
    }

    function renderChallengePills() {
        const chapBar = $('eval-chapter-pills');
        if (chapBar) {
            const chapPills = [{ id: 'all', label: `Todos (${RETOS.length})` }]
                .concat(CAPITULOS.map((c) => {
                    const count = RETOS.filter((r) => r.capitulo === c.id).length;
                    return { id: c.id, label: `Cap. ${c.numero} (${count})` };
                }));
            chapBar.innerHTML = chapPills.map((p) => `
                <button type="button" class="chap-pill ${state.evalChapterFilter === p.id ? 'active' : ''}" data-eval-chap="${p.id}">
                    ${escapeHtml(p.label)}
                </button>
            `).join('');
            chapBar.querySelectorAll('[data-eval-chap]').forEach((btn) => {
                btn.addEventListener('click', () => {
                    state.evalChapterFilter = btn.dataset.evalChap;
                    state.evalSubFilter = 'all';
                    const visible = RETOS
                        .map((r, i) => ({ r, i }))
                        .filter(({ r }) => state.evalChapterFilter === 'all' || r.capitulo === state.evalChapterFilter);
                    if (visible.length && !visible.some(({ i }) => i === state.currentChallengeIdx)) {
                        selectChallenge(visible[0].i);
                    } else {
                        renderChallengePills();
                    }
                });
            });
        }

        // Subpestañas temáticas del capítulo seleccionado
        const subBar = $('eval-sub-pills');
        if (subBar) {
            if (state.evalChapterFilter === 'all') {
                subBar.innerHTML = '';
                subBar.classList.add('hidden');
            } else {
                subBar.classList.remove('hidden');
                const subtemas = [];
                RETOS.filter((r) => r.capitulo === state.evalChapterFilter).forEach((r) => {
                    const s = getSubtema(r);
                    if (!subtemas.includes(s)) subtemas.push(s);
                });
                const pills = [{ id: 'all', label: `Todos (${RETOS.filter((r) => r.capitulo === state.evalChapterFilter).length})` }]
                    .concat(subtemas.map((s) => ({
                        id: s,
                        label: `${s} (${RETOS.filter((r) => r.capitulo === state.evalChapterFilter && getSubtema(r) === s).length})`
                    })));
                subBar.innerHTML = pills.map((p) => `
                    <button type="button" class="chap-pill sub-pill ${state.evalSubFilter === p.id ? 'active' : ''}" data-eval-sub="${escapeHtml(p.id)}">
                        ${escapeHtml(p.label)}
                    </button>
                `).join('');
                subBar.querySelectorAll('[data-eval-sub]').forEach((btn) => {
                    btn.addEventListener('click', () => {
                        state.evalSubFilter = btn.dataset.evalSub;
                        const visible = RETOS
                            .map((r, i) => ({ r, i }))
                            .filter(({ r }) => (state.evalChapterFilter === 'all' || r.capitulo === state.evalChapterFilter) &&
                                (state.evalSubFilter === 'all' || getSubtema(r) === state.evalSubFilter));
                        if (visible.length && !visible.some(({ i }) => i === state.currentChallengeIdx)) {
                            selectChallenge(visible[0].i);
                        } else {
                            renderChallengePills();
                        }
                    });
                });
            }
        }

        const container = $('challenge-pills');
        container.innerHTML = RETOS.map((r, idx) => {
            if (state.evalChapterFilter !== 'all' && r.capitulo !== state.evalChapterFilter) return '';
            if (state.evalSubFilter !== 'all' && getSubtema(r) !== state.evalSubFilter) return '';
            const s = scoreChallenge(r);
            const classes = ['challenge-pill'];
            if (idx === state.currentChallengeIdx) classes.push('active');
            if (s.isComplete) classes.push('done');
            else if (s.hasAnyWork) classes.push('partial');
            return `<button type="button" class="${classes.join(' ')}" data-idx="${idx}" title="Reto ${r.numero}: ${escapeHtml(r.titulo)} (${escapeHtml(r.refLibro)}) · ${escapeHtml(getSubtema(r))}">${r.id}</button>`;
        }).join('');

        container.querySelectorAll('.challenge-pill').forEach((btn) => {
            btn.addEventListener('click', () => selectChallenge(Number(btn.dataset.idx)));
        });
    }

    function renderVerifyResults() {
        const container = $('ggb-verify-results');
        const challenge = getCurrentChallenge();
        const res = state.evalData[challenge.id].ggbResult;

        if (!res) {
            container.innerHTML = (challenge.checks || []).map((c) => `
                <div class="verify-item pending">
                    <span>○ ${escapeHtml(c.label)}</span>
                    <span class="verify-meta">Pendiente de verificar</span>
                </div>
            `).join('');
            return;
        }

        container.innerHTML = res.details.map((d) => {
            const statusClass = d.passed ? 'ok' : 'fail';
            const icon = d.passed ? '✓' : '✕';
            const meta = d.passed
                ? `Detectado: ${escapeHtml(d.matchedObject)}${d.isDynamic ? ' · Dinámico' : ''}`
                : 'No encontrado aún';
            return `
                <div class="verify-item ${statusClass}">
                    <span><strong>${icon}</strong> ${escapeHtml(d.label)}</span>
                    <span class="verify-meta">${meta}</span>
                </div>
            `;
        }).join('');
    }

    function renderChallengeCard() {
        const challenge = getCurrentChallenge();
        const data = state.evalData[challenge.id];
        const score = scoreChallenge(challenge);
        const cap = CAP_BY_ID[challenge.capitulo];
        const revealFeedback = (state.evalMode === 'practica' && data.proofChecked) || state.evalSubmitted;

        const methodButtonsHtml = challenge.opcionesMetodo.map((sigla) => {
            const m = METODO_BY_SIGLA[sigla] || { nombre: sigla };
            const cls = ['method-choice-btn'];
            if (data.selectedMethod === sigla) cls.push('selected');
            if (revealFeedback) {
                if (sigla === challenge.metodoCorrecto) cls.push('correct');
                else if (data.selectedMethod === sigla) cls.push('wrong');
            }
            return `
                <button type="button" class="${cls.join(' ')}" data-method="${sigla}">
                    <span>${sigla}</span>
                    <small>${escapeHtml(m.nombre)}</small>
                </button>
            `;
        }).join('');

        const proofRowsHtml = challenge.tablaPrueba.map((row) => {
            if (row.justificacionFija) {
                return `
                    <tr>
                        <td class="step-num-cell">${row.num}</td>
                        <td>${row.afirmacion}</td>
                        <td><span class="justification-fixed">${row.justificacionFija}</span></td>
                    </tr>
                `;
            }

            const chosen = data.proofAnswers[row.num] || '';
            const isCorrect = chosen === row.respuestaCorrecta;
            let selectClass = 'proof-select';
            let feedbackHtml = '';

            if (revealFeedback) {
                selectClass += isCorrect ? ' ok' : ' fail';
                feedbackHtml = isCorrect
                    ? '<div class="proof-feedback-line ok">✓ Correcto</div>'
                    : `<div class="proof-feedback-line fail">Correcto: ${row.respuestaCorrecta}</div>`;
            }

            const optsHtml = ['<option value="">— Elegir justificación —</option>']
                .concat(row.opciones.map((opt) => {
                    const sel = chosen === opt ? 'selected' : '';
                    return `<option value="${escapeHtml(opt)}" ${sel}>${escapeHtml(plainMathText(opt))}</option>`;
                })).join('');

            return `
                <tr>
                    <td class="step-num-cell">${row.num}</td>
                    <td>${row.afirmacion}</td>
                    <td>
                        <select class="${selectClass}" data-proof-row="${row.num}" aria-label="Justificación del paso ${row.num}">
                            ${optsHtml}
                        </select>
                        ${feedbackHtml}
                    </td>
                </tr>
            `;
        }).join('');

        const showScoreBadge = state.evalMode === 'practica' || state.evalSubmitted;
        const scoreBadgeHtml = showScoreBadge
            ? `<span class="tag tag-score">${score.total} / 10 pts (GGB: ${score.ggbPts} · Lógica: ${score.logicPts})</span>`
            : '<span class="tag tag-ref">10 pts posibles</span>';

        const card = $('challenge-card');
        card.innerHTML = `
            <div class="detail-badges">
                <div class="badge-group">
                    <span class="tag tag-ref">Reto ${challenge.numero} de ${RETOS.length} · ${escapeHtml(challenge.refLibro)}</span>
                    <span class="tag tag-method">${cap ? escapeHtml(cap.seccion + ' ' + cap.titulo) : ''}</span>
                    <span class="tag tag-sub">🏷️ ${escapeHtml(getSubtema(challenge))}</span>
                </div>
                ${scoreBadgeHtml}
            </div>

            <h2 class="detail-title">${escapeHtml(challenge.titulo)}</h2>
            <div class="statement-box">${challenge.enunciado}</div>

            <div class="ht-grid">
                <div class="ht-box hip">
                    <span class="ht-label">Hipótesis (¿Qué sé?)</span>
                    <div>${challenge.hipotesis}</div>
                </div>
                <div class="ht-box tes">
                    <span class="ht-label">Tesis (¿Qué quiero?)</span>
                    <div>${challenge.tesis}</div>
                </div>
            </div>

            <div class="consigna-box">
                <strong>Parte A — Construcción en GeoGebra (5 pts):</strong><br>
                ${challenge.consignaGeoGebra}
            </div>

            <div class="section-subhead">
                <span>Parte B — Demostración Lógica (5 pts)</span>
                <small style="color:var(--ink-light);font-weight:500;">1 pt método + 4 pts dos columnas</small>
            </div>

            <div style="font-size:0.8rem;font-weight:600;color:var(--ink-muted);margin-bottom:0.35rem;">
                1. Seleccione el método de demostración (Tabla 2.1 del libro):
            </div>
            <div class="method-choices">${methodButtonsHtml}</div>

            <div style="font-size:0.8rem;font-weight:600;color:var(--ink-muted);margin-bottom:0.35rem;">
                2. Complete las justificaciones de la demostración en dos columnas:
            </div>
            <table class="proof-table">
                <thead>
                    <tr>
                        <th style="width:32px">#</th>
                        <th>Afirmación</th>
                        <th style="width:44%">Justificación</th>
                    </tr>
                </thead>
                <tbody>${proofRowsHtml}</tbody>
            </table>

            <div class="card-nav-footer">
                <div style="display:flex;gap:0.45rem;flex-wrap:wrap;">
                    <button type="button" id="btn-check-proof" class="btn btn-primary">
                        ${state.evalMode === 'practica' ? '✓ Comprobar demostración' : '💾 Guardar respuestas'}
                    </button>
                    <button type="button" id="btn-finish-eval" class="btn btn-emerald">
                        📊 Finalizar Evaluación
                    </button>
                </div>
                <div style="display:flex;gap:0.4rem;">
                    <button type="button" id="btn-prev-challenge" class="btn btn-soft" ${state.currentChallengeIdx === 0 ? 'disabled' : ''}>← Anterior</button>
                    <button type="button" id="btn-next-challenge" class="btn btn-soft" ${state.currentChallengeIdx === RETOS.length - 1 ? 'disabled' : ''}>Siguiente →</button>
                </div>
            </div>
        `;

        // Eventos del reto
        card.querySelectorAll('.method-choice-btn').forEach((btn) => {
            btn.addEventListener('click', () => {
                data.selectedMethod = btn.dataset.method;
                if (state.evalMode === 'practica') data.proofChecked = false;
                renderChallengeCard();
                renderChallengePills();
                updateHeaderScore();
            });
        });

        card.querySelectorAll('.proof-select').forEach((sel) => {
            sel.addEventListener('change', () => {
                const rowNum = Number(sel.dataset.proofRow);
                data.proofAnswers[rowNum] = sel.value;
                if (state.evalMode === 'practica') data.proofChecked = false;
                renderChallengePills();
                updateHeaderScore();
            });
        });

        $('btn-check-proof').addEventListener('click', () => {
            if (state.evalMode === 'practica') {
                data.proofChecked = true;
                const s = scoreChallenge(challenge);
                renderChallengeCard();
                renderChallengePills();
                updateHeaderScore();
                showToast(`Demostración revisada: ${s.logicPts} / 5 pts (${s.blanksRight}/${s.blanksTotal} justificaciones).`);
            } else {
                showToast('Respuestas guardadas para el Reto ' + challenge.numero + '.');
            }
        });

        $('btn-finish-eval').addEventListener('click', async () => {
            if (ggb && ggb.isReady) {
                ggb.saveChallengeState(challenge.id);
                // Verificar automáticamente el reto activo si no se ha verificado aún
                if (!state.evalData[challenge.id].ggbResult) {
                    const res = ggb.verifyChallenge(challenge);
                    if (res.newObjectCount > 0) state.evalData[challenge.id].ggbResult = res;
                }
                await captureEvidenceAsync(challenge.id);
            }
            state.evalSubmitted = true;
            updateHeaderScore();
            switchView('resultados');
            showToast('Evaluación finalizada. Puedes exportar o imprimir tu reporte.');
        });

        $('btn-prev-challenge').addEventListener('click', () => selectChallenge(state.currentChallengeIdx - 1));
        $('btn-next-challenge').addEventListener('click', () => selectChallenge(state.currentChallengeIdx + 1));

        renderMath(card);
    }

    // ==================== LABORATORIO DEL LIBRO ====================
    function getFilteredTheorems() {
        if (state.labChapterFilter === 'all') return TEOREMAS_CONSTRUCTIVOS;
        return TEOREMAS_CONSTRUCTIVOS.filter((t) => t.capitulo === state.labChapterFilter);
    }

    function getCurrentTheorem() {
        return TEOREMAS_CONSTRUCTIVOS.find((t) => t.id === state.currentTheoremId) || TEOREMAS_CONSTRUCTIVOS[0];
    }

    function renderLabSelectors() {
        const chapContainer = $('lab-chapter-pills');
        const pills = [{ id: 'all', label: `Todos (${TEOREMAS_CONSTRUCTIVOS.length})` }]
            .concat(CAPITULOS.map((c) => {
                const count = TEOREMAS_CONSTRUCTIVOS.filter((t) => t.capitulo === c.id).length;
                return { id: c.id, label: `Cap. ${c.numero} (${count})` };
            }));

        chapContainer.innerHTML = pills.map((p) => `
            <button type="button" class="chap-pill ${state.labChapterFilter === p.id ? 'active' : ''}" data-chap="${p.id}">
                ${escapeHtml(p.label)}
            </button>
        `).join('');

        chapContainer.querySelectorAll('.chap-pill').forEach((btn) => {
            btn.addEventListener('click', () => {
                state.labChapterFilter = btn.dataset.chap;
                const filtered = getFilteredTheorems();
                if (!filtered.some((t) => t.id === state.currentTheoremId) && filtered.length) {
                    state.currentTheoremId = filtered[0].id;
                    state.labStep = 0;
                }
                renderLabSelectors();
                loadCurrentTheoremIntoStage();
            });
        });

        const select = $('lab-theorem-select');
        const filtered = getFilteredTheorems();
        select.innerHTML = filtered.map((t) => {
            const sel = t.id === state.currentTheoremId ? 'selected' : '';
            return `<option value="${t.id}" ${sel}>${t.id} — ${escapeHtml(t.titulo)} [${t.metodo}]</option>`;
        }).join('');
    }

    function loadCurrentTheoremIntoStage() {
        const theorem = getCurrentTheorem();
        if (pincel) pincel.switchContext('lab_' + theorem.id);
        if (ggb && ggb.isReady) {
            ggb.loadTheorem(theorem, state.labStep);
        }
        renderTheoremDetailCard();
        updateLabPlaybackBar();
    }

    function setLabStep(step) {
        const theorem = getCurrentTheorem();
        const max = theorem.pasos.length;
        state.labStep = Math.max(0, Math.min(step, max));
        if (ggb && ggb.isReady) {
            ggb.loadTheorem(theorem, state.labStep);
        }
        renderTheoremDetailCard();
        updateLabPlaybackBar();
    }

    function updateLabPlaybackBar() {
        const theorem = getCurrentTheorem();
        const total = theorem.pasos.length;
        $('lab-step-indicator').textContent = `Paso ${state.labStep} / ${total}`;
        $('btn-step-start').disabled = state.labStep === 0;
        $('btn-step-prev').disabled = state.labStep === 0;
        $('btn-step-next').disabled = state.labStep >= total;
        $('btn-step-all').disabled = state.labStep >= total;
        updateLabDynamicMetrics();
    }

    function updateLabDynamicMetrics() {
        if (state.activeView !== 'laboratorio' || !ggb || !ggb.isReady) return;
        const theorem = getCurrentTheorem();
        const container = $('lab-dynamic-metrics');
        if (!theorem.verificacionDinamica || !theorem.verificacionDinamica.length) {
            container.innerHTML = '';
            return;
        }
        const metrics = ggb.evaluateMeasurements(theorem.verificacionDinamica);
        container.innerHTML = metrics.map((m) => `
            <span class="metric-chip">${escapeHtml(m.label)}: <strong>${escapeHtml(m.value)}</strong></span>
        `).join('');
    }

    function renderTheoremDetailCard() {
        const theorem = getCurrentTheorem();
        const cap = CAP_BY_ID[theorem.capitulo];

        const rowsHtml = theorem.pasos.map((p) => {
            let rowClass = 'lab-row';
            if (p.num < state.labStep) rowClass += ' step-done';
            else if (p.num === state.labStep) rowClass += ' step-current';

            return `
                <tr class="${rowClass}" data-step="${p.num}" title="Clic para mostrar hasta el paso ${p.num} en GeoGebra">
                    <td class="step-num-cell">${p.num}</td>
                    <td>${p.afirmacion}</td>
                    <td><span class="justification-fixed">${p.justificacion}</span></td>
                </tr>
            `;
        }).join('');

        const segundaViaHtml = theorem.segundaVia
            ? `<div class="segunda-via-box"><strong>Segunda vía del libro:</strong> ${theorem.segundaVia}</div>`
            : '';

        const card = $('theorem-detail-card');
        card.innerHTML = `
            <div class="detail-badges">
                <div class="badge-group">
                    <span class="tag tag-ref">${theorem.id} · Cap. ${cap.numero} (${cap.seccion}) · Pág. ${theorem.pagina}</span>
                    <span class="tag tag-method">${theorem.metodo} — ${escapeHtml(theorem.metodoNombre)}</span>
                </div>
                <span class="tag tag-score">Forma: ${theorem.formaLogica}</span>
            </div>

            <h2 class="detail-title">${escapeHtml(theorem.titulo)}</h2>
            <div class="statement-box">${theorem.enunciado}</div>

            <div class="ht-grid">
                <div class="ht-box hip">
                    <span class="ht-label">Hipótesis</span>
                    <div>${theorem.hipotesis}</div>
                </div>
                <div class="ht-box tes">
                    <span class="ht-label">Tesis</span>
                    <div>${theorem.tesis}</div>
                </div>
            </div>

            <div class="strategy-box">
                <strong>Idea constructiva (Protocolo Yam Lecum):</strong> ${theorem.estrategia}
            </div>

            <div class="section-subhead">
                <span>Demostración en dos columnas (clic en cada paso para animar en GeoGebra)</span>
            </div>
            <table class="proof-table">
                <thead>
                    <tr>
                        <th style="width:32px">#</th>
                        <th>Afirmación</th>
                        <th style="width:38%">Justificación</th>
                    </tr>
                </thead>
                <tbody>${rowsHtml}</tbody>
            </table>

            ${segundaViaHtml}

            <div class="card-nav-footer">
                <span style="font-size:0.78rem;color:var(--ink-muted);">
                    💡 Arrastra los puntos base en GeoGebra para comprobar invarianza dinámica (Paso 5).
                </span>
                <button type="button" id="btn-go-eval-from-lab" class="btn btn-primary">
                    🧭 Ir a la Evaluación →
                </button>
            </div>
        `;

        card.querySelectorAll('tr.lab-row').forEach((tr) => {
            tr.addEventListener('click', () => setLabStep(Number(tr.dataset.step)));
        });

        $('btn-go-eval-from-lab').addEventListener('click', () => switchView('evaluacion'));
        renderMath(card);
    }

    // ==================== VISTA: REFERENCIA DEL LIBRO ====================
    let referenceRendered = false;
    function renderReferenceView() {
        if (referenceRendered) return;
        referenceRendered = true;

        const container = $('referencia-content');
        container.innerHTML = `
            <div class="card ref-section">
                <h3>1. Protocolo de razonamiento geométrico (Capítulo 4 — Yam Lecum)</h3>
                <div class="protocol-grid">
                    ${PROTOCOLO_YAM_LECUM.map((p) => `
                        <div class="protocol-step">
                            <div style="font-weight:700;margin-bottom:0.3rem;color:var(--navy);">
                                <span class="protocol-num">${p.paso}</span>${escapeHtml(p.titulo)}
                            </div>
                            <p style="margin:0;font-size:0.82rem;color:var(--ink-muted);">${p.descripcion}</p>
                        </div>
                    `).join('')}
                </div>
            </div>

            <div class="card ref-section">
                <h3>2. Los 11 Axiomas citables del plano euclidiano (Capítulo 3)</h3>
                <div class="ref-grid">
                    ${AXIOMAS.map((a) => `
                        <div class="ref-item">
                            <div class="ref-item-head">
                                <span class="sigla-badge">${escapeHtml(a.sigla)}</span>
                                <strong>${escapeHtml(a.nombre)}</strong>
                            </div>
                            <p>${a.enunciado}</p>
                            <p style="font-size:0.77rem;color:var(--primary);margin-top:0.35rem;"><em>Uso:</em> ${a.ejemplo}</p>
                        </div>
                    `).join('')}
                </div>
            </div>

            <div class="card ref-section">
                <h3>3. Tabla 2.1 — Los 10 Métodos de demostración (Capítulo 2)</h3>
                <table class="proof-table">
                    <thead>
                        <tr>
                            <th style="width:80px">Sigla</th>
                            <th style="width:190px">Método</th>
                            <th style="width:260px">Esquema lógico</th>
                            <th>Cuándo usarlo</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${METODOS.map((m) => `
                            <tr>
                                <td><span class="sigla-badge">${escapeHtml(m.sigla)}</span></td>
                                <td><strong>${escapeHtml(m.nombre)}</strong></td>
                                <td>${m.esquema}</td>
                                <td>${m.uso}</td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>

            <div class="card ref-section">
                <h3>4. Reglas de inferencia (Capítulo 1) y Definiciones clave</h3>
                <div class="ref-grid">
                    ${REGLAS_INFERENCIA.map((r) => `
                        <div class="ref-item">
                            <div class="ref-item-head">
                                <span class="sigla-badge">${escapeHtml(r.sigla)}</span>
                                <strong>${escapeHtml(r.nombre)}</strong>
                            </div>
                            <p>${r.esquema}</p>
                            <p style="font-size:0.78rem;color:var(--ink-light);">${r.uso}</p>
                        </div>
                    `).join('')}
                </div>
                <div style="margin-top:1rem;" class="ref-grid">
                    ${DEFINICIONES.map((d) => `
                        <div class="ref-item">
                            <strong>${escapeHtml(d.termino)}:</strong>
                            <p>${d.texto}</p>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
        renderMath(container);
    }

    // ==================== DRAWER RÁPIDO DE AXIOMAS ====================
    function renderDrawerBody() {
        const body = $('drawer-body');
        if (state.drawerTab === 'axiomas') {
            body.innerHTML = AXIOMAS.map((a) => `
                <div class="ref-item">
                    <div class="ref-item-head">
                        <span class="sigla-badge">${escapeHtml(a.sigla)}</span>
                        <strong>${escapeHtml(a.nombre)}</strong>
                    </div>
                    <p>${a.enunciado}</p>
                </div>
            `).join('');
        } else if (state.drawerTab === 'metodos') {
            body.innerHTML = METODOS.map((m) => `
                <div class="ref-item">
                    <div class="ref-item-head">
                        <span class="sigla-badge">${escapeHtml(m.sigla)}</span>
                        <strong>${escapeHtml(m.nombre)}</strong>
                    </div>
                    <p><strong>Esquema:</strong> ${m.esquema}</p>
                    <p>${m.uso}</p>
                </div>
            `).join('');
        } else {
            body.innerHTML = DEFINICIONES.map((d) => `
                <div class="ref-item">
                    <strong>${escapeHtml(d.termino)}</strong>
                    <p>${d.texto}</p>
                </div>
            `).join('');
        }
        renderMath(body);
    }

    // ==================== VISTA: RESULTADOS Y EXPORTACIÓN ====================
    function renderResultsView() {
        const overall = computeOverallScore();
        const studentLabel = state.studentName.trim() || 'Estudiante sin nombre';
        const idLabel = state.studentId.trim() || 'Sin código';
        const fecha = new Date().toLocaleString('es-CO', { dateStyle: 'long', timeStyle: 'short' });

        const itemsHtml = RETOS.map((r) => {
            const d = state.evalData[r.id];
            const s = scoreChallenge(r);
            const ggbStatus = d.ggbResult
                ? (d.ggbResult.allPassed
                    ? `<span style="color:var(--emerald);font-weight:700;">✓ Verificada (${d.ggbResult.passedCount}/${d.ggbResult.totalCount})${d.usedGuide ? ' · con guía' : ''}</span>`
                    : `<span style="color:var(--amber);font-weight:700;">⚠ Parcial (${d.ggbResult.passedCount}/${d.ggbResult.totalCount})</span>`)
                : '<span style="color:var(--ink-light);">Sin verificar en GeoGebra</span>';

            const proofSummaryRows = r.tablaPrueba
                .filter((row) => !row.justificacionFija)
                .map((row) => {
                    const ans = d.proofAnswers[row.num] || 'Sin responder';
                    const ok = ans === row.respuestaCorrecta;
                    return `
                        <tr>
                            <td class="step-num-cell">${row.num}</td>
                            <td>${row.afirmacion}</td>
                            <td style="color:${ok ? 'var(--emerald)' : 'var(--crimson)'};font-weight:600;">
                                ${ok ? '✓' : '✕'} ${escapeHtml(plainMathText(ans))}
                                ${!ok ? `<div style="color:var(--ink-muted);font-size:0.74rem;font-weight:500;">Esperada: ${row.respuestaCorrecta}</div>` : ''}
                            </td>
                        </tr>
                    `;
                }).join('');

            const thumbHtml = d.evidenceDataUrl
                ? `<img src="${d.evidenceDataUrl}" alt="Evidencia GeoGebra y Pincel del reto ${r.numero}" class="evidence-thumb">`
                : '<div class="evidence-placeholder">Sin captura guardada para este reto.<br>Verifica la construcción o usa «📸 Capturar» para adjuntar evidencia visual.</div>';

            return `
                <div class="card result-item-card">
                    <div class="detail-badges">
                        <div class="badge-group">
                            <span class="tag tag-ref">Reto ${r.numero} (${r.id}) · ${escapeHtml(r.refLibro)}</span>
                            <strong>${escapeHtml(r.titulo)}</strong>
                        </div>
                        <span class="tag tag-score">${s.total} / 10 pts</span>
                    </div>
                    <div class="result-item-grid">
                        <div>
                            <p style="margin:0 0 0.5rem;font-size:0.84rem;">
                                <strong>Construcción GeoGebra (${s.ggbPts}/5 pts):</strong> ${ggbStatus}<br>
                                <strong>Método lógico (${s.methodPts}/1 pt):</strong>
                                ${d.selectedMethod ? escapeHtml(d.selectedMethod) : 'Sin responder'}
                                ${d.selectedMethod === r.metodoCorrecto
                                    ? '<span style="color:var(--emerald);font-weight:700;">✓</span>'
                                    : `<span style="color:var(--crimson);">(Correcto: ${r.metodoCorrecto})</span>`}
                            </p>
                            <table class="proof-table" style="margin-bottom:0;">
                                <thead>
                                    <tr>
                                        <th style="width:30px">#</th>
                                        <th>Afirmación evaluada</th>
                                        <th style="width:45%">Justificación del estudiante</th>
                                    </tr>
                                </thead>
                                <tbody>${proofSummaryRows}</tbody>
                            </table>
                        </div>
                        <div>${thumbHtml}</div>
                    </div>
                </div>
            `;
        }).join('');

        const container = $('resultados-content');
        container.innerHTML = `
            <div class="results-toolbar">
                <div>
                    <h2 style="margin:0;color:var(--navy);">📊 Reporte — ${escapeHtml(TITULO)}</h2>
                    <p style="margin:0.2rem 0 0;font-size:0.86rem;color:var(--ink-muted);">
                        <strong>Estudiante:</strong> ${escapeHtml(studentLabel)} ·
                        <strong>ID:</strong> ${escapeHtml(idLabel)} ·
                        <strong>Modalidad:</strong> ${state.evalMode === 'examen' ? 'Examen evaluativo' : 'Práctica guiada'} ·
                        <strong>Fecha:</strong> ${escapeHtml(fecha)}
                    </p>
                </div>
                <div class="no-print" style="display:flex;gap:0.45rem;flex-wrap:wrap;">
                    <button type="button" id="btn-print-report" class="btn btn-primary">🖨️ Imprimir / PDF</button>
                    <button type="button" id="btn-export-csv" class="btn btn-emerald">📄 Exportar CSV</button>
                    <button type="button" id="btn-export-json" class="btn btn-soft">📦 Exportar JSON</button>
                    <button type="button" id="btn-back-eval" class="btn btn-amber">← Volver a Evaluación</button>
                </div>
            </div>

            <div class="results-summary">
                <div class="card kpi-card highlight">
                    <div class="kpi-label">Puntaje Total</div>
                    <div class="kpi-val">${overall.total} / ${overall.maxPoints}</div>
                </div>
                <div class="card kpi-card good">
                    <div class="kpi-label">Nota (Escala 0.0 – 5.0)</div>
                    <div class="kpi-val">${overall.nota5.toFixed(2)}</div>
                </div>
                <div class="card kpi-card">
                    <div class="kpi-label">Construcciones GeoGebra</div>
                    <div class="kpi-val">${overall.totalGgb} / ${overall.maxGgb}</div>
                </div>
                <div class="card kpi-card">
                    <div class="kpi-label">Demostración Dos Columnas</div>
                    <div class="kpi-val">${overall.totalLogic} / ${overall.maxLogic}</div>
                </div>
                <div class="card kpi-card">
                    <div class="kpi-label">Retos Completos</div>
                    <div class="kpi-val">${overall.completed} / ${overall.totalChallenges}</div>
                </div>
            </div>

            <p style="font-size:0.8rem;color:var(--ink-light);margin-bottom:0.85rem;">
                Referencia bibliográfica: <em>${escapeHtml(FUENTE)}</em>.
            </p>

            ${itemsHtml}
        `;

        $('btn-print-report').addEventListener('click', () => window.print());
        $('btn-export-csv').addEventListener('click', exportCSV);
        $('btn-export-json').addEventListener('click', exportJSON);
        $('btn-back-eval').addEventListener('click', () => switchView('evaluacion'));

        renderMath(container);
    }

    function triggerDownload(filename, content, mimeType) {
        const blob = new Blob([content], { type: mimeType });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
    }

    function exportCSV() {
        const overall = computeOverallScore();
        const name = (state.studentName || 'SinNombre').replace(/,/g, ' ');
        const sid = (state.studentId || 'SinID').replace(/,/g, ' ');
        const headers = ['Estudiante', 'Codigo', 'Modalidad', 'Reto', 'ReferenciaLibro', 'Titulo', 'PtsGeoGebra', 'PtsMetodo', 'PtsDosColumnas', 'TotalReto', 'NotaFinal_5'];
        const rows = RETOS.map((r) => {
            const s = scoreChallenge(r);
            return [
                name, sid, state.evalMode, r.id, r.refLibro.replace(/,/g, ';'),
                r.titulo.replace(/,/g, ';'), s.ggbPts, s.methodPts, s.proofTablePts, s.total, overall.nota5
            ].join(',');
        });
        const csv = '\uFEFF' + [headers.join(','), ...rows].join('\n');
        triggerDownload(`Evaluacion01_GeoGebra_PINCEL_${sid}.csv`, csv, 'text/csv;charset=utf-8');
        showToast('Archivo CSV descargado.');
    }

    function exportJSON() {
        const overall = computeOverallScore();
        const payload = {
            aplicacion: 'Geogebra_PINCEL_evaluacion_01',
            fuente: FUENTE,
            fecha: new Date().toISOString(),
            estudiante: { nombre: state.studentName, codigo: state.studentId },
            modalidad: state.evalMode,
            resumen: overall,
            retos: RETOS.map((r) => ({
                id: r.id,
                refLibro: r.refLibro,
                titulo: r.titulo,
                puntaje: scoreChallenge(r),
                respuestaMetodo: state.evalData[r.id].selectedMethod,
                respuestasDosColumnas: state.evalData[r.id].proofAnswers,
                verificacionGeoGebra: state.evalData[r.id].ggbResult,
                usoGuia: state.evalData[r.id].usedGuide
            }))
        };
        triggerDownload(
            `Evaluacion01_GeoGebra_PINCEL_${state.studentId || 'reporte'}.json`,
            JSON.stringify(payload, null, 2),
            'application/json'
        );
        showToast('Reporte JSON descargado.');
    }

    // ==================== INICIALIZACIÓN ====================
    function bindGlobalEvents() {
        // Tabs principales
        document.querySelectorAll('.nav-tab').forEach((btn) => {
            btn.addEventListener('click', () => switchView(btn.dataset.view));
        });

        // Estudiante y modalidad
        $('student-name').addEventListener('input', (e) => { state.studentName = e.target.value; });
        $('student-id').addEventListener('input', (e) => { state.studentId = e.target.value; });
        $('eval-mode-select').addEventListener('change', (e) => {
            state.evalMode = e.target.value;
            if (state.evalMode === 'examen') {
                $('ggb-hint-box').classList.add('hidden');
            }
            updateHeaderScore();
            renderChallengeCard();
            showToast(state.evalMode === 'examen'
                ? 'Modo Examen activado: pistas y guía ocultas hasta finalizar.'
                : 'Modo Práctica guiada activado.');
        });

        // Selector modo GeoGebra ↔ Pincel
        $('btn-mode-ggb').addEventListener('click', () => setInteractionMode('geogebra'));
        $('btn-mode-pincel').addEventListener('click', () => setInteractionMode('pincel'));

        // Herramientas de Pincel
        document.querySelectorAll('[data-pincel-tool]').forEach((btn) => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('[data-pincel-tool]').forEach((b) => b.classList.remove('active'));
                btn.classList.add('active');
                pincel.setTool(btn.dataset.pincelTool);
                setInteractionMode('pincel');
            });
        });

        document.querySelectorAll('.color-dot').forEach((dot) => {
            dot.addEventListener('click', () => {
                document.querySelectorAll('.color-dot').forEach((d) => d.classList.remove('active'));
                dot.classList.add('active');
                pincel.setColor(dot.dataset.color);
                if (pincel.tool === 'eraser') {
                    pincel.setTool('brush');
                    document.querySelectorAll('[data-pincel-tool]').forEach((b) => {
                        b.classList.toggle('active', b.dataset.pincelTool === 'brush');
                    });
                }
                setInteractionMode('pincel');
            });
        });

        $('pincel-size').addEventListener('input', (e) => pincel.setSize(e.target.value));
        $('btn-pincel-undo').addEventListener('click', () => pincel.undo());
        $('btn-pincel-redo').addEventListener('click', () => pincel.redo());
        $('btn-pincel-clear').addEventListener('click', () => {
            pincel.clear();
            showToast('Capa de Pincel limpiada (la construcción en GeoGebra permanece intacta).');
        });
        $('btn-pincel-toggle-vis').addEventListener('click', (e) => {
            const nextVis = !pincel.visible;
            pincel.setVisible(nextVis);
            e.currentTarget.classList.toggle('active', !nextVis);
            showToast(nextVis ? 'Anotaciones del Pincel visibles.' : 'Anotaciones del Pincel ocultas.');
        });

        // Utilidades del escenario
        $('btn-ggb-axes').addEventListener('click', (e) => {
            const on = ggb.toggleAxes();
            e.currentTarget.classList.toggle('active', on);
        });
        $('btn-ggb-grid').addEventListener('click', (e) => {
            const on = ggb.toggleGrid();
            e.currentTarget.classList.toggle('active', on);
        });
        $('btn-ggb-reset').addEventListener('click', () => {
            if (state.activeView === 'evaluacion') {
                const c = getCurrentChallenge();
                state.evalData[c.id].ggbResult = null;
                state.evalData[c.id].usedGuide = false;
                loadCurrentChallengeIntoStage(true);
                showToast('Construcción reiniciada a la hipótesis inicial.');
            } else {
                setLabStep(0);
                showToast('Teorema reiniciado a la hipótesis.');
            }
        });

        $('btn-export-png').addEventListener('click', async () => {
            if (!ggb || !ggb.isReady) {
                showToast('Espera a que cargue GeoGebra para capturar.');
                return;
            }
            const ggbPng = ggb.getPNGBase64();
            const dataUrl = await pincel.exportComposite(ggbPng);
            const nameTag = state.activeView === 'evaluacion' ? getCurrentChallenge().id : getCurrentTheorem().id;
            if (state.activeView === 'evaluacion') {
                state.evalData[nameTag].evidenceDataUrl = dataUrl;
            }
            const a = document.createElement('a');
            a.href = dataUrl;
            a.download = `GeoGebra_PINCEL_${nameTag}.png`;
            a.click();
            showToast(`Captura combinada (GeoGebra + Pincel) guardada: ${nameTag}.png`);
        });

        // Altura del lienzo
        const adjustHeight = (delta) => {
            state.viewportHeight = Math.max(380, Math.min(780, state.viewportHeight + delta));
            $('stage-viewport').style.height = state.viewportHeight + 'px';
            setTimeout(() => {
                ggb.resize();
                pincel.resize();
            }, 30);
        };
        $('btn-height-up').addEventListener('click', () => adjustHeight(60));
        $('btn-height-down').addEventListener('click', () => adjustHeight(-60));

        // Botones de verificación de Evaluación 01
        $('btn-verify-ggb').addEventListener('click', async () => {
            if (!ggb || !ggb.isReady) {
                showToast('GeoGebra aún está cargando…');
                return;
            }
            const challenge = getCurrentChallenge();
            const res = ggb.verifyChallenge(challenge);
            state.evalData[challenge.id].ggbResult = res;
            ggb.saveChallengeState(challenge.id);
            await captureEvidenceAsync(challenge.id);

            renderVerifyResults();
            renderChallengePills();
            renderChallengeCard();
            updateHeaderScore();

            if (res.allPassed) {
                showToast(`¡Excelente! Construcción del Reto ${challenge.numero} verificada (${res.passedCount}/${res.totalCount}).`);
            } else {
                showToast(`Verificación parcial: ${res.passedCount}/${res.totalCount} condiciones cumplidas.`);
            }
        });

        $('btn-show-hint').addEventListener('click', () => {
            const box = $('ggb-hint-box');
            const challenge = getCurrentChallenge();
            if (box.classList.contains('hidden')) {
                box.innerHTML = `<strong>💡 Pista:</strong> ${challenge.pistaHerramientas}`;
                box.classList.remove('hidden');
                renderMath(box);
            } else {
                box.classList.add('hidden');
            }
        });

        $('btn-load-guide').addEventListener('click', async () => {
            if (state.evalMode === 'examen' && !state.evalSubmitted) return;
            if (!ggb || !ggb.isReady) return;
            const challenge = getCurrentChallenge();
            ggb.applyGuideConstruction(challenge);
            state.evalData[challenge.id].usedGuide = true;
            const res = ggb.verifyChallenge(challenge);
            state.evalData[challenge.id].ggbResult = res;
            await captureEvidenceAsync(challenge.id);
            renderVerifyResults();
            renderChallengePills();
            renderChallengeCard();
            updateHeaderScore();
            showToast('Construcción guía cargada en GeoGebra (máx. 3/5 pts en construcción).');
        });

        // Controles del Laboratorio
        $('lab-theorem-select').addEventListener('change', (e) => {
            state.currentTheoremId = e.target.value;
            state.labStep = 0;
            loadCurrentTheoremIntoStage();
        });
        $('btn-step-start').addEventListener('click', () => setLabStep(0));
        $('btn-step-prev').addEventListener('click', () => setLabStep(state.labStep - 1));
        $('btn-step-next').addEventListener('click', () => setLabStep(state.labStep + 1));
        $('btn-step-all').addEventListener('click', () => setLabStep(getCurrentTheorem().pasos.length));

        // Drawer de Axiomas
        const openDrawer = () => {
            $('axioms-drawer').classList.remove('hidden');
            renderDrawerBody();
        };
        const closeDrawer = () => $('axioms-drawer').classList.add('hidden');
        $('btn-open-axioms-drawer').addEventListener('click', openDrawer);
        $('btn-close-axioms-drawer').addEventListener('click', closeDrawer);
        $('axioms-drawer-backdrop').addEventListener('click', closeDrawer);

        document.querySelectorAll('.drawer-tab').forEach((tab) => {
            tab.addEventListener('click', () => {
                document.querySelectorAll('.drawer-tab').forEach((t) => t.classList.remove('active'));
                tab.classList.add('active');
                state.drawerTab = tab.dataset.drawerTab;
                renderDrawerBody();
            });
        });

        // Atajos de teclado
        window.addEventListener('keydown', (e) => {
            if (e.altKey && e.key.toLowerCase() === 'p') {
                e.preventDefault();
                setInteractionMode('pincel');
                showToast('Modo Pincel activado');
            } else if (e.altKey && e.key.toLowerCase() === 'g') {
                e.preventDefault();
                setInteractionMode('geogebra');
                showToast('Modo GeoGebra activado');
            } else if ((e.ctrlKey || e.metaKey) && pincel && pincel.active) {
                if (e.key.toLowerCase() === 'z' && !e.shiftKey) {
                    e.preventDefault();
                    pincel.undo();
                } else if (e.key.toLowerCase() === 'y' || (e.key.toLowerCase() === 'z' && e.shiftKey)) {
                    e.preventDefault();
                    pincel.redo();
                }
            }
        });
    }

    document.addEventListener('DOMContentLoaded', () => {
        pincel = new window.PincelOverlay($('pincel-canvas'));
        setInteractionMode('geogebra');

        ggb = new window.GeoGebraManager('ggb-container', {
            onReady: () => {
                if (state.activeView === 'evaluacion') {
                    loadCurrentChallengeIntoStage(false);
                } else if (state.activeView === 'laboratorio') {
                    loadCurrentTheoremIntoStage();
                }
            },
            onError: (msg) => {
                $('ggb-container').innerHTML = `
                    <div class="ggb-loading" style="padding:1.5rem;text-align:center;">
                        <p style="color:var(--crimson);font-weight:700;margin:0;">${escapeHtml(msg)}</p>
                        <p style="font-size:0.84rem;margin:0.4rem 0 0;">Aún puedes usar la capa <strong>Pincel</strong> y completar las demostraciones en dos columnas.</p>
                    </div>
                `;
            },
            onDynamicUpdate: () => {
                updateLabDynamicMetrics();
            }
        });

        bindGlobalEvents();
        renderLabSelectors();
        renderChallengePills();
        renderChallengeCard();
        renderVerifyResults();
        updateHeaderScore();

        ggb.init();

        // Exponer para depuración / pruebas automatizadas
        window.__AppPincel = {
            state,
            get ggb() { return ggb; },
            get pincel() { return pincel; },
            switchView,
            selectChallenge,
            setLabStep,
            setInteractionMode
        };
    });
})();
