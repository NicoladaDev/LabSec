/*
 * TEMPLATE DE MÓDULO — Copie este arquivo para criar um novo módulo nesta Fase.
 * Exemplo de nome: mod01-tema-do-modulo.js
 * Depois, adicione a tag <script src="phases/fase-XX/mod01-tema-do-modulo.js"></script> no index.html.
 * Assim que pelo menos 1 módulo for registrado para a Fase, ela muda automaticamente de "Em breve" para Ativa!
 */
(function () {
  'use strict';

  const novoModulo = {
    id: 'f2-mod01-exemplo',          // ID único global do módulo
    phaseId: 'fase-02',             // ID da fase ('fase-01', 'fase-02', 'fase-03' ou 'fase-04')
    code: 'MÓDULO 01',
    shortTitle: 'Título Curto',
    title: 'Título Completo do Módulo de Estudos',
    unitScope: 'Tópicos Principais & Normas Técnicas',
    description: 'Resumo objetivo do que o estudante vai praticar neste módulo.',

    // Opcional: Diagramas SVG exclusivos deste módulo
    visuals: [],

    // Seções de estudo teórico
    studySections: [
      {
        title: 'Unidade 1 — Conceitos Fundamentais',
        source: 'Referência: Normas RFC / NIST / OWASP / ISO',
        cards: [
          {
            heading: 'Conceito Chave',
            body: 'Explicação clara e direta para estudo.'
          }
        ]
      }
    ],

    // Laboratórios interativos ('cable-connect', 'layer-match', 'packet-builder', 'troubleshoot', 'config-matrix', 'rule-builder')
    labs: [],

    // Avaliação final do módulo
    exam: {
      passingScore: 7.0,
      questions: []
    }
  };

  // Descomente a linha abaixo quando o módulo estiver pronto:
  // window.NetSecPlatform.registerModule(novoModulo);
})();
