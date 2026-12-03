# Guia de Arquitetura Modular — Como Adicionar Fases e Módulos

A plataforma **LabSec** separa completamente o **motor (`js/`)** do **conteúdo pedagógico (`phases/`)**. Você pode criar novos módulos ou ativar as **Fases 02, 03 e 04** sem editar uma única linha do `engine.js`.

---

## 1. Como Ativar uma Nova Fase (ex.: Fase 02)

As Fases `fase-01`, `fase-02`, `fase-03` e `fase-04` já estão registradas em `phases/phases-config.js`.

- Enquanto uma fase tem `0` módulos registrados, a interface exibe automaticamente o selo **"Em breve"**.
- Assim que você registrar **pelo menos 1 módulo** com `phaseId: 'fase-02'`, a **Fase 02 muda automaticamente para Ativa**, ganhando sua própria lista de módulos e progressão independente!

### Passo a passo:

1. **Atualize o título da fase (opcional):**
   Abra `phases/phases-config.js` e ajuste `shortTitle`, `title` e `description` da `fase-02`.
2. **Crie o primeiro módulo da fase:**
   Copie o arquivo `phases/fase-02/_template-modulo.example.js` para `phases/fase-02/mod01-meu-tema.js`.
3. **Preencha os dados e descomente o registro:**
   No final do arquivo do módulo, garanta que a chamada esteja ativa:
   ```javascript
   window.NetSecPlatform.registerModule(novoModulo);
   ```
4. **Carregue o script no `index.html`:**
   Adicione a tag `<script>` antes do `js/boot.js`:
   ```html
   <script src="phases/fase-02/mod01-meu-tema.js"></script>
   ```

---

## 2. Anatomia de um Módulo

Cada módulo é um arquivo JavaScript autocontido (IIFE) que chama `window.NetSecPlatform.registerModule({...})`:

```javascript
(function () {
  'use strict';

  const meuModulo = {
    id: 'f2-mod01-seguranca-web',      // Único em toda a plataforma
    phaseId: 'fase-02',                // 'fase-01' | 'fase-02' | 'fase-03' | 'fase-04'
    code: 'MÓDULO 01',
    shortTitle: 'Segurança Web',
    title: 'Segurança em Aplicações Web e APIs',
    unitScope: 'OWASP Top 10 & HTTP Security',
    description: 'Descrição curta exibida no painel principal.',

    // Opcional: Inspetor interativo no topo da aba "Base Técnica & Visual"
    interactiveInspector: {
      title: 'Inspetor Interativo',
      subtitle: 'Clique em um item para ver detalhes',
      badge: 'OWASP',
      items: [
        {
          code: 'A01',
          title: 'Broken Access Control',
          tag: 'Crítico',
          summary: 'Falhas de autorização permitem acesso a dados de outros usuários.',
          specs: [
            { k: 'IMPACTO', v: 'Escalação de privilégio / IDOR' },
            { k: 'MITIGAÇÃO', v: 'Validar permissão no backend em cada requisição' }
          ]
        }
      ]
    },

    // Opcional: Diagramas SVG (podem ficar aqui ou em um arquivo visuals.js da fase)
    visuals: [],

    // Cards de estudo teórico
    studySections: [
      {
        title: 'Unidade 01 — Fundamentos',
        source: 'Referências: OWASP ASVS • RFC 9110',
        cards: [
          { heading: 'Tópico 1', body: 'Texto explicativo.' }
        ]
      }
    ],

    // Lista de laboratórios interativos
    labs: [],

    // Prova final (nota mínima padrão: 7.0)
    exam: {
      passingScore: 7.0,
      questions: [
        {
          id: 'f2m1q1',
          topic: 'Controle de Acesso',
          question: 'Enunciado da questão?',
          options: ['Opção A', 'Opção B', 'Opção C', 'Opção D'],
          correctIndex: 1,
          reference: 'OWASP Top 10',
          explanation: 'Explicação técnica exibida após entregar a prova.'
        }
      ]
    }
  };

  window.NetSecPlatform.registerModule(meuModulo);
})();
```

---

## 3. Tipos de Laboratórios Disponíveis (`lab.type`)

Você pode usar qualquer um dos 6 motores prontos em `js/labs-renderer.js`:

1. **`cable-connect`** — Bancada visual para conectar nós com diferentes meios/enlaces (`mediaTools`, `zones`, `nodes`, `expectedLinks`).
2. **`layer-match`** — Patch panel interativo ligando itens da coluna esquerda à coluna direita (`leftItems`, `rightItems`, `oneToOne`).
3. **`packet-builder`** — Montagem da ordem de cabeçalhos PDU e preenchimento de campos L2/L3/L4 por cenário (`scenarios`).
4. **`troubleshoot`** — Simulador SOC/NOC com inspeção de telemetria em terminal e diagnóstico de causa raiz (`incidents`).
5. **`config-matrix`** — Matriz de cálculo/configuração com campos de texto ou seleção validados automaticamente (`tasks`).
6. **`rule-builder`** — Simulador sequencial Top-Down de políticas ACL/Firewall com teste de pacotes (`ruleBank`, `testPackets`, `maxRules`).

> Consulte os módulos de `phases/fase-01/` como exemplos reais de cada tipo de laboratório.
