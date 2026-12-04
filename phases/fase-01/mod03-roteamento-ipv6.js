(function () {
  'use strict';

  const module03 = {
    id: 'mod03-roteamento-ipv6',
    phaseId: 'fase-01',
    code: 'MÓDULO 03',
    shortTitle: 'Roteamento, OSPF, BGP & IPv6',
    title: 'Roteamento Estático/Dinâmico, OSPF, BGP-4 e Endereçamento IPv6',
    unitScope: 'OSPF, BGP-4 & IPv6',
    description:
      'Domine tomada de decisão de roteadores (Longest Prefix Match e Distância Administrativa), protocolos dinâmicos IGP/EGP (OSPFv2/v3 e BGP-4) e arquitetura moderna IPv6 (RFC 8200 / RFC 5952).',

    interactiveInspector: {
      title: 'Comparador Interativo: Distância Administrativa & Protocolos de Roteamento',
      subtitle: 'Clique em cada origem de rota para inspecionar Distância Administrativa (Cisco), métrica, algoritmo e escopo de mercado',
      badge: 'RFC 2328 (OSPF) • RFC 4271 (BGP) • CCNA',
      items: [
        {
          code: 'AD 0 / 1',
          title: 'Conectada (0) & Rota Estática (1)',
          tag: 'Maior Confiabilidade',
          summary: 'Rotas diretamente conectadas têm AD 0. Rotas estáticas manuais (incluindo rota padrão 0.0.0.0/0 ou ::/0) têm AD 1.',
          specs: [
            { k: 'CONECTADA / ESTÁTICA', v: 'AD 0 / AD 1 (Flutuante: AD > dinâmico)' },
            { k: 'SOBRECARGA CPU/REDE', v: 'Zero (não envia atualizações)' },
            { k: 'ESCALABILIDADE', v: 'Baixa (manual em topologias grandes)' },
            { k: 'USO REAL', v: 'Redes stub, rota padrão e backup flutuante' }
          ]
        },
        {
          code: 'AD 20',
          title: 'eBGP (External BGP-4 — RFC 4271)',
          tag: 'EGP / Internet',
          summary: 'Protocolo Path-Vector que sustenta a Internet global interligando Sistemas Autônomos (AS) distintos sobre TCP porta 179.',
          specs: [
            { k: 'DISTÂNCIA ADMIN.', v: 'eBGP = 20 | iBGP = 200' },
            { k: 'TRANSPORTE', v: 'TCP porta 179 (confiável)' },
            { k: 'DECISÃO DE ROTA', v: 'Atributos: Weight (Cisco), LOCAL_PREF, AS-PATH, MED' },
            { k: 'PREVENÇÃO DE LOOP', v: 'Descarta prefixo que contenha o próprio ASN no AS-PATH' }
          ]
        },
        {
          code: 'AD 90',
          title: 'EIGRP (Enhanced Interior Gateway Routing)',
          tag: 'IGP Avançado',
          summary: 'Protocolo IGP de vetor de distância avançado (algoritmo DUAL, RFC 7868) com convergência rápida e métrica composta (largura de banda + atraso).',
          specs: [
            { k: 'DISTÂNCIA ADMIN.', v: '90 (Interno) / 170 (Externo)' },
            { k: 'ALGORITMO', v: 'DUAL (Diffusing Update Algorithm)' },
            { k: 'MÉTRICA PADRÃO', v: 'Largura de banda + Atraso (K1=1, K3=1)' },
            { k: 'ESCOPO', v: 'IGP corporativo (forte em ambientes Cisco)' }
          ]
        },
        {
          code: 'AD 110',
          title: 'OSPFv2 / OSPFv3 (RFC 2328 / RFC 5340)',
          tag: 'IGP Link-State',
          summary: 'Padrão aberto de mercado em empresas e provedores. Constrói mapa topológico completo (LSDB) e calcula menor caminho com algoritmo de Dijkstra (SPF).',
          specs: [
            { k: 'DISTÂNCIA ADMIN.', v: '110 (Protocolo IP nº 89)' },
            { k: 'MÉTRICA', v: 'Custo = Largura de Banda de Referência / Largura da Interface' },
            { k: 'HIERARQUIA', v: 'Área 0 (Backbone) + ABRs + ASBRs' },
            { k: 'AUTENTICAÇÃO MODERNA', v: 'HMAC-SHA (RFC 5709 / 7474) — evitar MD5' }
          ]
        },
        {
          code: 'AD 120',
          title: 'RIPv2 / RIPng (Legado)',
          tag: 'IGP Vetor Distância',
          summary: 'Protocolo legado limitado a 15 saltos (16 = inalcançável). Mantido apenas para estudo histórico e compatibilidade rara.',
          specs: [
            { k: 'DISTÂNCIA ADMIN.', v: '120' },
            { k: 'MÉTRICA', v: 'Contagem de saltos (Hop Count, máx. 15)' },
            { k: 'ATUALIZAÇÃO', v: 'A cada 30 segundos (convergência lenta)' },
            { k: 'TRANSPORTE', v: 'UDP porta 520 (RIPv2) / 521 (RIPng)' }
          ]
        },
        {
          code: 'IPv6',
          title: 'Prefixos IPv6 Oficiais (RFC 4291 / 8200)',
          tag: '128 bits • Sem Broadcast',
          summary: 'Cabeçalho fixo de 40 bytes (8 campos), sem broadcast (usa Multicast + NDP/ICMPv6) e SLAAC para autoconfiguração.',
          specs: [
            { k: 'GUA (GLOBAL UNICAST)', v: '2000::/3 (Documentação: 2001:db8::/32)' },
            { k: 'LLA (LINK-LOCAL)', v: 'fe80::/10 (obrigatório em toda interface)' },
            { k: 'ULA (PRIVADO LOCAL)', v: 'fc00::/7 (prática: fd00::/8)' },
            { k: 'MULTICAST / LOOPBACK', v: 'ff00::/8 (ex.: ff02::1 todos nós) | ::1/128' }
          ]
        }
      ]
    },

    studySections: [
      {
        title: 'Unidade 01 — Roteamento Estático, LPM, AD e Transição IPv6',
        source: 'Referências: RFC 4632 • RFC 8200 • Cisco CCNA',
        cards: [
          {
            heading: 'Regra de Ouro: Longest Prefix Match (LPM)',
            body: 'Ao encaminhar um pacote, o roteador SEMPRE escolhe primeiro a rota com a máscara mais específica (maior prefixo /x), independentemente de qual protocolo aprendeu aquela rota. A Distância Administrativa (AD) só desempata rotas para o MESMO prefixo exato!'
          },
          {
            heading: 'Rota Estática, Padrão e Flutuante',
            body: 'A rota padrão (0.0.0.0/0 em IPv4 ou ::/0 em IPv6) captura qualquer destino sem rota mais específica. Uma rota estática flutuante usa AD maior que a do protocolo dinâmico (ex.: AD 120 > OSPF 110) para assumir apenas se o link principal cair.'
          },
          {
            heading: 'Transição IPv4 → IPv6 no Mercado',
            body: 'Dual-Stack (executar IPv4 e IPv6 simultaneamente — método preferido), Tunelamento (encapsular IPv6 em IPv4, ex.: GRE/6in4) e Tradução (NAT64/DNS64 usando prefixo bem conhecido 64:ff9b::/96).'
          },
          {
            heading: 'SLAAC e NDP (Substituindo ARP e Broadcast)',
            body: 'IPv6 não possui broadcast nem ARP. O NDP (Neighbor Discovery Protocol sobre ICMPv6) resolve MACs, detecta endereços duplicados (DAD) e permite SLAAC via mensagens Router Solicitation (RS) e Router Advertisement (RA).'
          }
        ]
      },
      {
        title: 'Unidade 02 — OSPF (IGP) e BGP-4 (EGP)',
        source: 'Referências: RFC 2328 (OSPFv2) • RFC 5340 (OSPFv3) • RFC 4271 (BGP-4)',
        cards: [
          {
            heading: 'OSPF: Estado de Enlace, Áreas e DR/BDR',
            body: 'Roteadores OSPF trocam pacotes Hello, constroem a mesma LSDB dentro da área e rodam Dijkstra (SPF). Toda área não-backbone deve conectar-se à Área 0 (Backbone) por um ABR (ou via Virtual Link em exceções). Em redes multiacesso (Ethernet), elegem DR e BDR para reduzir adjacências.'
          },
          {
            heading: 'BGP-4: O Protocolo da Internet',
            body: 'BGP roda sobre TCP/179 entre Sistemas Autônomos (ASNs). Sessões entre ASNs diferentes são eBGP (AD 20); dentro do mesmo ASN são iBGP (AD 200, exigindo full-mesh, Route Reflectors ou Confederations para evitar loops).'
          },
          {
            heading: 'Seleção de Melhor Caminho BGP',
            body: 'Ordem clássica simplificada: 1) Maior Weight (proprietário Cisco, local ao roteador); 2) Maior LOCAL_PREF (saída preferida do AS); 3) Rota originada localmente; 4) Menor AS-PATH; 5) Menor Origin; 6) Menor MED (entrada preferida no AS).'
          },
          {
            heading: 'Segurança de Roteamento (Visão Cyber)',
            body: 'Roteamento sem autenticação permite injeção de rotas falsas e sequestro de tráfego (BGP Hijacking). No mercado: OSPF usa HMAC-SHA (não MD5); BGP usa TCP-AO/MD5, filtros de prefixo (prefix-lists) e RPKI (ROA) para validar origem de prefixos.'
          }
        ]
      },
      {
        title: 'Unidade 03 — Arquitetura e Compressão IPv6 (RFC 8200 / RFC 5952)',
        source: 'Referências: RFC 8200 • RFC 4291 • RFC 5952',
        cards: [
          {
            heading: 'Regras Canônicas de Compressão (RFC 5952)',
            body: '1) Use sempre letras minúsculas (a–f). 2) Remova zeros à esquerda em cada hexteto (0db8 → db8; 0000 → 0). 3) Substitua a MAIOR sequência de dois ou mais blocos "0" consecutivos por "::" apenas UMA vez (NUNCA comprima um único bloco "0" isolado com "::"). Em empate de tamanho, comprima a PRIMEIRA sequência.'
          },
          {
            heading: 'Cabeçalho IPv6 (40 Bytes Fixos)',
            body: 'Possui 8 campos fixos (sem checksum de cabeçalho, sem fragmentação por roteadores intermediários). O campo Next Header indica o próximo cabeçalho de extensão OU diretamente o protocolo da camada superior (TCP=6, UDP=17, ICMPv6=58).'
          },
          {
            heading: 'Unicast, Anycast e Multicast',
            body: 'Unicast (um para um: GUA 2000::/3, LLA fe80::/10, ULA fc00::/7), Multicast (um para grupo: ff00::/8) e Anycast (mesmo endereço em múltiplos servidores; entrega ao topologicamente mais próximo — usado por DNS root servers e CDNs).'
          },
          {
            heading: 'ICMPv6 em Firewalls (Erro Comum em Produção)',
            body: 'Bloquear todo ICMPv6 quebra completamente a rede IPv6, pois NDP (resolução L2), DAD e Path MTU Discovery (Packet Too Big) dependem de ICMPv6! A RFC 4890 define filtragem granular obrigatória.'
          }
        ]
      }
    ],

    labs: [
      /* ==================== LAB 3.1 (BÁSICO) ==================== */
      {
        id: 'lab-3-1',
        code: 'LAB 3.1',
        difficulty: 'Básico',
        type: 'layer-match',
        source: 'IGP vs. EGP & Métricas de Roteamento',
        title: 'Patch Panel — Protocolos de Roteamento, Algoritmos e AD',
        summary: 'Conecte cada mecanismo de roteamento ao seu protocolo, algoritmo e Distância Administrativa correta segundo o padrão de mercado.',
        instructions:
          'Conecte cada característica técnica da esquerda ao protocolo ou conceito exato à direita.',
        leftTitle: 'Características Técnicas & Métricas',
        rightTitle: 'Protocolo / Conceito de Roteamento',
        oneToOne: true,
        leftItems: [
          { id: 'rt-ospf', label: 'Link-State, algoritmo Dijkstra (SPF), métrica Custo (banda), AD 110', sub: 'IGP aberto com Área 0 (Backbone)', expectedRight: 'p-ospf' },
          { id: 'rt-bgp', label: 'Path-Vector sobre TCP/179, interliga Sistemas Autônomos (eBGP AD 20)', sub: 'Roteamento global da Internet', expectedRight: 'p-bgp' },
          { id: 'rt-eigrp', label: 'Algoritmo DUAL, métrica composta (banda + atraso), AD 90', sub: 'IGP avançado de convergência rápida', expectedRight: 'p-eigrp' },
          { id: 'rt-rip', label: 'Vetor de distância legado, contagem de saltos (máx. 15), AD 120', sub: 'Atualizações periódicas a cada 30s', expectedRight: 'p-rip' },
          { id: 'rt-stat', label: 'Configuração manual (AD 1) e rota padrão 0.0.0.0/0 ou ::/0', sub: 'Zero overhead de CPU/banda', expectedRight: 'p-stat' },
          { id: 'rt-lpm', label: 'Critério nº 1 de encaminhamento: vence sempre a máscara /x mais longa', sub: 'Avaliado ANTES da Distância Administrativa', expectedRight: 'p-lpm' }
        ],
        rightItems: [
          { id: 'p-ospf', label: 'OSPFv2 / OSPFv3 (RFC 2328 / 5340)', sub: 'IGP padrão de mercado' },
          { id: 'p-bgp', label: 'BGP-4 (RFC 4271)', sub: 'EGP / Protocolo de borda da Internet' },
          { id: 'p-eigrp', label: 'EIGRP (RFC 7868)', sub: 'Protocolo híbrido / vetor de distância avançado' },
          { id: 'p-rip', label: 'RIPv2 (RFC 2453)', sub: 'Vetor de distância legado' },
          { id: 'p-stat', label: 'Roteamento Estático', sub: 'Rotas fixas e flutuantes' },
          { id: 'p-lpm', label: 'Longest Prefix Match (LPM)', sub: 'Regra fundamental da tabela FIB' }
        ],
        hints: [
          'OSPF usa Link-State + Dijkstra + AD 110; BGP roda sobre TCP porta 179 entre ASNs (eBGP AD 20).',
          'EIGRP usa o algoritmo DUAL (AD 90); RIP limita-se a 15 saltos (AD 120).',
          'O Longest Prefix Match (LPM) é sempre o primeiro critério de escolha de rota no encaminhamento de pacotes.'
        ],
        successMessage:
          'Excelente! Você domina as métricas, algoritmos e Distâncias Administrativas cobradas em qualquer prova ou entrevista de redes.'
      },

      /* ==================== LAB 3.2 (BÁSICO) ==================== */
      {
        id: 'lab-3-2',
        code: 'LAB 3.2',
        difficulty: 'Básico',
        type: 'cable-connect',
        source: 'Arquitetura OSPF Multi-Área + BGP',
        title: 'Topologia Core — OSPF Área 0 (Backbone), Área 1 e Sessão eBGP',
        summary: 'Conecte os roteadores internos, ABR, ASBR e roteador de operadora ISP aplicando o protocolo correto em cada enlace (OSPF Área 0, OSPF Área 1 e eBGP).',
        instructions:
          'Projete a interconexão do Sistema Autônomo corporativo AS 65100 com o ISP (AS 65200). Conecte os 5 enlaces usando o protocolo correto:',
        requirements: [
          'Interligue R-Backbone e R-ABR na Área 0 (OSPF Backbone).',
          'Interligue R-Backbone e R-ASBR na Área 0 (OSPF Backbone).',
          'Interligue R-ABR e R-Filial-Sul na Área 1 (OSPF Área Regular).',
          'Interligue R-ABR e R-Filial-Norte na Área 1 (OSPF Área Regular).',
          'Interligue R-ASBR (AS 65100) ao R-ISP (AS 65200) utilizando eBGP (TCP/179).'
        ],
        mediaTools: [
          { id: 'ospf0', label: 'OSPF Área 0 (Backbone)', shortLabel: 'OSPF A0', color: '#22d3ee', dashed: false },
          { id: 'ospf1', label: 'OSPF Área 1 (Regular)', shortLabel: 'OSPF A1', color: '#10b981', dashed: false },
          { id: 'ebgp', label: 'Sessão eBGP (TCP/179)', shortLabel: 'eBGP', color: '#f59e0b', dashed: true }
        ],
        zones: [
          { x: 3, y: 8, w: 32, h: 84, label: 'OSPF Área 1 (Filiais)' },
          { x: 37, y: 8, w: 38, h: 84, label: 'OSPF Área 0 — Backbone (AS 65100)' },
          { x: 77, y: 18, w: 20, h: 64, label: 'ISP (AS 65200)' }
        ],
        nodes: [
          { id: 'fsul', label: 'R-Filial-Sul', sub: 'Internal Router (A1)', icon: '📡', x: 14, y: 28 },
          { id: 'fnor', label: 'R-Filial-Norte', sub: 'Internal Router (A1)', icon: '📡', x: 14, y: 72 },
          { id: 'abr', label: 'R-ABR', sub: 'Area Border Router', icon: '🔀', x: 44, y: 50 },
          { id: 'core', label: 'R-Backbone', sub: 'Backbone Router (A0)', icon: '⚡', x: 56, y: 24 },
          { id: 'asbr', label: 'R-ASBR', sub: 'Borda AS 65100', icon: '🌐', x: 67, y: 58 },
          { id: 'isp', label: 'R-ISP', sub: 'Operadora AS 65200', icon: '☁️', x: 87, y: 58 }
        ],
        expectedLinks: [
          { from: 'abr', to: 'fsul', medium: 'ospf1' },
          { from: 'abr', to: 'fnor', medium: 'ospf1' },
          { from: 'abr', to: 'core', medium: 'ospf0' },
          { from: 'core', to: 'asbr', medium: 'ospf0' },
          { from: 'asbr', to: 'isp', medium: 'ebgp' }
        ],
        hints: [
          'Um ABR (Area Border Router) conecta áreas regulares (Área 1) diretamente à Área 0 (Backbone). Ligue as duas filiais ao R-ABR usando OSPF Área 1.',
          'Dentro do backbone (Área 0), ligue R-ABR → R-Backbone → R-ASBR usando OSPF Área 0.',
          'O protocolo OSPF é um IGP (interno). Para conectar o AS 65100 (R-ASBR) ao AS 65200 (R-ISP), use eBGP.'
        ],
        successMessage:
          'Arquitetura OSPF Multi-Área + eBGP validada! Você aplicou corretamente os papéis de Internal Router, ABR, Backbone Router e ASBR.'
      },

      /* ==================== LAB 3.3 (INTERMEDIÁRIO) ==================== */
      {
        id: 'lab-3-3',
        code: 'LAB 3.3',
        difficulty: 'Intermediário',
        type: 'config-matrix',
        source: 'Longest Prefix Match (LPM) & AD',
        title: 'Simulador de Tabela de Roteamento (LPM & AD)',
        summary: 'Analise uma tabela de roteamento real com prefixos sobrepostos e determine o Next-Hop exato para quatro pacotes de destino.',
        instructions:
          'Observe a tabela de roteamento do Roteador R1 abaixo. Para cada IP de destino, indique o Next-Hop escolhido pelo roteador seguindo a regra de Longest Prefix Match (LPM).',
        tasks: [
          {
            shortLabel: 'Decisão LPM',
            title: 'Tabela de Roteamento (FIB) — Roteador R1',
            tag: 'Longest Prefix Match',
            description: 'Lembre-se: o roteador compara o IP de destino com todas as rotas e sempre vence o prefixo (/x) mais específico!',
            referenceBlock:
              'Código | Rede de Destino     | AD  | Next-Hop\n' +
              'O      | 10.20.0.0/16        | 110 | 192.0.2.1   (OSPF)\n' +
              'D      | 10.20.30.0/24       | 90  | 192.0.2.2   (EIGRP)\n' +
              'S      | 10.20.30.128/25     | 1   | 192.0.2.3   (Estática)\n' +
              'S*     | 0.0.0.0/0           | 1   | 198.51.100.1 (Rota Padrão)',
            fields: [
              {
                id: 'p1',
                label: 'Pacote 1 → Destino 10.20.30.140',
                options: ['192.0.2.1', '192.0.2.2', '192.0.2.3', '198.51.100.1'],
                expected: '192.0.2.3'
              },
              {
                id: 'p2',
                label: 'Pacote 2 → Destino 10.20.30.50',
                options: ['192.0.2.1', '192.0.2.2', '192.0.2.3', '198.51.100.1'],
                expected: '192.0.2.2'
              },
              {
                id: 'p3',
                label: 'Pacote 3 → Destino 10.20.99.5',
                options: ['192.0.2.1', '192.0.2.2', '192.0.2.3', '198.51.100.1'],
                expected: '192.0.2.1'
              },
              {
                id: 'p4',
                label: 'Pacote 4 → Destino 8.8.8.8',
                options: ['192.0.2.1', '192.0.2.2', '192.0.2.3', '198.51.100.1'],
                expected: '198.51.100.1'
              },
              {
                id: 'ad_tie',
                label: 'Se OSPF (AD 110) e EIGRP (AD 90) anunciarem o MESMO prefixo /24, qual entra na tabela?',
                options: ['OSPF (AD 110)', 'EIGRP (AD 90)', 'Ambos entram em paralelo'],
                expected: 'EIGRP (AD 90)'
              },
              {
                id: 'lpm_vs_ad',
                label: 'Se OSPF anunciar 10.20.30.0/26 e Estática apontar 10.20.30.0/24, qual rota encaminha 10.20.30.10?',
                options: ['Estática (/24 por ter AD 1)', 'OSPF (/26 por ter prefixo mais longo)'],
                expected: 'OSPF (/26 por ter prefixo mais longo)'
              }
            ]
          }
        ],
        hints: [
          'A faixa 10.20.30.128/25 cobre de .128 até .255. Logo, 10.20.30.140 casa com /25, enquanto 10.20.30.50 NÃO entra no /25 (fica no /24).',
          '10.20.99.5 só casa com 10.20.0.0/16 (OSPF → 192.0.2.1). Já 8.8.8.8 não casa com nenhuma rede 10.20.x.x e cai na rota padrão 0.0.0.0/0.',
          'Atenção à pegadinha clássica de CCNA: Longest Prefix Match SEMPRE vence Distância Administrativa! Uma rota OSPF /26 vence uma rota Estática /24.'
        ],
        successMessage:
          'Perfeito! Você domina o algoritmo de encaminhamento real de roteadores (Longest Prefix Match + Distância Administrativa).'
      },

      /* ==================== LAB 3.4 (AVANÇADO) ==================== */
      {
        id: 'lab-3-4',
        code: 'LAB 3.4',
        difficulty: 'Avançado',
        type: 'config-matrix',
        source: 'RFC 5952 & RFC 4291 (IPv6)',
        title: 'Compressão Canônica IPv6 (RFC 5952) & Tipos de Endereço',
        summary: 'Aplique rigorosamente a RFC 5952 para comprimir endereços IPv6 (incluindo desempate de blocos zerados) e classifique cada prefixo.',
        instructions:
          'Escreva a forma canônica comprimida (RFC 5952: letras minúsculas, sem zeros à esquerda, "::" usado uma única vez na maior sequência — em empate, na primeira sequência).',
        tasks: [
          {
            shortLabel: 'Compressão RFC 5952',
            title: 'Compressão Canônica IPv6 (128 bits)',
            tag: 'RFC 5952',
            description: 'Comprima cada endereço IPv6 abaixo seguindo estritamente a RFC 5952.',
            fields: [
              {
                id: 'v6_1',
                label: 'Comprimir: 2001:0db8:0000:0000:0000:ff00:0042:8329',
                mode: 'ipv6',
                placeholder: 'ex.: 2001:db8::...',
                expected: '2001:db8::ff00:42:8329'
              },
              {
                id: 'v6_2',
                label: 'Comprimir: fe80:0000:0000:0000:0202:b3ff:fe1e:8329',
                mode: 'ipv6',
                placeholder: 'ex.: fe80::...',
                expected: 'fe80::202:b3ff:fe1e:8329'
              },
              {
                id: 'v6_3',
                label: 'Desempate RFC 5952: 2001:0db8:0000:0000:0001:0000:0000:0001',
                mode: 'ipv6',
                placeholder: 'qual bloco vira :: ?',
                expected: '2001:db8::1:0:0:1'
              },
              {
                id: 'type_fe80',
                label: 'Tipo do prefixo fe80::/10',
                options: ['Global Unicast (GUA)', 'Link-Local (LLA)', 'Unique Local (ULA)', 'Multicast'],
                expected: 'Link-Local (LLA)'
              },
              {
                id: 'type_ff02',
                label: 'Tipo do endereço ff02::1',
                options: ['Broadcast IPv6', 'Multicast (Todos os nós no enlace)', 'Loopback', 'Unique Local (ULA)'],
                expected: 'Multicast (Todos os nós no enlace)'
              },
              {
                id: 'type_fc00',
                label: 'Tipo do prefixo fc00::/7 (fd00::/8)',
                options: ['Global Unicast (GUA)', 'Unique Local Address (ULA — privado local)', 'Link-Local (LLA)', 'Anycast reservado'],
                expected: 'Unique Local Address (ULA — privado local)'
              }
            ]
          }
        ],
        hints: [
          'Na RFC 5952: remova zeros à esquerda de cada grupo (0db8 → db8, 0042 → 42, 0202 → 202) e troque a maior sequência de blocos 0000 por "::".',
          'No desempate "2001:0db8:0000:0000:0001:0000:0000:0001", há duas sequências de dois blocos zerados. A RFC 5952 manda comprimir a PRIMEIRA (2001:db8::1:0:0:1).',
          'Prefixos: fe80::/10 = Link-Local (LLA); ff00::/8 = Multicast (IPv6 não tem broadcast!); fc00::/7 = Unique Local Address (ULA).'
        ],
        successMessage:
          'Compressão RFC 5952 e taxonomia IPv6 100% corretas! Sem zeros à esquerda, sem violação de "::" duplo e com classificação exata.'
      },

      /* ==================== LAB 3.5 (AVANÇADO) ==================== */
      {
        id: 'lab-3-5',
        code: 'LAB 3.5',
        difficulty: 'Avançado',
        type: 'troubleshoot',
        source: 'Troubleshooting OSPF & IPv6',
        title: 'Incidentes Core — Falha de Adjacência OSPF e Bloqueio ICMPv6',
        summary: 'Inspecione roteadores no terminal para isolar por que dois vizinhos OSPF não fecham adjacência e por que hosts IPv6 perderam conectividade após regra de firewall.',
        instructions:
          'Resolva os dois incidentes reais analisando cada saída de terminal.',
        incidents: [
          {
            tabLabel: 'Incidente 01: OSPF Travado',
            title: 'R1 e R2 não formam adjacência OSPF (show ip ospf neighbor vazio)',
            symptom:
              'Após manutenção na rede de backbone, R1 e R2 perderam todas as rotas OSPF entre si, embora o ping direto no link ponto a ponto funcione.',
            devices: [
              {
                name: 'Roteador-R1',
                role: 'Backbone (Área 0)',
                icon: '⚡',
                telemetry:
                  'Interface Gi0/0: 10.0.12.1/30 | UP/UP\nOSPF Process 1 | Router-ID: 1.1.1.1\n  Area: 0 | Hello Timer: 10s | Dead Timer: 40s\n  Network Type: BROADCAST | Auth: HMAC-SHA-256\nshow ip ospf neighbor -> (vazio)'
              },
              {
                name: 'Roteador-R2',
                role: 'Backbone (Área 0)',
                icon: '⚡',
                telemetry:
                  'Interface Gi0/0: 10.0.12.2/30 | UP/UP\nOSPF Process 1 | Router-ID: 2.2.2.2\n  Area: 1 | Hello Timer: 10s | Dead Timer: 40s\n  Network Type: BROADCAST | Auth: HMAC-SHA-256\n%OSPF-4-ERRRCV: Received invalid packet: mismatch area ID from 10.0.12.1'
              }
            ],
            layerOptions: ['Camada 1 — Física', 'Camada 2 — Enlace', 'Camada 3 — Rede (OSPF)', 'Camada 7 — Aplicação'],
            causeOptions: [
              'Incompatibilidade de Area ID: R1 está na Area 0 e R2 foi configurado na Area 1 no mesmo enlace',
              'Router-IDs diferentes entre R1 (1.1.1.1) e R2 (2.2.2.2)',
              'Cabo rompido entre Gi0/0 de R1 e Gi0/0 de R2',
              'Erro de porta TCP 179 bloqueada'
            ],
            actionOptions: [
              'Corrigir a interface Gi0/0 do Roteador-R2 para participar da Area 0 (mesma área do vizinho R1)',
              'Configurar o mesmo Router-ID 1.1.1.1 em R1 e R2',
              'Trocar a máscara /30 por /8',
              'Ativar BGP na porta UDP 520'
            ],
            expected: {
              layer: 'Camada 3 — Rede (OSPF)',
              cause: 'Incompatibilidade de Area ID: R1 está na Area 0 e R2 foi configurado na Area 1 no mesmo enlace',
              action: 'Corrigir a interface Gi0/0 do Roteador-R2 para participar da Area 0 (mesma área do vizinho R1)'
            }
          },
          {
            tabLabel: 'Incidente 02: IPv6 Quebrado',
            title: 'Hosts IPv6 deixam de obter prefixo SLAAC e resolver MACs após política de firewall',
            symptom:
              'Após a equipe aplicar uma regra rígida de hardening "Bloquear todo ICMP/ICMPv6" no firewall interno, toda a rede IPv6 parou de se comunicar.',
            devices: [
              {
                name: 'Firewall-Interno',
                role: 'Perimeter / Policy',
                icon: '🛡️',
                telemetry:
                  'Rule #10: DENY protocol ICMPv6 ANY ANY (hits: 14.320)\nLog: Dropped Router Advertisement (Type 134)\nLog: Dropped Neighbor Solicitation (Type 135)\nLog: Dropped Neighbor Advertisement (Type 136)'
              },
              {
                name: 'Host-IPv6',
                role: 'Estação LAN',
                icon: '💻',
                telemetry:
                  'Link-Local: fe80::a1b2:c3ff:fe44:5566/64\nGlobal Unicast (SLAAC): (nenhum recebido)\nNeighbor Cache (NDP): INCOMPLETE para fe80::1'
              }
            ],
            layerOptions: ['Camada 1 — Física', 'Camada 2 — Enlace', 'Camada 3 — Rede (IPv6 / ICMPv6)', 'Camada 4 — Transporte'],
            causeOptions: [
              'O bloqueio total de ICMPv6 impediu o funcionamento do NDP (RS/RA/NS/NA), quebrando SLAAC e resolução de endereços L2',
              'O protocolo ARP parou de responder broadcasts IPv6',
              'Faltou configurar NAT64 no host',
              'O endereço fe80::/10 expirou por falta de IPsec'
            ],
            actionOptions: [
              'Substituir o bloqueio total por filtragem granular de ICMPv6 conforme RFC 4890 (permitindo NDP: RS/RA/NS/NA e Packet Too Big)',
              'Reativar broadcast ARP no IPv6',
              'Desativar endereços Link-Local fe80::/10',
              'Migrar todos os servidores para RIPv2'
            ],
            expected: {
              layer: 'Camada 3 — Rede (IPv6 / ICMPv6)',
              cause: 'O bloqueio total de ICMPv6 impediu o funcionamento do NDP (RS/RA/NS/NA), quebrando SLAAC e resolução de endereços L2',
              action: 'Substituir o bloqueio total por filtragem granular de ICMPv6 conforme RFC 4890 (permitindo NDP: RS/RA/NS/NA e Packet Too Big)'
            }
          }
        ],
        hints: [
          'No Incidente 01, leia o log do Roteador-R2: "%OSPF-4-ERRRCV: mismatch area ID". Vizinhos OSPF no mesmo link precisam ter a MESMA área (e Router-IDs diferentes!).',
          'No Incidente 02, veja o log do Firewall-Interno: pacotes ICMPv6 Types 134, 135 e 136 (NDP) estão sendo descartados.',
          'Em IPv6, bloquear todo ICMPv6 quebra NDP, SLAAC e PMTUD. A correção é filtragem granular seguindo a RFC 4890.'
        ],
        successMessage:
          'Diagnósticos de nível sênior! Mismatch de Area ID no OSPF e bloqueio total de ICMPv6 são dois dos erros mais frequentes em redes corporativas.'
      }
    ],

    exam: {
      passingScore: 7.0,
      questions: [
        {
          id: 'm3q1',
          topic: 'Roteamento & LPM',
          question: 'Um roteador possui na tabela uma rota estática (AD 1) para 10.50.0.0/16 e uma rota OSPF (AD 110) para 10.50.10.0/24. Qual rota será usada para encaminhar um pacote destinado a 10.50.10.25?',
          options: [
            'A rota estática /16, pois sua Distância Administrativa é menor.',
            'A rota OSPF /24, pois o Longest Prefix Match (máscara mais específica) sempre tem prioridade sobre a Distância Administrativa.',
            'O roteador faz balanceamento 50/50 entre as duas rotas.',
            'O pacote é descartado por conflito de protocolos.'
          ],
          correctIndex: 1,
          reference: 'Cisco CCNA / RFC 4632',
          explanation: 'O encaminhamento sempre aplica Longest Prefix Match primeiro (/24 vence /16). A Distância Administrativa só desempata protocolos diferentes anunciando exatamente o MESMO prefixo.'
        },
        {
          id: 'm3q2',
          topic: 'OSPF',
          question: 'Sobre o protocolo OSPF (RFC 2328), assinale a alternativa tecnicamente correta:',
          options: [
            'É um protocolo vetor de distância com limite máximo de 15 saltos.',
            'É um protocolo Link-State (estado de enlace) que usa o algoritmo Dijkstra (SPF), métrica baseada em custo (largura de banda), AD 110 e hierarquia centrada na Área 0 (Backbone).',
            'Opera exclusivamente sobre TCP porta 179 entre Sistemas Autônomos distintos.',
            'Exige obrigatoriamente que vizinhos tenham o mesmo Router-ID para fechar adjacência.'
          ],
          correctIndex: 1,
          reference: 'RFC 2328 (OSPFv2)',
          explanation: 'OSPF é um IGP Link-State (AD 110), roda algoritmo SPF (Dijkstra) sobre a LSDB, usa custo baseado em largura de banda e conecta áreas à Área 0 via ABRs. Router-IDs devem ser únicos.'
        },
        {
          id: 'm3q3',
          topic: 'OSPF',
          question: 'Para autenticação criptográfica segura de pacotes OSPF em redes modernas de produção, qual mecanismo substituiu o MD5 obsoleto?',
          options: [
            'Texto claro sem senha.',
            'HMAC-SHA (RFC 5709 / RFC 7474).',
            'WEP de 40 bits.',
            'Telnet sobre UDP 520.'
          ],
          correctIndex: 1,
          reference: 'RFC 5709 & RFC 7474',
          explanation: 'MD5 possui colisões conhecidas; o padrão atual recomendado para autenticação OSPF é HMAC-SHA (SHA-256).'
        },
        {
          id: 'm3q4',
          topic: 'BGP-4',
          question: 'Sobre o protocolo BGP-4 (RFC 4271), qual afirmação descreve corretamente seu funcionamento na Internet?',
          options: [
            'É um protocolo EGP do tipo Path-Vector que roda sobre TCP porta 179, interligando Sistemas Autônomos (eBGP AD 20) e prevenindo loops pelo atributo AS-PATH.',
            'É um protocolo IGP que roda sobre UDP porta 520 e calcula custo por largura de banda.',
            'O atributo Weight faz parte da RFC 4271 e é propagado globalmente por todos os ASNs da Internet.',
            'Sessões iBGP nunca precisam de full-mesh, Route Reflectors ou Confederations.'
          ],
          correctIndex: 0,
          reference: 'RFC 4271 (BGP-4)',
          explanation: 'BGP-4 é Path-Vector sobre TCP/179. eBGP (AD 20) liga ASNs distintos e usa AS-PATH para evitar loops. Weight é proprietário Cisco e local ao roteador.'
        },
        {
          id: 'm3q5',
          topic: 'BGP-4',
          question: 'Em BGP, qual atributo bem conhecido e discricionário é usado dentro de um mesmo Sistema Autônomo (iBGP) para indicar aos roteadores internos qual saída preferir para fora do AS?',
          options: [
            'TTL',
            'LOCAL_PREF (maior valor vence)',
            'Hop Count',
            'Bridge Priority'
          ],
          correctIndex: 1,
          reference: 'RFC 4271 / Cisco CCNA',
          explanation: 'LOCAL_PREF é propagado entre roteadores iBGP do mesmo AS; o maior valor (padrão 100) define o ponto de saída preferencial.'
        },
        {
          id: 'm3q6',
          topic: 'IPv6 Arquitetura',
          question: 'Qual RFC substituiu a RFC 2460 como especificação principal do protocolo IPv6 em 2017, e qual é o status atual do IPsec no IPv6?',
          options: [
            'RFC 791; IPsec é proibido no IPv6.',
            'RFC 8200; o suporte a IPsec passou de obrigatório para recomendado (SHOULD).',
            'RFC 1918; IPsec é obrigatório em todos os pacotes NDP.',
            'RFC 2328; IPsec substitui o cabeçalho Ethernet.'
          ],
          correctIndex: 1,
          reference: 'RFC 8200 & RFC 6434',
          explanation: 'A RFC 8200 (2017) tornou o IPv6 Internet Standard (STD 86), obsoletando a RFC 2460. O suporte a IPsec é recomendado, não mais obrigatório.'
        },
        {
          id: 'm3q7',
          topic: 'IPv6 Compressão',
          question: 'Qual é a representação canônica comprimida correta do endereço IPv6 "2001:0DB8:0000:0000:0001:0000:0000:0042" segundo a RFC 5952?',
          options: [
            '2001:0db8::1::42',
            '2001:DB8::1:0:0:42',
            '2001:db8::1:0:0:42',
            '2001:db8:0:0:1::42'
          ],
          correctIndex: 2,
          reference: 'RFC 5952',
          explanation: 'A RFC 5952 exige: letras minúsculas, sem zeros à esquerda, "::" usado no máximo uma vez e, em caso de empate de tamanho de sequências de zeros, comprimir a PRIMEIRA sequência.'
        },
        {
          id: 'm3q8',
          topic: 'IPv6 Arquitetura',
          question: 'O que acontece no IPv6 com o conceito de broadcast e qual protocolo assume a resolução de endereços L2 e a autoconfiguração SLAAC?',
          options: [
            'IPv6 mantém broadcast em 255.255.255.255 e usa ARP.',
            'IPv6 não possui broadcast; utiliza Multicast (ff00::/8) e NDP (Neighbor Discovery Protocol sobre ICMPv6).',
            'IPv6 usa apenas Anycast para substituir o DHCP.',
            'IPv6 elimina completamente endereços MAC na Camada 2.'
          ],
          correctIndex: 1,
          reference: 'RFC 4861 (NDP) / RFC 8200',
          explanation: 'Broadcast foi eliminado no IPv6. O NDP (sobre ICMPv6) realiza resolução de camada 2 (NS/NA), detecção de duplicidade (DAD) e autoconfiguração SLAAC (RS/RA).'
        },
        {
          id: 'm3q9',
          topic: 'IPv6 Cabeçalho',
          question: 'Sobre o cabeçalho IPv6 de tamanho fixo (40 bytes), qual é a função correta do campo "Next Header"?',
          options: [
            'Indica apenas a versão do IP (valor 6).',
            'Indica o tipo do próximo cabeçalho de extensão OU diretamente o protocolo da camada superior (ex.: TCP, UDP, ICMPv6).',
            'Armazena o endereço MAC do roteador de próximo salto.',
            'Deixou de identificar protocolos de camada superior desde a RFC 8200.'
          ],
          correctIndex: 1,
          reference: 'RFC 8200',
          explanation: 'O campo Next Header encadeia cabeçalhos de extensão quando presentes e, ao final da cadeia (ou diretamente), identifica o protocolo da camada superior (TCP=6, UDP=17, ICMPv6=58).'
        },
        {
          id: 'm3q10',
          topic: 'IPv6 Endereçamento',
          question: 'Qual prefixo IPv6 identifica endereços Link-Local (obrigatórios em toda interface IPv6 e não roteáveis além do enlace local) e qual é o prefixo oficial de documentação?',
          options: [
            'Link-Local = fe80::/10; Documentação = 2001:db8::/32.',
            'Link-Local = ff00::/8; Documentação = 2000::/126.',
            'Link-Local = fc00::/7; Documentação = ::1/128.',
            'Link-Local = 2000::/3; Documentação = fe80::/64.'
          ],
          correctIndex: 0,
          reference: 'RFC 4291 & RFC 3849',
          explanation: 'fe80::/10 define endereços Link-Local (usados inclusive como next-hop em roteamento). 2001:db8::/32 é reservado exclusivamente para documentação e laboratórios (RFC 3849).'
        },
        {
          id: 'm3q11',
          topic: 'Transição IPv6',
          question: 'Qual técnica de transição para IPv6 é considerada a prática recomendada principal no mercado, e qual prefixo bem conhecido é usado pelo NAT64?',
          options: [
            'Desligar IPv4 imediatamente; NAT64 usa fe80::/64.',
            'Dual-Stack (IPv4 e IPv6 operando simultaneamente); NAT64 utiliza o prefixo bem conhecido 64:ff9b::/96.',
            'Apenas túnel 6to4 com IP privado RFC 1918; NAT64 usa ff02::1.',
            'RIPng com broadcast; NAT64 usa ::1/128.'
          ],
          correctIndex: 1,
          reference: 'RFC 6052 (NAT64) / RFC 4213',
          explanation: 'Dual-Stack permite migração gradual sem tradução. Quando hosts apenas IPv6 precisam acessar serviços apenas IPv4, usa-se NAT64/DNS64 com o prefixo bem conhecido 64:ff9b::/96.'
        },
        {
          id: 'm3q12',
          topic: 'Roteamento & Mercado',
          question: 'Como um engenheiro configura uma rota estática flutuante (Floating Static Route) para servir de backup automático caso um link OSPF (AD 110) caia?',
          options: [
            'Configura a rota estática com Distância Administrativa MENOR que 110 (ex.: AD 1).',
            'Configura a rota estática com Distância Administrativa MAIOR que 110 (ex.: AD 120), para que ela só assuma quando a rota OSPF desaparecer.',
            'Configura a rota estática apontando para 127.0.0.1.',
            'Desativa o roteamento IP no roteador principal.'
          ],
          correctIndex: 1,
          reference: 'Cisco CCNA / Roteamento Estático',
          explanation: 'Com AD maior que 110 (ex.: 120), o OSPF permanece ativo como principal. Se o link OSPF cair e a rota for removida da tabela, a rota estática flutuante entra automaticamente.'
        }
      ],
      questionsAlt: [
        {
          id: 'm3b1',
          topic: 'Roteamento & LPM',
          question: 'Quando dois protocolos dinâmicos diferentes (ex.: EIGRP com AD 90 e OSPF com AD 110) anunciam exatamente o MESMO prefixo 10.10.20.0/24, qual critério o roteador utiliza para decidir qual rota instalar na tabela de roteamento?',
          options: [
            'Escolhe o protocolo com a MAIOR Distância Administrativa.',
            'Escolhe o protocolo com a MENOR Distância Administrativa (EIGRP, AD 90).',
            'Soma as duas Distâncias Administrativas e divide por 2.',
            'Descarta ambas as rotas por segurança.'
          ],
          correctIndex: 1,
          reference: 'Cisco CCNA / Tabela RIB',
          explanation: 'Para o mesmo prefixo exato, a Distância Administrativa (AD) mede a confiabilidade da fonte da rota: menor AD vence (EIGRP 90 < OSPF 110).'
        },
        {
          id: 'm3b2',
          topic: 'OSPF',
          question: 'Na arquitetura OSPF multi-área, qual é o papel específico de um roteador ABR (Area Border Router)?',
          options: [
            'Trocar rotas BGP exclusivamente com operadoras externas.',
            'Interligar uma ou mais áreas regulares à Área 0 (Backbone), mantendo LSDBs separadas por área.',
            'Substituir switches Camada 2 em portas de acesso de usuários.',
            'Converter endereços IPv4 em endereços MAC.'
          ],
          correctIndex: 1,
          reference: 'RFC 2328 (OSPFv2)',
          explanation: 'O ABR possui interfaces na Área 0 e em áreas não-backbone, conectando todas as áreas da rede OSPF ao backbone.'
        },
        {
          id: 'm3b3',
          topic: 'OSPF',
          question: 'Por que roteadores OSPF em um segmento Ethernet multiacesso elegem um DR (Designated Router) e um BDR (Backup Designated Router)?',
          options: [
            'Para criptografar o tráfego HTTP da rede.',
            'Para reduzir drasticamente o número de adjacências completas e a inundação redundante de LSAs no segmento.',
            'Para limitar a rede a 15 saltos como no RIP.',
            'Para desativar o protocolo ARP.'
          ],
          correctIndex: 1,
          reference: 'RFC 2328 (OSPFv2)',
          explanation: 'Sem DR/BDR, N roteadores formariam N(N-1)/2 adjacências completas. Com DR/BDR, todos os DROTHERs trocam LSAs centralizadamente via DR/BDR.'
        },
        {
          id: 'm3b4',
          topic: 'OSPF',
          question: 'Qual par de parâmetros precisa coincidir obrigatoriamente entre dois roteadores vizinhos na mesma sub-rede para que fechem adjacência OSPF?',
          options: [
            'Mesmo Router-ID e mesmo endereço IP.',
            'Mesmo Area ID, mesmos timers Hello/Dead, mesma máscara de sub-rede e mesma autenticação.',
            'Mesmo hostname e mesmo fabricante de hardware.',
            'Mesma porta TCP 179 e mesmo ASN.'
          ],
          correctIndex: 1,
          reference: 'RFC 2328 (OSPFv2) / Cisco CCNA',
          explanation: 'Router-IDs devem ser ÚNICOS; já Area ID, Hello/Dead timers, máscara e autenticação precisam ser idênticos para formar adjacência.'
        },
        {
          id: 'm3b5',
          topic: 'BGP-4',
          question: 'Como um roteador BGP evita loops de roteamento entre Sistemas Autônomos distintos (eBGP)?',
          options: [
            'Usando limite máximo de 15 saltos.',
            'Inspecionando o atributo AS-PATH e descartando qualquer anúncio que já contenha seu próprio ASN.',
            'Enviando quadros BPDU a cada 2 segundos.',
            'Desabilitando o protocolo TCP.'
          ],
          correctIndex: 1,
          reference: 'RFC 4271 (BGP-4)',
          explanation: 'Cada AS adiciona seu número ao atributo AS-PATH ao anunciar uma rota via eBGP; se um roteador vir seu próprio ASN no caminho, descarta o anúncio para evitar loop.'
        },
        {
          id: 'm3b6',
          topic: 'BGP-4',
          question: 'Qual mecanismo de segurança moderno na Internet permite validar criptograficamente se um ASN tem autorização legítima para anunciar determinado prefixo IP no BGP?',
          options: [
            'RPKI (Resource Public Key Infrastructure / ROAs).',
            'WEP-128.',
            'Spanning Tree Protocol.',
            'APIPA.'
          ],
          correctIndex: 0,
          reference: 'RFC 6480 / RFC 6811 (RPKI)',
          explanation: 'O RPKI utiliza certificados e objetos ROA (Route Origin Authorization) para que roteadores rejeitem anúncios inválidos e mitiguem BGP Hijacking.'
        },
        {
          id: 'm3b7',
          topic: 'IPv6 Compressão',
          question: 'Qual é a forma canônica comprimida correta do endereço IPv6 "fe80:0000:0000:0000:0000:0000:0000:0001" segundo a RFC 5952?',
          options: [
            'fe80::0001',
            'fe80::1',
            'FE80::1',
            'fe80:0::1'
          ],
          correctIndex: 1,
          reference: 'RFC 5952',
          explanation: 'A RFC 5952 exige minúsculas, remoção dos zeros à esquerda (0001 → 1) e substituição da sequência de blocos zerados por "::" → fe80::1.'
        },
        {
          id: 'm3b8',
          topic: 'IPv6 Arquitetura',
          question: 'Qual é o tamanho fixo do cabeçalho principal de um pacote IPv6 e o que aconteceu com a fragmentação por roteadores intermediários?',
          options: [
            '20 bytes variáveis; roteadores fragmentam sempre.',
            '40 bytes fixos; roteadores intermediários NÃO fragmentam pacotes IPv6 (apenas o host de origem fragmenta usando Path MTU Discovery).',
            '128 bytes fixos; a fragmentação ocorre nos switches L2.',
            '64 bytes variáveis; sem suporte a cabeçalhos de extensão.'
          ],
          correctIndex: 1,
          reference: 'RFC 8200 (IPv6 Specification)',
          explanation: 'O cabeçalho IPv6 tem 40 bytes fixos para acelerar o encaminhamento em hardware; roteadores nunca fragmentam — o emissor ajusta o tamanho via Path MTU Discovery (ICMPv6).'
        },
        {
          id: 'm3b9',
          topic: 'IPv6 Endereçamento',
          question: 'Qual prefixo IPv6 representa endereços ULA (Unique Local Addresses — equivalentes conceituais ao espaço privado interno) e qual representa o endereço de Loopback IPv6?',
          options: [
            'ULA = fc00::/7 (prática fd00::/8); Loopback = ::1/128.',
            'ULA = 2000::/3; Loopback = 127.0.0.1.',
            'ULA = ff00::/8; Loopback = fe80::1.',
            'ULA = 2001:db8::/32; Loopback = ::/0.'
          ],
          correctIndex: 0,
          reference: 'RFC 4193 (ULA) & RFC 4291',
          explanation: 'fc00::/7 (sendo fd00::/8 gerado localmente) define endereços ULA não roteáveis na Internet pública, e ::1/128 é o endereço único de loopback IPv6.'
        },
        {
          id: 'm3b10',
          topic: 'IPv6 Arquitetura',
          question: 'O que acontece em uma rede IPv6 se um administrador bloquear 100% dos pacotes ICMPv6 no firewall?',
          options: [
            'Apenas o comando ping para de funcionar, sem nenhum outro impacto.',
            'A rede IPv6 quebra severamente, pois NDP (resolução de MAC), DAD, SLAAC e Path MTU Discovery dependem de mensagens ICMPv6.',
            'A velocidade da rede dobra.',
            'Os pacotes são convertidos automaticamente para IPv4.'
          ],
          correctIndex: 1,
          reference: 'RFC 4890 (ICMPv6 Filtering)',
          explanation: 'Diferente do IPv4, o IPv6 depende de ICMPv6 para funções vitais (NDP, DAD, SLAAC, Packet Too Big). A RFC 4890 recomenda filtragem granular, nunca bloqueio total.'
        },
        {
          id: 'm3b11',
          topic: 'Roteamento & LPM',
          question: 'Qual rota padrão (Default Route) captura qualquer destino sem rota mais específica em IPv4 e em IPv6, respectivamente?',
          options: [
            '255.255.255.255/32 e ff02::1/128',
            '0.0.0.0/0 e ::/0',
            '127.0.0.0/8 e ::1/128',
            '192.168.0.0/16 e fe80::/10'
          ],
          correctIndex: 1,
          reference: 'RFC 4632 / RFC 4291',
          explanation: 'O prefixo de comprimento zero (0.0.0.0/0 em IPv4 e ::/0 em IPv6) atua como rota de último recurso (Gateway of Last Resort).'
        },
        {
          id: 'm3b12',
          topic: 'BGP-4',
          question: 'Qual é a diferença entre uma sessão eBGP e uma sessão iBGP quanto aos Sistemas Autônomos e à Distância Administrativa padrão (Cisco)?',
          options: [
            'eBGP liga ASNs diferentes (AD 20); iBGP liga roteadores dentro do MESMO ASN (AD 200).',
            'eBGP roda dentro do mesmo ASN (AD 110); iBGP roda entre ISPs (AD 120).',
            'iBGP usa UDP 520; eBGP usa ICMP.',
            'Não existe diferença de Distância Administrativa entre eBGP e iBGP.'
          ],
          correctIndex: 0,
          reference: 'RFC 4271 / Cisco CCNA',
          explanation: 'eBGP conecta ASNs distintos (AD 20) e iBGP propaga rotas externas internamente no mesmo AS (AD 200, evitando preferência indevida sobre o IGP interno).'
        }
      ]
    }
  };

  window.NetSecPlatform.registerModule(module03);
})();
