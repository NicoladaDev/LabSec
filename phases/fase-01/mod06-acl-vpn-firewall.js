(function () {
  'use strict';

  const module06 = {
    id: 'mod06-acl-vpn-firewall',
    phaseId: 'fase-01',
    code: 'MÓDULO 06',
    shortTitle: 'ACLs, VPN, Firewall & IDS/IPS',
    title: 'Listas de Controle de Acesso (ACL), VPNs (IPsec/TLS/WireGuard), Firewalls e IDS/IPS',
    unitScope: 'ACLs, VPN IPsec & Firewalls/IPS',
    description:
      'Conclua sua formação de redes e defesa de perímetro construindo regras ACL/Firewall Top-Down com simulador de pacotes ao vivo, túneis VPN seguros modernos e arquiteturas NGFW + IDS/IPS.',

    interactiveInspector: {
      title: 'Matriz de Defesa de Perímetro: ACLs, VPNs, Firewalls e IDS/IPS',
      subtitle: 'Clique em cada tecnologia para inspecionar arquitetura, regras de ouro, criptografia moderna e posicionamento real',
      badge: 'Cisco CCNA • RFC 4301 • NIST SP 800-41 / 800-94',
      items: [
        {
          code: 'ACL',
          title: 'ACLs Standard vs. Extended (Cisco IOS)',
          tag: 'Top-Down • Implicit Deny',
          summary: 'Processadas de cima para baixo (first-match) com "implicit deny any" no final. Wildcard Mask: 0 = verifica o bit, 1 = ignora o bit.',
          specs: [
            { k: 'STANDARD (1–99 / 1300–1999)', v: 'Filtra apenas IP de ORIGEM → aplicar perto do DESTINO' },
            { k: 'EXTENDED (100–199 / 2000–2699)', v: 'Filtra IP orig/dest, protocolo e portas → perto da ORIGEM' },
            { k: 'WILDCARD EXEMPLOS', v: '/24 = 0.0.0.255 | /26 = 0.0.0.63 | host = 0.0.0.0' },
            { k: 'REGRA DE OURO', v: 'Regras mais específicas SEMPRE acima das genéricas' }
          ]
        },
        {
          code: 'IPsec',
          title: 'VPN IPsec (RFC 4301) — IKEv2 + ESP',
          tag: 'Camada 3 • Site-to-Site',
          summary: 'Suíte padrão para túneis Site-to-Site e Remote Access. ESP garante confidencialidade + integridade + autenticação (AH não criptografa).',
          specs: [
            { k: 'MODO TÚNEL vs TRANSPORTE', v: 'Túnel: criptografa pacote IP inteiro (Site-to-Site) | Transporte: só payload' },
            { k: 'NEGOCIAÇÃO MODERNA', v: 'IKEv2 (UDP 500 / 4500 NAT-T) — evitar IKEv1' },
            { k: 'CRIPTOGRAFIA ATUAL', v: 'AES-256-GCM, SHA-256/384, DH Group 14+ / ECDH' },
            { k: 'EVITAR (LEGADO FRACO)', v: 'PPTP, 3DES, DES, MD5, SHA-1 e DH Group 1/2' }
          ]
        },
        {
          code: 'TLS / WG',
          title: 'VPN SSL/TLS (OpenVPN) & WireGuard',
          tag: 'Acesso Remoto Moderno',
          summary: 'VPNs TLS 1.2/1.3 (ex.: OpenVPN em TCP/UDP 443) atravessam firewalls facilmente. WireGuard (UDP 51820) oferece código enxuto e ChaCha20-Poly1305.',
          specs: [
            { k: 'TLS VPN / OPENVPN', v: 'Usa TLS 1.2/1.3 (nunca SSL legado), porta 443 amigável a NAT' },
            { k: 'WIREGUARD', v: 'UDP, criptografia moderna (ChaCha20, Curve25519), altíssimo desempenho' },
            { k: 'SPLIT vs FULL TUNNEL', v: 'Full Tunnel protege todo tráfego corporativo; Split alivia banda' },
            { k: 'BASE ZERO TRUST', v: 'ZTNA complementa/substitui VPNs amplas por acesso por app' }
          ]
        },
        {
          code: 'Firewall',
          title: 'Stateless → Stateful → NGFW & WAF',
          tag: 'NIST SP 800-41',
          summary: 'Stateless filtra pacote isolado; Stateful mantém tabela de sessões (permite tráfego de retorno); NGFW soma DPI (L7), IPS integrado e identidade de usuário.',
          specs: [
            { k: 'PACKET FILTER (STATELESS)', v: 'L3/L4 apenas, sem controle de estado (ex.: ACL simples)' },
            { k: 'STATEFUL INSPECTION', v: 'Rastreia conexões TCP/UDP na State Table (retorno automático)' },
            { k: 'NGFW (NEXT-GEN)', v: 'Stateful + Inspeção L7 (App-ID) + IPS + TLS Inspection' },
            { k: 'WAF (CAMADA 7 WEB)', v: 'Protege apps HTTP/HTTPS contra OWASP Top 10 (SQLi, XSS)' }
          ]
        },
        {
          code: 'IDS',
          title: 'IDS — Intrusion Detection System',
          tag: 'Passivo • Out-of-Band',
          summary: 'Monitora cópia do tráfego via porta SPAN (mirror) ou Network TAP e gera alertas sem derrubar o link nem bloquear pacotes diretamente.',
          specs: [
            { k: 'POSICIONAMENTO', v: 'Out-of-band (fora do caminho de dados via TAP/SPAN)' },
            { k: 'IMPACTO NA LATÊNCIA', v: 'Zero (falha no IDS não derruba a rede)' },
            { k: 'DETECÇÃO', v: 'Assinaturas (ataques conhecidos) + Anomalias/Heurística (zero-day)' },
            { k: 'MÉTRICAS SOC', v: 'Falso Positivo (alerta falso) vs Falso Negativo (ataque não detectado)' }
          ]
        },
        {
          code: 'IPS',
          title: 'IPS — Intrusion Prevention System',
          tag: 'Ativo • Inline',
          summary: 'Instalado em linha (inline) no fluxo de tráfego: inspeciona, remonta fluxos/fragmentos e BLOQUEIA ou descarta ataques em tempo real.',
          specs: [
            { k: 'POSICIONAMENTO', v: 'Inline (no caminho real dos pacotes)' },
            { k: 'AÇÃO ATIVA', v: 'Drop packet, TCP Reset, bloqueio de sessão em tempo real' },
            { k: 'RISCO OPERACIONAL', v: 'Falsos positivos bloqueiam usuários legítimos (exige tuning)' },
            { k: 'REMONTAGEM (NIST 800-94)', v: 'IDPS modernos remontam pacotes fragmentados para evitar evasão' }
          ]
        }
      ]
    },

    studySections: [
      {
        title: 'Unidade 01 — Engenharia de ACLs (Standard, Extended & Wildcard)',
        source: 'Referências: Cisco CCNA 200-301 • Filtragem de Pacotes L3/L4',
        cards: [
          {
            heading: 'Processamento Top-Down e Implicit Deny',
            body: 'Um roteador avalia as entradas (ACEs) estritamente de cima para baixo. Ao encontrar o primeiro match, executa PERMIT ou DENY e para. Se nenhuma regra casar, o "implicit deny ip any any" descarta o pacote — logo, toda ACL precisa de pelo menos um PERMIT.'
          },
          {
            heading: 'Posicionamento Correto (Regra de Ouro CCNA)',
            body: 'ACLs Estendidas (100–199, nomeadas) filtram origem, destino, protocolo e porta → aplique O MAIS PERTO DA ORIGEM para descartar tráfego indesejado antes que consuma banda. ACLs Padrão (1–99) filtram só a origem → aplique PERTO DO DESTINO para não bloquear acessos legítimos a outras redes.'
          },
          {
            heading: 'Cálculo Rápido de Wildcard Mask',
            body: 'Subtraia a máscara de sub-rede de 255.255.255.255! Exemplos: /24 (255.255.255.0) → Wildcard 0.0.0.255; /26 (255.255.255.192) → Wildcard 0.0.0.63; único host (/32) → 0.0.0.0 (palavra-chave "host"); qualquer IP → 255.255.255.255 ("any").'
          },
          {
            heading: 'Quando o Tráfego Passa pela ACL',
            body: 'Uma ACL em interface de roteador só filtra pacotes que ATRAVESSAM o roteador (L3). Tráfego entre dois hosts na mesma sub-rede/VLAN comutado por um switch L2 nunca sobe até o roteador e não é filtrado pela ACL dele!'
          }
        ]
      },
      {
        title: 'Unidade 02 — VPNs Modernas (IPsec, TLS/OpenVPN e WireGuard)',
        source: 'Referências: RFC 4301 (IPsec) • RFC 7296 (IKEv2) • NIST SP 800-77',
        cards: [
          {
            heading: 'IPsec: AH vs. ESP e Modo Túnel vs. Transporte',
            body: 'AH (IP protocol 51) fornece integridade e autenticação, mas SEM criptografia. ESP (IP protocol 50) fornece confidencialidade + integridade + autenticação (padrão de mercado). Modo Túnel encapsula o pacote IP inteiro com novo cabeçalho (Site-to-Site entre gateways); Modo Transporte protege apenas o payload (host-to-host).'
          },
          {
            heading: 'Criptografia Forte em IPsec Hoje',
            body: 'Substitua completamente configurações antigas (IKEv1/ISAKMP, 3DES, MD5, SHA-1, DH Group 2) por IKEv2 (UDP 500/4500), AES-256-GCM (ou AES-256-CBC + HMAC-SHA-256) e Diffie-Hellman Group 14 (2048-bit) ou ECDH (Groups 19/20) com PFS habilitado.'
          },
          {
            heading: 'Site-to-Site vs. Remote Access (Client-to-Site)',
            body: 'Site-to-Site conecta matriz e filiais de forma transparente entre gateways (IPsec ou GRE over IPsec quando precisa passar roteamento dinâmico multicast como OSPF). Remote Access conecta usuários móveis via cliente VPN (TLS/OpenVPN, IKEv2 ou WireGuard).'
          },
          {
            heading: 'Protocolos Inseguros Proibidos',
            body: 'PPTP (MS-CHAPv2/MPPE) está completamente quebrado e sem PFS — nunca utilize. L2TP sozinho não criptografa (precisa de IPsec). SSL 2.0/3.0 foram descontinuados — use TLS 1.2/1.3.'
          }
        ]
      },
      {
        title: 'Unidade 03 — Firewalls (Stateful/NGFW/WAF) e IDS vs. IPS',
        source: 'Referências: NIST SP 800-41 • NIST SP 800-94 • OWASP',
        cards: [
          {
            heading: 'Evolução dos Firewalls',
            body: 'Packet Filter (Stateless L3/L4) → Stateful Inspection (tabela de estado de conexões) → Proxy/Application Gateway (L7) → NGFW (Next-Generation Firewall: Stateful + Deep Packet Inspection + IPS + controle de aplicativos/usuários). WAF protege especificamente aplicações Web (HTTP/HTTPS).'
          },
          {
            heading: 'IDS (Passivo) vs. IPS (Ativo Inline)',
            body: 'IDS fica fora da linha (SPAN/TAP), analisa cópia dos pacotes e apenas alerta o SOC/SIEM. IPS fica inline no caminho do tráfego e bloqueia ataques automaticamente — exigindo cuidado com Falsos Positivos para não indisponibilizar sistemas críticos.'
          },
          {
            heading: 'Detecção por Assinatura vs. Anomalia',
            body: 'Baseada em Assinaturas: altíssima precisão para ataques conhecidos, mas não detecta zero-days inéditos. Baseada em Anomalias/Comportamento (NBA/ML): compara contra baseline normal para detectar desvios e zero-days, porém gera mais falsos positivos se mal calibrada.'
          },
          {
            heading: 'Falso Positivo vs. Falso Negativo (SOC)',
            body: 'Falso Positivo = tráfego legítimo marcado como ataque (gera fadiga de alertas ou bloqueio indevido no IPS). Falso Negativo = ataque real que passa sem alerta (o cenário mais perigoso para a organização!).'
          }
        ]
      }
    ],

    labs: [
      /* ==================== LAB 6.1 (BÁSICO) ==================== */
      {
        id: 'lab-6-1',
        code: 'LAB 6.1',
        difficulty: 'Básico',
        type: 'config-matrix',
        source: 'Wildcard Masks & Posicionamento de ACLs',
        title: 'Engenharia de ACLs — Wildcard Masks e Posicionamento CCNA',
        summary: 'Calcule Wildcard Masks exatas a partir de prefixos CIDR e aplique as regras oficiais de posicionamento para ACLs Standard e Extended.',
        instructions:
          'Preencha os cálculos de Wildcard Mask (255.255.255.255 menos a máscara de sub-rede) e as decisões de posicionamento de ACL.',
        tasks: [
          {
            shortLabel: 'Wildcards & Posicionamento',
            title: 'Cálculo de Wildcard Masks & Regras de Posicionamento',
            tag: 'Cisco CCNA 200-301',
            description: 'Lembre-se: na Wildcard Mask, bit 0 = deve coincidir exatamente; bit 1 = ignorar (qualquer valor).',
            fields: [
              { id: 'wc24', label: 'Wildcard Mask para uma rede /24 (255.255.255.0)', placeholder: 'ex.: 0.0.0.xxx', expected: '0.0.0.255' },
              { id: 'wc26', label: 'Wildcard Mask para uma sub-rede /26 (255.255.255.192)', placeholder: 'ex.: 0.0.0.xxx', expected: '0.0.0.63' },
              { id: 'wc28', label: 'Wildcard Mask para uma sub-rede /28 (255.255.255.240)', placeholder: 'ex.: 0.0.0.xxx', expected: '0.0.0.15' },
              { id: 'wchost', label: 'Wildcard Mask para um único host (/32 — equivalente a "host")', placeholder: 'ex.: 0.0.0.x', expected: '0.0.0.0' },
              {
                id: 'pos_ext',
                label: 'Onde deve ser aplicada uma ACL Estendida (100–199)?',
                options: ['Mais perto da ORIGEM do tráfego', 'Mais perto do DESTINO do tráfego', 'Em um switch L2 sem roteamento'],
                expected: 'Mais perto da ORIGEM do tráfego'
              },
              {
                id: 'pos_std',
                label: 'Onde deve ser aplicada uma ACL Padrão (1–99)?',
                options: ['Mais perto da ORIGEM do tráfego', 'Mais perto do DESTINO do tráfego', 'Apenas na nuvem Internet'],
                expected: 'Mais perto do DESTINO do tráfego'
              }
            ]
          }
        ],
        hints: [
          'Fórmula direta: Wildcard = 255.255.255.255 − Máscara Decimal. Para /24: 255 − 0 = 255 → 0.0.0.255.',
          'Para /26 (máscara .192): 255 − 192 = 63 → 0.0.0.63. Para /28 (.240): 255 − 240 = 15 → 0.0.0.15. Para um único host (/32): 0.0.0.0.',
          'Posicionamento CCNA: Extended (precisa) → mais perto da ORIGEM; Standard (só filtra origem) → mais perto do DESTINO.'
        ],
        successMessage:
          'Wildcard Masks e posicionamento de ACLs 100% corretos! Agora você está pronto para construir cadeias de regras Top-Down.'
      },

      /* ==================== LAB 6.2 (INTERMEDIÁRIO — SIMULADOR TOP-DOWN) ==================== */
      {
        id: 'lab-6-2',
        code: 'LAB 6.2',
        difficulty: 'Intermediário',
        type: 'rule-builder',
        source: 'Simulador ACL Estendida Top-Down',
        title: 'Simulador ACL Estendida — Construção & Ordem Top-Down',
        summary: 'Monte e ordene uma ACL Estendida no roteador respeitando a regra de especificidade Top-Down e teste 6 pacotes simulados contra a política.',
        instructions:
          'Política de Segurança exigida na interface de entrada da rede Corporativa (10.10.20.0/24 → Servidores): (1) Permitir APENAS o PC-Admin (10.10.20.5) acessar SSH (TCP 22) no Servidor-BD; (2) Bloquear SSH do restante da rede 10.10.20.0/24; (3) Permitir HTTPS (TCP 443) de toda a rede 10.10.20.0/24 para o Servidor-Web; (4) Todo o restante (como Telnet ou ICMP não autorizado) deve ser negado pelo Implicit Deny. Use no máximo 3 regras sem redundância!',
        maxRules: 3,
        ruleBank: [
          {
            id: 'r-permit-admin-ssh',
            action: 'PERMIT',
            proto: 'TCP',
            src: 'PC-ADMIN',
            dst: 'SRV-BD',
            port: '22',
            display: 'tcp host 10.10.20.5 host 10.10.99.10 eq 22 (SSH Admin → BD)'
          },
          {
            id: 'r-deny-lan-ssh',
            action: 'DENY',
            proto: 'TCP',
            src: 'LAN-CORP',
            dst: 'SRV-BD',
            port: '22',
            display: 'tcp 10.10.20.0 0.0.0.255 host 10.10.99.10 eq 22 (SSH LAN → BD)'
          },
          {
            id: 'r-permit-lan-https',
            action: 'PERMIT',
            proto: 'TCP',
            src: 'LAN-CORP',
            dst: 'SRV-WEB',
            port: '443',
            display: 'tcp 10.10.20.0 0.0.0.255 host 10.10.99.20 eq 443 (HTTPS LAN → Web)'
          },
          {
            id: 'r-permit-any-any',
            action: 'PERMIT',
            proto: 'ANY',
            src: 'ANY',
            dst: 'ANY',
            port: 'ANY',
            display: 'ip any any (PERIGOSO: libera tudo!)'
          },
          {
            id: 'r-permit-telnet',
            action: 'PERMIT',
            proto: 'TCP',
            src: 'LAN-CORP',
            dst: 'SRV-BD',
            port: '23',
            display: 'tcp 10.10.20.0 0.0.0.255 host 10.10.99.10 eq 23 (Telnet inseguro)'
          }
        ],
        testPackets: [
          {
            label: 'Fluxo 1 — Admin SSH',
            proto: 'TCP',
            srcLabel: '10.10.20.5 (Admin)',
            dstLabel: '10.10.99.10 (BD)',
            port: '22',
            srcGroups: ['PC-ADMIN', 'LAN-CORP'],
            dstGroups: ['SRV-BD'],
            expectedAction: 'PERMIT'
          },
          {
            label: 'Fluxo 2 — Usuário comum SSH',
            proto: 'TCP',
            srcLabel: '10.10.20.42 (User)',
            dstLabel: '10.10.99.10 (BD)',
            port: '22',
            srcGroups: ['LAN-CORP'],
            dstGroups: ['SRV-BD'],
            expectedAction: 'DENY'
          },
          {
            label: 'Fluxo 3 — Usuário HTTPS Web',
            proto: 'TCP',
            srcLabel: '10.10.20.42 (User)',
            dstLabel: '10.10.99.20 (Web)',
            port: '443',
            srcGroups: ['LAN-CORP'],
            dstGroups: ['SRV-WEB'],
            expectedAction: 'PERMIT'
          },
          {
            label: 'Fluxo 4 — Admin HTTPS Web',
            proto: 'TCP',
            srcLabel: '10.10.20.5 (Admin)',
            dstLabel: '10.10.99.20 (Web)',
            port: '443',
            srcGroups: ['PC-ADMIN', 'LAN-CORP'],
            dstGroups: ['SRV-WEB'],
            expectedAction: 'PERMIT'
          },
          {
            label: 'Fluxo 5 — Tentativa Telnet',
            proto: 'TCP',
            srcLabel: '10.10.20.5 (Admin)',
            dstLabel: '10.10.99.10 (BD)',
            port: '23',
            srcGroups: ['PC-ADMIN', 'LAN-CORP'],
            dstGroups: ['SRV-BD'],
            expectedAction: 'DENY'
          },
          {
            label: 'Fluxo 6 — HTTP Claro não autorizado',
            proto: 'TCP',
            srcLabel: '10.10.20.42 (User)',
            dstLabel: '10.10.99.20 (Web)',
            port: '80',
            srcGroups: ['LAN-CORP'],
            dstGroups: ['SRV-WEB'],
            expectedAction: 'DENY'
          }
        ],
        hints: [
          'Cuidado com a ordem! Como 10.10.20.5 (PC-Admin) faz parte da rede 10.10.20.0/24, colocar o DENY da sub-rede ANTES do PERMIT do Admin bloqueará o próprio Admin!',
          'Regra de ouro: coloque "PERMIT tcp host 10.10.20.5 ... eq 22" ACIMA do "DENY tcp 10.10.20.0 ... eq 22".',
          'Adicione "PERMIT tcp 10.10.20.0 ... eq 443" para liberar HTTPS e deixe Telnet/HTTP caírem automaticamente no Implicit Deny (nunca adicione "permit ip any any").'
        ],
        successMessage:
          'ACL Estendida validada na simulação de pacotes! Todos os 6 fluxos respeitaram a política Top-Down com mínimo privilégio.'
      },

      /* ==================== LAB 6.3 (INTERMEDIÁRIO) ==================== */
      {
        id: 'lab-6-3',
        code: 'LAB 6.3',
        difficulty: 'Intermediário',
        type: 'cable-connect',
        source: 'Arquitetura VPN + IPS Inline + IDS Out-of-Band',
        title: 'Arquitetura de Perímetro — Túnel IPsec, IPS Inline, IDS via SPAN e WAF',
        summary: 'Conecte os dispositivos de segurança de perímetro na posição arquitetural correta segundo o NIST SP 800-41 e NIST SP 800-94.',
        instructions:
          'Monte a arquitetura de defesa corporativa conectando os 5 enlaces com o papel exato de cada dispositivo:',
        requirements: [
          'Estabeleça um Túnel VPN IPsec Site-to-Site (IKEv2/ESP) entre NGFW-Matriz e Gateway-Filial através da WAN.',
          'Conecte Internet (WAN) ao Sensor-IPS-Inline no caminho direto de entrada (Inline — bloqueio ativo).',
          'Conecte Sensor-IPS-Inline ao NGFW-Matriz em modo Inline para levar o tráfego filtrado ao firewall.',
          'Conecte Switch-Core-Interno ao Sensor-IDS-Passivo usando Espelhamento SPAN / TAP (Out-of-Band — monitoramento sem latência).',
          'Conecte NGFW-Matriz ao WAF-DMZ (Web Application Firewall L7) para proteger os portais HTTPS.'
        ],
        mediaTools: [
          { id: 'inline', label: 'Caminho Inline (Ativo / Bloqueio)', shortLabel: 'INLINE', color: '#f43f5e', dashed: false },
          { id: 'ipsec', label: 'Túnel VPN IPsec (IKEv2 / ESP)', shortLabel: 'IPSEC VPN', color: '#22d3ee', dashed: true },
          { id: 'span', label: 'Porta SPAN / TAP (Out-of-Band)', shortLabel: 'SPAN/TAP', color: '#a855f7', dashed: true },
          { id: 'dmz', label: 'Enlace DMZ Protegido (L7)', shortLabel: 'DMZ/WAF', color: '#f59e0b', dashed: false }
        ],
        zones: [
          { x: 3, y: 8, w: 22, h: 84, label: 'Externo & Filial Remota' },
          { x: 28, y: 8, w: 38, h: 84, label: 'Perímetro Ativo (IPS / NGFW / WAF)' },
          { x: 69, y: 8, w: 28, h: 84, label: 'Core Interno & IDS Passivo' }
        ],
        nodes: [
          { id: 'wan', label: 'Internet (WAN)', sub: 'Tráfego Público', icon: '☁️', x: 14, y: 28 },
          { id: 'filial', label: 'Gateway-Filial', sub: 'Peer IPsec Remoto', icon: '🏢', x: 14, y: 74 },
          { id: 'ips', label: 'Sensor-IPS-Inline', sub: 'Bloqueio em Tempo Real', icon: '🚧', x: 40, y: 28 },
          { id: 'ngfw', label: 'NGFW-Matriz', sub: 'Stateful + VPN + L7', icon: '🛡️', x: 52, y: 64 },
          { id: 'waf', label: 'WAF-DMZ', sub: 'Proteção OWASP L7', icon: '🧱', x: 58, y: 24 },
          { id: 'core', label: 'Switch-Core-Interno', sub: 'Tráfego Corporativo', icon: '🔀', x: 83, y: 34 },
          { id: 'ids', label: 'Sensor-IDS-Passivo', sub: 'Alertas p/ SIEM', icon: '👁️', x: 83, y: 74 }
        ],
        expectedLinks: [
          { from: 'wan', to: 'ips', medium: 'inline' },
          { from: 'ips', to: 'ngfw', medium: 'inline' },
          { from: 'ngfw', to: 'filial', medium: 'ipsec' },
          { from: 'ngfw', to: 'waf', medium: 'dmz' },
          { from: 'core', to: 'ids', medium: 'span' }
        ],
        hints: [
          'O IPS precisa ficar INLINE (em série) no caminho real do tráfego: Internet → Sensor-IPS-Inline → NGFW-Matriz.',
          'O IDS é passivo (Out-of-Band): conecte Switch-Core-Interno ao Sensor-IDS-Passivo usando SPAN / TAP para que uma falha no IDS nunca derrube a rede.',
          'Conecte NGFW-Matriz ↔ Gateway-Filial com Túnel VPN IPsec e NGFW-Matriz ↔ WAF-DMZ com Enlace DMZ/WAF.'
        ],
        successMessage:
          'Arquitetura de defesa em profundidade validada conforme NIST SP 800-41 e SP 800-94!'
      },

      /* ==================== LAB 6.4 (AVANÇADO — SIMULADOR FIREWALL + DMZ) ==================== */
      {
        id: 'lab-6-4',
        code: 'LAB 6.4',
        difficulty: 'Avançado',
        type: 'rule-builder',
        source: 'Política de Firewall Corporativo (WAN / DMZ / LAN)',
        title: 'Simulador Firewall Corporativo — Política Multi-Zona (WAN, DMZ e LAN)',
        summary: 'Construa a tabela de regras de um Firewall Stateful protegendo a DMZ e a LAN Interna contra acessos externos indevidos e bloqueando protocolos inseguros.',
        instructions:
          'Implemente a política de segurança do Firewall Corporativo (máximo 4 regras): (1) Bloquear expressamente qualquer acesso de Internet/Externo ao Banco de Dados interno (mesmo que outra regra genérica exista); (2) Permitir acesso público da Internet apenas para HTTPS (TCP 443) no Servidor-Web da DMZ; (3) Permitir que a equipe de TI (Rede Admin) gerencie o Servidor-Web via SSH (TCP 22); (4) Permitir consultas DNS (UDP 53) da LAN Interna para o Servidor-DNS; (5) Bloquear qualquer outro tráfego (como HTTP 80 ou acesso direto da Internet ao SSH) via Implicit Deny.',
        maxRules: 4,
        ruleBank: [
          {
            id: 'fw-deny-ext-db',
            action: 'DENY',
            proto: 'ANY',
            src: 'EXTERNO',
            dst: 'DB-INT',
            port: 'ANY',
            display: 'ip EXTERNO → Banco-de-Dados (Bloqueio explícito de perímetro)'
          },
          {
            id: 'fw-permit-ext-https',
            action: 'PERMIT',
            proto: 'TCP',
            src: 'EXTERNO',
            dst: 'DMZ-WEB',
            port: '443',
            display: 'tcp EXTERNO → DMZ-Web eq 443 (HTTPS Público)'
          },
          {
            id: 'fw-permit-adm-ssh',
            action: 'PERMIT',
            proto: 'TCP',
            src: 'LAN-ADMIN',
            dst: 'DMZ-WEB',
            port: '22',
            display: 'tcp LAN-Admin → DMZ-Web eq 22 (Gestão SSH)'
          },
          {
            id: 'fw-permit-lan-dns',
            action: 'PERMIT',
            proto: 'UDP',
            src: 'LAN-INT',
            dst: 'SRV-DNS',
            port: '53',
            display: 'udp LAN-Interna → Servidor-DNS eq 53 (Resolução DNS)'
          },
          {
            id: 'fw-permit-ext-any',
            action: 'PERMIT',
            proto: 'ANY',
            src: 'EXTERNO',
            dst: 'ANY',
            port: 'ANY',
            display: 'ip EXTERNO → ANY (PERIGOSO: abre toda a rede!)'
          },
          {
            id: 'fw-permit-ext-ssh',
            action: 'PERMIT',
            proto: 'TCP',
            src: 'EXTERNO',
            dst: 'DMZ-WEB',
            port: '22',
            display: 'tcp EXTERNO → DMZ-Web eq 22 (Exposição perigosa de SSH)'
          }
        ],
        testPackets: [
          {
            label: 'Fluxo 1 — Cliente Internet HTTPS DMZ',
            proto: 'TCP',
            srcLabel: 'Internet (203.0.113.88)',
            dstLabel: 'DMZ-Web',
            port: '443',
            srcGroups: ['EXTERNO'],
            dstGroups: ['DMZ-WEB'],
            expectedAction: 'PERMIT'
          },
          {
            label: 'Fluxo 2 — Atacante Internet → Banco de Dados',
            proto: 'TCP',
            srcLabel: 'Internet (198.51.100.77)',
            dstLabel: 'Banco-de-Dados',
            port: '5432',
            srcGroups: ['EXTERNO'],
            dstGroups: ['DB-INT'],
            expectedAction: 'DENY'
          },
          {
            label: 'Fluxo 3 — Atacante Brute-Force SSH na DMZ',
            proto: 'TCP',
            srcLabel: 'Internet (198.51.100.77)',
            dstLabel: 'DMZ-Web',
            port: '22',
            srcGroups: ['EXTERNO'],
            dstGroups: ['DMZ-WEB'],
            expectedAction: 'DENY'
          },
          {
            label: 'Fluxo 4 — Admin TI gerenciando DMZ via SSH',
            proto: 'TCP',
            srcLabel: 'LAN-Admin (10.10.1.5)',
            dstLabel: 'DMZ-Web',
            port: '22',
            srcGroups: ['LAN-ADMIN', 'LAN-INT'],
            dstGroups: ['DMZ-WEB'],
            expectedAction: 'PERMIT'
          },
          {
            label: 'Fluxo 5 — Estação LAN consultando DNS',
            proto: 'UDP',
            srcLabel: 'LAN-Interna (10.10.20.14)',
            dstLabel: 'Servidor-DNS',
            port: '53',
            srcGroups: ['LAN-INT'],
            dstGroups: ['SRV-DNS'],
            expectedAction: 'PERMIT'
          },
          {
            label: 'Fluxo 6 — Cliente Internet HTTP claro (porta 80)',
            proto: 'TCP',
            srcLabel: 'Internet (203.0.113.88)',
            dstLabel: 'DMZ-Web',
            port: '80',
            srcGroups: ['EXTERNO'],
            dstGroups: ['DMZ-WEB'],
            expectedAction: 'DENY'
          }
        ],
        hints: [
          'Jamais insira "PERMIT ip EXTERNO → ANY" nem exponha SSH (22) para a origem EXTERNO.',
          'Adicione o bloqueio explícito "DENY ip EXTERNO → Banco-de-Dados" no topo da cadeia como proteção explícita de perímetro.',
          'Em seguida, permita estritamente: (1) EXTERNO → DMZ-Web TCP 443, (2) LAN-Admin → DMZ-Web TCP 22, e (3) LAN-Interna → Servidor-DNS UDP 53.'
        ],
        successMessage:
          'Política de Firewall Multi-Zona aprovada! Zero exposição indevida, princípio do menor privilégio aplicado e todos os 6 fluxos validados.'
      },

      /* ==================== LAB 6.5 (AVANÇADO) ==================== */
      {
        id: 'lab-6-5',
        code: 'LAB 6.5',
        difficulty: 'Avançado',
        type: 'troubleshoot',
        source: 'Troubleshooting de Perímetro SOC',
        title: 'Incidentes de Perímetro — Regra ACL Sombreada (Shadowing) & Falha VPN IPsec',
        summary: 'Inspecione logs reais de roteador e gateway VPN para resolver um erro de shadowing em ACL e uma falha na negociação IKEv2 de túnel Site-to-Site.',
        instructions:
          'Analise a telemetria de cada incidente e registre o diagnóstico exato.',
        incidents: [
          {
            tabLabel: 'Incidente 01: ACL Shadowing',
            title: 'Administrador perde acesso SSH ao servidor após atualização de ACL',
            symptom:
              'O administrador adicionou uma regra liberando seu IP (10.10.1.5) para SSH, mas o acesso continua bloqueado.',
            devices: [
              {
                name: 'Roteador-Core',
                role: 'Roteador L3 (ACL 110)',
                icon: '🌐',
                telemetry:
                  'show access-lists 110\n  10 deny   tcp 10.10.1.0 0.0.0.255 host 10.10.99.10 eq 22 (84 matches)\n  20 permit tcp host 10.10.1.5 host 10.10.99.10 eq 22 (0 matches)\n  30 permit ip any any\n\nInterface Gi0/0: ip access-group 110 in'
              },
              {
                name: 'PC-Admin',
                role: 'Host (10.10.1.5)',
                icon: '💻',
                telemetry:
                  '> ssh admin@10.10.99.10\n  ssh: connect to host 10.10.99.10 port 22: Connection refused / Administratively prohibited (ICMP Type 3 Code 13)'
              }
            ],
            layerOptions: ['Camada 1 — Física', 'Camada 2 — Enlace', 'Camada 3/4 — ACL (Ordem Top-Down)', 'Camada 7 — DNS'],
            causeOptions: [
              'Shadowing na ACL 110: a linha 10 (deny para toda a sub-rede 10.10.1.0/24) está ANTES da linha 20 (permit para 10.10.1.5), que nunca chega a ser avaliada (0 matches)',
              'O Servidor 10.10.99.10 está desligado',
              'A Wildcard Mask 0.0.0.255 não cobre o IP 10.10.1.5',
              'O protocolo SSH usa porta UDP 22'
            ],
            actionOptions: [
              'Mover a regra mais específica (permit tcp host 10.10.1.5 eq 22) para sequência 5, ACIMA do deny genérico da sub-rede (sequência 10)',
              'Adicionar "permit ip any any" na linha 40',
              'Remover a interface Gi0/0 do roteador',
              'Trocar SSH por Telnet na porta 23'
            ],
            expected: {
              layer: 'Camada 3/4 — ACL (Ordem Top-Down)',
              cause: 'Shadowing na ACL 110: a linha 10 (deny para toda a sub-rede 10.10.1.0/24) está ANTES da linha 20 (permit para 10.10.1.5), que nunca chega a ser avaliada (0 matches)',
              action: 'Mover a regra mais específica (permit tcp host 10.10.1.5 eq 22) para sequência 5, ACIMA do deny genérico da sub-rede (sequência 10)'
            }
          },
          {
            tabLabel: 'Incidente 02: Túnel IPsec Down',
            title: 'VPN Site-to-Site entre Matriz e Filial não sobe (IKEv2 Phase 1 Failure)',
            symptom:
              'Após hardening de criptografia na Matriz, o túnel IPsec com a Filial caiu e não restabelece Security Association (SA).',
            devices: [
              {
                name: 'Gateway-Matriz',
                role: 'VPN Peer A',
                icon: '🛡️',
                telemetry:
                  'IKEv2 Proposal (Phase 1):\n  Encryption: AES-256-GCM\n  Integrity:  SHA-256\n  DH Group:   14 (2048-bit)\n\n[LOG] IKEv2-ERR: NO_PROPOSAL_CHOSEN received from peer Filial (198.51.100.2)'
              },
              {
                name: 'Gateway-Filial',
                role: 'VPN Peer B',
                icon: '🏢',
                telemetry:
                  'IKEv2 Proposal (Phase 1):\n  Encryption: 3DES (legado)\n  Integrity:  SHA-1 (legado)\n  DH Group:   2 (1024-bit — legado)\n\n[LOG] Proposal mismatch: peer Matriz requires AES-256-GCM / SHA-256 / DH14'
              }
            ],
            layerOptions: ['Camada 1 — Física', 'Camada 2 — Enlace', 'Camada 3 — VPN IPsec (Negociação IKEv2)', 'Camada 7 — HTTP'],
            causeOptions: [
              'Incompatibilidade de proposta criptográfica na Fase 1 IKEv2: a Filial ainda usa algoritmos legados (3DES/SHA-1/DH2) enquanto a Matriz exige AES-256-GCM/SHA-256/DH14',
              'O cabo de fibra óptica entre a Matriz e a Internet foi cortado',
              'Faltou habilitar PPTP no Gateway-Matriz',
              'A porta UDP 53 está bloqueada'
            ],
            actionOptions: [
              'Atualizar a proposta IKEv2 do Gateway-Filial para os padrões modernos da Matriz (AES-256-GCM, SHA-256 e DH Group 14)',
              'Rebaixar o Gateway-Matriz para 3DES, SHA-1 e DH Group 2',
              'Substituir o IPsec por túnel GRE em texto claro sem criptografia',
              'Desativar o firewall nos dois gateways'
            ],
            expected: {
              layer: 'Camada 3 — VPN IPsec (Negociação IKEv2)',
              cause: 'Incompatibilidade de proposta criptográfica na Fase 1 IKEv2: a Filial ainda usa algoritmos legados (3DES/SHA-1/DH2) enquanto a Matriz exige AES-256-GCM/SHA-256/DH14',
              action: 'Atualizar a proposta IKEv2 do Gateway-Filial para os padrões modernos da Matriz (AES-256-GCM, SHA-256 e DH Group 14)'
            }
          }
        ],
        hints: [
          'No Incidente 01, veja os contadores em "show access-lists 110": a linha 10 tem 84 matches e a linha 20 tem 0 matches (Shadowing!).',
          'No Incidente 02, compare as propostas IKEv2 da Matriz e da Filial: "NO_PROPOSAL_CHOSEN" indica incompatibilidade de criptografia/hash/DH Group.',
          'Nunca faça downgrade de segurança! A correção correta no Incidente 02 é atualizar a Filial para AES-256-GCM / SHA-256 / DH14.'
        ],
        successMessage:
          'Parabéns! Você concluiu todos os laboratórios práticos até o nível avançado de defesa de perímetro (ACLs, VPN IPsec e Firewalls).'
      }
    ],

    exam: {
      passingScore: 7.0,
      questions: [
        {
          id: 'm6q1',
          topic: 'ACLs',
          question: 'Como uma ACL Cisco IOS processa um pacote e o que acontece se nenhuma regra explícita corresponder a ele?',
          options: [
            'Avalia de baixo para cima e permite o pacote por padrão.',
            'Avalia sequencialmente de cima para baixo (Top-Down / first-match) e aplica "implicit deny any" ao final, descartando o pacote.',
            'Escolhe aleatoriamente a regra com menor porta.',
            'Encaminha o pacote ao servidor DNS para decisão.'
          ],
          correctIndex: 1,
          reference: 'Cisco CCNA 200-301',
          explanation: 'ACLs são processadas de cima para baixo; a primeira correspondência vence e o final sempre possui um implicit deny any.'
        },
        {
          id: 'm6q2',
          topic: 'ACLs',
          question: 'Qual é a Wildcard Mask exata correspondente à máscara de sub-rede 255.255.255.224 (/27)?',
          options: [
            '0.0.0.255',
            '0.0.0.63',
            '0.0.0.31',
            '0.0.0.15'
          ],
          correctIndex: 2,
          reference: 'Cisco CCNA / Cálculo de Wildcard',
          explanation: '255.255.255.255 − 255.255.255.224 = 0.0.0.31.'
        },
        {
          id: 'm6q3',
          topic: 'ACLs',
          question: 'Sobre o posicionamento recomendado de ACLs Padrão e ACLs Estendidas, assinale a alternativa correta:',
          options: [
            'ACL Estendida deve ser aplicada perto da ORIGEM; ACL Padrão deve ser aplicada perto do DESTINO.',
            'ACL Padrão deve ser aplicada perto da ORIGEM; ACL Estendida perto do DESTINO.',
            'Ambas devem ser aplicadas apenas em switches Camada 2.',
            'Uma ACL de roteador filtra automaticamente o tráfego entre dois PCs na mesma VLAN do mesmo switch.'
          ],
          correctIndex: 0,
          reference: 'Cisco CCNA 200-301',
          explanation: 'ACLs estendidas filtram origem+destino+porta, logo bloqueiam na origem sem prejudicar outros destinos. ACLs padrão só olham origem, então ficam perto do destino.'
        },
        {
          id: 'm6q4',
          topic: 'VPN & IPsec',
          question: 'No conjunto de protocolos IPsec (RFC 4301), qual é a diferença fundamental entre AH (Authentication Header) e ESP (Encapsulating Security Payload)?',
          options: [
            'AH criptografa o tráfego; ESP não possui criptografia.',
            'AH fornece integridade e autenticação SEM criptografia (sem confidencialidade); ESP fornece confidencialidade (criptografia) e também integridade/autenticação.',
            'Ambos operam exclusivamente na Camada 7 (HTTP).',
            'AH é usado em Wi-Fi e ESP apenas em cabos coaxiais.'
          ],
          correctIndex: 1,
          reference: 'RFC 4301 / RFC 4302 (AH) / RFC 4303 (ESP)',
          explanation: 'Por oferecer criptografia (confidencialidade) além de integridade e autenticação, o ESP é o protocolo padrão utilizado em praticamente todas as VPNs IPsec.'
        },
        {
          id: 'm6q5',
          topic: 'VPN & IPsec',
          question: 'Qual é a diferença entre Modo Túnel e Modo Transporte no IPsec?',
          options: [
            'No Modo Túnel, todo o pacote IP original (cabeçalho + dados) é criptografado e recebe um novo cabeçalho IP (ideal para VPN Site-to-Site); no Modo Transporte, apenas o payload é protegido (host-to-host).',
            'No Modo Transporte, o túnel passa apenas por fibra óptica.',
            'Modo Túnel não suporta ESP.',
            'Modo Transporte é usado exclusivamente para ligar matriz e filial.'
          ],
          correctIndex: 0,
          reference: 'RFC 4301 (IPsec Architecture)',
          explanation: 'O Modo Túnel oculta inclusive os IPs internos originais atrás dos IPs públicos dos gateways VPN, sendo o padrão para conexões Site-to-Site.'
        },
        {
          id: 'm6q6',
          topic: 'VPN & Criptografia Moderna',
          question: 'Qual conjunto de protocolos e algoritmos representa boas práticas atuais para VPNs corporativas seguras?',
          options: [
            'PPTP com MS-CHAPv2 e DES.',
            'IKEv1 com 3DES, MD5 e DH Group 2.',
            'IPsec com IKEv2, AES-256-GCM, SHA-256+ e DH Group 14+/ECDH (ou WireGuard / TLS 1.3).',
            'GRE puro sem IPsec.'
          ],
          correctIndex: 2,
          reference: 'NIST SP 800-77 Rev 1',
          explanation: 'PPTP, 3DES, MD5, SHA-1 e DH Group 2 são criptograficamente fracos. Redes modernas adotam IKEv2 + AES-GCM + SHA-256+ + DH14+/ECDH, TLS 1.3 ou WireGuard.'
        },
        {
          id: 'm6q7',
          topic: 'Firewalls',
          question: 'Qual é o avanço essencial de um Firewall Stateful em relação a um filtro de pacotes Stateless (ACL simples)?',
          options: [
            'O Firewall Stateful mantém uma tabela de estado de conexões ativas, reconhecendo e permitindo automaticamente pacotes de retorno de sessões legítimas.',
            'O Firewall Stateful não utiliza endereços IP.',
            'O Firewall Stateless bloqueia ataques SQL Injection na Camada 7.',
            'O Firewall Stateful aprende ataques futuros sozinho sem regras.'
          ],
          correctIndex: 0,
          reference: 'NIST SP 800-41',
          explanation: 'Firewalls Stateful rastreiam o ciclo de vida das sessões (ex.: TCP 3-Way Handshake) na State Table, evitando a necessidade de abrir portas efêmeras de retorno estaticamente.'
        },
        {
          id: 'm6q8',
          topic: 'Firewalls & WAF',
          question: 'Qual solução é projetada especificamente para inspecionar tráfego HTTP/HTTPS na Camada 7 e mitigar ataques OWASP Top 10 (como SQL Injection e XSS)?',
          options: [
            'Switch Camada 2',
            'WAF (Web Application Firewall)',
            'Cabo Par Trançado Cat6a',
            'Servidor DHCP'
          ],
          correctIndex: 1,
          reference: 'NIST SP 800-41 / OWASP',
          explanation: 'O WAF analisa cabeçalhos, parâmetros e corpos HTTP/HTTPS na Camada 7, bloqueando ataques direcionados a aplicações web.'
        },
        {
          id: 'm6q9',
          topic: 'IDS vs. IPS',
          question: 'Qual é a diferença arquitetural e operacional correta entre um IDS e um IPS segundo o NIST SP 800-94?',
          options: [
            'IDS atua inline bloqueando pacotes; IPS fica passivo em porta SPAN apenas gerando logs.',
            'IDS fica passivo (out-of-band via SPAN/TAP) monitorando cópia do tráfego e emitindo alertas; IPS fica inline (em linha) com capacidade ativa de bloquear/descartar tráfego malicioso em tempo real.',
            'Ambos substituem completamente a necessidade de firewall.',
            'IDS funciona apenas em redes Wi-Fi e IPS apenas em Bluetooth.'
          ],
          correctIndex: 1,
          reference: 'NIST SP 800-94',
          explanation: 'IDS detecta e alerta passivamente fora da linha; IPS previne e bloqueia ativamente em linha no fluxo de dados.'
        },
        {
          id: 'm6q10',
          topic: 'IDS vs. IPS',
          question: 'Em um centro de operações de segurança (SOC), qual é a diferença entre Falso Positivo e Falso Negativo?',
          options: [
            'Falso Positivo é quando um tráfego legítimo é sinalizado erroneamente como ataque; Falso Negativo é quando um ataque REAL passa despercebido sem alerta.',
            'Falso Negativo é um alerta de teste sem perigo.',
            'Falso Positivo significa que o firewall foi invadido.',
            'Ambos significam que a rede está offline.'
          ],
          correctIndex: 0,
          reference: 'NIST SP 800-94 / Operações SOC',
          explanation: 'Falso Positivo gera ruído (ou bloqueio indevido no IPS). Falso Negativo é o erro mais crítico de segurança, pois um ataque real não foi detectado.'
        },
        {
          id: 'm6q11',
          topic: 'IDS vs. IPS',
          question: 'Qual afirmação sobre evasão por fragmentação de pacotes em sistemas IDS/IPS modernos está correta segundo o NIST SP 800-94?',
          options: [
            'Qualquer pacote fragmentado torna a detecção matematicamente impossível.',
            'Sensores IDPS modernos realizam remontagem de pacotes e fluxos (packet/stream reassembly) antes da inspeção justamente para neutralizar técnicas de evasão por fragmentação.',
            'Fragmentação só existe na Camada 7 (HTTP).',
            'O IPS sempre desliga a placa de rede ao ver fragmentos.'
          ],
          correctIndex: 1,
          reference: 'NIST SP 800-94',
          explanation: 'IDPS modernos normalizam e remontam fragmentos IP e fluxos TCP antes de aplicar as assinaturas de detecção.'
        },
        {
          id: 'm6q12',
          topic: 'Firewalls & Perímetro',
          question: 'Qual é o efeito de aplicar a regra "access-list outside_access_in extended permit ip any any" na interface externa (Internet) de entrada de um firewall de perímetro?',
          options: [
            'Ativa automaticamente o módulo IPS e protege contra ransomware.',
            'Anula a proteção padrão de perímetro, liberando qualquer tráfego arbitrário da Internet para atravessar a interface externa.',
            'Bloqueia apenas ataques DDoS mantendo HTTPS ativo.',
            'Criptografa todo o tráfego interno com AES-256.'
          ],
          correctIndex: 1,
          reference: 'NIST SP 800-41 / Princípio do Menor Privilégio',
          explanation: 'Aplicar "permit ip any any" inbound na interface externa viola o princípio do menor privilégio e abre o perímetro para a Internet.'
        }
      ],
      questionsAlt: [
        {
          id: 'm6b1',
          topic: 'ACLs',
          question: 'Em uma ACL Estendida, um administrador coloca "deny tcp 10.10.20.0 0.0.0.255 any eq 22" na linha #10 e "permit tcp host 10.10.20.5 any eq 22" na linha #20. O que ocorre quando o host 10.10.20.5 tenta acessar SSH?',
          options: [
            'O acesso é permitido porque a linha #20 é mais específica.',
            'O acesso é BLOQUEADO (ACL Shadowing), pois a avaliação é Top-Down e o pacote casa primeiro com a regra genérica DENY da linha #10.',
            'O roteador reordena as duas linhas automaticamente.',
            'O pacote é redirecionado para a porta 443.'
          ],
          correctIndex: 1,
          reference: 'Cisco CCNA 200-301 / ACL Top-Down',
          explanation: 'Em ACLs Top-Down, a primeira correspondência encerra a busca. Regras mais específicas (host) devem sempre ficar ACIMA de regras genéricas (sub-rede).'
        },
        {
          id: 'm6b2',
          topic: 'ACLs',
          question: 'Na sintaxe de ACLs Cisco IOS, o que significam respectivamente as palavras-chave "host 10.0.0.5" e "any"?',
          options: [
            'host = Wildcard 255.255.255.255; any = Wildcard 0.0.0.0.',
            'host = Wildcard 0.0.0.0 (um único IP exato); any = 0.0.0.0 255.255.255.255 (qualquer IP).',
            'host = qualquer sub-rede /24; any = apenas a interface loopback.',
            'Ambas equivalem à máscara 255.255.255.0.'
          ],
          correctIndex: 1,
          reference: 'Cisco CCNA 200-301',
          explanation: 'Na Wildcard Mask, bit 0 verifica e bit 1 ignora: 0.0.0.0 ("host") exige correspondência exata nos 32 bits, e 255.255.255.255 ("any") casa com qualquer endereço IP.'
        },
        {
          id: 'm6b3',
          topic: 'ACLs',
          question: 'Qual é a Wildcard Mask correspondente a uma sub-rede /26 (máscara 255.255.255.192)?',
          options: [
            '0.0.0.255',
            '0.0.0.63',
            '0.0.0.31',
            '0.0.0.127'
          ],
          correctIndex: 1,
          reference: 'Cisco CCNA / Cálculo de Wildcard',
          explanation: '255.255.255.255 − 255.255.255.192 = 0.0.0.63.'
        },
        {
          id: 'm6b4',
          topic: 'ACLs',
          question: 'Dois computadores (192.168.10.10/24 e 192.168.10.20/24) estão conectados ao mesmo Switch Camada 2. Uma ACL configurada na interface LAN do roteador (192.168.10.1) conseguirá bloquear a comunicação direta entre eles?',
          options: [
            'Sim, o roteador intercepta automaticamente todo tráfego do switch.',
            'Não, pois hosts na mesma sub-rede comunicam-se diretamente via Switch L2 e seus pacotes nunca atravessam o roteador.',
            'Sim, desde que a ACL seja Padrão.',
            'Sim, mas apenas para tráfego UDP.'
          ],
          correctIndex: 1,
          reference: 'Cisco CCNA / Arquitetura L2 vs L3',
          explanation: 'ACLs de roteador filtram apenas pacotes roteados (L3) que entram ou saem de suas interfaces. Tráfego intra-VLAN permanece no Switch L2.'
        },
        {
          id: 'm6b5',
          topic: 'VPN & IPsec',
          question: 'Quais portas UDP são utilizadas pelo protocolo IKEv2 na negociação de túneis VPN IPsec (incluindo travessia de NAT — NAT-T)?',
          options: [
            'TCP 80 e TCP 443.',
            'UDP 500 (IKE) e UDP 4500 (NAT-Traversal).',
            'UDP 53 e UDP 67.',
            'TCP 22 e TCP 23.'
          ],
          correctIndex: 1,
          reference: 'RFC 7296 (IKEv2) / RFC 3948 (NAT-T)',
          explanation: 'IKE/IKEv2 negocia associações de segurança na porta UDP 500 e migra para UDP 4500 quando há dispositivos NAT no caminho (encapsulamento ESP em UDP).'
        },
        {
          id: 'm6b6',
          topic: 'VPN & Criptografia Moderna',
          question: 'Qual protocolo de VPN moderno opera sobre UDP (padrão porta 51820), possui base de código enxuta e utiliza criptografia moderna como ChaCha20-Poly1305 e Curve25519?',
          options: [
            'PPTP',
            'WireGuard',
            'Telnet Tunnel',
            'SSL 2.0'
          ],
          correctIndex: 1,
          reference: 'WireGuard Protocol / Criptografia Moderna',
          explanation: 'O WireGuard é uma VPN moderna de alto desempenho integrada ao kernel Linux, utilizando primitivas criptográficas auditadas (ChaCha20, Poly1305, Curve25519, BLAKE2s).'
        },
        {
          id: 'm6b7',
          topic: 'VPN & IPsec',
          question: 'Qual é a diferença prática entre VPN "Full Tunnel" e VPN "Split Tunnel" para funcionários em trabalho remoto?',
          options: [
            'No Full Tunnel, todo o tráfego (inclusive Internet) passa pelo túnel corporativo e controles de segurança; no Split Tunnel, apenas o tráfego destinado às redes corporativas usa a VPN.',
            'No Split Tunnel, o túnel não possui criptografia.',
            'Full Tunnel funciona apenas entre servidores Linux.',
            'Não há diferença de roteamento entre os dois modos.'
          ],
          correctIndex: 0,
          reference: 'NIST SP 800-77 / CompTIA Security+',
          explanation: 'Full Tunnel aplica inspeção corporativa sobre 100% do tráfego do usuário remoto; Split Tunnel economiza banda da matriz enviando tráfego geral direto pela Internet local.'
        },
        {
          id: 'm6b8',
          topic: 'Firewalls',
          question: 'O que um NGFW (Next-Generation Firewall) acrescenta além das capacidades de um Firewall Stateful tradicional?',
          options: [
            'Apenas bloqueio por endereço MAC.',
            'Inspeção profunda de pacotes (DPI) na Camada 7 com identificação de aplicações, IPS integrado, controle por identidade de usuário e inspeção TLS.',
            'Elimina a necessidade de senhas nos servidores.',
            'Substitui o cabeamento estruturado da LAN.'
          ],
          correctIndex: 1,
          reference: 'NIST SP 800-41 / Gartner NGFW',
          explanation: 'NGFWs combinam controle Stateful L3/L4 com visibilidade de aplicação L7 (App-ID), prevenção de intrusões (IPS) e políticas baseadas em usuários.'
        },
        {
          id: 'm6b9',
          topic: 'IDS vs. IPS',
          question: 'Qual é a principal limitação de um IDS/IPS configurado exclusivamente com detecção baseada em ASSINATURAS (Signature-Based)?',
          options: [
            'Gera sempre 100% de falsos positivos.',
            'Não consegue detectar ataques inéditos (Zero-Day) cuja assinatura ainda não exista na base de regras.',
            'Não funciona em redes Ethernet.',
            'Desliga o servidor DNS automaticamente.'
          ],
          correctIndex: 1,
          reference: 'NIST SP 800-94',
          explanation: 'Assinaturas oferecem alta precisão para ameaças conhecidas, mas falham em ataques Zero-Day inéditos — por isso sensores modernos combinam assinaturas com detecção por anomalias/comportamento.'
        },
        {
          id: 'm6b10',
          topic: 'IDS vs. IPS',
          question: 'Qual risco operacional precisa ser gerenciado com cuidado (tuning) ao colocar um sensor IPS operando em modo INLINE em frente a sistemas críticos de produção?',
          options: [
            'O IPS não consegue descartar pacotes.',
            'Falsos Positivos podem bloquear tráfego legítimo e causar indisponibilidade; além disso, uma falha de hardware no IPS sem fail-open/HA pode interromper o link.',
            'O IPS converte HTTPS em HTTP claro.',
            'O IPS apaga automaticamente as tabelas MAC dos switches.'
          ],
          correctIndex: 1,
          reference: 'NIST SP 800-94 / Engenharia SOC',
          explanation: 'Como o IPS fica em série no tráfego (inline), regras mal calibradas geram bloqueios indevidos (falsos positivos) e exigem arquitetura de alta disponibilidade.'
        },
        {
          id: 'm6b11',
          topic: 'VPN & IPsec',
          question: 'Por que administradores frequentemente combinam GRE over IPsec em túneis Site-to-Site quando precisam rodar protocolos de roteamento dinâmico como OSPF entre matriz e filial?',
          options: [
            'Porque o IPsec puro em modo túnel tradicional não transporta tráfego multicast/broadcast nativamente, enquanto o túnel GRE encapsula multicast e o IPsec criptografa o GRE.',
            'Porque o GRE já criptografa com AES-256 sozinho.',
            'Porque o OSPF só funciona em portas TCP 443.',
            'Para reduzir o tamanho da chave criptográfica para 56 bits.'
          ],
          correctIndex: 0,
          reference: 'RFC 2784 (GRE) / RFC 4301 (IPsec)',
          explanation: 'GRE suporta encapsulamento de pacotes multicast (como OSPF Hello), mas não tem criptografia; encapsulá-lo dentro de IPsec une suporte a roteamento dinâmico com segurança forte.'
        },
        {
          id: 'm6b12',
          topic: 'Firewalls & Perímetro',
          question: 'Na arquitetura de perímetro de rede, qual é a função de uma porta SPAN (Port Mirroring) ou de um Network TAP em relação a um IDS passivo?',
          options: [
            'Bloquear pacotes maliciosos antes que cheguem ao switch.',
            'Fornecer uma cópia espelhada do tráfego de rede ao IDS fora da linha principal (out-of-band), sem adicionar latência ao fluxo de produção.',
            'Substituir o túnel VPN IPsec.',
            'Atribuir endereços IP via DHCP.'
          ],
          correctIndex: 1,
          reference: 'NIST SP 800-94',
          explanation: 'Portas SPAN (switch) ou Network TAPs entregam uma cópia passiva dos quadros ao sensor IDS, permitindo visibilidade total sem risco de derrubar o link.'
        }
      ]
    }
  };

  window.NetSecPlatform.registerModule(module06);
})();
