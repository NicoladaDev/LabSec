(function () {
  'use strict';

  const NetSecLabRenderers = {
    renderLabWorkspace(viewport, mod, lab) {
      const lState = window.NetSecPlatform.getLabState(mod.id, lab.id);
      const esc = (v) => window.NetSecPlatform.escapeHtml(v);
      const safeAttempts = Math.max(0, Math.trunc(Number(lState.attempts) || 0));
      const safeHints = Math.max(0, Math.trunc(Number(lState.hintsRevealed) || 0));
      const safeOfficialGrade = Math.max(0, Math.min(10, Number(lState.bestScore) || 0));
      const diffClass = lab.difficulty === 'Básico' ? 'badge-basic' : lab.difficulty === 'Intermediário' ? 'badge-inter' : 'badge-adv';

      viewport.innerHTML = `
        <div class="lab-workspace">
          <div class="lab-toolbar">
            <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">
              <button class="btn btn-secondary" id="btn-lab-back">← Todos os Labs</button>
              <span class="badge ${diffClass}">${esc(lab.difficulty)}</span>
              <span class="badge badge-cyan">${esc(lab.source)}</span>
            </div>
            <div style="display:flex;align-items:center;gap:12px;font-family:var(--font-mono);font-size:12px">
              <span>Tentativas: <strong id="lab-attempts-val">${safeAttempts}</strong></span>
              <span>Dicas: <strong id="lab-hints-val">${safeHints}/${lab.hints.length}</strong></span>
              <span><span id="lab-grade-label">${lState.completed ? 'Nota oficial:' : 'Nota possível:'}</span> <strong id="lab-possible-grade" style="color:var(--accent-emerald)">${(lState.completed ? safeOfficialGrade : window.NetSecPlatform.calculateScoreFromHints(safeHints)).toFixed(1)}</strong></span>
            </div>
          </div>

          <div class="lab-briefing-box">
            <h3>Missão Prática — ${esc(lab.title)}</h3>
            <p>${esc(lab.instructions)}</p>
            ${lab.requirements ? `<ul>${lab.requirements.map(r => `<li>${esc(r)}</li>`).join('')}</ul>` : ''}
          </div>

          <div id="lab-interactive-root"></div>

          <div class="lab-action-bar">
            <div style="display:flex;gap:10px;flex-wrap:wrap">
              <button class="btn btn-primary" id="btn-lab-verify">Validar Solução</button>
              <button class="btn btn-secondary" id="btn-lab-clear">Limpar Bancada</button>
              <button class="btn btn-warning" id="btn-lab-hint">
                Solicitar Dica (${safeHints}/${lab.hints.length})
              </button>
            </div>
            <button class="btn btn-secondary" id="btn-lab-practice" style="display:${lState.completed ? 'inline-flex' : 'none'}">
              Refazer para Praticar
            </button>
          </div>

          <div class="feedback-panel" id="lab-feedback-panel"></div>

          <div class="hints-panel" id="lab-hints-panel" style="display:${safeHints > 0 ? 'flex' : 'none'}">
            <div style="font-family:var(--font-mono);font-size:11.5px;color:var(--accent-amber);text-transform:uppercase">
              Central de Dicas Progressivas (Sem Revelar Gabarito)
            </div>
            <div id="lab-hints-list"></div>
          </div>
        </div>
      `;

      const root = viewport.querySelector('#lab-interactive-root');
      let controller = null;

      if (lab.type === 'cable-connect') {
        controller = this.mountCableConnect(root, lab);
      } else if (lab.type === 'layer-match') {
        controller = this.mountLayerMatch(root, lab);
      } else if (lab.type === 'packet-builder') {
        controller = this.mountPacketBuilder(root, lab);
      } else if (lab.type === 'troubleshoot') {
        controller = this.mountTroubleshoot(root, lab);
      } else if (lab.type === 'config-matrix') {
        controller = this.mountConfigMatrix(root, lab);
      } else if (lab.type === 'rule-builder') {
        controller = this.mountRuleBuilder(root, lab);
      }

      const renderHints = () => {
        const curState = window.NetSecPlatform.getLabState(mod.id, lab.id);
        const list = viewport.querySelector('#lab-hints-list');
        const panel = viewport.querySelector('#lab-hints-panel');
        const hintBtn = viewport.querySelector('#btn-lab-hint');

        viewport.querySelector('#lab-hints-val').textContent = `${curState.hintsRevealed}/${lab.hints.length}`;
        const gradeLabelEl = viewport.querySelector('#lab-grade-label');
        if (gradeLabelEl) {
          gradeLabelEl.textContent = curState.completed ? 'Nota oficial:' : 'Nota possível:';
        }
        viewport.querySelector('#lab-possible-grade').textContent = (
          curState.completed
            ? Math.max(0, Math.min(10, Number(curState.bestScore) || 0))
            : window.NetSecPlatform.calculateScoreFromHints(curState.hintsRevealed)
        ).toFixed(1);
        hintBtn.textContent = curState.hintsRevealed >= lab.hints.length
          ? 'Todas as Dicas Liberadas (3/3)'
          : `Solicitar Dica (${curState.hintsRevealed}/${lab.hints.length})`;
        hintBtn.disabled = curState.hintsRevealed >= lab.hints.length;

        if (curState.hintsRevealed > 0) {
          panel.style.display = 'flex';
          list.innerHTML = lab.hints.slice(0, curState.hintsRevealed).map((h, i) => `
            <div class="hint-item">
              <strong>DICA NÍVEL ${i + 1} DE ${lab.hints.length}</strong>
              ${h}
            </div>
          `).join('');
        } else {
          panel.style.display = 'none';
          list.innerHTML = '';
        }
      };

      renderHints();

      const goBackToLabs = () => {
        window.NetSecPlatform.activeLabId = null;
        window.NetSecPlatform.renderView('labs');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      };

      viewport.querySelector('#btn-lab-back').addEventListener('click', goBackToLabs);

      const practiceBtn = viewport.querySelector('#btn-lab-practice');
      if (practiceBtn) {
        practiceBtn.addEventListener('click', () => {
          if (controller && controller.reset) controller.reset();
          const fb = viewport.querySelector('#lab-feedback-panel');
          fb.className = 'feedback-panel';
          fb.innerHTML = '';
          window.NetSecPlatform.toast('Bancada limpa para prática. Sua nota oficial continua salva.');
        });
      }

      // Restore saved visual solution when reopening a completed lab
      if (lState.completed) {
        if (controller && controller.loadState && lState.savedSolution) {
          controller.loadState(lState.savedSolution, true);
        }
        const fb = viewport.querySelector('#lab-feedback-panel');
        fb.className = 'feedback-panel show success';
        fb.innerHTML = `
          <strong>✓ Laboratório concluído — Nota oficial registrada: ${safeOfficialGrade.toFixed(1)} / 10.0</strong>
          <p style="margin-top:6px">Sua solução validada foi carregada para visualização. Para treinar novamente sem alterar a nota oficial, clique em <strong>Refazer para Praticar</strong>.</p>
          <div style="margin-top:14px">
            <button class="btn btn-emerald" id="btn-lab-success-back">✓ Concluído — Voltar aos Laboratórios</button>
          </div>
        `;
        const initBackBtn = fb.querySelector('#btn-lab-success-back');
        if (initBackBtn) initBackBtn.addEventListener('click', goBackToLabs);
      }

      viewport.querySelector('#btn-lab-clear').addEventListener('click', () => {
        if (controller && controller.reset) controller.reset();
        const fb = viewport.querySelector('#lab-feedback-panel');
        fb.className = 'feedback-panel';
        fb.innerHTML = '';
      });

      viewport.querySelector('#btn-lab-hint').addEventListener('click', () => {
        window.NetSecPlatform.revealNextHint(mod.id, lab.id, lab.hints.length);
        renderHints();
      });

      viewport.querySelector('#btn-lab-verify').addEventListener('click', () => {
        const result = controller.validate();
        const fb = viewport.querySelector('#lab-feedback-panel');

        if (result.passed) {
          const wasAlreadyCompleted = Boolean(window.NetSecPlatform.getLabState(mod.id, lab.id).completed);
          const snapshot = controller && controller.getState ? controller.getState() : null;
          const score = window.NetSecPlatform.recordLabSuccess(mod.id, lab.id, snapshot);
          const curState = window.NetSecPlatform.getLabState(mod.id, lab.id);
          viewport.querySelector('#lab-attempts-val').textContent = curState.attempts;
          if (practiceBtn) practiceBtn.style.display = 'inline-flex';
          renderHints();
          fb.className = 'feedback-panel show success';
          fb.innerHTML = `
            <strong>${wasAlreadyCompleted
              ? `✓ Solução validada em modo prática! Nota oficial mantida: ${score.toFixed(1)} / 10.0`
              : `✓ Laboratório concluído com sucesso! Nota oficial registrada: ${score.toFixed(1)} / 10.0`}</strong>
            <p style="margin-top:6px">${result.message}</p>
            <div style="margin-top:14px">
              <button class="btn btn-emerald" id="btn-lab-success-back">✓ Concluído — Voltar aos Laboratórios</button>
            </div>
          `;
          const successBackBtn = fb.querySelector('#btn-lab-success-back');
          if (successBackBtn) {
            successBackBtn.addEventListener('click', goBackToLabs);
          }
          if (fb.scrollIntoView) fb.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
          if (controller.onSuccess) controller.onSuccess();
          window.NetSecPlatform.toast(wasAlreadyCompleted
            ? `Lab ${lab.code} validado em modo prática! Nota oficial mantida: ${score.toFixed(1)}`
            : `Lab ${lab.code} concluído! Nota ${score.toFixed(1)}`);
        } else {
          window.NetSecPlatform.recordLabFailure(mod.id, lab.id);
          const curState = window.NetSecPlatform.getLabState(mod.id, lab.id);
          viewport.querySelector('#lab-attempts-val').textContent = curState.attempts;
          fb.className = 'feedback-panel show error';
          fb.innerHTML = `
            <strong>✕ Verificação reprovada — ${result.summary}</strong>
            <p style="margin-top:6px">${result.diagnostic}</p>
            <p style="margin-top:6px;font-size:12.5px;opacity:0.9">
              O sistema não exibe o gabarito automaticamente. Revise suas escolhas ou clique em <strong>Solicitar Dica</strong>.
            </p>
          `;
        }
      });
    },

    /* ============================================================
       1. INTERACTIVE CABLE & TOPOLOGY CONNECT LAB
       ============================================================ */
    mountCableConnect(root, lab) {
      let activeMedium = lab.mediaTools[0].id;
      let selectedNodeId = null;
      let connections = []; // { from, to, medium }

      const mediaMap = {};
      lab.mediaTools.forEach(m => { mediaMap[m.id] = m; });

      const nodeMap = {};
      lab.nodes.forEach(n => { nodeMap[n.id] = n; });

      root.innerHTML = `
        <div class="cable-palette">
          <span class="palette-label">MEIO DE TRANSMISSÃO:</span>
          ${lab.mediaTools.map((m, idx) => `
            <button class="cable-tool-btn ${idx === 0 ? 'active' : ''}" data-medium="${m.id}">
              <span class="cable-swatch" style="background:${m.color};${m.dashed ? 'border-top:3px dashed ' + m.color + ';background:transparent;height:0' : ''}"></span>
              <span>${m.label}</span>
            </button>
          `).join('')}
        </div>

        <div class="topology-stage" id="topo-stage">
          ${(lab.zones || []).map(z => `
            <div class="topology-zone" style="left:${z.x}%;top:${z.y}%;width:${z.w}%;height:${z.h}%">
              <span class="topology-zone-label">${z.label}</span>
            </div>
          `).join('')}
          <svg class="topology-svg" id="topo-svg" viewBox="0 0 1000 470" preserveAspectRatio="none"></svg>
          ${lab.nodes.map(n => `
            <div class="topo-node" data-node-id="${n.id}" style="left:${n.x}%;top:${n.y}%">
              <div class="topo-node-icon">${n.icon}</div>
              <div class="topo-node-name">${n.label}</div>
              <div class="topo-node-sub">${n.sub || ''}</div>
            </div>
          `).join('')}
        </div>

        <div class="connections-tray">
          <div class="connections-tray-title">
            <span>ENLACES CONECTADOS NA BANCADA (<span id="conn-count">0</span>)</span>
            <span>Clique no dispositivo A e depois no B para ligar • Clique no cabo ou no X para remover</span>
          </div>
          <div class="connection-chips" id="conn-chips">
            <span style="font-size:12px;color:var(--text-muted)">Nenhum enlace conectado ainda.</span>
          </div>
        </div>
      `;

      const svg = root.querySelector('#topo-svg');
      const chips = root.querySelector('#conn-chips');
      const countEl = root.querySelector('#conn-count');

      const pairKey = (a, b) => [a, b].sort().join('__');

      const renderConnections = (animateFlow = false) => {
        countEl.textContent = connections.length;
        svg.innerHTML = '';

        connections.forEach((c, idx) => {
          const n1 = nodeMap[c.from];
          const n2 = nodeMap[c.to];
          const m = mediaMap[c.medium];
          const x1 = (n1.x / 100) * 1000;
          const y1 = (n1.y / 100) * 470;
          const x2 = (n2.x / 100) * 1000;
          const y2 = (n2.y / 100) * 470;
          const mx = (x1 + x2) / 2;
          const my = (y1 + y2) / 2;

          const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
          g.setAttribute('class', 'cable-hit-line');
          g.addEventListener('click', () => {
            connections.splice(idx, 1);
            renderConnections(false);
          });

          const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
          line.setAttribute('x1', x1);
          line.setAttribute('y1', y1);
          line.setAttribute('x2', x2);
          line.setAttribute('y2', y2);
          line.setAttribute('stroke', m.color);
          line.setAttribute('stroke-width', '4');
          if (m.dashed) line.setAttribute('stroke-dasharray', '9 6');
          g.appendChild(line);

          // Wider invisible hit target
          const hit = document.createElementNS('http://www.w3.org/2000/svg', 'line');
          hit.setAttribute('x1', x1);
          hit.setAttribute('y1', y1);
          hit.setAttribute('x2', x2);
          hit.setAttribute('y2', y2);
          hit.setAttribute('stroke', 'transparent');
          hit.setAttribute('stroke-width', '16');
          g.appendChild(hit);

          // Medium tag pill
          const rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
          rect.setAttribute('x', mx - 40);
          rect.setAttribute('y', my - 11);
          rect.setAttribute('width', '80');
          rect.setAttribute('height', '20');
          rect.setAttribute('rx', '6');
          rect.setAttribute('fill', '#050506');
          rect.setAttribute('stroke', m.color);
          rect.setAttribute('stroke-width', '1.2');
          g.appendChild(rect);

          const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
          text.setAttribute('x', mx);
          text.setAttribute('y', my + 3);
          text.setAttribute('text-anchor', 'middle');
          text.setAttribute('fill', '#f1f5f9');
          text.setAttribute('font-size', '10.5');
          text.setAttribute('font-family', 'monospace');
          text.textContent = m.shortLabel;
          g.appendChild(text);

          if (animateFlow) {
            const pulse = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
            pulse.setAttribute('r', '5');
            pulse.setAttribute('fill', '#10b981');
            const anim = document.createElementNS('http://www.w3.org/2000/svg', 'animateMotion');
            anim.setAttribute('dur', '1.4s');
            anim.setAttribute('repeatCount', 'indefinite');
            anim.setAttribute('path', `M${x1},${y1} L${x2},${y2}`);
            pulse.appendChild(anim);
            g.appendChild(pulse);
          }

          svg.appendChild(g);
        });

        if (connections.length === 0) {
          chips.innerHTML = '<span style="font-size:12px;color:var(--text-muted)">Nenhum enlace conectado ainda.</span>';
          return;
        }

        chips.innerHTML = connections.map((c, idx) => {
          const m = mediaMap[c.medium];
          return `
            <span class="conn-chip" style="border-color:${m.color}">
              <span style="color:${m.color}">●</span>
              <span>${nodeMap[c.from].label} ↔ ${nodeMap[c.to].label} [${m.shortLabel}]</span>
              <button data-del-conn="${idx}" title="Remover enlace">×</button>
            </span>
          `;
        }).join('');

        chips.querySelectorAll('[data-del-conn]').forEach(btn => {
          btn.addEventListener('click', () => {
            const i = parseInt(btn.getAttribute('data-del-conn'), 10);
            connections.splice(i, 1);
            renderConnections(false);
          });
        });
      };

      root.querySelectorAll('.cable-tool-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          activeMedium = btn.getAttribute('data-medium');
          root.querySelectorAll('.cable-tool-btn').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
        });
      });

      root.querySelectorAll('.topo-node').forEach(nodeEl => {
        nodeEl.addEventListener('click', () => {
          const id = nodeEl.getAttribute('data-node-id');
          if (!selectedNodeId) {
            selectedNodeId = id;
            nodeEl.classList.add('selected');
            return;
          }
          if (selectedNodeId === id) {
            selectedNodeId = null;
            nodeEl.classList.remove('selected');
            return;
          }
          const key = pairKey(selectedNodeId, id);
          const existingIdx = connections.findIndex(c => pairKey(c.from, c.to) === key);
          if (existingIdx >= 0) {
            connections[existingIdx].medium = activeMedium;
          } else {
            connections.push({ from: selectedNodeId, to: id, medium: activeMedium });
          }
          root.querySelectorAll('.topo-node').forEach(el => el.classList.remove('selected'));
          selectedNodeId = null;
          renderConnections(false);
        });
      });

      return {
        getState() {
          return {
            connections: connections.map(c => ({ from: c.from, to: c.to, medium: c.medium }))
          };
        },
        loadState(saved, isCompleted) {
          if (!saved || !Array.isArray(saved.connections)) return;
          connections = saved.connections
            .filter(c => c && nodeMap[c.from] && nodeMap[c.to] && mediaMap[c.medium])
            .map(c => ({ from: c.from, to: c.to, medium: c.medium }));
          selectedNodeId = null;
          root.querySelectorAll('.topo-node').forEach(el => el.classList.remove('selected'));
          renderConnections(Boolean(isCompleted));
        },
        reset() {
          connections = [];
          selectedNodeId = null;
          root.querySelectorAll('.topo-node').forEach(el => el.classList.remove('selected'));
          renderConnections(false);
        },
        onSuccess() {
          renderConnections(true);
        },
        validate() {
          const expected = lab.expectedLinks;
          let exactMatched = 0;
          let rightPairWrongMedium = 0;

          const expectedMap = {};
          expected.forEach(e => {
            expectedMap[pairKey(e.from, e.to)] = e.medium;
          });

          let extraLinks = 0;
          connections.forEach(c => {
            const k = pairKey(c.from, c.to);
            if (expectedMap[k]) {
              if (expectedMap[k] === c.medium) {
                exactMatched += 1;
              } else {
                rightPairWrongMedium += 1;
              }
            } else {
              extraLinks += 1;
            }
          });

          const missing = expected.length - exactMatched - rightPairWrongMedium;
          if (exactMatched === expected.length && extraLinks === 0 && rightPairWrongMedium === 0) {
            return {
              passed: true,
              message: lab.successMessage
            };
          }

          const notes = [];
          notes.push(`${exactMatched} de ${expected.length} enlaces estão corretos (dispositivos + meio físico).`);
          if (rightPairWrongMedium > 0) {
            notes.push(`${rightPairWrongMedium} enlace(s) conectam os dispositivos certos, mas com meio de transmissão inadequado.`);
          }
          if (missing > 0) {
            notes.push(`Falta(m) ${missing} enlace(s) obrigatório(s).`);
          }
          if (extraLinks > 0) {
            notes.push(`Há ${extraLinks} conexão(ões) incorreta(s) ou desnecessária(s) na topologia.`);
          }

          return {
            passed: false,
            summary: `${exactMatched}/${expected.length} enlaces corretos`,
            diagnostic: notes.join(' ')
          };
        }
      };
    },

    /* ============================================================
       2. INTERACTIVE PATCH PANEL (WIRE MATCHING) LAB
       ============================================================ */
    mountLayerMatch(root, lab) {
      let selectedLeft = null;
      const mappings = {}; // leftId -> rightId

      const palette = ['#22d3ee', '#3b82f6', '#10b981', '#f59e0b', '#a855f7', '#ec4899', '#14b8a6'];

      root.innerHTML = `
        <div class="patch-panel-wrapper" id="patch-wrapper">
          <svg class="patch-svg" id="patch-svg"></svg>
          <div class="patch-columns">
            <div class="patch-col">
              <div class="patch-col-title">${lab.leftTitle}</div>
              ${lab.leftItems.map(item => `
                <button class="patch-port" data-side="left" data-id="${item.id}">
                  <div>
                    <div class="patch-port-main">${item.label}</div>
                    ${item.sub ? `<div class="patch-port-sub">${item.sub}</div>` : ''}
                  </div>
                  <span class="port-jack" data-jack-left="${item.id}"></span>
                </button>
              `).join('')}
            </div>

            <div></div>

            <div class="patch-col" style="justify-content:center">
              <div class="patch-col-title">${lab.rightTitle}</div>
              ${lab.rightItems.map(item => `
                <button class="patch-port" data-side="right" data-id="${item.id}">
                  <span class="port-jack" data-jack-right="${item.id}"></span>
                  <div style="flex:1">
                    <div class="patch-port-main">${item.label}</div>
                    ${item.sub ? `<div class="patch-port-sub">${item.sub}</div>` : ''}
                  </div>
                </button>
              `).join('')}
            </div>
          </div>
        </div>
        <div style="margin-top:8px;font-family:var(--font-mono);font-size:11.5px;color:var(--text-muted)">
          Instrução: clique em um item à esquerda e depois clique no destino correspondente à direita. Clique em um cabo para desconectá-lo.
        </div>
      `;

      const wrapper = root.querySelector('#patch-wrapper');
      const svg = root.querySelector('#patch-svg');

      const drawWires = () => {
        const wRect = wrapper.getBoundingClientRect();
        svg.setAttribute('viewBox', `0 0 ${wRect.width} ${wRect.height}`);
        svg.innerHTML = '';

        root.querySelectorAll('.patch-port').forEach(p => p.classList.remove('connected'));

        Object.entries(mappings).forEach(([lId, rId], idx) => {
          const lJack = wrapper.querySelector(`[data-jack-left="${lId}"]`);
          const rJack = wrapper.querySelector(`[data-jack-right="${rId}"]`);
          if (!lJack || !rJack) return;

          lJack.closest('.patch-port').classList.add('connected');
          rJack.closest('.patch-port').classList.add('connected');

          const lr = lJack.getBoundingClientRect();
          const rr = rJack.getBoundingClientRect();
          const x1 = lr.left + lr.width / 2 - wRect.left;
          const y1 = lr.top + lr.height / 2 - wRect.top;
          const x2 = rr.left + rr.width / 2 - wRect.left;
          const y2 = rr.top + rr.height / 2 - wRect.top;
          const dx = Math.abs(x2 - x1) * 0.5;

          const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
          path.setAttribute('d', `M ${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`);
          path.setAttribute('fill', 'none');
          path.setAttribute('stroke', palette[idx % palette.length]);
          path.setAttribute('stroke-width', '3.5');
          path.setAttribute('stroke-linecap', 'round');
          path.addEventListener('click', () => {
            delete mappings[lId];
            drawWires();
          });
          svg.appendChild(path);
        });
      };

      root.querySelectorAll('[data-side="left"]').forEach(btn => {
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-id');
          if (selectedLeft === id) {
            selectedLeft = null;
            btn.classList.remove('selected');
            return;
          }
          selectedLeft = id;
          root.querySelectorAll('[data-side="left"]').forEach(b => b.classList.remove('selected'));
          btn.classList.add('selected');
        });
      });

      root.querySelectorAll('[data-side="right"]').forEach(btn => {
        btn.addEventListener('click', () => {
          if (!selectedLeft) {
            window.NetSecPlatform.toast('Selecione primeiro um terminal à esquerda.');
            return;
          }
          const rId = btn.getAttribute('data-id');
          if (lab.oneToOne) {
            Object.keys(mappings).forEach(k => {
              if (mappings[k] === rId) delete mappings[k];
            });
          }
          mappings[selectedLeft] = rId;
          selectedLeft = null;
          root.querySelectorAll('[data-side="left"]').forEach(b => b.classList.remove('selected'));
          drawWires();
        });
      });

      const onResize = () => drawWires();
      window.addEventListener('resize', onResize);
      setTimeout(drawWires, 30);

      return {
        getState() {
          return { mappings: { ...mappings } };
        },
        loadState(saved) {
          if (!saved || !saved.mappings || typeof saved.mappings !== 'object') return;
          Object.keys(mappings).forEach(k => delete mappings[k]);
          const validLeft = new Set(lab.leftItems.map(i => i.id));
          const validRight = new Set(lab.rightItems.map(i => i.id));
          Object.entries(saved.mappings).forEach(([lId, rId]) => {
            if (validLeft.has(lId) && validRight.has(rId)) {
              mappings[lId] = rId;
            }
          });
          selectedLeft = null;
          root.querySelectorAll('.patch-port').forEach(b => b.classList.remove('selected'));
          setTimeout(drawWires, 40);
        },
        reset() {
          Object.keys(mappings).forEach(k => delete mappings[k]);
          selectedLeft = null;
          root.querySelectorAll('.patch-port').forEach(b => b.classList.remove('selected'));
          drawWires();
        },
        validate() {
          const total = lab.leftItems.length;
          let connected = 0;
          let correct = 0;
          lab.leftItems.forEach(item => {
            if (mappings[item.id]) {
              connected += 1;
              if (mappings[item.id] === item.expectedRight) {
                correct += 1;
              }
            }
          });

          if (correct === total) {
            return {
              passed: true,
              message: lab.successMessage
            };
          }

          return {
            passed: false,
            summary: `${correct}/${total} ligações corretas`,
            diagnostic: `Você conectou ${connected} de ${total} terminais. ${correct} ligação(ões) estão tecnicamente corretas e ${total - correct} precisam de revisão.`
          };
        }
      };
    },

    /* ============================================================
       3. INTERACTIVE PACKET ENCAPSULATION BUILDER LAB
       ============================================================ */
    mountPacketBuilder(root, lab) {
      let activeIdx = 0;
      const stateByScenario = lab.scenarios.map(sc => ({
        order: new Array(sc.expectedOrder.length).fill(null),
        fields: {}
      }));

      const renderScenario = () => {
        const sc = lab.scenarios[activeIdx];
        const st = stateByScenario[activeIdx];

        root.innerHTML = `
          <div class="scenario-tabs">
            ${lab.scenarios.map((s, idx) => `
              <button class="scenario-tab ${idx === activeIdx ? 'active' : ''}" data-sc-tab="${idx}">
                ${s.tabLabel}
              </button>
            `).join('')}
          </div>

          <div class="card">
            <div style="font-size:14px;font-weight:700;margin-bottom:6px">${sc.title}</div>
            <p style="font-size:13px;color:var(--text-secondary);margin-bottom:14px">${sc.context}</p>

            <div class="scenario-topology-strip">
              ${sc.devices.map((d, di) => `
                <div class="strip-device">
                  <div class="strip-device-title">${d.name}</div>
                  <div class="strip-device-spec">${d.specs.join('<br/>')}</div>
                </div>
                ${di < sc.devices.length - 1 ? '<span class="strip-arrow">→</span>' : ''}
              `).join('')}
            </div>

            <div style="font-family:var(--font-mono);font-size:11.5px;color:var(--accent-cyan);margin-bottom:6px">
              ETAPA 1 — MONTE A ORDEM DO QUADRO ETHERNET ENCAPSULADO (CLIQUE NOS BLOCOS ABAIXO):
            </div>

            <div class="pdu-slots-row">
              ${st.order.map((val, idx) => `
                <div class="pdu-slot ${val ? 'filled' : ''}" data-slot="${idx}">
                  <span class="pdu-slot-idx">POSIÇÃO ${idx + 1}</span>
                  <span class="pdu-slot-val">${val ? sc.orderTokens.find(t => t.id === val).label : 'Vazio'}</span>
                </div>
              `).join('')}
            </div>

            <div class="pdu-bank">
              ${sc.orderTokens.map(tok => `
                <button class="pdu-token ${st.order.includes(tok.id) ? 'used' : ''}" data-token="${tok.id}">
                  + ${tok.label}
                </button>
              `).join('')}
            </div>

            <div style="font-family:var(--font-mono);font-size:11.5px;color:var(--accent-cyan);margin-bottom:10px">
              ETAPA 2 — PREENCHA OS CABEÇALHOS DO QUADRO AO SAIR DO DISPOSITIVO DE ORIGEM:
            </div>

            <div class="header-fields-grid">
              ${sc.fields.map(f => `
                <div class="field-group">
                  <label for="f-${sc.id}-${f.id}">${f.label}</label>
                  <select id="f-${sc.id}-${f.id}" data-field-id="${f.id}">
                    <option value="">-- Selecione --</option>
                    ${f.options.map(o => `
                      <option value="${o}" ${st.fields[f.id] === o ? 'selected' : ''}>${o}</option>
                    `).join('')}
                  </select>
                </div>
              `).join('')}
            </div>
          </div>
        `;

        root.querySelectorAll('[data-sc-tab]').forEach(btn => {
          btn.addEventListener('click', () => {
            activeIdx = parseInt(btn.getAttribute('data-sc-tab'), 10);
            renderScenario();
          });
        });

        root.querySelectorAll('[data-token]').forEach(btn => {
          btn.addEventListener('click', () => {
            const tokId = btn.getAttribute('data-token');
            const emptySlot = st.order.findIndex(v => v === null);
            if (emptySlot >= 0) {
              st.order[emptySlot] = tokId;
              renderScenario();
            }
          });
        });

        root.querySelectorAll('[data-slot]').forEach(slotEl => {
          slotEl.addEventListener('click', () => {
            const i = parseInt(slotEl.getAttribute('data-slot'), 10);
            if (st.order[i] !== null) {
              st.order[i] = null;
              renderScenario();
            }
          });
        });

        root.querySelectorAll('[data-field-id]').forEach(sel => {
          sel.addEventListener('change', () => {
            st.fields[sel.getAttribute('data-field-id')] = sel.value;
          });
        });
      };

      renderScenario();

      return {
        getState() {
          return {
            scenarios: stateByScenario.map(st => ({
              order: st.order.slice(),
              fields: { ...st.fields }
            }))
          };
        },
        loadState(saved) {
          if (!saved || !Array.isArray(saved.scenarios)) return;
          stateByScenario.forEach((st, i) => {
            const src = saved.scenarios[i];
            if (!src) return;
            const sc = lab.scenarios[i];
            const validTokens = new Set(sc.orderTokens.map(t => t.id));
            if (Array.isArray(src.order)) {
              st.order = sc.expectedOrder.map((_, idx) => {
                const tok = src.order[idx];
                return validTokens.has(tok) ? tok : null;
              });
            }
            if (src.fields && typeof src.fields === 'object') {
              st.fields = {};
              sc.fields.forEach(f => {
                if (typeof src.fields[f.id] === 'string') {
                  st.fields[f.id] = src.fields[f.id];
                }
              });
            }
          });
          renderScenario();
        },
        reset() {
          stateByScenario.forEach((st, i) => {
            st.order = new Array(lab.scenarios[i].expectedOrder.length).fill(null);
            st.fields = {};
          });
          renderScenario();
        },
        validate() {
          let totalChecks = 0;
          let passedChecks = 0;
          const perScenarioSummary = [];

          lab.scenarios.forEach((sc, idx) => {
            const st = stateByScenario[idx];
            let scTotal = 1 + sc.fields.length;
            let scPass = 0;

            const orderOk = sc.expectedOrder.every((val, i) => st.order[i] === val);
            if (orderOk) scPass += 1;

            sc.fields.forEach(f => {
              if (st.fields[f.id] === f.expected) scPass += 1;
            });

            totalChecks += scTotal;
            passedChecks += scPass;
            perScenarioSummary.push(`${sc.tabLabel}: ${scPass}/${scTotal}`);
          });

          if (passedChecks === totalChecks) {
            return { passed: true, message: lab.successMessage };
          }

          return {
            passed: false,
            summary: `${passedChecks}/${totalChecks} verificações corretas`,
            diagnostic: `Resultado parcial — ${perScenarioSummary.join(' | ')}. Verifique a ordem do encapsulamento e todos os campos dos dois cenários.`
          };
        }
      };
    },

    /* ============================================================
       4. INTERACTIVE SOC TROUBLESHOOTING LAB
       ============================================================ */
    mountTroubleshoot(root, lab) {
      let activeInc = 0;
      let activeDevIdx = 0;
      const answers = lab.incidents.map(() => ({ layer: '', cause: '', action: '' }));

      const render = () => {
        const inc = lab.incidents[activeInc];
        const dev = inc.devices[activeDevIdx] || inc.devices[0];
        const ans = answers[activeInc];

        root.innerHTML = `
          <div class="scenario-tabs">
            ${lab.incidents.map((it, idx) => `
              <button class="scenario-tab ${idx === activeInc ? 'active' : ''}" data-inc-tab="${idx}">
                ${it.tabLabel}
              </button>
            `).join('')}
          </div>

          <div class="card" style="margin-bottom:14px;border-left:4px solid var(--accent-rose)">
            <div style="font-family:var(--font-mono);font-size:11px;color:var(--accent-rose);margin-bottom:4px">CHAMADO DE INCIDENTE</div>
            <div style="font-size:14.5px;font-weight:700;margin-bottom:4px">${inc.title}</div>
            <p style="font-size:13px;color:var(--text-secondary)">${inc.symptom}</p>
          </div>

          <div class="troubleshoot-grid">
            <div class="card">
              <div style="font-family:var(--font-mono);font-size:11.5px;color:var(--accent-cyan);margin-bottom:10px">
                1. CLIQUE NOS EQUIPAMENTOS PARA INSPECIONAR TELEMETRIA:
              </div>
              <div class="device-inspect-grid">
                ${inc.devices.map((d, di) => `
                  <button class="inspect-device-btn ${di === activeDevIdx ? 'active' : ''}" data-dev-idx="${di}">
                    <div style="font-size:13px;font-weight:700">${d.icon} ${d.name}</div>
                    <div style="font-size:11px;font-family:var(--font-mono);color:var(--text-muted);margin-top:2px">${d.role}</div>
                  </button>
                `).join('')}
              </div>
              <div class="terminal-box"><span class="terminal-prompt">soc-analyst@labsec:~$</span> inspect --device ${dev.name}\n\n${dev.telemetry}</div>
            </div>

            <div class="card">
              <div style="font-family:var(--font-mono);font-size:11.5px;color:var(--accent-cyan);margin-bottom:12px">
                2. REGISTRE O DIAGNÓSTICO DO INCIDENTE:
              </div>
              <div style="display:flex;flex-direction:column;gap:14px">
                <div class="field-group">
                  <label>Camada OSI onde está a causa raiz</label>
                  <select id="ts-layer">
                    <option value="">-- Selecione a camada --</option>
                    ${inc.layerOptions.map(o => `<option value="${o}" ${ans.layer === o ? 'selected' : ''}>${o}</option>`).join('')}
                  </select>
                </div>
                <div class="field-group">
                  <label>Causa raiz identificada na telemetria</label>
                  <select id="ts-cause">
                    <option value="">-- Selecione a causa raiz --</option>
                    ${inc.causeOptions.map(o => `<option value="${o}" ${ans.cause === o ? 'selected' : ''}>${o}</option>`).join('')}
                  </select>
                </div>
                <div class="field-group">
                  <label>Ação corretiva exata</label>
                  <select id="ts-action">
                    <option value="">-- Selecione a correção --</option>
                    ${inc.actionOptions.map(o => `<option value="${o}" ${ans.action === o ? 'selected' : ''}>${o}</option>`).join('')}
                  </select>
                </div>
              </div>
            </div>
          </div>
        `;

        root.querySelectorAll('[data-inc-tab]').forEach(btn => {
          btn.addEventListener('click', () => {
            activeInc = parseInt(btn.getAttribute('data-inc-tab'), 10);
            activeDevIdx = 0;
            render();
          });
        });

        root.querySelectorAll('[data-dev-idx]').forEach(btn => {
          btn.addEventListener('click', () => {
            activeDevIdx = parseInt(btn.getAttribute('data-dev-idx'), 10);
            render();
          });
        });

        root.querySelector('#ts-layer').addEventListener('change', e => { ans.layer = e.target.value; });
        root.querySelector('#ts-cause').addEventListener('change', e => { ans.cause = e.target.value; });
        root.querySelector('#ts-action').addEventListener('change', e => { ans.action = e.target.value; });
      };

      render();

      return {
        getState() {
          return {
            answers: answers.map(a => ({ layer: a.layer, cause: a.cause, action: a.action }))
          };
        },
        loadState(saved) {
          if (!saved || !Array.isArray(saved.answers)) return;
          answers.forEach((a, i) => {
            const src = saved.answers[i];
            if (!src || typeof src !== 'object') return;
            a.layer = typeof src.layer === 'string' ? src.layer : '';
            a.cause = typeof src.cause === 'string' ? src.cause : '';
            a.action = typeof src.action === 'string' ? src.action : '';
          });
          render();
        },
        reset() {
          answers.forEach(a => { a.layer = ''; a.cause = ''; a.action = ''; });
          render();
        },
        validate() {
          let total = 0;
          let ok = 0;
          const summaryParts = [];

          lab.incidents.forEach((inc, idx) => {
            const ans = answers[idx];
            let incOk = 0;
            if (ans.layer === inc.expected.layer) incOk += 1;
            if (ans.cause === inc.expected.cause) incOk += 1;
            if (ans.action === inc.expected.action) incOk += 1;
            total += 3;
            ok += incOk;
            summaryParts.push(`${inc.tabLabel}: ${incOk}/3`);
          });

          if (ok === total) {
            return { passed: true, message: lab.successMessage };
          }

          return {
            passed: false,
            summary: `${ok}/${total} critérios de diagnóstico corretos`,
            diagnostic: `Desempenho parcial — ${summaryParts.join(' | ')}. Inspecione todos os equipamentos de cada incidente antes de confirmar.`
          };
        }
      };
    },

    /* ============================================================
       5. INTERACTIVE CONFIG / SUBNETTING / LPM MATRIX LAB
       ============================================================ */
    mountConfigMatrix(root, lab) {
      const values = {};

      const normalize = (val, mode) => {
        let s = String(val || '').trim().toLowerCase().replace(/\s+/g, ' ');
        if (mode === 'ipv6') {
          s = s.replace(/\s/g, '');
        }
        return s;
      };

      const render = () => {
        root.innerHTML = lab.tasks.map((task, tIdx) => `
          <div class="config-task-card">
            <div class="config-task-header">
              <div class="config-task-title">${task.title}</div>
              ${task.tag ? `<span class="badge badge-cyan">${task.tag}</span>` : ''}
            </div>
            <p style="font-size:13px;color:var(--text-secondary);margin-bottom:12px">${task.description}</p>
            ${task.referenceBlock ? `<div class="config-ref-box">${task.referenceBlock}</div>` : ''}
            <div class="header-fields-grid">
              ${task.fields.map(f => {
                const key = `${tIdx}_${f.id}`;
                const curVal = values[key] || '';
                if (f.options) {
                  return `
                    <div class="field-group">
                      <label for="cm-${key}">${f.label}</label>
                      <select id="cm-${key}" data-cm-key="${key}">
                        <option value="">-- Selecione --</option>
                        ${f.options.map(o => `<option value="${o}" ${curVal === o ? 'selected' : ''}>${o}</option>`).join('')}
                      </select>
                    </div>
                  `;
                }
                const safeCurVal = window.NetSecPlatform.escapeHtml(curVal);
                const safePlaceholder = window.NetSecPlatform.escapeHtml(f.placeholder || '');
                return `
                  <div class="field-group">
                    <label for="cm-${key}">${window.NetSecPlatform.escapeHtml(f.label)}</label>
                    <input type="text" id="cm-${key}" data-cm-key="${key}" value="${safeCurVal}" placeholder="${safePlaceholder}" autocomplete="off" />
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        `).join('');

        root.querySelectorAll('[data-cm-key]').forEach(el => {
          const evName = el.tagName === 'SELECT' ? 'change' : 'input';
          el.addEventListener(evName, () => {
            values[el.getAttribute('data-cm-key')] = el.value;
          });
        });
      };

      render();

      return {
        getState() {
          return { values: { ...values } };
        },
        loadState(saved) {
          if (!saved || !saved.values || typeof saved.values !== 'object') return;
          Object.keys(values).forEach(k => delete values[k]);
          Object.entries(saved.values).forEach(([k, v]) => {
            if (typeof v === 'string') values[k] = v;
          });
          render();
        },
        reset() {
          Object.keys(values).forEach(k => delete values[k]);
          render();
        },
        validate() {
          let total = 0;
          let ok = 0;
          const parts = [];

          lab.tasks.forEach((task, tIdx) => {
            let tTotal = task.fields.length;
            let tOk = 0;
            task.fields.forEach(f => {
              const key = `${tIdx}_${f.id}`;
              const userNorm = normalize(values[key], f.mode);
              const accepted = Array.isArray(f.expected) ? f.expected : [f.expected];
              const matched = accepted.some(exp => normalize(exp, f.mode) === userNorm);
              if (matched) tOk += 1;
            });
            total += tTotal;
            ok += tOk;
            parts.push(`${task.shortLabel || task.title}: ${tOk}/${tTotal}`);
          });

          if (ok === total) {
            return { passed: true, message: lab.successMessage };
          }

          return {
            passed: false,
            summary: `${ok}/${total} campos validados`,
            diagnostic: `Progresso por tarefa — ${parts.join(' | ')}. Revise seus cálculos e formatos (sem espaços extras) antes de validar novamente.`
          };
        }
      };
    },

    /* ============================================================
       6. INTERACTIVE ACL / FIREWALL TOP-DOWN RULE BUILDER LAB
       ============================================================ */
    mountRuleBuilder(root, lab) {
      let chain = []; // array of rule IDs in execution order
      let lastSimResults = null;

      const ruleMap = {};
      lab.ruleBank.forEach(r => { ruleMap[r.id] = r; });

      const matchRule = (rule, pkt) => {
        if (rule.proto !== 'ANY' && rule.proto !== pkt.proto) return false;
        if (rule.src !== 'ANY' && !pkt.srcGroups.includes(rule.src)) return false;
        if (rule.dst !== 'ANY' && !pkt.dstGroups.includes(rule.dst)) return false;
        if (rule.port !== 'ANY' && String(rule.port) !== String(pkt.port)) return false;
        return true;
      };

      const evaluatePacket = (pkt) => {
        for (let i = 0; i < chain.length; i++) {
          const r = ruleMap[chain[i]];
          if (matchRule(r, pkt)) {
            return { action: r.action, matchedRuleIndex: i + 1 };
          }
        }
        return { action: 'DENY', matchedRuleIndex: 'IMPLICIT DENY' };
      };

      const render = () => {
        root.innerHTML = `
          <div class="rule-builder-layout">
            <div class="card">
              <div class="card-title" style="font-size:14px;margin-bottom:4px">1. Banco de Regras Disponíveis (clique para adicionar à lista)</div>
              <div style="font-size:12px;color:var(--text-muted)">
                Atenção: uma ACL/Firewall avalia as regras estritamente de cima para baixo (Top-Down). A primeira regra correspondente encerra o processamento.
              </div>
              <div class="rule-bank-grid">
                ${lab.ruleBank.map(r => `
                  <button class="rule-bank-item ${chain.includes(r.id) ? 'in-chain' : ''}" data-add-rule="${r.id}">
                    <span class="rule-action-tag ${r.action === 'PERMIT' ? 'rule-action-permit' : 'rule-action-deny'}">${r.action}</span>
                    <span style="flex:1">${r.display}</span>
                    <span style="color:var(--accent-cyan)">+</span>
                  </button>
                `).join('')}
              </div>
            </div>

            <div class="card">
              <div class="card-title" style="font-size:14px;margin-bottom:10px">2. Cadeia de Execução Ativa (Ordem Top-Down)</div>
              ${chain.length === 0 ? '<p style="font-size:12.5px;color:var(--text-muted);margin-bottom:10px">Nenhuma regra inserida ainda. Todo o tráfego cairá no Implicit Deny.</p>' : ''}
              ${chain.map((id, idx) => {
                const r = ruleMap[id];
                return `
                  <div class="rule-chain-row">
                    <span style="color:var(--text-muted)">#${(idx + 1) * 10}</span>
                    <span class="rule-action-tag ${r.action === 'PERMIT' ? 'rule-action-permit' : 'rule-action-deny'}">${r.action}</span>
                    <span>${r.display}</span>
                    <div class="rule-order-btns">
                      <button data-move-up="${idx}" title="Subir prioridade" ${idx === 0 ? 'disabled' : ''}>↑</button>
                      <button data-move-down="${idx}" title="Descer prioridade" ${idx === chain.length - 1 ? 'disabled' : ''}>↓</button>
                      <button data-remove-rule="${idx}" title="Remover regra" style="color:var(--accent-rose)">×</button>
                    </div>
                  </div>
                `;
              }).join('')}
              <div class="rule-chain-row implicit-deny">
                <span>END</span>
                <span class="rule-action-tag rule-action-deny">DENY</span>
                <span>implicit deny ip any any (Regra Padrão Obrigatória no Final)</span>
                <span style="text-align:right;font-size:10.5px">FIXA</span>
              </div>
            </div>

            <div class="card">
              <div class="card-title" style="font-size:14px;margin-bottom:4px">3. Pacotes de Teste de Política (${lab.testPackets.length} fluxos simulados)</div>
              <div style="font-size:12px;color:var(--text-muted)">Clique em "Validar Solução" para simular cada pacote na sua cadeia de regras.</div>
              <div class="packet-sim-grid">
                ${lab.testPackets.map((pkt, idx) => {
                  const res = lastSimResults ? lastSimResults[idx] : null;
                  const cls = res ? (res.ok ? 'sim-pass' : 'sim-fail') : '';
                  return `
                    <div class="packet-sim-card ${cls}">
                      <div style="font-weight:700;color:var(--text-primary);margin-bottom:4px">${pkt.label}</div>
                      <div style="color:var(--text-secondary)">${pkt.proto} • ${pkt.srcLabel} → ${pkt.dstLabel}:${pkt.port}</div>
                      <div style="margin-top:6px;display:flex;justify-content:space-between;align-items:center">
                        <span style="color:var(--text-muted)">Política: ${pkt.expectedAction}</span>
                        ${res ? `<span class="badge ${res.ok ? 'badge-basic' : 'badge-adv'}">${res.actualAction}</span>` : '<span class="badge badge-muted">Aguardando</span>'}
                      </div>
                    </div>
                  `;
                }).join('')}
              </div>
            </div>
          </div>
        `;

        root.querySelectorAll('[data-add-rule]').forEach(btn => {
          btn.addEventListener('click', () => {
            const id = btn.getAttribute('data-add-rule');
            if (!chain.includes(id)) {
              chain.push(id);
              lastSimResults = null;
              render();
            }
          });
        });

        root.querySelectorAll('[data-move-up]').forEach(btn => {
          btn.addEventListener('click', () => {
            const i = parseInt(btn.getAttribute('data-move-up'), 10);
            if (i > 0) {
              [chain[i - 1], chain[i]] = [chain[i], chain[i - 1]];
              lastSimResults = null;
              render();
            }
          });
        });

        root.querySelectorAll('[data-move-down]').forEach(btn => {
          btn.addEventListener('click', () => {
            const i = parseInt(btn.getAttribute('data-move-down'), 10);
            if (i < chain.length - 1) {
              [chain[i + 1], chain[i]] = [chain[i], chain[i + 1]];
              lastSimResults = null;
              render();
            }
          });
        });

        root.querySelectorAll('[data-remove-rule]').forEach(btn => {
          btn.addEventListener('click', () => {
            const i = parseInt(btn.getAttribute('data-remove-rule'), 10);
            chain.splice(i, 1);
            lastSimResults = null;
            render();
          });
        });
      };

      render();

      return {
        getState() {
          return { chain: chain.slice() };
        },
        loadState(saved, isCompleted) {
          if (!saved || !Array.isArray(saved.chain)) return;
          chain = saved.chain.filter(id => Boolean(ruleMap[id]));
          if (isCompleted) {
            lastSimResults = lab.testPackets.map(pkt => {
              const ev = evaluatePacket(pkt);
              return { actualAction: ev.action, ok: ev.action === pkt.expectedAction };
            });
          } else {
            lastSimResults = null;
          }
          render();
        },
        reset() {
          chain = [];
          lastSimResults = null;
          render();
        },
        validate() {
          let passedCount = 0;
          lastSimResults = lab.testPackets.map(pkt => {
            const ev = evaluatePacket(pkt);
            const ok = ev.action === pkt.expectedAction;
            if (ok) passedCount += 1;
            return { actualAction: ev.action, ok };
          });
          render();

          const maxRulesOk = !lab.maxRules || chain.length <= lab.maxRules;
          if (passedCount === lab.testPackets.length && maxRulesOk) {
            return { passed: true, message: lab.successMessage };
          }

          const diag = [];
          diag.push(`${passedCount} de ${lab.testPackets.length} fluxos de teste obedeceram à política de segurança.`);
          if (!maxRulesOk) {
            diag.push(`Sua cadeia tem ${chain.length} regras; otimize para no máximo ${lab.maxRules} regras (sem regras redundantes).`);
          }
          diag.push('Lembre-se: regras mais específicas devem ficar acima de regras genéricas.');

          return {
            passed: false,
            summary: `${passedCount}/${lab.testPackets.length} fluxos conformes`,
            diagnostic: diag.join(' ')
          };
        }
      };
    }
  };

  window.NetSecLabRenderers = NetSecLabRenderers;
})();
