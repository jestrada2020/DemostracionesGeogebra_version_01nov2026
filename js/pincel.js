/*
 * Motor de Capa PINCEL sobre GeoGebra.
 * Permite alternar instantáneamente entre:
 *   - Modo GeoGebra (pointer-events: none en el canvas; la construcción es 100% interactiva)
 *   - Modo Pincel (anotación geométrica libre: pincel, resaltador, línea auxiliar punteada,
 *     flecha, circunferencia/arco y borrador) con deshacer/rehacer y persistencia por reto/teorema.
 */
(function (root) {
    'use strict';

    class PincelOverlay {
        constructor(canvasEl, options = {}) {
            this.canvas = canvasEl;
            this.ctx = canvasEl.getContext('2d');
            this.onChange = options.onChange || (() => {});

            this.active = false;          // false = Modo GeoGebra, true = Modo Pincel
            this.visible = true;          // Mostrar/ocultar trazos del pincel
            this.tool = 'brush';          // brush | highlighter | dashedLine | arrow | circle | eraser
            this.color = '#dc2626';       // Rojo tesis por defecto
            this.size = 4;

            this.isDrawing = false;
            this.points = [];
            this.startPt = null;
            this.snapshotBeforeShape = null;

            this.history = [];
            this.redoStack = [];
            this.maxHistory = 30;
            this.savedStates = new Map();
            this.currentKey = null;

            this._bindEvents();
            this.resize();
        }

        _bindEvents() {
            const getPos = (e) => {
                const rect = this.canvas.getBoundingClientRect();
                const clientX = e.touches ? e.touches[0].clientX : e.clientX;
                const clientY = e.touches ? e.touches[0].clientY : e.clientY;
                return {
                    x: clientX - rect.left,
                    y: clientY - rect.top
                };
            };

            const onDown = (e) => {
                if (!this.active) return;
                e.preventDefault();
                this.isDrawing = true;
                const pt = getPos(e);
                this.startPt = pt;
                this.points = [pt];
                this._pushHistory();

                if (this.tool === 'dashedLine' || this.tool === 'arrow' || this.tool === 'circle') {
                    this.snapshotBeforeShape = this.ctx.getImageData(0, 0, this.canvas.width, this.canvas.height);
                } else {
                    this._drawDot(pt);
                }
            };

            const onMove = (e) => {
                if (!this.active || !this.isDrawing) return;
                e.preventDefault();
                const pt = getPos(e);

                if (this.tool === 'dashedLine' || this.tool === 'arrow' || this.tool === 'circle') {
                    if (this.snapshotBeforeShape) {
                        this.ctx.putImageData(this.snapshotBeforeShape, 0, 0);
                    }
                    this._drawShape(this.startPt, pt);
                } else {
                    this.points.push(pt);
                    this._drawFreehandSegment();
                }
            };

            const onUp = (e) => {
                if (!this.isDrawing) return;
                this.isDrawing = false;
                this.snapshotBeforeShape = null;
                this.points = [];
                this._persistCurrent();
                this.onChange({ hasInk: this.hasContent() });
            };

            this.canvas.addEventListener('pointerdown', onDown);
            window.addEventListener('pointermove', onMove);
            window.addEventListener('pointerup', onUp);

            window.addEventListener('resize', () => this.resize());
        }

        resize() {
            const parent = this.canvas.parentElement;
            if (!parent) return;
            const w = Math.max(parent.clientWidth, 300);
            const h = Math.max(parent.clientHeight, 300);
            if (this.canvas.width === w && this.canvas.height === h) return;

            // Preservar dibujo existente al redimensionar
            const backup = document.createElement('canvas');
            backup.width = this.canvas.width || w;
            backup.height = this.canvas.height || h;
            if (this.canvas.width > 0 && this.canvas.height > 0) {
                backup.getContext('2d').drawImage(this.canvas, 0, 0);
            }

            this.canvas.width = w;
            this.canvas.height = h;
            this.ctx.drawImage(backup, 0, 0);
        }

        setActive(isActive) {
            this.active = Boolean(isActive);
            this.canvas.classList.toggle('pincel-active', this.active);
            if (this.active && !this.visible) {
                this.setVisible(true);
            }
        }

        setVisible(isVisible) {
            this.visible = Boolean(isVisible);
            this.canvas.style.opacity = this.visible ? '1' : '0';
        }

        setTool(tool) {
            this.tool = tool;
        }

        setColor(color) {
            this.color = color;
        }

        setSize(size) {
            this.size = Number(size) || 4;
        }

        _applyStrokeStyle(ctx) {
            ctx.lineCap = 'round';
            ctx.lineJoin = 'round';
            ctx.setLineDash([]);

            if (this.tool === 'eraser') {
                ctx.globalCompositeOperation = 'destination-out';
                ctx.globalAlpha = 1;
                ctx.lineWidth = Math.max(this.size * 3.5, 16);
                ctx.strokeStyle = 'rgba(0,0,0,1)';
            } else if (this.tool === 'highlighter') {
                ctx.globalCompositeOperation = 'source-over';
                ctx.globalAlpha = 0.32;
                ctx.lineWidth = Math.max(this.size * 4, 18);
                ctx.strokeStyle = this.color;
            } else {
                ctx.globalCompositeOperation = 'source-over';
                ctx.globalAlpha = 0.95;
                ctx.lineWidth = this.size;
                ctx.strokeStyle = this.color;
            }
        }

        _drawDot(pt) {
            const ctx = this.ctx;
            ctx.save();
            this._applyStrokeStyle(ctx);
            ctx.beginPath();
            ctx.arc(pt.x, pt.y, ctx.lineWidth / 2, 0, Math.PI * 2);
            ctx.fillStyle = this.tool === 'eraser' ? 'rgba(0,0,0,1)' : this.color;
            ctx.fill();
            ctx.restore();
        }

        _drawFreehandSegment() {
            const pts = this.points;
            if (pts.length < 2) return;
            const ctx = this.ctx;
            ctx.save();
            this._applyStrokeStyle(ctx);

            ctx.beginPath();
            if (pts.length === 2) {
                ctx.moveTo(pts[0].x, pts[0].y);
                ctx.lineTo(pts[1].x, pts[1].y);
            } else {
                const p0 = pts[pts.length - 3];
                const p1 = pts[pts.length - 2];
                const p2 = pts[pts.length - 1];
                const mid1 = { x: (p0.x + p1.x) / 2, y: (p0.y + p1.y) / 2 };
                const mid2 = { x: (p1.x + p2.x) / 2, y: (p1.y + p2.y) / 2 };
                ctx.moveTo(mid1.x, mid1.y);
                ctx.quadraticCurveTo(p1.x, p1.y, mid2.x, mid2.y);
            }
            ctx.stroke();
            ctx.restore();
        }

        _drawShape(p1, p2) {
            const ctx = this.ctx;
            ctx.save();
            ctx.globalCompositeOperation = 'source-over';
            ctx.globalAlpha = 0.95;
            ctx.strokeStyle = this.color;
            ctx.fillStyle = this.color;
            ctx.lineWidth = this.size;
            ctx.lineCap = 'round';
            ctx.lineJoin = 'round';

            if (this.tool === 'dashedLine') {
                ctx.setLineDash([10, 7]);
                ctx.beginPath();
                ctx.moveTo(p1.x, p1.y);
                ctx.lineTo(p2.x, p2.y);
                ctx.stroke();
            } else if (this.tool === 'arrow') {
                ctx.setLineDash([]);
                ctx.beginPath();
                ctx.moveTo(p1.x, p1.y);
                ctx.lineTo(p2.x, p2.y);
                ctx.stroke();

                const angle = Math.atan2(p2.y - p1.y, p2.x - p1.x);
                const headLen = Math.max(12, this.size * 3.5);
                ctx.beginPath();
                ctx.moveTo(p2.x, p2.y);
                ctx.lineTo(
                    p2.x - headLen * Math.cos(angle - Math.PI / 6),
                    p2.y - headLen * Math.sin(angle - Math.PI / 6)
                );
                ctx.lineTo(
                    p2.x - headLen * Math.cos(angle + Math.PI / 6),
                    p2.y - headLen * Math.sin(angle + Math.PI / 6)
                );
                ctx.closePath();
                ctx.fill();
            } else if (this.tool === 'circle') {
                ctx.setLineDash([7, 5]);
                const r = Math.hypot(p2.x - p1.x, p2.y - p1.y);
                ctx.beginPath();
                ctx.arc(p1.x, p1.y, r, 0, Math.PI * 2);
                ctx.stroke();
                // Centro marcado
                ctx.setLineDash([]);
                ctx.beginPath();
                ctx.arc(p1.x, p1.y, Math.max(3, this.size * 0.75), 0, Math.PI * 2);
                ctx.fill();
            }
            ctx.restore();
        }

        _pushHistory() {
            if (this.canvas.width === 0 || this.canvas.height === 0) return;
            const img = this.ctx.getImageData(0, 0, this.canvas.width, this.canvas.height);
            this.history.push(img);
            if (this.history.length > this.maxHistory) this.history.shift();
            this.redoStack = [];
        }

        undo() {
            if (!this.history.length) return false;
            const current = this.ctx.getImageData(0, 0, this.canvas.width, this.canvas.height);
            this.redoStack.push(current);
            const prev = this.history.pop();
            this.ctx.putImageData(prev, 0, 0);
            this._persistCurrent();
            this.onChange({ hasInk: this.hasContent() });
            return true;
        }

        redo() {
            if (!this.redoStack.length) return false;
            const current = this.ctx.getImageData(0, 0, this.canvas.width, this.canvas.height);
            this.history.push(current);
            const next = this.redoStack.pop();
            this.ctx.putImageData(next, 0, 0);
            this._persistCurrent();
            this.onChange({ hasInk: this.hasContent() });
            return true;
        }

        clear(recordHistory = true) {
            if (recordHistory) this._pushHistory();
            this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
            this._persistCurrent();
            this.onChange({ hasInk: false });
        }

        hasContent() {
            if (!this.canvas.width || !this.canvas.height) return false;
            const data = this.ctx.getImageData(0, 0, this.canvas.width, this.canvas.height).data;
            for (let i = 3; i < data.length; i += 16) {
                if (data[i] > 0) return true;
            }
            return false;
        }

        _persistCurrent() {
            if (!this.currentKey) return;
            try {
                if (this.hasContent()) {
                    this.savedStates.set(this.currentKey, this.canvas.toDataURL('image/png'));
                } else {
                    this.savedStates.delete(this.currentKey);
                }
            } catch (e) {
                // Ignorar en entornos sin canvas exportable
            }
        }

        switchContext(newKey) {
            this._persistCurrent();
            this.currentKey = newKey;
            this.history = [];
            this.redoStack = [];
            this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

            const savedUrl = this.savedStates.get(newKey);
            if (savedUrl) {
                const img = new Image();
                img.onload = () => {
                    if (this.currentKey === newKey) {
                        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
                        this.ctx.drawImage(img, 0, 0);
                        this.onChange({ hasInk: true });
                    }
                };
                img.src = savedUrl;
            } else {
                this.onChange({ hasInk: false });
            }
        }

        getSavedDataURL(key) {
            if (key === this.currentKey) this._persistCurrent();
            return this.savedStates.get(key) || null;
        }

        /**
         * Combina una captura PNG base64 de GeoGebra con la capa del Pincel en una sola imagen.
         */
        async exportComposite(ggbPngBase64) {
            const w = this.canvas.width || 800;
            const h = this.canvas.height || 520;
            const out = document.createElement('canvas');
            out.width = w;
            out.height = h;
            const ctx = out.getContext('2d');
            ctx.fillStyle = '#ffffff';
            ctx.fillRect(0, 0, w, h);

            if (ggbPngBase64) {
                await new Promise((resolve) => {
                    const img = new Image();
                    img.onload = () => {
                        ctx.drawImage(img, 0, 0, w, h);
                        resolve();
                    };
                    img.onerror = resolve;
                    img.src = ggbPngBase64.startsWith('data:') ? ggbPngBase64 : `data:image/png;base64,${ggbPngBase64}`;
                });
            }

            if (this.visible) {
                ctx.drawImage(this.canvas, 0, 0, w, h);
            }
            return out.toDataURL('image/png');
        }
    }

    root.PincelOverlay = PincelOverlay;
})(window);
