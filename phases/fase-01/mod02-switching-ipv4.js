(function () {
  'use strict';

  const module02 = {
    id: 'mod02-switching-ipv4',
    phaseId: 'fase-01',
    code: 'MÓDULO 02',
    shortTitle: 'Switching, VLANs & IPv4',
    title: 'Switches Camada 2/3, VLANs (802.1Q), STP e Endereçamento IPv4/VLSM',
    unitScope: 'Switching L2/L3, VLANs & IPv4',
    description:
      'Domine o funcionamento real de switches (tabela MAC, flooding, VLANs 802.1Q, trunking, RSTP) e o cálculo profissional de sub-redes IPv4 com CIDR, VLSM e blocos RFC 1918/3927/3021.',

    interactiveInspector: {
      title: 'Tabela Interativa: Sub-redes CIDR IPv4 (Referência de Mercado)',
      subtitle: 'Clique em cada prefixo para inspecionar máscara, incremento de bloco, hosts úteis e uso típico em produção',
      badge: 'RFC 4632 (CIDR) & RFC 3021',
      items: [
        {
          code: '/24',
          title: '255.255.255.0 — LAN Padrão',
          tag: '254 hosts úteis',
          summary: 'Sub-rede mais comum em escritórios e VLANs corporativas de porte médio (8 bits de host).',
          specs: [
            { k: 'MÁSCARA DECIMAL', v: '255.255.255.0' },
            { k: 'WILDCARD MASK', v: '0.0.0.255' },
            { k: 'ENDEREÇOS TOTAIS', v: '256 (2^8)' },
            { k: 'HOSTS ÚTEIS', v: '254 (Rede + Broadcast reservados)' }
          ]
        },
        {
          code: '/25',
          title: '255.255.255.128 — Metade de /24',
          tag: '126 hosts úteis',
          summary: 'Divide uma rede /24 em 2 sub-redes de 128 endereços (.0–.127 e .128–.255).',
          specs: [
            { k: 'MÁSCARA DECIMAL', v: '255.255.255.128' },
            { k: 'INCREMENTO (4º OCTETO)', v: '128' },
            { k: 'BITS DE HOST', v: '7 bits (2^7 = 128)' },
            { k: 'HOSTS ÚTEIS', v: '126' }
          ]
        },
        {
          code: '/26',
          title: '255.255.255.192 — Quarto de /24',
          tag: '62 hosts úteis',
          summary: 'Ideal para departamentos de 30 a 60 dispositivos (blocos: .0, .64, .128, .192).',
          specs: [
            { k: 'MÁSCARA DECIMAL', v: '255.255.255.192' },
            { k: 'INCREMENTO (4º OCTETO)', v: '64' },
            { k: 'BITS DE HOST', v: '6 bits (2^6 = 64)' },
            { k: 'HOSTS ÚTEIS', v: '62' }
          ]
        },
        {
          code: '/27',
          title: '255.255.255.224 — Setor Pequeno',
          tag: '30 hosts úteis',
          summary: 'Usada em VLANs enxutas, DMZ ou salas técnicas (blocos de 32: .0, .32, .64, .96...).',
          specs: [
            { k: 'MÁSCARA DECIMAL', v: '255.255.255.224' },
            { k: 'INCREMENTO (4º OCTETO)', v: '32' },
            { k: 'BITS DE HOST', v: '5 bits (2^5 = 32)' },
            { k: 'HOSTS ÚTEIS', v: '30' }
          ]
        },
        {
          code: '/28',
          title: '255.255.255.240 — Bloco Corporativo / DMZ',
          tag: '14 hosts úteis',
          summary: 'Comum em blocos públicos de operadoras e pequenas zonas DMZ (blocos de 16).',
          specs: [
            { k: 'MÁSCARA DECIMAL', v: '255.255.255.240' },
            { k: 'INCREMENTO (4º OCTETO)', v: '16' },
            { k: 'BITS DE HOST', v: '4 bits (2^4 = 16)' },
            { k: 'HOSTS ÚTEIS', v: '14' }
          ]
        },
        {
          code: '/30 e /31',
          title: 'Enlaces Ponto a Ponto entre Roteadores',
          tag: '2 hosts úteis',
          summary: '/30 (255.255.255.252) usa 4 IPs (2 úteis). Já /31 (RFC 3021) elimina rede/broadcast em links ponto a ponto modernos para economizar IPv4.',
          specs: [
            { k: 'MÁSCARA /30', v: '255.255.255.252 (2 úteis)' },
            { k: 'MÁSCARA /31', v: '255.255.255.254 (RFC 3021: 2 úteis)' },
            { k: 'MÁSCARA /32', v: '255.255.255.255 (Rota de host / Loopback)' },
            { k: 'USO DE MERCADO', v: 'Interconexão WAN/Core entre roteadores' }
          ]
        }
      ]
    },

    studySections: [
      {
        title: 'Unidade 01 — Switches, Tabela MAC, VLANs (802.1Q) e STP/RSTP',
        source: 'Referências: IEEE 802.1D • IEEE 802.1w • IEEE 802.1Q • Cisco CCNA',
        cards: [
          {
            heading: 'Aprendizado de Tabela MAC (CAM)',
            body: 'Ao receber um quadro em uma porta, o switch SEMPRE registra o endereço MAC de ORIGEM associado àquela porta. Em seguida, consulta o MAC de DESTINO: se existir na tabela, encaminha só para aquela porta; se não existir (unknown unicast) ou for broadcast (FF:FF:FF:FF:FF:FF), inunda (flooding) todas as demais portas da mesma VLAN.'
          },
          {
            heading: 'VLANs e Trunking (IEEE 802.1Q)',
            body: 'VLANs segmentam um switch físico em múltiplos domínios de broadcast lógicos. Portas Access ligam hosts a uma única VLAN. Portas Trunk interligam switches/roteadores carregando múltiplas VLANs via tag IEEE 802.1Q de 4 bytes (VID de 12 bits = até 4094 VLANs) + conceito de Native VLAN (tráfego sem tag — boa prática: mudar da VLAN 1).'
          },
          {
            heading: 'STP (802.1D) e RSTP (802.1w)',
            body: 'Links redundantes entre switches criam tempestades de broadcast (loops L2). O STP/RSTP elege uma Root Bridge (menor Bridge ID = Prioridade + MAC) e define portas Root Port (RP), Designated Port (DP) e Alternate/Backup (NDP). No RSTP (802.1w — cobrado no CCNA), os estados foram simplificados para Discarding, Learning e Forwarding.'
          },
          {
            heading: 'Switch L3 e Roteamento Inter-VLAN',
            body: 'Hosts em VLANs diferentes não se comunicam diretamente em L2. É necessário um roteador (Router-on-a-Stick via subinterfaces 802.1Q) ou um Switch Camada 3 utilizando SVIs (Switch Virtual Interfaces) e portas roteadas.'
          }
        ]
      },
      {
        title: 'Unidade 02 — Endereçamento IPv4, RFC 1918, CIDR e VLSM',
        source: 'Referências: RFC 791 • RFC 1918 • RFC 3927 • RFC 4632 • RFC 3021',
        cards: [
          {
            heading: 'Blocos Reservados Oficiais & NAT/PAT (CCNA)',
            body: 'Privados (RFC 1918): 10.0.0.0/8, 172.16.0.0/12 e 192.168.0.0/16 — traduzidos para IP público via NAT Estático (1:1), NAT Dinâmico (pool) ou PAT/Overload (muitos:1 usando portas L4). APIPA (RFC 3927): 169.254.0.0/16. Loopback: 127.0.0.0/8. CGNAT (RFC 6598): 100.64.0.0/10.'
          },
          {
            heading: 'Classful (Legado) vs. CIDR (RFC 4632)',
            body: 'As classes antigas (A /8, B /16, C /24) desperdiçavam endereços IPv4. O CIDR eliminou limites rígidos usando prefixos variáveis (/x) e agregação de rotas (supernetting), reduzindo o tamanho das tabelas de roteamento na Internet.'
          },
          {
            heading: 'Regra Prática de Cálculo de Sub-redes',
            body: 'Para um prefixo /n: bits de host h = 32 - n; total de IPs = 2^h; hosts úteis = 2^h - 2 (exceto /31 RFC 3021 e /32). O tamanho do bloco no octeto interessante é 256 menos o valor da máscara naquele octeto.'
          },
          {
            heading: 'VLSM (Variable Length Subnet Mask)',
            body: 'Permite dividir um bloco em sub-redes de tamanhos diferentes conforme a demanda real. Regra de ouro: sempre aloque primeiro as sub-redes MAIORES e avance sequencialmente para evitar sobreposição de faixas.'
          }
        ]
      }
    ],

    labs: [
      /* ==================== LAB 2.1 (BÁSICO) ==================== */
      {
        id: 'lab-2-1',
        code: 'LAB 2.1',
        difficulty: 'Básico',
        type: 'cable-connect',
        source: 'IEEE 802.1Q (Access vs. Trunk)',
        title: 'Segmentação com VLANs — Portas Access vs. Enlaces Trunk 802.1Q',
        summary: 'Monte uma topologia corporativa com dois switches e um Roteador-on-a-Stick escolhendo exatamente onde aplicar portas Access (VLAN 10/20) e onde aplicar Trunk 802.1Q.',
        instructions:
          'A empresa separou os departamentos em VLAN 10 (TI) e VLAN 20 (Financeiro). Conecte os 6 enlaces usando o tipo lógico de porta correto (Access VLAN 10, Access VLAN 20 ou Trunk 802.1Q):',
        requirements: [
          'Conecte PC-TI-01 ao Switch-A em modo Access VLAN 10.',
          'Conecte PC-Fin-01 ao Switch-A em modo Access VLAN 20.',
          'Conecte PC-TI-02 ao Switch-B em modo Access VLAN 10.',
          'Conecte PC-Fin-02 ao Switch-B em modo Access VLAN 20.',
          'Interligue Switch-A e Switch-B com um enlace Trunk 802.1Q para transportar ambas as VLANs.',
          'Interligue Switch-A ao Roteador-Core (Router-on-a-Stick) via Trunk 802.1Q para roteamento Inter-VLAN.'
        ],
        mediaTools: [
          { id: 'v10', label: 'Porta Access — VLAN 10 (TI)', shortLabel: 'VLAN 10', color: '#22d3ee', dashed: false },
          { id: 'v20', label: 'Porta Access — VLAN 20 (Fin)', shortLabel: 'VLAN 20', color: '#a855f7', dashed: false },
          { id: 'trunk', label: 'Enlace Trunk — IEEE 802.1Q', shortLabel: 'TRUNK 802.1Q', color: '#f59e0b', dashed: true }
        ],
        zones: [
          { x: 3, y: 26, w: 43, h: 68, label: 'Andar 1 (Switch-A)' },
          { x: 54, y: 26, w: 43, h: 68, label: 'Andar 2 (Switch-B)' }
        ],
        nodes: [
          { id: 'ti1', label: 'PC-TI-01', sub: 'Dept. TI', icon: '💻', x: 13, y: 45 },
          { id: 'fin1', label: 'PC-Fin-01', sub: 'Dept. Financeiro', icon: '🖥️', x: 13, y: 80 },
          { id: 'swa', label: 'Switch-A', sub: 'Switch L2 (802.1Q)', icon: '🔀', x: 34, y: 62 },
          { id: 'rtr', label: 'Roteador-Core', sub: 'Router-on-a-Stick', icon: '🌐', x: 50, y: 13 },
          { id: 'swb', label: 'Switch-B', sub: 'Switch L2 (802.1Q)', icon: '🔀', x: 66, y: 62 },
          { id: 'ti2', label: 'PC-TI-02', sub: 'Dept. TI', icon: '💻', x: 87, y: 45 },
          { id: 'fin2', label: 'PC-Fin-02', sub: 'Dept. Financeiro', icon: '🖥️', x: 87, y: 80 }
        ],
        expectedLinks: [
          { from: 'ti1', to: 'swa', medium: 'v10' },
          { from: 'fin1', to: 'swa', medium: 'v20' },
          { from: 'ti2', to: 'swb', medium: 'v10' },
          { from: 'fin2', to: 'swb', medium: 'v20' },
          { from: 'swa', to: 'swb', medium: 'trunk' },
          { from: 'swa', to: 'rtr', medium: 'trunk' }
        ],
        hints: [
          'Dispositivos finais (PCs) nunca entendem tags 802.1Q por padrão: cada PC deve ser ligado ao seu switch por uma porta Access da sua respectiva VLAN.',
          'Quando dois switches precisam trocar tráfego de múltiplas VLANs por um único cabo, o link entre eles precisa ser Trunk IEEE 802.1Q.',
          'Na arquitetura Router-on-a-Stick, o link entre o Switch-A e o Roteador-Core também deve ser Trunk 802.1Q para carregar tanto a VLAN 10 quanto a VLAN 20 até as subinterfaces do roteador.'
        ],
        successMessage:
          'Arquitetura VLAN + Trunking 802.1Q validada! Agora a VLAN 10 e a VLAN 20 são domínios de broadcast isolados que atravessam ambos os andares com segurança.'
      },

      /* ==================== LAB 2.2 (BÁSICO) ==================== */
      {
        id: 'lab-2-2',
        code: 'LAB 2.2',
        difficulty: 'Básico',
        type: 'layer-match',
        source: 'RFC 1918 / RFC 3927 / RFC 6598',
        title: 'Patch Panel — Classificação Profissional de Blocos IPv4',
        summary: 'Conecte cada endereço ou bloco IPv4 à sua classificação oficial segundo as RFCs de mercado (diferenciando RFC 1918 de APIPA RFC 3927).',
        instructions:
          'Conecte cada endereço IPv4 à esquerda à sua categoria técnica oficial à direita.',
        leftTitle: 'Endereços / Blocos IPv4',
        rightTitle: 'Classificação Oficial (RFC)',
        oneToOne: true,
        leftItems: [
          { id: 'ip-10', label: '10.25.0.14 /8', sub: 'Rede corporativa interna', expectedRight: 'cat-rfc1918a' },
          { id: 'ip-172', label: '172.24.10.5 /12', sub: 'Faixa 172.16.0.0 – 172.31.255.255', expectedRight: 'cat-rfc1918b' },
          { id: 'ip-169', label: '169.254.18.92 /16', sub: 'Atribuído após falha do servidor DHCP', expectedRight: 'cat-apipa' },
          { id: 'ip-127', label: '127.0.0.1 /8', sub: 'Teste da pilha TCP/IP local', expectedRight: 'cat-loop' },
          { id: 'ip-100', label: '100.64.12.8 /10', sub: 'Compartilhamento de IP em provedores ISP', expectedRight: 'cat-cgnat' },
          { id: 'ip-pub', label: '203.0.113.45 /24', sub: 'Bloco roteável fora de RFC 1918 (TEST-NET-3)', expectedRight: 'cat-doc' }
        ],
        rightItems: [
          { id: 'cat-rfc1918a', label: 'Privado RFC 1918 (Bloco /8)', sub: 'Não roteável na Internet pública' },
          { id: 'cat-rfc1918b', label: 'Privado RFC 1918 (Bloco /12)', sub: 'Usado em redes médias/grandes + NAT' },
          { id: 'cat-apipa', label: 'Link-Local / APIPA (RFC 3927)', sub: 'NÃO faz parte da RFC 1918' },
          { id: 'cat-loop', label: 'Loopback (RFC 1122)', sub: 'Tráfego interno do próprio host' },
          { id: 'cat-cgnat', label: 'CGNAT / Shared Address Space (RFC 6598)', sub: 'Usado por ISPs para mitigar esgotamento IPv4' },
          { id: 'cat-doc', label: 'Bloco Reservado p/ Documentação (RFC 5737)', sub: 'Usado em labs e exemplos sem conflitar com IPs reais' }
        ],
        hints: [
          'Os blocos privados RFC 1918 são apenas três: 10.0.0.0/8, 172.16.0.0/12 e 192.168.0.0/16.',
          '169.254.0.0/16 é APIPA/Link-Local (RFC 3927) — aparece quando um computador não consegue resposta DHCP.',
          '100.64.0.0/10 é CGNAT (RFC 6598), 127.0.0.0/8 é Loopback e 203.0.113.0/24 é bloco oficial de documentação (RFC 5737).'
        ],
        successMessage:
          'Classificação IPv4 impecável! Saber reconhecer RFC 1918, APIPA, CGNAT e Loopback economiza horas em diagnósticos de rede e SOC.'
      },

      /* ==================== LAB 2.3 (INTERMEDIÁRIO) ==================== */
      {
        id: 'lab-2-3',
        code: 'LAB 2.3',
        difficulty: 'Intermediário',
        type: 'config-matrix',
        source: 'Subnetting CIDR (RFC 4632)',
        title: 'Bancada de Subnetting IPv4 — Cálculo Exato de Sub-redes',
        summary: 'Calcule manualmente endereço de rede, broadcast, primeiro host, último host, máscara decimal e total de hosts úteis para dois cenários reais (/26 e /20).',
        instructions:
          'Calcule cada campo com precisão matemática. Não adicione espaços extras nem barra CIDR nos campos de endereço IP.',
        tasks: [
          {
            shortLabel: 'Sub-rede /26',
            title: 'Cenário 1 — Host 192.168.10.75/26',
            tag: '4º Octeto',
            description: 'Um servidor recebeu o endereço 192.168.10.75/26. Determine todos os parâmetros da sub-rede à qual ele pertence.',
            fields: [
              { id: 'mask', label: 'Máscara Decimal', placeholder: 'ex.: 255.255.255.xxx', expected: '255.255.255.192' },
              { id: 'net', label: 'Endereço de Rede', placeholder: 'ex.: 192.168.10.x', expected: '192.168.10.64' },
              { id: 'first', label: 'Primeiro Host Útil', placeholder: 'ex.: 192.168.10.x', expected: '192.168.10.65' },
              { id: 'last', label: 'Último Host Útil', placeholder: 'ex.: 192.168.10.x', expected: '192.168.10.126' },
              { id: 'bcast', label: 'Endereço de Broadcast', placeholder: 'ex.: 192.168.10.x', expected: '192.168.10.127' },
              { id: 'hosts', label: 'Total de Hosts Úteis', placeholder: 'número inteiro', expected: '62' }
            ]
          },
          {
            shortLabel: 'Sub-rede /20',
            title: 'Cenário 2 — Host 172.16.45.200/20',
            tag: '3º Octeto (Mercado CCNA)',
            description: 'Uma matriz recebeu 172.16.45.200/20. Calcule a faixa exata no 3º e 4º octetos.',
            fields: [
              { id: 'mask', label: 'Máscara Decimal', placeholder: 'ex.: 255.255.xxx.0', expected: '255.255.240.0' },
              { id: 'net', label: 'Endereço de Rede', placeholder: 'ex.: 172.16.x.0', expected: '172.16.32.0' },
              { id: 'bcast', label: 'Endereço de Broadcast', placeholder: 'ex.: 172.16.x.255', expected: '172.16.47.255' },
              { id: 'first', label: 'Primeiro Host Útil', placeholder: 'ex.: 172.16.x.1', expected: '172.16.32.1' },
              { id: 'last', label: 'Último Host Útil', placeholder: 'ex.: 172.16.x.254', expected: '172.16.47.254' },
              { id: 'hosts', label: 'Total de Hosts Úteis', placeholder: 'número inteiro', expected: '4094' }
            ]
          }
        ],
        hints: [
          'Para /26: sobram 6 bits de host (2^6 = 64 IPs, sendo 62 úteis). A máscara termina em 256 - 64 = 192. Os blocos no 4º octeto são 0, 64, 128 e 192.',
          'Como .75 está entre 64 e 127, a rede /26 é 192.168.10.64 e o broadcast é 192.168.10.127 (um antes do próximo bloco .128).',
          'Para /20: sobram 12 bits de host (2^12 - 2 = 4094 úteis). No 3º octeto há 4 bits de host, logo o incremento é 16 (máscara 255.255.240.0). Os blocos são .0, .16, .32, .48... O número 45 cai no bloco 32 até 47.255!'
        ],
        successMessage:
          'Cálculos de subnetting 100% precisos! Você dominou cálculos tanto no 4º quanto no 3º octeto — habilidade obrigatória para CCNA e engenharia de redes.'
      },

      /* ==================== LAB 2.4 (AVANÇADO) ==================== */
      {
        id: 'lab-2-4',
        code: 'LAB 2.4',
        difficulty: 'Avançado',
        type: 'config-matrix',
        source: 'Planejamento VLSM + RFC 3021',
        title: 'Projeto VLSM Corporativo sem Desperdício de IPs',
        summary: 'Aloque o bloco 10.10.5.0/24 usando VLSM (da maior sub-rede para a menor) atendendo três requisitos sem sobreposição.',
        instructions:
          'Você recebeu o bloco 10.10.5.0/24 e precisa criar 3 sub-redes sequenciais (da MAIOR para a MENOR demanda) sem desperdício:',
        tasks: [
          {
            shortLabel: 'Alocação VLSM',
            title: 'Planejamento VLSM — Bloco Base 10.10.5.0/24',
            tag: 'VLSM + RFC 3021',
            description: 'Requisitos: (1) VLAN Engenharia = 50 hosts; (2) VLAN Operações = 20 hosts; (3) Enlace Ponto-a-Ponto entre R1 e R2 = 2 hosts (padrão clássico /30).',
            referenceBlock:
              'Regra VLSM: sempre comece pela sub-rede com MAIOR número de hosts.\n1º Bloco: Engenharia (50 hosts) inicia em 10.10.5.0\n2º Bloco: Operações (20 hosts) inicia imediatamente após o broadcast de Engenharia\n3º Bloco: Link R1-R2 (2 hosts, padrão /30) inicia imediatamente após o broadcast de Operações',
            fields: [
              { id: 'eng', label: 'Sub-rede 1 — Engenharia (CIDR)', placeholder: 'ex.: 10.10.5.x/xx', expected: '10.10.5.0/26' },
              { id: 'ops', label: 'Sub-rede 2 — Operações (CIDR)', placeholder: 'ex.: 10.10.5.x/xx', expected: '10.10.5.64/27' },
              { id: 'p2p', label: 'Sub-rede 3 — Link R1-R2 (CIDR /30)', placeholder: 'ex.: 10.10.5.x/xx', expected: '10.10.5.96/30' },
              { id: 'p2p_bcast', label: 'Broadcast do Link R1-R2', placeholder: 'ex.: 10.10.5.x', expected: '10.10.5.99' },
              {
                id: 'rfc31',
                label: 'Qual RFC permite usar /31 em links ponto a ponto modernos?',
                options: ['RFC 1918', 'RFC 3021', 'RFC 3927', 'RFC 791'],
                expected: 'RFC 3021'
              },
              {
                id: 'next_free',
                label: 'Qual o próximo IP livre após o Link R1-R2?',
                placeholder: 'ex.: 10.10.5.x',
                expected: '10.10.5.100'
              }
            ]
          }
        ],
        hints: [
          'Para 50 hosts, /27 (30 hosts) não basta; você precisa de /26 (62 hosts úteis), ocupando 10.10.5.0 até 10.10.5.63.',
          'Logo após .63, comece Operações em 10.10.5.64. Para 20 hosts, /27 (30 hosts úteis) é exato, ocupando .64 até .95.',
          'Após .95, o enlace ponto a ponto (/30 = 4 IPs) inicia em 10.10.5.96/30 (vai até broadcast .99; próximo IP livre = 10.10.5.100). A RFC 3021 permite /31 em ponto a ponto.'
        ],
        successMessage:
          'Projeto VLSM perfeito! Nenhuma sub-rede se sobrepôs e você preservou 156 endereços livres para expansão futura.'
      },

      /* ==================== LAB 2.5 (AVANÇADO) ==================== */
      {
        id: 'lab-2-5',
        code: 'LAB 2.5',
        difficulty: 'Avançado',
        type: 'troubleshoot',
        source: 'Troubleshooting L2/L3 Real',
        title: 'Diagnóstico em Produção — Falha de Trunk 802.1Q e APIPA',
        summary: 'Inspecione switches e estações no terminal para diagnosticar dois incidentes clássicos de Camada 2 e endereçamento IPv4.',
        instructions:
          'Resolva os dois incidentes corporativos inspecionando a telemetria de cada equipamento antes de preencher o diagnóstico.',
        incidents: [
          {
            tabLabel: 'Incidente 01: VLAN Isolada',
            title: 'PC-TI-02 (Andar 2) não alcança o Servidor-TI (Andar 1) na mesma VLAN 10',
            symptom:
              'Os hosts da VLAN 10 no Andar 1 comunicam normalmente entre si, mas nenhum host da VLAN 10 no Andar 2 consegue alcançá-los.',
            devices: [
              {
                name: 'Switch-Andar1',
                role: 'Switch L2 (Andar 1)',
                icon: '🔀',
                telemetry:
                  'show interfaces trunk\nPort   Mode   Encapsulation  Status    Native vlan\nGi0/1  on     802.1q         trunking  1\n\nPort   Vlans allowed on trunk\nGi0/1  1,20,30\n\nshow vlan brief\n10  TI         active  Fa0/1, Fa0/2\n20  Financeiro active  Fa0/3'
              },
              {
                name: 'Switch-Andar2',
                role: 'Switch L2 (Andar 2)',
                icon: '🔀',
                telemetry:
                  'show interfaces trunk\nPort   Mode   Encapsulation  Status    Native vlan\nGi0/1  on     802.1q         trunking  1\n\nPort   Vlans allowed on trunk\nGi0/1  1,10,20,30\n\nshow vlan brief\n10  TI         active  Fa0/5'
              },
              {
                name: 'PC-TI-02',
                role: 'Host VLAN 10 (Andar 2)',
                icon: '💻',
                telemetry:
                  'IPv4: 10.10.10.25/24 | Gateway: 10.10.10.1\nPort: Switch-Andar2 Fa0/5 (Access VLAN 10)\nping 10.10.10.5 (Servidor-TI no Andar 1): Request timed out.'
              },
              {
                name: 'Servidor-TI',
                role: 'Host VLAN 10 (Andar 1)',
                icon: '🗄️',
                telemetry:
                  'IPv4: 10.10.10.5/24 | Gateway: 10.10.10.1\nPort: Switch-Andar1 Fa0/1 (Access VLAN 10)\nping 10.10.10.1 (Gateway): OK (<1ms)'
              }
            ],
            layerOptions: ['Camada 1 — Física', 'Camada 2 — Enlace (802.1Q)', 'Camada 3 — Rede (IPv4)', 'Camada 4 — Transporte'],
            causeOptions: [
              'A VLAN 10 não está permitida (allowed) no trunk Gi0/1 do Switch-Andar1',
              'O cabo entre Switch-Andar1 e Switch-Andar2 está desconectado',
              'PC-TI-02 e Servidor-TI estão em sub-redes IPv4 diferentes',
              'Loop de Spanning Tree bloqueou a porta Fa0/1 do Servidor-TI'
            ],
            actionOptions: [
              'Adicionar a VLAN 10 à lista de VLANs permitidas no trunk Gi0/1 do Switch-Andar1 (switchport trunk allowed vlan add 10)',
              'Alterar a máscara do PC-TI-02 para /16',
              'Mudar o cabo do PC-TI-02 para a VLAN 20',
              'Desativar o STP nos dois switches'
            ],
            expected: {
              layer: 'Camada 2 — Enlace (802.1Q)',
              cause: 'A VLAN 10 não está permitida (allowed) no trunk Gi0/1 do Switch-Andar1',
              action: 'Adicionar a VLAN 10 à lista de VLANs permitidas no trunk Gi0/1 do Switch-Andar1 (switchport trunk allowed vlan add 10)'
            }
          },
          {
            tabLabel: 'Incidente 02: IP 169.254.x.x',
            title: 'Estação recém-ligada na VLAN 20 não acessa a rede interna nem a Internet',
            symptom:
              'Um analista conectou um notebook novo na porta Fa0/8. O link acende verde, mas ele não consegue acessar nenhum recurso.',
            devices: [
              {
                name: 'Notebook-Novo',
                role: 'Host Cliente (DHCP)',
                icon: '💻',
                telemetry:
                  'Link Status:     UP (1000Mbps Full-Duplex)\nDHCP Enabled:    Yes\nIPv4 Address:    169.254.82.14 (Autoconfiguration)\nSubnet Mask:     255.255.0.0\nDefault Gateway: (vazio)\n> ping 192.168.20.1 -> General failure'
              },
              {
                name: 'Switch-Acesso',
                role: 'Switch L2',
                icon: '🔀',
                telemetry:
                  'Interface Fa0/8 (Notebook-Novo): UP | Access VLAN 20\nMAC Table: Fa0/8 -> 88:AE:DD:44:10:02 (aprendido via MAC de origem)\nSTP State: Forwarding'
              },
              {
                name: 'Servidor-DHCP',
                role: 'DHCP VLAN 20',
                icon: '🗄️',
                telemetry:
                  'Pool VLAN_20: 192.168.20.0/24\nStatus do serviço: STOPPED (Crash às 08:14)\nDHCP Discover recebidos nos últimos 5 min: 0 respondidos'
              },
              {
                name: 'Roteador-Gateway',
                role: 'Gateway VLAN 20',
                icon: '🌐',
                telemetry:
                  'Interface Gi0/0.20: UP | IP 192.168.20.1/24\nHosts antigos (com IP renovado antes das 08:14): tráfego OK.'
              }
            ],
            layerOptions: ['Camada 1 — Física', 'Camada 2 — Enlace', 'Camada 3 — Rede / Endereçamento IPv4', 'Camada 7 — Aplicação (HTTP)'],
            causeOptions: [
              'O servidor DHCP da VLAN 20 está parado, fazendo o host se autoconfigurar com endereço APIPA (169.254.0.0/16 — RFC 3927)',
              'O notebook recebeu um endereço privado RFC 1918 válido da classe B',
              'A porta Fa0/8 está em erro de half-duplex',
              'O switch aprendeu o MAC de destino incorretamente'
            ],
            actionOptions: [
              'Restaurar o serviço no Servidor-DHCP da VLAN 20 e renovar o lease IP no Notebook-Novo (ipconfig /renew)',
              'Criar uma rota estática para 169.254.0.0/16 no Roteador-Gateway',
              'Trocar o cabo de rede por fibra monomodo',
              'Adicionar 169.254.82.14 à tabela MAC do switch'
            ],
            expected: {
              layer: 'Camada 3 — Rede / Endereçamento IPv4',
              cause: 'O servidor DHCP da VLAN 20 está parado, fazendo o host se autoconfigurar com endereço APIPA (169.254.0.0/16 — RFC 3927)',
              action: 'Restaurar o serviço no Servidor-DHCP da VLAN 20 e renovar o lease IP no Notebook-Novo (ipconfig /renew)'
            }
          }
        ],
        hints: [
          'No Incidente 01, olhe a saída de "show interfaces trunk" no Switch-Andar1: quais VLANs estão listadas em "Vlans allowed on trunk"?',
          'No Incidente 02, observe o IP 169.254.82.14 no Notebook-Novo: esse bloco (RFC 3927 — APIPA) sempre indica falha na obtenção de IP via DHCP.',
          'Corrija o Incidente 01 liberando a VLAN 10 no trunk Gi0/1 do Switch-Andar1. Corrija o Incidente 02 restaurando o serviço DHCP parado no Servidor-DHCP.'
        ],
        successMessage:
          'Incidentes de VLAN Trunking e APIPA resolvidos! Reconhecer 169.254.x.x e auditar "allowed vlans" são rotinas diárias em operações reais.'
      }
    ],

    exam: {
      passingScore: 7.0,
      questions: [
        {
          id: 'm2q1',
          topic: 'Switches e Tabela MAC',
          question: 'Quando um Switch Camada 2 recebe um quadro Ethernet em sua porta Fa0/3, qual endereço ele registra na sua tabela MAC (CAM) e o que faz se o endereço de destino ainda for desconhecido?',
          options: [
            'Registra o MAC de destino e descarta o quadro silenciosamente.',
            'Registra o MAC de ORIGEM associado à porta Fa0/3 e inunda (flooding) o quadro para todas as demais portas da mesma VLAN.',
            'Registra o IP de origem e envia o quadro apenas para o roteador padrão.',
            'Registra o MAC de destino e altera o MAC de origem para o do switch.'
          ],
          correctIndex: 1,
          reference: 'IEEE 802.1D / Cisco CCNA',
          explanation: 'O switch sempre aprende associando o MAC de ORIGEM à porta de entrada. Se o MAC de destino não está na tabela (unknown unicast), o switch faz flooding em todas as outras portas da mesma VLAN.'
        },
        {
          id: 'm2q2',
          topic: 'Switches e Tabela MAC',
          question: 'Sobre os 48 bits (6 bytes) de um endereço MAC Ethernet, o que representam os 3 primeiros bytes (24 bits) gerenciados pelo IEEE?',
          options: [
            'O endereço IP da sub-rede local.',
            'O OUI (Organizationally Unique Identifier), que identifica o fabricante da interface de rede.',
            'O número da VLAN IEEE 802.1Q.',
            'A porta lógica de transporte TCP/UDP.'
          ],
          correctIndex: 1,
          reference: 'IEEE 802.3',
          explanation: 'Os primeiros 24 bits (3 bytes) formam o OUI atribuído pelo IEEE ao fabricante; os 24 bits finais são atribuídos pelo fabricante para identificar unicamente a NIC.'
        },
        {
          id: 'm2q3',
          topic: 'VLANs e Spanning Tree',
          question: 'Qual padrão IEEE define a inserção de uma tag de 4 bytes no quadro Ethernet para transportar múltiplas VLANs em enlaces Trunk, e qual é a função do protocolo RSTP (IEEE 802.1w)?',
          options: [
            'IEEE 802.11 define VLANs; RSTP criptografa senhas Wi-Fi.',
            'IEEE 802.1Q define o trunking/tagging de VLANs; RSTP evita loops de Camada 2 em topologias redundantes com convergência rápida.',
            'IEEE 802.3 define rotas IP; RSTP substitui o servidor DHCP.',
            'IEEE 802.1X define endereços IPv4; RSTP aumenta a velocidade de cabos UTP.'
          ],
          correctIndex: 1,
          reference: 'IEEE 802.1Q & IEEE 802.1w (RSTP)',
          explanation: 'O IEEE 802.1Q adiciona a tag de 4 bytes com o VLAN ID em enlaces trunk. O RSTP (802.1w) é a evolução rápida do STP (802.1D) para bloquear caminhos redundantes e impedir tempestades de broadcast.'
        },
        {
          id: 'm2q4',
          topic: 'VLANs e Spanning Tree',
          question: 'Em uma rede com VLAN 10 (TI) e VLAN 20 (RH) configuradas no mesmo switch Camada 2, o que é tecnicamente necessário para que um computador da VLAN 10 acesse um servidor na VLAN 20?',
          options: [
            'Apenas ligar um cabo UTP adicional entre duas portas do mesmo switch L2.',
            'Um dispositivo de Camada 3 (roteador com subinterfaces 802.1Q ou Switch L3 com SVIs) para realizar o roteamento Inter-VLAN.',
            'Desabilitar o Spanning Tree Protocol.',
            'Alterar o modo duplex das portas para half-duplex.'
          ],
          correctIndex: 1,
          reference: 'IEEE 802.1Q / Cisco CCNA',
          explanation: 'Cada VLAN forma um domínio de broadcast e uma sub-rede lógica isolada. A comunicação entre VLANs distintas exige roteamento na Camada 3 (Router-on-a-Stick ou Switch L3 com SVI).'
        },
        {
          id: 'm2q5',
          topic: 'Blocos IPv4 e RFCs',
          question: 'Quais são exatamente os três blocos de endereços IPv4 privados definidos pela RFC 1918, e a qual RFC pertence o bloco 169.254.0.0/16?',
          options: [
            'RFC 1918: 10.0.0.0/8, 172.16.0.0/12 e 192.168.0.0/16. Já 169.254.0.0/16 é APIPA/Link-Local (RFC 3927).',
            'RFC 1918: 10.0.0.0/8, 169.254.0.0/16 e 192.168.0.0/16. Já 172.16.0.0/12 é público.',
            'RFC 1918: 127.0.0.0/8, 172.16.0.0/16 e 192.168.1.0/24.',
            'RFC 1918: 100.64.0.0/10, 169.254.0.0/16 e 192.168.0.0/16.'
          ],
          correctIndex: 0,
          reference: 'RFC 1918 & RFC 3927',
          explanation: 'A RFC 1918 reserva estritamente 10.0.0.0/8, 172.16.0.0/12 (172.16–172.31) e 192.168.0.0/16. O bloco 169.254.0.0/16 é APIPA/Link-Local da RFC 3927.'
        },
        {
          id: 'm2q6',
          topic: 'Subnetting IPv4 / CIDR',
          question: 'Um host recebeu o endereço 192.168.50.135/26. Quais são respectivamente o endereço de rede, o endereço de broadcast e a quantidade de hosts úteis dessa sub-rede?',
          options: [
            'Rede 192.168.50.0, Broadcast 192.168.50.255, 254 hosts úteis.',
            'Rede 192.168.50.128, Broadcast 192.168.50.191, 62 hosts úteis.',
            'Rede 192.168.50.128, Broadcast 192.168.50.159, 30 hosts úteis.',
            'Rede 192.168.50.64, Broadcast 192.168.50.127, 62 hosts úteis.'
          ],
          correctIndex: 1,
          reference: 'RFC 4632 (CIDR)',
          explanation: 'Com /26 (6 bits de host = bloco de 64), as sub-redes são .0, .64, .128 e .192. O IP .135 pertence ao bloco .128–.191, oferecendo 2^6 - 2 = 62 hosts úteis.'
        },
        {
          id: 'm2q7',
          topic: 'Subnetting IPv4 / CIDR',
          question: 'Qual máscara de sub-rede em notação CIDR é a menor possível (sem desperdiçar endereços) para acomodar 28 hosts em uma VLAN?',
          options: [
            '/28 (255.255.255.240)',
            '/27 (255.255.255.224)',
            '/26 (255.255.255.192)',
            '/29 (255.255.255.248)'
          ],
          correctIndex: 1,
          reference: 'RFC 4632 (CIDR) / Cisco CCNA',
          explanation: '/28 suporta apenas 14 hosts úteis (2^4 - 2). Já /27 oferece 5 bits de host: 2^5 - 2 = 30 hosts úteis, atendendo 28 hosts com o menor desperdício.'
        },
        {
          id: 'm2q8',
          topic: 'Subnetting IPv4 / CIDR',
          question: 'Sobre enlaces ponto a ponto entre roteadores usando IPv4, qual afirmação está correta segundo a RFC 3021?',
          options: [
            'Prefixos /31 são matematicamente impossíveis em qualquer roteador moderno.',
            'A RFC 3021 permite o uso de prefixo /31 em enlaces ponto a ponto, utilizando os 2 endereços disponíveis sem reservar endereço de rede ou broadcast.',
            'Um prefixo /30 fornece 6 hosts utilizáveis.',
            'Um prefixo /32 fornece 2 hosts utilizáveis.'
          ],
          correctIndex: 1,
          reference: 'RFC 3021',
          explanation: 'A RFC 3021 viabiliza /31 em links ponto a ponto (2 IPs utilizáveis), dobrando a eficiência em relação ao /30 tradicional (que gasta 4 IPs para 2 úteis).'
        },
        {
          id: 'm2q9',
          topic: 'VLSM e Engenharia IPv4',
          question: 'Ao projetar uma rede corporativa usando VLSM a partir de um bloco único, qual é a ordem recomendada para alocar as sub-redes e evitar sobreposição?',
          options: [
            'Alocar aleatoriamente e ajustar depois.',
            'Alocar sempre da menor sub-rede para a maior.',
            'Alocar sempre da MAIOR demanda de hosts para a MENOR demanda de hosts.',
            'Usar sempre máscara /24 para todos os departamentos.'
          ],
          correctIndex: 2,
          reference: 'Cisco CCNA / RFC 4632',
          explanation: 'Alocar primeiro as maiores sub-redes garante alinhamento automático nas fronteiras binárias de bloco (múltiplos de potências de 2), impedindo sobreposições de faixas.'
        },
        {
          id: 'm2q10',
          topic: 'Subnetting IPv4 / CIDR',
          question: 'Quantos hosts utilizáveis existem em uma sub-rede 10.20.0.0/19?',
          options: [
            '2.046 hosts',
            '4.094 hosts',
            '8.190 hosts',
            '16.382 hosts'
          ],
          correctIndex: 2,
          reference: 'RFC 4632 (CIDR)',
          explanation: 'Em um /19 sobram 32 - 19 = 13 bits de host. Logo, 2^13 - 2 = 8.192 - 2 = 8.190 hosts utilizáveis.'
        },
        {
          id: 'm2q11',
          topic: 'Switches e Modos Duplex',
          question: 'Qual é a diferença prática entre operação Half-Duplex e Full-Duplex em interfaces Ethernet?',
          options: [
            'Half-Duplex envia e recebe simultaneamente; Full-Duplex exige CSMA/CD.',
            'Half-Duplex transmite em apenas uma direção por vez (sujeito a colisões/CSMA-CD); Full-Duplex transmite e recebe simultaneamente sem colisões (obrigatório em Gigabit Ethernet).',
            'Full-Duplex funciona apenas em redes Wi-Fi.',
            'Half-Duplex dobra a largura de banda nominal do cabo.'
          ],
          correctIndex: 1,
          reference: 'IEEE 802.3',
          explanation: 'Em Full-Duplex, os pares de transmissão e recepção operam simultaneamente sem colisões. Switches modernos e Gigabit Ethernet (1000BASE-T) operam em Full-Duplex.'
        },
        {
          id: 'm2q12',
          topic: 'Blocos IPv4 e Mercado',
          question: 'Por que o endereço 10.50.0.10/16 NÃO deve ser chamado de "endereço Classe B privada", e qual é o maior valor decimal possível em um único octeto IPv4?',
          options: [
            'Porque 10.0.0.0/8 pertence à antiga Classe A (com prefixo CIDR /16 aplicado); o maior valor de um octeto (8 bits) é 255.',
            'Porque 10.0.0.0/8 é um bloco público; o maior valor de um octeto é 256.',
            'Porque 10.50.0.10 pertence à Classe C; o maior valor de um octeto é 254.',
            'Porque o prefixo /16 só existe em IPv6; o maior valor de um octeto é 128.'
          ],
          correctIndex: 0,
          reference: 'RFC 791 / RFC 4632',
          explanation: 'O primeiro octeto 10 (binário 00001010) pertence à faixa 10.0.0.0/8 (antiga Classe A privada RFC 1918), apenas sub-redeada via CIDR /16. Um octeto de 8 bits varia de 0 a 255 (256 valores possíveis, máximo 255).'
        }
      ],
      questionsAlt: [
        {
          id: 'm2b1',
          topic: 'Switches e Tabela MAC',
          question: 'Em uma rede com switches Camada 2, o que acontece quando um quadro chega com o endereço MAC de destino FF:FF:FF:FF:FF:FF?',
          options: [
            'O switch descarta o quadro automaticamente.',
            'O switch encaminha o quadro (flooding) para todas as outras portas pertencentes à mesma VLAN, exceto a porta de origem.',
            'O switch envia o quadro apenas para a porta de menor número.',
            'O switch traduz o endereço MAC para IPv6.'
          ],
          correctIndex: 1,
          reference: 'IEEE 802.1D / IEEE 802.3',
          explanation: 'FF:FF:FF:FF:FF:FF é o endereço de broadcast de Camada 2; o switch replica o quadro em todas as demais portas da mesma VLAN.'
        },
        {
          id: 'm2b2',
          topic: 'VLANs e Spanning Tree',
          question: 'Qual é o tamanho exato da tag IEEE 802.1Q inserida no quadro Ethernet em enlaces Trunk e quantos bits são reservados ao VLAN ID (VID)?',
          options: [
            'Tag de 4 bytes com VID de 12 bits (suportando até 4094 VLANs utilizáveis).',
            'Tag de 20 bytes com VID de 32 bits.',
            'Tag de 1 byte com VID de 4 bits.',
            'Tag de 64 bytes com VID de 16 bits.'
          ],
          correctIndex: 0,
          reference: 'IEEE 802.1Q',
          explanation: 'O cabeçalho 802.1Q adiciona 4 bytes após o MAC de origem, contendo 12 bits para o VID (0 e 4095 reservados, 1 a 4094 disponíveis).'
        },
        {
          id: 'm2b3',
          topic: 'VLANs e Spanning Tree',
          question: 'No protocolo STP/RSTP, qual critério define qual switch será eleito a Root Bridge (Ponte Raiz) da topologia?',
          options: [
            'O switch com maior endereço IP.',
            'O switch com o MENOR Bridge ID (Prioridade + Endereço MAC).',
            'O switch com maior quantidade de portas ocupadas.',
            'O switch ligado há mais tempo na tomada.'
          ],
          correctIndex: 1,
          reference: 'IEEE 802.1D / IEEE 802.1w (RSTP)',
          explanation: 'Na eleição STP/RSTP vence o menor Bridge ID (prioridade padrão 32768 + menor endereço MAC como critério de desempate).'
        },
        {
          id: 'm2b4',
          topic: 'VLANs e Spanning Tree',
          question: 'Qual é a diferença principal entre uma porta configurada como Access e uma porta configurada como Trunk em um switch 802.1Q?',
          options: [
            'Portas Access transportam múltiplas VLANs com tag; portas Trunk conectam apenas impressoras.',
            'Portas Access pertencem a uma única VLAN (entregam quadros sem tag aos hosts); portas Trunk transportam múltiplas VLANs marcadas com tag 802.1Q entre switches ou roteadores.',
            'Portas Trunk funcionam apenas em Half-Duplex.',
            'Não há diferença prática entre Access e Trunk.'
          ],
          correctIndex: 1,
          reference: 'IEEE 802.1Q / Cisco CCNA',
          explanation: 'Hosts finais (PCs, servidores comuns) conectam-se em portas Access (untagged), enquanto uplinks entre switches ou Router-on-a-Stick usam Trunk (tagged).'
        },
        {
          id: 'm2b5',
          topic: 'Blocos IPv4 e RFCs',
          question: 'Para qual finalidade foi reservado o bloco IPv4 100.64.0.0/10 segundo a RFC 6598?',
          options: [
            'Endereços de loopback local.',
            'Shared Address Space para CGNAT (Carrier-Grade NAT) em provedores de Internet (ISPs).',
            'Endereços públicos de servidores raiz DNS.',
            'Endereços de multicast para roteamento OSPF.'
          ],
          correctIndex: 1,
          reference: 'RFC 6598 (CGNAT)',
          explanation: 'A RFC 6598 reservou 100.64.0.0/10 especificamente para operadoras aplicarem CGNAT sem conflitar com blocos RFC 1918 das redes dos clientes.'
        },
        {
          id: 'm2b6',
          topic: 'Subnetting IPv4 / CIDR',
          question: 'Qual é o endereço de rede e o endereço de broadcast do host 192.168.20.99/27?',
          options: [
            'Rede 192.168.20.64 e Broadcast 192.168.20.127.',
            'Rede 192.168.20.96 e Broadcast 192.168.20.127.',
            'Rede 192.168.20.64 e Broadcast 192.168.20.95.',
            'Rede 192.168.20.0 e Broadcast 192.168.20.255.'
          ],
          correctIndex: 1,
          reference: 'RFC 4632 (CIDR)',
          explanation: 'Em /27 (incremento 32), os blocos no 4º octeto são .0, .32, .64, .96, .128... O IP .99 cai no bloco .96 até .127.'
        },
        {
          id: 'm2b7',
          topic: 'Subnetting IPv4 / CIDR',
          question: 'Qual máscara decimal corresponde exatamente ao prefixo CIDR /28 e quantos hosts úteis ela oferece?',
          options: [
            '255.255.255.224 com 30 hosts úteis.',
            '255.255.255.240 com 14 hosts úteis.',
            '255.255.255.248 com 6 hosts úteis.',
            '255.255.255.192 com 62 hosts úteis.'
          ],
          correctIndex: 1,
          reference: 'RFC 4632 (CIDR)',
          explanation: '/28 deixa 4 bits de host (2^4 = 16 endereços; 256 - 16 = 240 → 255.255.255.240) e oferece 16 - 2 = 14 hosts utilizáveis.'
        },
        {
          id: 'm2b8',
          topic: 'Subnetting IPv4 / CIDR',
          question: 'Um computador Windows exibe o IP 169.254.84.12/16 e não acessa a rede corporativa. Qual diagnóstico técnico imediato explica esse endereço?',
          options: [
            'O computador recebeu um IP público válido da Internet.',
            'O computador não obteve resposta do servidor DHCP e se autoconfigurou via APIPA/Link-Local (RFC 3927).',
            'O computador está conectado em uma rede IPv6 pura.',
            'A porta do switch está configurada com /31.'
          ],
          correctIndex: 1,
          reference: 'RFC 3927 (APIPA)',
          explanation: 'Endereços 169.254.0.0/16 (APIPA) indicam falha na comunicação DHCP (ex.: VLAN errada, servidor DHCP fora do ar ou cabo/trunk bloqueado).'
        },
        {
          id: 'm2b9',
          topic: 'VLSM e Engenharia IPv4',
          question: 'Uma sub-rede /25 (192.168.100.0/25) será dividida ao meio para criar duas novas sub-redes iguais. Quais serão os dois novos prefixos?',
          options: [
            '192.168.100.0/26 e 192.168.100.64/26.',
            '192.168.100.0/24 e 192.168.100.128/24.',
            '192.168.100.0/27 e 192.168.100.32/27.',
            '192.168.100.0/26 e 192.168.100.128/26.'
          ],
          correctIndex: 0,
          reference: 'RFC 4632 / VLSM',
          explanation: 'Emprestar 1 bit de um /25 gera dois blocos /26 (64 endereços cada): .0–.63 e .64–.127.'
        },
        {
          id: 'm2b10',
          topic: 'Switches e Modos Duplex',
          question: 'O que acontece na prática quando uma ponta de um enlace Fast Ethernet está fixa em Full-Duplex e a outra ponta cai em Half-Duplex (Duplex Mismatch)?',
          options: [
            'A velocidade dobra automaticamente para 10 Gbps.',
            'O link sobe fisicamente, mas sofre colisões tardias (late collisions), erros de CRC e queda severa de desempenho.',
            'O roteador troca o endereço IPv4 por IPv6.',
            'Não gera impacto algum no tráfego.'
          ],
          correctIndex: 1,
          reference: 'IEEE 802.3 / Cisco CCNA',
          explanation: 'Duplex Mismatch mantém a interface UP, porém gera late collisions e retransmissões constantes no lado Half-Duplex e erros de FCS/CRC no lado Full-Duplex.'
        },
        {
          id: 'm2b11',
          topic: 'VLANs e Spanning Tree',
          question: 'No RSTP (IEEE 802.1w), quais são exatamente os três estados simplificados das portas de switch?',
          options: [
            'Disabled, Blocking, Listening, Learning e Forwarding.',
            'Discarding, Learning e Forwarding.',
            'Up, Down e Standby.',
            'Access, Trunk e Native.'
          ],
          correctIndex: 1,
          reference: 'IEEE 802.1w (RSTP)',
          explanation: 'O RSTP unificou os antigos estados Disabled, Blocking e Listening do STP 802.1D em um único estado Discarding, restando Discarding, Learning e Forwarding.'
        },
        {
          id: 'm2b12',
          topic: 'Blocos IPv4 e Mercado',
          question: 'Qual bloco IPv4 é reservado oficialmente para testes de Loopback na pilha TCP/IP local do próprio sistema operacional?',
          options: [
            '10.0.0.0/8',
            '127.0.0.0/8 (ex.: 127.0.0.1)',
            '172.16.0.0/12',
            '203.0.113.0/24'
          ],
          correctIndex: 1,
          reference: 'RFC 1122 / RFC 6890',
          explanation: 'Todo o bloco 127.0.0.0/8 é reservado para loopback local (127.0.0.1 sendo o mais usado para testar a pilha de rede do próprio host).'
        }
      ]
    }
  };

  window.NetSecPlatform.registerModule(module02);
})();
