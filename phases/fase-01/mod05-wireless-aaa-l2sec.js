(function () {
  'use strict';

  const module05 = {
    id: 'mod05-wireless-aaa-l2sec',
    phaseId: 'fase-01',
    code: 'MÓDULO 05',
    shortTitle: 'Wireless, AAA & Camada 2',
    title: 'Segurança Wireless (WPA2/WPA3), Arquitetura AAA (RADIUS/TACACS+) e Defesa na Camada 2',
    unitScope: 'Wi-Fi WPA3, AAA & L2 Security',
    description:
      'Proteja o acesso à rede com padrões Wireless reais (WPA2-AES/802.1X e WPA3-SAE), centralize identidade com AAA (RADIUS vs. TACACS+) e blinde switches contra MAC Flooding, Rogue DHCP e ARP Spoofing.',

    interactiveInspector: {
      title: 'Matriz Interativa: Segurança Wireless, AAA e Defesas de Camada 2',
      subtitle: 'Clique em cada controle de segurança para ver arquitetura, portas, ataques mitigados e comandos reais',
      badge: 'IEEE 802.11 • RFC 2865/8907 • CCNA Security',
      items: [
        {
          code: 'WPA2 / 3',
          title: 'WPA2-AES vs. WPA3-SAE (Dragonfly)',
          tag: 'IEEE 802.11i / WPA3',
          summary: 'WEP e WPA-TKIP estão quebrados. Use WPA2-AES (CCMP) com 802.1X ou WPA3-SAE (troca de chaves Dragonfly + Forward Secrecy + PMF obrigatória).',
          specs: [
            { k: 'WPA3-PERSONAL', v: 'SAE (Dragonfly) + AES-CCMP-128 + PMF' },
            { k: 'WPA3-ENTERPRISE 192', v: 'Suite 192-bit com AES-GCMP-256 + 802.1X' },
            { k: 'VANTAGEM DO SAE', v: 'Resiste a ataques de dicionário offline + Forward Secrecy' },
            { k: 'MITO COMUM', v: 'Ocultar SSID NÃO protege a rede (aparece em Probe/Assoc)' }
          ]
        },
        {
          code: 'RADIUS',
          title: 'RADIUS (RFC 2865 / 2866)',
          tag: 'UDP 1812 / 1813',
          summary: 'Padrão aberto focado em controle de acesso à rede (802.1X, Wi-Fi Enterprise, VPN). Combina Autenticação e Autorização em uma mesma etapa.',
          specs: [
            { k: 'PORTAS OFICIAIS', v: 'UDP 1812 (Auth) / UDP 1813 (Accounting)' },
            { k: 'PORTAS LEGADAS', v: 'UDP 1645 / 1646' },
            { k: 'CRIPTOGRAFIA', v: 'Criptografa apenas o atributo de senha (use RadSec/TLS)' },
            { k: 'USO DE MERCADO', v: 'Wi-Fi Enterprise (802.1X/EAP), NAC e VPN' }
          ]
        },
        {
          code: 'TACACS+',
          title: 'TACACS+ (RFC 8907 — 2020)',
          tag: 'TCP 49',
          summary: 'Focado em administração de dispositivos de rede (CLI de switches/roteadores). Separa totalmente Autenticação, Autorização (por comando!) e Accounting.',
          specs: [
            { k: 'PORTA OFICIAL', v: 'TCP 49 (confiável)' },
            { k: 'SEPARAÇÃO AAA', v: 'Separa AuthN, AuthZ por comando e Accounting completo' },
            { k: 'CRIPTOGRAFIA', v: 'Ofusca o corpo do pacote (cabeçalho de 12 bytes em claro)' },
            { k: 'USO DE MERCADO', v: 'Administração privilegiada de roteadores/switches/firewalls' }
          ]
        },
        {
          code: 'PortSec',
          title: 'Port Security (Anti-MAC Flooding)',
          tag: 'Camada 2 • Tabela CAM',
          summary: 'Limita o número de endereços MAC aprendidos em portas Access para impedir estouro da tabela CAM (MAC Flooding) e dispositivos não autorizados.',
          specs: [
            { k: 'ATAQUE MITIGADO', v: 'MAC Flooding (transformar switch em hub) e acesso físico' },
            { k: 'MODOS DE VIOLAÇÃO', v: 'Shutdown (padrão/err-disabled), Restrict (loga), Protect' },
            { k: 'APRENDIZADO', v: 'Estático, Dinâmico ou Sticky MAC' },
            { k: 'PRÉ-REQUISITO IOS', v: 'Porta deve estar explicitamente em switchport mode access' }
          ]
        },
        {
          code: 'DHCP Sn.',
          title: 'DHCP Snooping (Anti-Rogue DHCP)',
          tag: 'Camada 2 • Binding Table',
          summary: 'Classifica portas do switch como Trusted (apenas uplink/servidor DHCP legítimo) ou Untrusted (usuários), bloqueando ofertas DHCP falsas e alimentando a Binding Table.',
          specs: [
            { k: 'ATAQUES MITIGADOS', v: 'Rogue DHCP Server e DHCP Starvation (via limit rate)' },
            { k: 'PORTAS TRUSTED', v: 'Apenas portas ligadas ao servidor DHCP oficial / uplinks' },
            { k: 'SAÍDA CRÍTICA', v: 'DHCP Snooping Binding Table (IP ↔ MAC ↔ Porta ↔ VLAN)' },
            { k: 'CUIDADO EM LAB', v: 'Option 82 pode quebrar relays se não tratada' }
          ]
        },
        {
          code: 'DAI',
          title: 'Dynamic ARP Inspection (Anti-ARP Spoofing)',
          tag: 'Camada 2 • Anti-MITM',
          summary: 'Intercepta pacotes ARP em portas Untrusted e valida o par IP↔MAC contra a DHCP Snooping Binding Table da MESMA VLAN, bloqueando ataques MITM.',
          specs: [
            { k: 'ATAQUE MITIGADO', v: 'ARP Spoofing / ARP Cache Poisoning (Man-in-the-Middle)' },
            { k: 'DEPENDÊNCIA OBRIGATÓRIA', v: 'DHCP Snooping ativo na MESMA VLAN (ou ARP ACLs)' },
            { k: 'ATIVACAO IOS', v: 'Habilitado por VLAN: ip arp inspection vlan <id>' },
            { k: 'OUTRAS DEFESAS L2', v: 'BPDU Guard (STP), Root Guard e IP Source Guard' }
          ]
        }
      ]
    },

    studySections: [
      {
        title: 'Unidade 01 — Wireless IEEE 802.11 e Segurança WPA2/WPA3',
        source: 'Referências: IEEE 802.11i/ax/w • Wi-Fi Alliance WPA3',
        cards: [
          {
            heading: 'Espectro, Canais e Evolução 802.11',
            body: '2.4 GHz tem maior alcance, mas apenas 3 canais não sobrepostos (1, 6 e 11). 5 GHz e 6 GHz (Wi-Fi 6E) oferecem muito mais canais limpos e velocidade. Wi-Fi 6 (802.11ax) atinge taxa PHY máxima teórica de 9.6 Gbps.'
          },
          {
            heading: 'WEP → WPA → WPA2 → WPA3',
            body: 'WEP (RC4/IV 24-bit) é quebrado em minutos. WPA-TKIP é legado vulnerável. WPA2 usa AES-CCMP (4-Way Handshake derivando PTK/GTK). WPA3-Personal substitui PSK tradicional por SAE (Dragonfly), impedindo ataques de dicionário offline e garantindo Forward Secrecy + PMF (Protected Management Frames).'
          },
          {
            heading: 'Personal (PSK/SAE) vs. Enterprise (802.1X)',
            body: 'Redes domésticas usam senha compartilhada (Personal). Empresas devem usar WPA2/WPA3-Enterprise com IEEE 802.1X/EAP + servidor RADIUS: cada usuário possui credencial ou certificado individual, permitindo revogação imediata sem trocar senha de toda a empresa.'
          },
          {
            heading: 'Ameaças Reais em Wi-Fi',
            body: 'Evil Twin (AP falso imitando o SSID corporativo para roubar credenciais), Rogue AP (AP não autorizado conectado à LAN), Deauthentication Flood (mitigado por PMF/802.11w obrigatório no WPA3) e captura de handshake.'
          }
        ]
      },
      {
        title: 'Unidade 02 — Arquitetura AAA (RADIUS vs. TACACS+)',
        source: 'Referências: RFC 2865 (RADIUS) • RFC 8907 (TACACS+) • IEEE 802.1X',
        cards: [
          {
            heading: 'Os 3 Pilares do AAA',
            body: 'Authentication (Quem é você? — credenciais/MFA/certificado), Authorization (O que você pode fazer? — permissões, VLAN, comandos permitidos) e Accounting (O que você fez? — logs auditáveis de início, comandos e término).'
          },
          {
            heading: 'RADIUS vs. TACACS+ na Prática',
            body: 'Use TACACS+ (TCP 49, RFC 8907) para gerenciar equipamentos de rede porque ele separa AuthN/AuthZ e controla/audita cada comando CLI. Use RADIUS (UDP 1812/1813, RFC 2865) para acesso de usuários à rede (Wi-Fi Enterprise, 802.1X, VPN).'
          },
          {
            heading: 'Sintaxe Moderna Cisco IOS 15+',
            body: 'Em vez dos comandos antigos (tacacs-server host), o IOS moderno utiliza blocos nomeados: "aaa new-model", "tacacs server SVR1" / "address ipv4 <ip>" / "key <segredo>", sempre mantendo fallback "local" para evitar lockout caso o servidor AAA caia.'
          },
          {
            heading: 'Arquitetura IEEE 802.1X (NAC)',
            body: 'Três componentes: Supplicant (estação/cliente), Authenticator (Switch ou Access Point que bloqueia o tráfego até autenticar) e Authentication Server (RADIUS/ISE/FreeRADIUS).'
          }
        ]
      },
      {
        title: 'Unidade 03 — Defesa em Profundidade na Camada 2',
        source: 'Referências: IEEE 802.1w • Cisco CCNA Security Best Practices',
        cards: [
          {
            heading: 'Port Security (Contra MAC Flooding)',
            body: 'Ativado em portas Access (switchport mode access → switchport port-security). Define limite máximo de MACs e ação de violação: Shutdown (padrão — coloca porta em err-disabled), Restrict (descarta e gera syslog/SNMP) ou Protect (descarta silenciosamente).'
          },
          {
            heading: 'DHCP Snooping (Contra Rogue DHCP e Starvation)',
            body: 'Todas as portas começam como Untrusted. Apenas a porta do servidor DHCP legítimo (e uplinks até ele) recebe "ip dhcp snooping trust". Nas portas de usuários, aplica-se "limit rate" contra DHCP Starvation.'
          },
          {
            heading: 'DAI — Dynamic ARP Inspection (Contra ARP Spoofing)',
            body: 'Ativado POR VLAN ("ip arp inspection vlan 10") na mesma VLAN onde o DHCP Snooping constrói a Binding Table. Se um atacante enviar um ARP falso em porta untrusted, o switch descarta o quadro imediatamente.'
          },
          {
            heading: 'Proteção de STP e VLAN Hopping',
            body: 'Ative PortFast + BPDU Guard em portas de acesso (bloqueia se alguém plugar um switch não autorizado). Desative DTP (switchport nonegotiate), mude a Native VLAN para uma VLAN não usada e deixe portas ociosas em shutdown em uma VLAN "blackhole".'
          }
        ]
      }
    ],

    labs: [
      /* ==================== LAB 5.1 (BÁSICO) ==================== */
      {
        id: 'lab-5-1',
        code: 'LAB 5.1',
        difficulty: 'Básico',
        type: 'layer-match',
        source: 'Wireless IEEE 802.11 & WPA3',
        title: 'Patch Panel Wireless — Padrões, Criptografia e Ameaças Wi-Fi',
        summary: 'Conecte cada padrão ou mecanismo de segurança sem fio à sua característica técnica exata sem cair em mitos de segurança.',
        instructions:
          'Conecte cada elemento de segurança Wireless à esquerda à descrição correta à direita.',
        leftTitle: 'Padrão / Mecanismo / Ameaça Wi-Fi',
        rightTitle: 'Característica Técnica Real',
        oneToOne: true,
        leftItems: [
          { id: 'w-wep', label: 'WEP (RC4 com IV de 24 bits)', sub: 'Padrão legado de 1999', expectedRight: 'wd-wep' },
          { id: 'w-wpa2', label: 'WPA2-Enterprise (AES-CCMP + 802.1X)', sub: 'Padrão corporativo consolidado', expectedRight: 'wd-wpa2' },
          { id: 'w-wpa3', label: 'WPA3-Personal (SAE / Dragonfly + PMF)', sub: 'Padrão moderno Wi-Fi Alliance', expectedRight: 'wd-wpa3' },
          { id: 'w-ch', label: 'Canais 1, 6 e 11 na faixa de 2.4 GHz', sub: 'Planejamento de rádio RF', expectedRight: 'wd-ch' },
          { id: 'w-twin', label: 'Evil Twin (AP Gêmeo Malicioso)', sub: 'Ataque de engenharia social / RF', expectedRight: 'wd-twin' },
          { id: 'w-ssid', label: 'Desabilitar Broadcast de SSID', sub: 'Prática frequentemente mal ensinada', expectedRight: 'wd-ssid' }
        ],
        rightItems: [
          { id: 'wd-wep', label: 'Totalmente quebrado em minutos (proibido)', sub: 'IV curto causa reuso de fluxo de chave' },
          { id: 'wd-wpa2', label: 'Autenticação individual via RADIUS/EAP + AES', sub: 'Elimina senha única compartilhada na empresa' },
          { id: 'wd-wpa3', label: 'Troca de chaves resistente a dicionário offline + Forward Secrecy', sub: 'Torna PMF (802.11w) obrigatório contra Deauth' },
          { id: 'wd-ch', label: 'Únicos 3 canais não sobrepostos em 2.4 GHz', sub: 'Evita interferência co-canal / adjacente' },
          { id: 'wd-twin', label: 'AP falso que clona o SSID legítimo para capturar credenciais/MITM', sub: 'Mitigado por 802.1X com validação de certificado' },
          { id: 'wd-ssid', label: 'Apenas obscuridade — NÃO é controle efetivo de segurança', sub: 'SSID continua visível em Probe Requests/Association' }
        ],
        hints: [
          'WEP está completamente quebrado; WPA2-Enterprise usa AES-CCMP + 802.1X/RADIUS por usuário.',
          'WPA3-Personal usa SAE (Dragonfly) para resistir a ataques de dicionário offline e exige PMF contra ataques de desautenticação.',
          'Em 2.4 GHz, apenas os canais 1, 6 e 11 não se sobrepõem. Ocultar SSID é apenas obscuridade.'
        ],
        successMessage:
          'Segurança Wireless dominada! Você separou padrões reais de segurança de mitos obsoletos.'
      },

      /* ==================== LAB 5.2 (BÁSICO) ==================== */
      {
        id: 'lab-5-2',
        code: 'LAB 5.2',
        difficulty: 'Básico',
        type: 'layer-match',
        source: 'RADIUS (RFC 2865) vs. TACACS+ (RFC 8907)',
        title: 'Patch Panel AAA — RADIUS, TACACS+ e IEEE 802.1X',
        summary: 'Conecte corretamente os protocolos AAA, suas portas oficiais, características de criptografia e componentes do 802.1X.',
        instructions:
          'Faça as 6 ligações exatas entre os conceitos AAA/802.1X e suas definições técnicas.',
        leftTitle: 'Protocolo / Componente AAA',
        rightTitle: 'Especificação Oficial',
        oneToOne: true,
        leftItems: [
          { id: 'a-rad', label: 'RADIUS (RFC 2865 / 2866)', sub: 'Acesso à rede / Wi-Fi / VPN', expectedRight: 'ad-rad' },
          { id: 'a-tac', label: 'TACACS+ (RFC 8907)', sub: 'Administração de dispositivos', expectedRight: 'ad-tac' },
          { id: 'a-authn', label: 'Authentication (1º A)', sub: 'Verificação de identidade', expectedRight: 'ad-authn' },
          { id: 'a-authz', label: 'Authorization (2º A)', sub: 'Controle de privilégios', expectedRight: 'ad-authz' },
          { id: 'a-acct', label: 'Accounting (3º A)', sub: 'Trilha de auditoria', expectedRight: 'ad-acct' },
          { id: 'a-8021x', label: 'Supplicant → Authenticator → AS', sub: 'Tríade IEEE 802.1X', expectedRight: 'ad-8021x' }
        ],
        rightItems: [
          { id: 'ad-rad', label: 'UDP 1812/1813 • Combina AuthN+AuthZ • Criptografa só a senha', sub: 'Padrão aberto para acesso de clientes' },
          { id: 'ad-tac', label: 'TCP 49 • Separa os 3 As • Autorização granular por comando CLI', sub: 'Cabeçalho de 12 bytes em claro, corpo ofuscado' },
          { id: 'ad-authn', label: 'Valida "quem é o usuário" (senha, token MFA, certificado)', sub: 'Primeiro passo de acesso' },
          { id: 'ad-authz', label: 'Define "o que o usuário pode fazer" (VLAN, comandos, nível)', sub: 'Aplica menor privilégio' },
          { id: 'ad-acct', label: 'Registra "o que foi feito" (start-stop, comandos, volume)', sub: 'Essencial para forense e compliance' },
          { id: 'ad-8021x', label: 'Cliente (PC) → Switch/AP (Bloqueia porta) → Servidor RADIUS', sub: 'Controle de acesso baseado em porta (NAC)' }
        ],
        hints: [
          'RADIUS usa UDP 1812/1813 e combina Autenticação + Autorização. TACACS+ (RFC 8907) usa TCP 49 e separa os 3 As com autorização por comando.',
          'Authentication = quem é; Authorization = o que pode fazer; Accounting = o que fez (logs).',
          'No 802.1X: Supplicant é o cliente, Authenticator é o Switch/AP e AS é o servidor RADIUS.'
        ],
        successMessage:
          'Arquitetura AAA e 802.1X perfeitamente mapeada! Você sabe exatamente quando implantar TACACS+ e quando implantar RADIUS.'
      },

      /* ==================== LAB 5.3 (INTERMEDIÁRIO) ==================== */
      {
        id: 'lab-5-3',
        code: 'LAB 5.3',
        difficulty: 'Intermediário',
        type: 'cable-connect',
        source: 'Arquitetura Segura de Acesso • 802.1X & AAA',
        title: 'Arquitetura Zero-Trust de Acesso — 802.1X, AAA e Portas Trusted/Untrusted',
        summary: 'Conecte os dispositivos corporativos definindo corretamente portas Untrusted (usuários), Trusted (Servidor DHCP), sessão RADIUS (802.1X) e TACACS+ (gestão CLI).',
        instructions:
          'Estruture o controle de acesso de uma rede corporativa segura conectando os 5 enlaces obrigatórios:',
        requirements: [
          'Conecte PC-Colaborador ao Switch-Acesso em porta Untrusted (DHCP Snooping + Port Security + DAI ativos).',
          'Conecte o Servidor-DHCP-Oficial ao Switch-Acesso em porta Trusted (autorizada a enviar DHCP Offer/ACK).',
          'Conecte o Access-Point-Corp ao Servidor-RADIUS usando sessão RADIUS (UDP 1812/1813) para Wi-Fi WPA3-Enterprise 802.1X.',
          'Conecte o Switch-Acesso ao Servidor-TACACS usando sessão TACACS+ (TCP 49) para autenticar administradores CLI.',
          'Conecte Notebook-WiFi ao Access-Point-Corp usando WPA3-Enterprise (802.1X/EAP).'
        ],
        mediaTools: [
          { id: 'untrust', label: 'Porta Untrusted (PortSec + DAI)', shortLabel: 'UNTRUSTED', color: '#f43f5e', dashed: false },
          { id: 'trust', label: 'Porta Trusted (DHCP Oficial)', shortLabel: 'TRUSTED', color: '#10b981', dashed: false },
          { id: 'radius', label: 'Sessão RADIUS (UDP 1812/1813)', shortLabel: 'RADIUS', color: '#22d3ee', dashed: true },
          { id: 'tacacs', label: 'Sessão TACACS+ (TCP 49)', shortLabel: 'TACACS+', color: '#a855f7', dashed: true },
          { id: 'wpa3', label: 'Wi-Fi WPA3-Enterprise (802.1X)', shortLabel: 'WPA3-ENT', color: '#f59e0b', dashed: true }
        ],
        zones: [
          { x: 3, y: 6, w: 32, h: 88, label: 'Usuários / Supplicants (Não Confiáveis)' },
          { x: 38, y: 6, w: 26, h: 88, label: 'Camada de Acesso (Authenticators)' },
          { x: 67, y: 6, w: 30, h: 88, label: 'Serviços Core (AAA & DHCP)' }
        ],
        nodes: [
          { id: 'pc', label: 'PC-Colaborador', sub: 'Estação Cabeada', icon: '💻', x: 18, y: 28 },
          { id: 'nb', label: 'Notebook-WiFi', sub: 'Supplicant 802.1X', icon: '📱', x: 18, y: 74 },
          { id: 'sw', label: 'Switch-Acesso', sub: 'L2 Hardened', icon: '🔀', x: 51, y: 32 },
          { id: 'ap', label: 'Access-Point-Corp', sub: 'Authenticator Wi-Fi', icon: '📡', x: 51, y: 74 },
          { id: 'dhcp', label: 'Servidor-DHCP-Oficial', sub: 'Pool Corporativo', icon: '🗄️', x: 82, y: 20 },
          { id: 'tac', label: 'Servidor-TACACS+', sub: 'Admin CLI (TCP 49)', icon: '🔐', x: 82, y: 48 },
          { id: 'rad', label: 'Servidor-RADIUS', sub: '802.1X (UDP 1812)', icon: '🛡️', x: 82, y: 76 }
        ],
        expectedLinks: [
          { from: 'pc', to: 'sw', medium: 'untrust' },
          { from: 'dhcp', to: 'sw', medium: 'trust' },
          { from: 'sw', to: 'tac', medium: 'tacacs' },
          { from: 'ap', to: 'rad', medium: 'radius' },
          { from: 'nb', to: 'ap', medium: 'wpa3' }
        ],
        hints: [
          'Portas de usuários finais (PC-Colaborador ↔ Switch-Acesso) são SEMPRE Untrusted. Apenas a porta do Servidor-DHCP-Oficial recebe Trusted.',
          'Para administração CLI do Switch-Acesso, conecte ao Servidor-TACACS+ (TCP 49).',
          'Para Wi-Fi corporativo: Notebook-WiFi ↔ Access-Point-Corp usa WPA3-Enterprise, e Access-Point-Corp ↔ Servidor-RADIUS usa RADIUS (UDP 1812/1813).'
        ],
        successMessage:
          'Arquitetura de controle de acesso validada! Você integrou Camada 2 endurecida, DHCP Trusted, WPA3-Enterprise/RADIUS e gestão CLI via TACACS+.'
      },

      /* ==================== LAB 5.4 (AVANÇADO) ==================== */
      {
        id: 'lab-5-4',
        code: 'LAB 5.4',
        difficulty: 'Avançado',
        type: 'config-matrix',
        source: 'Hardening Real de Switch Cisco IOS',
        title: 'Hardening de Switch Camada 2 — Port Security, DHCP Snooping, DAI e BPDU Guard',
        summary: 'Selecione exatamente os mecanismos e comandos corretos para blindar um switch corporativo na VLAN 10 segundo boas práticas de produção.',
        instructions:
          'Configure a estratégia completa de blindagem da VLAN 10 no Switch-Acesso respondendo aos 6 controles abaixo.',
        tasks: [
          {
            shortLabel: 'Hardening L2',
            title: 'Política de Defesa na Camada 2 — VLAN 10',
            tag: 'Cisco IOS / CCNA Security',
            description: 'Cenário: Fa0/1–20 conectam PCs de usuários na VLAN 10; Gi0/1 é o uplink até o Servidor DHCP oficial e o Roteador Gateway.',
            fields: [
              {
                id: 'psec_pre',
                label: 'Antes de ativar Port Security em Fa0/1, qual modo de porta é obrigatório?',
                options: ['switchport mode access', 'switchport mode dynamic desirable', 'switchport mode trunk', 'no switchport'],
                expected: 'switchport mode access'
              },
              {
                id: 'psec_viol',
                label: 'Qual modo de violação do Port Security derruba a porta em err-disabled (padrão)?',
                options: ['protect', 'restrict', 'shutdown', 'allow'],
                expected: 'shutdown'
              },
              {
                id: 'dhcp_trust',
                label: 'Em qual porta deve ser configurado "ip dhcp snooping trust"?',
                options: ['Fa0/1–20 (usuários)', 'Gi0/1 (uplink para o servidor DHCP legítimo)', 'Todas as portas do switch', 'Nenhuma porta'],
                expected: 'Gi0/1 (uplink para o servidor DHCP legítimo)'
              },
              {
                id: 'dai_vlan',
                label: 'Com "ip dhcp snooping vlan 10" ativo, qual comando ativa o DAI corretamente?',
                options: ['ip arp inspection global', 'ip arp inspection vlan 1', 'ip arp inspection vlan 10', 'arp deny all'],
                expected: 'ip arp inspection vlan 10'
              },
              {
                id: 'stp_guard',
                label: 'Qual recurso derruba imediatamente uma porta de acesso se alguém plugar um switch invasor enviando BPDUs?',
                options: ['BPDU Guard (spanning-tree bpduguard enable)', 'DHCP Offer', 'Port Mirroring', 'Telnet Guard'],
                expected: 'BPDU Guard (spanning-tree bpduguard enable)'
              },
              {
                id: 'vlan_hop',
                label: 'Qual medida ajuda a mitigar ataques de VLAN Hopping (Switch Spoofing)?',
                options: [
                  'Deixar todas as portas em Dynamic Auto na VLAN 1',
                  'Fixar portas de usuários como Access, desativar DTP (switchport nonegotiate) e alterar a Native VLAN',
                  'Ativar WEP nas portas Ethernet',
                  'Remover todas as VLANs do switch'
                ],
                expected: 'Fixar portas de usuários como Access, desativar DTP (switchport nonegotiate) e alterar a Native VLAN'
              }
            ]
          }
        ],
        hints: [
          'Port Security só funciona em portas configuradas estaticamente como Access (switchport mode access) e seu modo padrão de violação é "shutdown" (err-disabled).',
          'Apenas o uplink para o DHCP oficial (Gi0/1) recebe "trust". O DAI precisa estar na MESMA VLAN do DHCP Snooping (ip arp inspection vlan 10).',
          'BPDU Guard bloqueia switches invasores em portas de acesso; desativar DTP (nonegotiate) + trocar a Native VLAN mitiga VLAN Hopping.'
        ],
        successMessage:
          'Hardening de Camada 2 nível produção! Você fechou as principais brechas exploradas em pentests internos (MAC Flooding, Rogue DHCP, ARP MITM, STP e VLAN Hopping).'
      },

      /* ==================== LAB 5.5 (AVANÇADO) ==================== */
      {
        id: 'lab-5-5',
        code: 'LAB 5.5',
        difficulty: 'Avançado',
        type: 'troubleshoot',
        source: 'Troubleshooting L2 Security & AAA',
        title: 'Incidentes de Acesso — DAI Bloqueando VLAN 10 e Lockout TACACS+',
        summary: 'Diagnostique dois incidentes reais retirados de erros críticos de configuração em produção: DAI mal configurado e servidor AAA com Client IP errado.',
        instructions:
          'Inspecione os equipamentos de cada incidente no terminal e registre o diagnóstico exato.',
        incidents: [
          {
            tabLabel: 'Incidente 01: DAI & DHCP',
            title: 'Usuários da VLAN 10 sofrem ataque ARP Spoofing mesmo com DAI configurado',
            symptom:
              'O SOC detectou um atacante na porta Fa0/4 envenenando o cache ARP dos hosts na VLAN 10, embora o administrador jure que ativou DHCP Snooping e DAI.',
            devices: [
              {
                name: 'Switch-Access-01',
                role: 'Switch L2',
                icon: '🔀',
                telemetry:
                  'show running-config | include snooping|arp inspection\n  ip dhcp snooping\n  ip dhcp snooping vlan 10\n  ip arp inspection vlan 1\n\nshow ip dhcp snooping binding\n  Total bindings (VLAN 10): 18 entradas válidas\n\nshow ip arp inspection statistics vlan 10\n  DAI NOT ENABLED on VLAN 10'
              },
              {
                name: 'Sensor-SOC-L2',
                role: 'Monitoramento ARP',
                icon: '🚨',
                telemetry:
                  'ALERTA MITM (VLAN 10): Gratuitous ARP forjado recebido na porta Fa0/4\n  Claiming IP 10.10.10.1 (Gateway) -> MAC do atacante AA:BB:CC:DE:AD:01'
              }
            ],
            layerOptions: ['Camada 1 — Física', 'Camada 2 — Enlace (DAI / DHCP Snooping)', 'Camada 3 — Rede (BGP)', 'Camada 7 — Aplicação'],
            causeOptions: [
              'DAI foi habilitado erroneamente na VLAN 1 em vez da VLAN 10, deixando os usuários da VLAN 10 desprotegidos contra ARP Spoofing',
              'O DHCP Snooping está desativado na VLAN 10',
              'Faltou habilitar criptografia WEP no switch',
              'O atacante está usando TACACS+ na porta 49'
            ],
            actionOptions: [
              'Habilitar "ip arp inspection vlan 10" no Switch-Access-01 (alinhado à VLAN do DHCP Snooping) e verificar confiança apenas nos uplinks',
              'Desativar o DHCP Snooping na VLAN 10',
              'Configurar todas as portas de usuários como "ip arp inspection trust"',
              'Trocar o IP do gateway para 169.254.1.1'
            ],
            expected: {
              layer: 'Camada 2 — Enlace (DAI / DHCP Snooping)',
              cause: 'DAI foi habilitado erroneamente na VLAN 1 em vez da VLAN 10, deixando os usuários da VLAN 10 desprotegidos contra ARP Spoofing',
              action: 'Habilitar "ip arp inspection vlan 10" no Switch-Access-01 (alinhado à VLAN do DHCP Snooping) e verificar confiança apenas nos uplinks'
            }
          },
          {
            tabLabel: 'Incidente 02: Falha TACACS+',
            title: 'Switch-Core não autentica administradores no Servidor TACACS+ (TCP 49)',
            symptom:
              'Todas as tentativas de login SSH no Switch-Core falham no TACACS+ e caem no banco local, mesmo com conectividade IP funcionando entre o switch e o servidor.',
            devices: [
              {
                name: 'Switch-Core',
                role: 'NAS (IP 192.168.1.3)',
                icon: '🔀',
                telemetry:
                  'IP de gestão (SVI): 192.168.1.3/24\nTACACS+ Server configurado: 192.168.1.2 (TCP 49)\nShared Key: NetSec#2026\n> debug tacacs\n  TPLUS: Sending auth request to 192.168.1.2:49\n  TPLUS: Connection refused / rejected by server'
              },
              {
                name: 'Servidor-TACACS',
                role: 'AAA Server (IP 192.168.1.2)',
                icon: '🔐',
                telemetry:
                  'Server IP: 192.168.1.2 | Listening: TCP 49\nRegistered AAA Clients:\n  Name: Switch-Core | Client IP: 192.168.1.2 | Key: NetSec#2026\n\n[LOG ERROR] Packet dropped: source IP 192.168.1.3 is NOT an authorized AAA client!'
              }
            ],
            layerOptions: ['Camada 1 — Física', 'Camada 2 — Enlace', 'Camada 4 — Transporte', 'Camada 7 — Aplicação / Serviço AAA (TACACS+)'],
            causeOptions: [
              'No Servidor-TACACS, o Client IP cadastrado foi o próprio IP do servidor (192.168.1.2) em vez do IP do Switch-Core (192.168.1.3)',
              'O TACACS+ usa porta UDP 1812 e não TCP 49',
              'A senha compartilhada (Shared Key) está diferente entre os dois lados',
              'O cabo entre o switch e o servidor está desconectado'
            ],
            actionOptions: [
              'Corrigir o Client IP cadastrado no Servidor-TACACS para o IP do NAS Switch-Core (192.168.1.3)',
              'Mudar o protocolo do servidor de TCP 49 para UDP 67',
              'Desativar "aaa new-model" e abrir Telnet sem senha',
              'Alterar o IP do Switch-Core para 192.168.1.2 (gerando conflito)'
            ],
            expected: {
              layer: 'Camada 7 — Aplicação / Serviço AAA (TACACS+)',
              cause: 'No Servidor-TACACS, o Client IP cadastrado foi o próprio IP do servidor (192.168.1.2) em vez do IP do Switch-Core (192.168.1.3)',
              action: 'Corrigir o Client IP cadastrado no Servidor-TACACS para o IP do NAS Switch-Core (192.168.1.3)'
            }
          }
        ],
        hints: [
          'No Incidente 01, compare as duas linhas do Switch-Access-01: DHCP Snooping está na VLAN 10, mas o ARP Inspection está na VLAN 1!',
          'No Incidente 02, leia o log do Servidor-TACACS: ele rejeitou o IP 192.168.1.3 porque cadastraram 192.168.1.2 (o próprio IP do servidor) como Client IP.',
          'Em AAA, o "Client" (NAS) cadastrado no servidor é sempre o IP do Switch/Roteador/AP que consulta o servidor.'
        ],
        successMessage:
          'Ambos os incidentes resolvidos! Alinhar a VLAN do DAI com o DHCP Snooping e registrar o IP correto do NAS no servidor AAA são verificações essenciais em produção.'
      }
    ],

    exam: {
      passingScore: 7.0,
      questions: [
        {
          id: 'm5q1',
          topic: 'Segurança Wireless',
          question: 'Qual é o papel técnico do SAE (Simultaneous Authentication of Equals / Dragonfly) no padrão WPA3-Personal?',
          options: [
            'Substituir o endereço MAC dos smartphones.',
            'Realizar autenticação e troca de chaves resistente a ataques de dicionário offline, garantindo Forward Secrecy mesmo com senha compartilhada (passphrase).',
            'Desabilitar o broadcast do SSID para tornar o Wi-Fi invisível.',
            'Reduzir o tamanho da chave para 40 bits como no WEP.'
          ],
          correctIndex: 1,
          reference: 'Wi-Fi Alliance WPA3 Specification',
          explanation: 'O SAE (Dragonfly) usa a passphrase compartilhada em uma troca interativa que impede quebra offline de capturas de handshake e garante Forward Secrecy.'
        },
        {
          id: 'm5q2',
          topic: 'Segurança Wireless',
          question: 'Sobre ocultar o broadcast de SSID em uma rede Wi-Fi corporativa, qual avaliação técnica está correta?',
          options: [
            'Impede completamente ataques Evil Twin e captura de pacotes.',
            'É apenas segurança por obscuridade e NÃO protege a rede, pois o SSID continua visível em quadros de Probe Request e Association.',
            'Substitui a necessidade de WPA2/WPA3.',
            'Aumenta a velocidade do Wi-Fi 6 para 15 Gbps.'
          ],
          correctIndex: 1,
          reference: 'CompTIA Security+ / IEEE 802.11',
          explanation: 'Ferramentas comuns de sniffing capturam facilmente o SSID oculto quando clientes enviam Probe Requests ou se associam ao AP.'
        },
        {
          id: 'm5q3',
          topic: 'Segurança Wireless',
          question: 'Quais são os únicos três canais que NÃO se sobrepõem na faixa de 2.4 GHz (padrão mais adotado nas Américas/Brasil)?',
          options: [
            'Canais 1, 2 e 3.',
            'Canais 1, 6 e 11.',
            'Canais 2, 7 e 12.',
            'Canais 36, 40 e 44.'
          ],
          correctIndex: 1,
          reference: 'IEEE 802.11 RF Engineering',
          explanation: 'Cada canal de 20 MHz ocupa espaço adjacente na faixa de 2.4 GHz; apenas os canais 1, 6 e 11 não sofrem sobreposição de espectro entre si.'
        },
        {
          id: 'm5q4',
          topic: 'Segurança Wireless',
          question: 'Qual mecanismo obrigatório no WPA3 protege quadros de gerenciamento (como Deauthentication e Disassociation) contra falsificação?',
          options: [
            'TKIP',
            'PMF (Protected Management Frames — IEEE 802.11w)',
            'WEP-128',
            'Telnet Auth'
          ],
          correctIndex: 1,
          reference: 'IEEE 802.11w / WPA3 Specification',
          explanation: 'O PMF (802.11w) autentica quadros de gerenciamento, impedindo ataques triviais de Deauthentication Flood.'
        },
        {
          id: 'm5q5',
          topic: 'AAA — RADIUS & TACACS+',
          question: 'Compare corretamente RADIUS (RFC 2865) e TACACS+ (RFC 8907) quanto a transporte, portas e separação das funções AAA:',
          options: [
            'RADIUS usa TCP 49 e separa os 3 As; TACACS+ usa UDP 1812/1813.',
            'RADIUS usa UDP 1812/1813 e combina Autenticação/Autorização (criptografando apenas a senha); TACACS+ usa TCP 49, separa os 3 As e permite autorização granular por comando CLI.',
            'Ambos rodam exclusivamente sobre ICMP.',
            'TACACS+ ainda não possui RFC e criptografa inclusive o cabeçalho TCP/IP.'
          ],
          correctIndex: 1,
          reference: 'RFC 2865 & RFC 8907',
          explanation: 'RADIUS (UDP 1812/1813) é ideal para acesso de usuários (802.1X/VPN). TACACS+ (TCP 49, RFC 8907) é ideal para administração CLI por separar AuthN, AuthZ por comando e Accounting.'
        },
        {
          id: 'm5q6',
          topic: 'AAA — RADIUS & TACACS+',
          question: 'Na configuração de autenticação AAA de um roteador Cisco ("aaa authentication login default group tacacs+ local"), qual é o papel da palavra-chave "local" ao final?',
          options: [
            'Bloquear todos os administradores permanentemente.',
            'Servir como método de contingência (fallback) usando a base local do equipamento apenas se o servidor TACACS+ ficar inacessível.',
            'Permitir login sem senha na porta console.',
            'Enviar senhas para o servidor DHCP.'
          ],
          correctIndex: 1,
          reference: 'Cisco IOS AAA Configuration Guide',
          explanation: 'O método "local" garante acesso emergencial apenas quando o servidor AAA não responde, evitando lockout administrativo.'
        },
        {
          id: 'm5q7',
          topic: 'AAA — IEEE 802.1X',
          question: 'Na arquitetura IEEE 802.1X (controle de acesso baseado em porta), quais são respectivamente o Supplicant, o Authenticator e o Authentication Server?',
          options: [
            'Roteador ISP, Cabo UTP e Servidor DNS.',
            'Dispositivo cliente (PC/Notebook), Switch ou Access Point, e Servidor RADIUS.',
            'Servidor Web, Firewall e Banco de Dados.',
            'Switch L2, Servidor DHCP e Browser.'
          ],
          correctIndex: 1,
          reference: 'IEEE 802.1X / CompTIA Security+',
          explanation: 'O Supplicant solicita acesso, o Authenticator (Switch/AP) mantém a porta bloqueada até a validação, e o Authentication Server (RADIUS) verifica as credenciais.'
        },
        {
          id: 'm5q8',
          topic: 'Segurança na Camada 2',
          question: 'Qual ataque na Camada 2 tenta saturar a tabela MAC (CAM) de um switch com milhares de endereços falsos para forçá-lo a inundar tráfego como um hub, e qual recurso o mitiga?',
          options: [
            'SYN Flood — mitigado por DNSSEC.',
            'MAC Flooding — mitigado por Port Security (limitando MACs por porta Access).',
            'SQL Injection — mitigado por BGP.',
            'Rogue DHCP — mitigado por WPA3.'
          ],
          correctIndex: 1,
          reference: 'Cisco CCNA Security',
          explanation: 'Port Security limita a quantidade máxima de endereços MAC aprendidos em uma porta Access, bloqueando ataques de MAC Flooding.'
        },
        {
          id: 'm5q9',
          topic: 'Segurança na Camada 2',
          question: 'No recurso DHCP Snooping em um switch Camada 2, quais portas devem receber o comando "ip dhcp snooping trust"?',
          options: [
            'Todas as portas onde os computadores dos funcionários estão ligados.',
            'Apenas as portas ligadas ao servidor DHCP legítimo (e os uplinks/trunks que levam até ele).',
            'Apenas portas em estado shutdown.',
            'Nenhuma porta deve ser trusted.'
          ],
          correctIndex: 1,
          reference: 'Cisco IOS DHCP Snooping',
          explanation: 'Por padrão todas as portas são Untrusted (bloqueiam DHCP Offer/ACK). Apenas portas confiáveis conectadas ao DHCP oficial devem receber "trust".'
        },
        {
          id: 'm5q10',
          topic: 'Segurança na Camada 2',
          question: 'Para que o Dynamic ARP Inspection (DAI) bloqueie corretamente ataques de ARP Spoofing na VLAN 20, qual pré-requisito é obrigatório?',
          options: [
            'Habilitar DAI apenas na VLAN 1 e desligar o DHCP Snooping.',
            'Habilitar DHCP Snooping e DAI na MESMA VLAN 20 (para que o DAI valide os pacotes ARP contra a Binding Table da VLAN 20).',
            'Configurar todas as portas da VLAN 20 em half-duplex.',
            'Desativar o protocolo ARP em todos os servidores.'
          ],
          correctIndex: 1,
          reference: 'Cisco IOS Dynamic ARP Inspection',
          explanation: 'O DAI valida o mapeamento IP↔MAC dos pacotes ARP consultando a DHCP Snooping Binding Table da mesma VLAN (ou ARP ACLs estáticas).'
        },
        {
          id: 'm5q11',
          topic: 'Segurança na Camada 2',
          question: 'Qual recurso de segurança de Spanning Tree coloca imediatamente uma porta de acesso (PortFast) em estado err-disabled caso ela receba um quadro BPDU inesperado?',
          options: [
            'BPDU Guard',
            'DHCP Relay',
            'NAT Overload',
            'Split Horizon'
          ],
          correctIndex: 0,
          reference: 'IEEE 802.1w / Cisco CCNA Security',
          explanation: 'BPDU Guard impede que switches não autorizados ou atacantes injetem BPDUs em portas de usuários para sequestrar a eleição de Root Bridge.'
        },
        {
          id: 'm5q12',
          topic: 'Segurança na Camada 2',
          question: 'No Port Security do Cisco IOS, qual é a diferença entre os modos de violação "protect", "restrict" e "shutdown"?',
          options: [
            'Todos derrubam a porta igualmente.',
            'Protect descarta quadros invasores silenciosamente; Restrict descarta e gera alerta/syslog + contador; Shutdown (padrão) desabilita a porta em estado err-disabled.',
            'Shutdown apenas envia um e-mail sem descartar pacotes.',
            'Restrict libera o tráfego do invasor durante 24 horas.'
          ],
          correctIndex: 1,
          reference: 'Cisco IOS Port Security',
          explanation: 'Protect descarta sem notificar; Restrict descarta + incrementa contador + gera syslog/SNMP; Shutdown (padrão) coloca a interface em err-disabled exigindo intervenção/errdisable recovery.'
        }
      ],
      questionsAlt: [
        {
          id: 'm5b1',
          topic: 'Segurança Wireless',
          question: 'Por que redes corporativas devem preferir WPA2/WPA3-Enterprise (802.1X + RADIUS) em vez de WPA2/WPA3-Personal (senha compartilhada)?',
          options: [
            'Porque o modo Enterprise dispensa qualquer servidor de autenticação.',
            'Porque cada colaborador recebe credencial ou certificado individual, permitindo revogação imediata sem trocar a senha de toda a empresa.',
            'Porque o modo Personal não suporta criptografia AES.',
            'Porque o modo Enterprise funciona apenas em 2.4 GHz.'
          ],
          correctIndex: 1,
          reference: 'IEEE 802.1X / Wi-Fi Alliance Enterprise',
          explanation: 'Com 802.1X/RADIUS, o acesso é individualizado e auditável; se um funcionário sair ou perder um notebook, basta revogar sua conta/certificado.'
        },
        {
          id: 'm5b2',
          topic: 'Segurança Wireless',
          question: 'Como ocorre um ataque "Evil Twin" em redes Wi-Fi e qual medida ajuda a mitigá-lo em ambientes corporativos?',
          options: [
            'Um atacante corta o cabo de fibra do roteador; mitigado com WEP.',
            'Um atacante cria um AP falso com o mesmo SSID legítimo para interceptar tráfego/credenciais; mitigado com 802.1X validando o certificado do servidor RADIUS.',
            'Dois switches trocam BPDUs; mitigado com DHCP Relay.',
            'Um roteador anuncia rota /32; mitigado com RIPv2.'
          ],
          correctIndex: 1,
          reference: 'CompTIA Security+ / IEEE 802.11',
          explanation: 'O Evil Twin imita o SSID corporativo; validar o certificado do servidor RADIUS (ex.: EAP-TLS ou PEAP com CA confiável) impede o cliente de entregar credenciais ao AP falso.'
        },
        {
          id: 'm5b3',
          topic: 'Segurança Wireless',
          question: 'Por que o protocolo WEP (Wired Equivalent Privacy) é considerado completamente inseguro e proibido em qualquer rede atual?',
          options: [
            'Porque usa chave AES de 256 bits lenta demais.',
            'Porque utiliza RC4 com Vetor de Inicialização (IV) curto de 24 bits, causando reuso frequente de keystream e quebra da chave em minutos.',
            'Porque exige certificados X.509 em todos os celulares.',
            'Porque opera exclusivamente na faixa de 6 GHz.'
          ],
          correctIndex: 1,
          reference: 'IEEE 802.11i / CompTIA Security+',
          explanation: 'O IV de 24 bits do WEP repete-se rapidamente em redes ativas, permitindo que ferramentas automatizadas recuperem a chave WEP em poucos minutos.'
        },
        {
          id: 'm5b4',
          topic: 'Segurança Wireless',
          question: 'Qual é a taxa PHY máxima teórica do padrão Wi-Fi 6 (IEEE 802.11ax) e qual suíte criptográfica é aplicada ao WPA3-Enterprise 192-bit?',
          options: [
            '54 Mbps; RC4-40.',
            '9.6 Gbps; AES-GCMP-256.',
            '100 Gbps; DES-56.',
            '11 Mbps; TKIP.'
          ],
          correctIndex: 1,
          reference: 'IEEE 802.11ax / Wi-Fi Alliance WPA3',
          explanation: 'O IEEE 802.11ax atinge até 9.6 Gbps teóricos (PHY), e o modo WPA3-Enterprise 192-bit utiliza AES-GCMP-256 (enquanto WPA3-Personal usa AES-CCMP-128).'
        },
        {
          id: 'm5b5',
          topic: 'AAA — RADIUS & TACACS+',
          question: 'Na tríade AAA, qual pilar é responsável por registrar o histórico de sessões, comandos executados e volume de tráfego para auditoria e forense?',
          options: [
            'Authentication (Autenticação)',
            'Authorization (Autorização)',
            'Accounting (Auditoria / Contabilização)',
            'ARP Inspection'
          ],
          correctIndex: 2,
          reference: 'RFC 2866 / RFC 8907',
          explanation: 'Accounting (3º A) gera a trilha de auditoria (início, fim, duração e comandos executados), essencial para conformidade e investigação de incidentes.'
        },
        {
          id: 'm5b6',
          topic: 'AAA — RADIUS & TACACS+',
          question: 'Em um servidor TACACS+ corporativo, qual endereço IP deve ser cadastrado como "Client IP" (NAS)?',
          options: [
            'O endereço IP do próprio servidor TACACS+.',
            'O endereço IP do equipamento de rede (Switch, Roteador ou Firewall) que enviará as consultas AAA ao servidor.',
            'O endereço de broadcast 255.255.255.255.',
            'O endereço MAC do computador do administrador.'
          ],
          correctIndex: 1,
          reference: 'RFC 8907 / Cisco IOS AAA',
          explanation: 'Na arquitetura AAA, o "Client" (NAS — Network Access Server) é o switch/roteador/AP que consulta o servidor TACACS+/RADIUS.'
        },
        {
          id: 'm5b7',
          topic: 'AAA — RADIUS & TACACS+',
          question: 'Qual parte de um pacote RADIUS tradicional (RFC 2865) é criptografada em trânsito, e qual é a alternativa moderna para proteger todo o tráfego RADIUS?',
          options: [
            'Apenas o atributo de senha (User-Password) é criptografado; a proteção completa moderna utiliza RadSec (RADIUS sobre TLS).',
            'O RADIUS criptografa 100% do cabeçalho IP e UDP nativamente.',
            'O RADIUS envia a senha em texto claro sem nenhum segredo compartilhado.',
            'O RADIUS utiliza apenas SSL 2.0.'
          ],
          correctIndex: 0,
          reference: 'RFC 2865 / RFC 6614 (RadSec)',
          explanation: 'O RADIUS clássico (UDP 1812) criptografa somente a senha; o padrão RadSec (RFC 6614, TCP 2083) encapsula todo o protocolo em TLS.'
        },
        {
          id: 'm5b8',
          topic: 'Segurança na Camada 2',
          question: 'Qual ataque de Camada 2 tenta esgotar todas as faixas de IPs disponíveis de um servidor DHCP enviando milhares de requisições DHCP Discover com MACs falsificados?',
          options: [
            'DHCP Starvation (mitigado com DHCP Snooping limit rate e Port Security).',
            'BGP Hijacking.',
            'SQL Injection.',
            'DNS Zone Transfer.'
          ],
          correctIndex: 0,
          reference: 'Cisco CCNA Security / Camada 2',
          explanation: 'No DHCP Starvation o atacante consome todo o pool DHCP; limitar a taxa de pacotes DHCP por porta (limit rate) e limitar MACs com Port Security neutraliza o ataque.'
        },
        {
          id: 'm5b9',
          topic: 'Segurança na Camada 2',
          question: 'Qual é o pré-requisito de configuração de interface no Cisco IOS antes de habilitar "switchport port-security" em uma porta de usuário?',
          options: [
            'Configurar a porta como "switchport mode dynamic auto".',
            'Fixar explicitamente a porta como "switchport mode access".',
            'Desligar o Spanning Tree globalmente.',
            'Configurar um endereço IPv6 na porta L2.'
          ],
          correctIndex: 1,
          reference: 'Cisco IOS Port Security',
          explanation: 'Port Security não pode ser habilitado em portas em modo dinâmico (DTP); a interface precisa estar estaticamente configurada como Access.'
        },
        {
          id: 'm5b10',
          topic: 'Segurança na Camada 2',
          question: 'Quais medidas combinadas mitigam ataques de VLAN Hopping (Switch Spoofing e Double Tagging) em switches corporativos?',
          options: [
            'Deixar todas as portas em Dynamic Desirable e manter a Native VLAN na VLAN 1.',
            'Fixar portas de usuários como Access, desativar DTP (switchport nonegotiate), alterar a Native VLAN para uma VLAN dedicada não usada e desligar portas ociosas em VLAN blackhole.',
            'Habilitar Telnet e desativar Port Security.',
            'Remover todas as tags 802.1Q dos enlaces entre switches.'
          ],
          correctIndex: 1,
          reference: 'Cisco CCNA Security Best Practices',
          explanation: 'Desativar DTP impede negociação maliciosa de Trunk (Switch Spoofing), e mudar a Native VLAN da VLAN 1 impede ataques de Double Tagging.'
        },
        {
          id: 'm5b11',
          topic: 'Segurança na Camada 2',
          question: 'Qual tabela dinâmica construída pelo DHCP Snooping serve de base confiável (IP ↔ MAC ↔ Porta ↔ VLAN) para o funcionamento do Dynamic ARP Inspection (DAI)?',
          options: [
            'Tabela de rotas BGP.',
            'DHCP Snooping Binding Table.',
            'Cache DNS local.',
            'Tabela de estados NAT.'
          ],
          correctIndex: 1,
          reference: 'Cisco IOS DHCP Snooping & DAI',
          explanation: 'O DHCP Snooping registra cada concessão legítima na Binding Table; o DAI consulta essa tabela na mesma VLAN para validar pacotes ARP e descartar falsificações.'
        },
        {
          id: 'm5b12',
          topic: 'AAA — IEEE 802.1X',
          question: 'Na autenticação IEEE 802.1X em uma porta de switch cabeada, qual protocolo encapsula as mensagens EAP entre o computador cliente (Supplicant) e o Switch (Authenticator)?',
          options: [
            'EAPOL (EAP over LAN)',
            'ICMPv6',
            'SMTP',
            'RIPv2'
          ],
          correctIndex: 0,
          reference: 'IEEE 802.1X',
          explanation: 'O Supplicant e o Authenticator comunicam-se na Camada 2 usando EAPOL (EAP over LAN); o Authenticator então encaminha as credenciais ao servidor RADIUS.'
        }
      ]
    }
  };

  window.NetSecPlatform.registerModule(module05);
})();
