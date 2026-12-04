(function () {
  'use strict';

  const module01 = {
    id: 'mod01-fundamentos-redes',
    phaseId: 'fase-01',
    code: 'MÓDULO 01',
    shortTitle: 'Fundamentos de Redes',
    title: 'Fundamentos de Redes, Modelos OSI/TCP-IP, Dispositivos e Meios',
    unitScope: 'OSI, TCP/IP & Camada Física',
    description:
      'Construa a base sólida de redes de comunicação: origem da Internet, classificações (LAN, WAN, MAN, WLAN, PAN, SAN), modelos OSI (7 camadas) e TCP/IP (4 camadas), encapsulamento real de quadros/pacotes, dispositivos intermediários e meios físicos de transmissão.',

    osiReference: [
      {
        num: 7,
        name: 'Aplicação (Application)',
        tcpip: 'Aplicação',
        pdu: 'Dados (Data)',
        addressing: 'URLs, Nomes de Domínio (DNS)',
        protocols: 'HTTP, HTTPS, DNS, SMTP, IMAP, POP3, SSH, FTP, DHCP',
        devices: 'Hosts finais (Navegadores, Servidores Web/Email, Firewalls L7/WAF)',
        summary: 'Fornece a interface e os protocolos de comunicação direta entre os softwares do usuário e a rede.'
      },
      {
        num: 6,
        name: 'Apresentação (Presentation)',
        tcpip: 'Aplicação',
        pdu: 'Dados (Data)',
        addressing: '— (Formatos e codificação)',
        protocols: 'TLS/SSL (criptografia), UTF-8, ASCII, JPEG, JSON, GZIP',
        devices: 'Sistemas operacionais e bibliotecas de aplicação em hosts',
        summary: 'Responsável pela tradução de formatos, compressão e criptografia dos dados antes do envio ou entrega à aplicação.'
      },
      {
        num: 5,
        name: 'Sessão (Session)',
        tcpip: 'Aplicação',
        pdu: 'Dados (Data)',
        addressing: 'IDs de sessão / tokens',
        protocols: 'NetBIOS, RPC, PPTP, controle de diálogo SIP',
        devices: 'Hosts finais e gateways de sessão',
        summary: 'Estabelece, gerencia, sincroniza e encerra sessões de comunicação (diálogos) entre aplicações em dispositivos distintos.'
      },
      {
        num: 4,
        name: 'Transporte (Transport)',
        tcpip: 'Transporte',
        pdu: 'Segmento (TCP) / Datagrama (UDP)',
        addressing: 'Portas lógicas (0 a 65535 — IANA)',
        protocols: 'TCP (RFC 9293 / 793), UDP (RFC 768)',
        devices: 'Hosts finais, Firewalls Stateful, Balanceadores L4',
        summary: 'Garante a comunicação fim a fim entre processos. O TCP oferece entrega confiável e ordenada; o UDP oferece entrega rápida sem conexão.'
      },
      {
        num: 3,
        name: 'Rede (Network)',
        tcpip: 'Internet (ou Rede)',
        pdu: 'Pacote (Packet)',
        addressing: 'Endereço IP (IPv4 32 bits / IPv6 128 bits)',
        protocols: 'IPv4 (RFC 791), IPv6, ICMP, OSPF, BGP, RIP',
        devices: 'Roteadores, Switches Camada 3 (Multilayer)',
        summary: 'Fornece endereçamento lógico hierárquico e executa o roteamento (escolha do melhor caminho) entre redes distintas.'
      },
      {
        num: 2,
        name: 'Enlace de Dados (Data Link)',
        tcpip: 'Acesso à Rede',
        pdu: 'Quadro (Frame)',
        addressing: 'Endereço físico MAC (48 bits / 6 bytes hex)',
        protocols: 'Ethernet (IEEE 802.3), Wi-Fi (IEEE 802.11), PPP, ARP (interface L2/L3)',
        devices: 'Switch Camada 2, Access Point, Placa de Rede (NIC)',
        summary: 'Controla o acesso ao meio físico, realiza entrega salto a salto na LAN via MAC e detecta erros no quadro (FCS/CRC-32).'
      },
      {
        num: 1,
        name: 'Física (Physical)',
        tcpip: 'Acesso à Rede',
        pdu: 'Bits (0 e 1)',
        addressing: '— (Sinais físicos)',
        protocols: 'TIA/EIA-568, 1000BASE-T, 10GBASE-SR/LR, sinais RF',
        devices: 'Cabos UTP/STP, Fibra Óptica, Conectores RJ-45/LC, Antenas, Repetidores/Hubs',
        summary: 'Converte os bits em impulsos elétricos (cobre), pulsos de luz (fibra óptica) ou ondas eletromagnéticas (wireless).'
      }
    ],

    studySections: [
      {
        title: 'Unidade 01 — Fundamentos e Classificação de Redes',
        source: 'Referências: RFCs IETF • IEEE 802 • Tanenbaum / Kurose / Peterson & Davie',
        cards: [
          {
            heading: 'Definição e Generalidade',
            body: 'Uma rede de comunicação interliga dois ou mais dispositivos para trocar dados e compartilhar recursos. Segundo Peterson e Davie, a característica fundamental é a generalidade (hardware de propósito geral, não restrito a um único serviço).'
          },
          {
            heading: 'ARPANET e Comutação de Pacotes',
            body: 'Iniciada pela DARPA no fim dos anos 1960 (4 universidades em 1969), a ARPANET usava comutação de pacotes para tolerar falhas parciais. Em 1983, adotou oficialmente o TCP/IP. No Brasil, a Internet acadêmica começou em 1989 e a RNP estruturou o backbone nacional.'
          },
          {
            heading: 'Internet vs. internetworking',
            body: 'Internet (com "I" maiúsculo) é a rede global pública com gestão descentralizada (IETF, ICANN/IANA, IAB; no Brasil, CGI.br). Já "internet" (minúsculo) ou internetworking designa qualquer interligação privada de redes usando TCP/IP.'
          },
          {
            heading: 'Classificação Geográfica e Funcional',
            body: 'LAN (rede local; termina na interface do roteador/gateway), WAN (longa distância, ex.: Internet), MAN (metropolitana), WLAN (LAN sem fio, Wi-Fi), PAN (Personal Area Network, curta distância, ex.: Bluetooth) e SAN (Storage Area Network, alta velocidade em data centers).'
          }
        ]
      },
      {
        title: 'Unidade 02 — Arquiteturas OSI, TCP/IP e Encapsulamento',
        source: 'Referências: ISO/IEC 7498-1 • RFC 1122 / 791 / 9293 / 768',
        cards: [
          {
            heading: 'Camadas, Interfaces e Primitivas',
            body: 'Arquiteturas em camadas substituíram sistemas monolíticos e permitem interoperabilidade entre fabricantes. Cada camada (N) usa serviços da camada inferior (N-1) e oferece serviços à superior (N+1) por meio de primitivas na interface.'
          },
          {
            heading: 'Encapsulamento e Desencapsulamento',
            body: 'Na origem, cada camada adiciona seu cabeçalho (e a L2 adiciona o trailer FCS): Dados → Segmento (TCP) → Pacote (IP) → Quadro (MAC) → Bits. No destino, cada camada remove seu cabeçalho na ordem inversa até entregar o dado original.'
          },
          {
            heading: 'Regra de Ouro: MAC vs. IP em Redes Remotas',
            body: 'O endereço IP de destino sempre aponta para o host final remoto. Já o endereço MAC de destino só tem validade dentro da LAN: se o destino estiver em outra rede, o host coloca no quadro o MAC do Default Gateway (roteador).'
          },
          {
            heading: 'Portas de Transporte (IANA)',
            body: 'Portas identificam a aplicação dentro do host. O cliente usa uma porta efêmera de origem (ex.: 49380) e aponta para a porta bem conhecida do servidor (ex.: HTTP = TCP 80, HTTPS = TCP 443, SSH = TCP 22, DNS = UDP/TCP 53).'
          }
        ]
      },
      {
        title: 'Unidade 03 — Dispositivos de Rede e Meios de Transmissão',
        source: 'Referências: IEEE 802.3 • IEEE 802.11 • TIA/EIA-568',
        cards: [
          {
            heading: 'Os 3 Meios de Transmissão',
            body: '1) Cabos metálicos (par trançado UTP/RJ-45): impulsos elétricos, baixo custo, limite padrão de 100m, sensível a EMI. 2) Fibra óptica: pulsos de luz, longas distâncias, alta banda, imune a EMI. 3) Wireless: ondas eletromagnéticas (RF — Wi-Fi, Bluetooth).'
          },
          {
            heading: 'Dispositivos Finais (Hosts)',
            body: 'Estão na origem e no destino da comunicação (PCs, servidores, smartphones, IoT). Um mesmo host pode atuar como cliente (requisita serviço) e servidor (fornece serviço) simultaneamente.'
          },
          {
            heading: 'Switch Camada 2 vs. Switch Camada 3',
            body: 'Switch L2 encaminha quadros na LAN usando endereços MAC e forma topologia física estrela. Switch L3 (multilayer) executa todas as funções L2 e também roteia pacotes IP entre sub-redes/VLANs (podendo oferecer DHCP).'
          },
          {
            heading: 'Roteador, Access Point e Roteador Wireless',
            body: 'Roteador (L3) interliga redes distintas e escolhe o melhor caminho. Access Point (AP) liga dispositivos sem fio à LAN cabeada (normalmente conectado a um switch). Roteador Wireless integra roteamento + Wi-Fi + DHCP + firewall.'
          }
        ]
      },
      {
        title: 'Visão de Mercado & Cibersegurança (CCNA, Network+ e SOC L1)',
        source: 'Padrões de Mercado: RFC 826 / 9293 / 6335 + IEEE 802.3 + TIA/EIA-568 + Prática SOC',
        cards: [
          {
            heading: 'Cabeamento Real: Cat5e, Cat6, Cat6a e Fibra SMF/MMF',
            body: 'Cobre UTP: Cat5e (1 Gbps até 100m), Cat6 (1 Gbps até 100m / 10 Gbps até 55m), Cat6a (10 Gbps até 100m). Pinagem TIA/EIA-568A/B (Auto-MDIX ajusta TX/RX automaticamente). Fibra Multimodo (MMF, LED/VCSEL): curtas distâncias em data centers (~300–550m). Fibra Monomodo (SMF, laser): quilômetros em WAN/MAN.'
          },
          {
            heading: 'Domínio de Colisão vs. Domínio de Broadcast',
            body: 'Conceito clássico de entrevistas e CCNA: Hub (L1) cria 1 único domínio de colisão e 1 de broadcast. Switch L2 isola o domínio de colisão por porta (Full-Duplex), mas mantém 1 domínio de broadcast (separável por VLAN). Roteador (L3) separa domínios de broadcast.'
          },
          {
            heading: 'TCP 3-Way Handshake, TTL e Faixas de Portas IANA',
            body: 'Conexões TCP iniciam com SYN → SYN-ACK → ACK (base de varreduras nmap -sS e ataques SYN Flood). O campo IP TTL evita loops infinitos e permite mapeamento de saltos (traceroute). Portas IANA: 0–1023 (Bem Conhecidas), 1024–49151 (Registradas), 49152–65535 (Efêmeras/Dinâmicas).'
          },
          {
            heading: 'Superfície de Ataque por Camada OSI (Visão Cyber)',
            body: 'L1: corte de cabo, jamming RF, wiretapping. L2: ARP Spoofing/MITM (ARP não tem autenticação) e MAC Flooding. L3: IP Spoofing, ICMP Flood e sequestro de rotas. L4: SYN Flood e Port Scanning. L7: HTTP sem criptografia (sniffing de credenciais), DNS Spoofing e exploração de serviços.'
          }
        ]
      }
    ],

    labs: [
      /* ==================== LAB 1.1 (BÁSICO) ==================== */
      {
        id: 'lab-1-1',
        code: 'LAB 1.1',
        difficulty: 'Básico',
        type: 'cable-connect',
        source: 'Topologia LAN / WLAN / WAN • IEEE 802.3 & 802.11',
        title: 'Montagem de Rede Corporativa (LAN Estrela + WLAN + WAN)',
        summary: 'Conecte dispositivos finais, Switch L2, Access Point e Roteador de Borda usando o meio físico correto para cada enlace.',
        instructions:
          'Você precisa estruturar a rede de um pequeno escritório (topologia física estrela na LAN, cobertura Wi-Fi interna e saída para a Internet). Selecione o meio de transmissão correto e conecte todos os 6 enlaces obrigatórios:',
        requirements: [
          'Ligue Desktop-01 e Servidor-Web ao Switch-L2 via cabo metálico UTP (RJ-45).',
          'Ligue o Access-Point ao Switch-L2 via cabo UTP para levar a LAN cabeada ao rádio sem fio.',
          'Conecte o Smartphone-Corp ao Access-Point usando Sinal Wireless (Wi-Fi).',
          'Ligue o Switch-L2 ao Roteador-Borda (Gateway da LAN) via cabo UTP.',
          'Conecte o Roteador-Borda à nuvem Internet (WAN) usando Fibra Óptica de operadora.'
        ],
        mediaTools: [
          { id: 'utp', label: 'Cabo Metálico UTP (RJ-45)', shortLabel: 'UTP', color: '#3b82f6', dashed: false },
          { id: 'fiber', label: 'Fibra Óptica (Pulso de Luz)', shortLabel: 'FIBRA', color: '#f59e0b', dashed: false },
          { id: 'wifi', label: 'Sinal Wireless (Wi-Fi)', shortLabel: 'WI-FI', color: '#22d3ee', dashed: true }
        ],
        zones: [
          { x: 3, y: 6, w: 60, h: 88, label: 'LAN Corporativa (Topologia Estrela + WLAN)' },
          { x: 66, y: 18, w: 31, h: 64, label: 'Borda & WAN (Internet)' }
        ],
        nodes: [
          { id: 'pc1', label: 'Desktop-01', sub: 'Host Final (LAN)', icon: '🖥️', x: 14, y: 24 },
          { id: 'srv', label: 'Servidor-Web', sub: 'Host Servidor (LAN)', icon: '🗄️', x: 14, y: 55 },
          { id: 'phone', label: 'Smartphone-Corp', sub: 'Host Móvel (WLAN)', icon: '📱', x: 14, y: 82 },
          { id: 'ap', label: 'Access-Point', sub: 'Ponte Wi-Fi (L2)', icon: '📡', x: 38, y: 80 },
          { id: 'sw2', label: 'Switch-L2', sub: 'Comutador (L2)', icon: '🔀', x: 42, y: 42 },
          { id: 'rtr', label: 'Roteador-Borda', sub: 'Gateway (L3)', icon: '🌐', x: 73, y: 42 },
          { id: 'wan', label: 'Internet (WAN)', sub: 'Backbone Externo', icon: '☁️', x: 91, y: 42 }
        ],
        expectedLinks: [
          { from: 'pc1', to: 'sw2', medium: 'utp' },
          { from: 'srv', to: 'sw2', medium: 'utp' },
          { from: 'ap', to: 'sw2', medium: 'utp' },
          { from: 'phone', to: 'ap', medium: 'wifi' },
          { from: 'sw2', to: 'rtr', medium: 'utp' },
          { from: 'rtr', to: 'wan', medium: 'fiber' }
        ],
        hints: [
          'Em uma LAN com topologia física estrela, os hosts cabeados e o Access Point convergem para o Switch-L2 (e não diretamente para o roteador).',
          'O Access Point fornece apenas acesso sem fio (Wi-Fi) ao Smartphone e precisa de um cabo UTP ligado ao Switch-L2 para integrar os clientes móveis à LAN.',
          'A fronteira da LAN termina no Roteador-Borda (Gateway). Use UTP entre Switch-L2 e Roteador-Borda, e Fibra Óptica entre Roteador-Borda e Internet (WAN).'
        ],
        successMessage:
          'Topologia corporativa validada! O Switch-L2 centraliza a LAN em estrela, o AP estende a rede via Wi-Fi e o Roteador-Borda atua como Gateway L3 para a WAN.'
      },

      /* ==================== LAB 1.2 (BÁSICO) ==================== */
      {
        id: 'lab-1-2',
        code: 'LAB 1.2',
        difficulty: 'Básico',
        type: 'layer-match',
        source: 'ISO/IEC 7498-1 vs. RFC 1122',
        title: 'Patch Panel — Mapeamento OSI (7 Camadas) → TCP/IP (4 Camadas)',
        summary: 'Conecte os cabos de patch ligando cada uma das 7 camadas do Modelo OSI à camada equivalente na arquitetura TCP/IP.',
        instructions:
          'Conecte cada camada do Modelo de Referência OSI (coluna esquerda) à camada correspondente no Modelo TCP/IP (coluna direita). Atenção: múltiplas camadas OSI se conectam à mesma camada TCP/IP.',
        leftTitle: 'Modelo OSI (7 Camadas)',
        rightTitle: 'Modelo TCP/IP (4 Camadas)',
        oneToOne: false,
        leftItems: [
          { id: 'osi7', label: 'Camada 7 — Aplicação', sub: 'Interface com o usuário / serviços', expectedRight: 'tcp-app' },
          { id: 'osi6', label: 'Camada 6 — Apresentação', sub: 'Codificação, compressão, criptografia', expectedRight: 'tcp-app' },
          { id: 'osi5', label: 'Camada 5 — Sessão', sub: 'Controle de diálogo e sessões', expectedRight: 'tcp-app' },
          { id: 'osi4', label: 'Camada 4 — Transporte', sub: 'Comunicação fim a fim / portas', expectedRight: 'tcp-trans' },
          { id: 'osi3', label: 'Camada 3 — Rede', sub: 'Endereçamento lógico IP / roteamento', expectedRight: 'tcp-net' },
          { id: 'osi2', label: 'Camada 2 — Enlace', sub: 'Quadros / endereçamento físico MAC', expectedRight: 'tcp-access' },
          { id: 'osi1', label: 'Camada 1 — Física', sub: 'Bits / sinais elétricos, luz ou RF', expectedRight: 'tcp-access' }
        ],
        rightItems: [
          { id: 'tcp-app', label: 'Camada de Aplicação', sub: 'HTTP, DNS, SMTP, SSH, DHCP' },
          { id: 'tcp-trans', label: 'Camada de Transporte', sub: 'TCP, UDP' },
          { id: 'tcp-net', label: 'Camada Internet (Rede)', sub: 'IP, ICMP, OSPF, BGP' },
          { id: 'tcp-access', label: 'Camada de Acesso à Rede', sub: 'Ethernet, Wi-Fi, Drivers, Meio Físico' }
        ],
        hints: [
          'As camadas 3 (Rede) e 4 (Transporte) do modelo OSI possuem correspondência direta 1-para-1 no modelo TCP/IP.',
          'As três camadas superiores do modelo OSI (5, 6 e 7) são unificadas em uma única camada superior no TCP/IP.',
          'As duas camadas inferiores do modelo OSI (Física e Enlace) são mescladas na camada de Acesso à Rede no TCP/IP.'
        ],
        successMessage:
          'Mapeamento OSI ↔ TCP/IP perfeito! L5-L7 → Aplicação, L4 → Transporte, L3 → Internet (Rede), L1-L2 → Acesso à Rede.'
      },

      /* ==================== LAB 1.3 (INTERMEDIÁRIO) ==================== */
      {
        id: 'lab-1-3',
        code: 'LAB 1.3',
        difficulty: 'Intermediário',
        type: 'cable-connect',
        source: 'Meios Físicos • TIA/EIA-568 & IEEE 802.15',
        title: 'Engenharia de Meios Físicos (Distância, EMI, SAN e PAN)',
        summary: 'Escolha o meio de transmissão tecnicamente viável considerando atenuação (>100m), interferência eletromagnética (EMI), Data Center SAN e rede pessoal PAN.',
        instructions:
          'Um engenheiro de redes nunca escolhe cabos por palpite. Analise a distância, o ambiente físico e o tipo de rede descritos nos requisitos abaixo e conecte os 5 enlaces:',
        requirements: [
          'Backbone entre Prédio A (Switch-L3) e Prédio B (Switch-L2): distância de 350 metros em área externa.',
          'Enlace entre Switch-L2 (Prédio B) e Estação-Chão-Fábrica: distância de 40 metros passando ao lado de motores industriais com forte interferência eletromagnética (EMI).',
          'Enlace interno no rack entre Switch-L3 (Prédio A) e Servidor-BD: distância de 15 metros em sala climatizada sem EMI (priorize custo-benefício padrão).',
          'Rede SAN (Storage Area Network) dedicada entre Servidor-BD e Storage-RAID: exige altíssima velocidade e baixa latência em data center.',
          'Rede PAN (Personal Area Network) entre Smartphone-Técnico e Sensor-IoT: distância de 2 metros ponto a ponto.'
        ],
        mediaTools: [
          { id: 'utp', label: 'Cabo UTP (Cobre • até 100m)', shortLabel: 'UTP', color: '#3b82f6', dashed: false },
          { id: 'fiber', label: 'Fibra Óptica (Longa dist. / Imune EMI)', shortLabel: 'FIBRA', color: '#f59e0b', dashed: false },
          { id: 'wifi', label: 'Wi-Fi (WLAN 802.11)', shortLabel: 'WI-FI', color: '#22d3ee', dashed: true },
          { id: 'bt', label: 'Bluetooth (PAN 802.15)', shortLabel: 'BLUETOOTH', color: '#a855f7', dashed: true }
        ],
        zones: [
          { x: 3, y: 6, w: 46, h: 52, label: 'Prédio A & Data Center (SAN)' },
          { x: 52, y: 6, w: 45, h: 52, label: 'Prédio B — 350m de distância (Área Industrial / EMI)' },
          { x: 24, y: 64, w: 52, h: 30, label: 'Manutenção Local — Distância 2m (PAN)' }
        ],
        nodes: [
          { id: 'sw3', label: 'Switch-L3 (Prédio A)', sub: 'Core Prédio A', icon: '⚡', x: 38, y: 28 },
          { id: 'srvdb', label: 'Servidor-BD', sub: '15m do Switch-L3', icon: '🗄️', x: 14, y: 24 },
          { id: 'san', label: 'Storage-RAID (SAN)', sub: 'Array Armazenamento', icon: '💾', x: 14, y: 47 },
          { id: 'sw2b', label: 'Switch-L2 (Prédio B)', sub: '350m do Prédio A', icon: '🔀', x: 64, y: 28 },
          { id: 'ind', label: 'Estação-Fábrica', sub: '40m • Alta EMI', icon: '🏭', x: 87, y: 28 },
          { id: 'tech', label: 'Smartphone-Técnico', sub: 'Dispositivo Móvel', icon: '📱', x: 38, y: 80 },
          { id: 'iot', label: 'Sensor-IoT', sub: '2m • Baixo consumo', icon: '📟', x: 63, y: 80 }
        ],
        expectedLinks: [
          { from: 'sw3', to: 'sw2b', medium: 'fiber' },
          { from: 'sw2b', to: 'ind', medium: 'fiber' },
          { from: 'sw3', to: 'srvdb', medium: 'utp' },
          { from: 'srvdb', to: 'san', medium: 'fiber' },
          { from: 'tech', to: 'iot', medium: 'bt' }
        ],
        hints: [
          'O padrão TIA/EIA-568 limita cabos metálicos UTP a 100 metros. Além disso, cabos UTP sofrem forte degradação sob interferência eletromagnética (EMI) por transmitirem impulsos elétricos.',
          'A Fibra Óptica usa pulsos de luz: vence facilmente 350m entre prédios, é totalmente imune à EMI de motores industriais e é o padrão de alta velocidade em redes SAN.',
          'Use UTP apenas no enlace curto de 15m dentro do rack climatizado (Switch-L3 ↔ Servidor-BD) e Bluetooth na conexão PAN de 2 metros (Smartphone ↔ Sensor-IoT).'
        ],
        successMessage:
          'Excelente decisão de engenharia! Você respeitou o limite de 100m do UTP, eliminou risco de EMI com Fibra Óptica, aplicou óptica na SAN e Bluetooth na PAN.'
      },

      /* ==================== LAB 1.4 (INTERMEDIÁRIO) ==================== */
      {
        id: 'lab-1-4',
        code: 'LAB 1.4',
        difficulty: 'Intermediário',
        type: 'layer-match',
        source: 'Arquitetura em Camadas • RFCs & IEEE',
        title: 'Patch Panel — Protocolos, PDUs e Dispositivos por Camada',
        summary: 'Associe corretamente cada conjunto real de protocolos, PDUs e equipamentos à sua camada de atuação no modelo OSI.',
        instructions:
          'Conecte cada elemento técnico da esquerda ao nível correto de atuação no Modelo OSI à direita. Observe com atenção a diferença entre protocolos de Transporte e de Aplicação.',
        leftTitle: 'Protocolos, PDUs e Equipamentos',
        rightTitle: 'Nível de Atuação no Modelo OSI',
        oneToOne: true,
        leftItems: [
          { id: 'el-l7', label: 'HTTP, DNS, SMTP, SSH, DHCP', sub: 'Serviços ao usuário final', expectedRight: 'lvl-7' },
          { id: 'el-l4', label: 'TCP, UDP, Portas (80, 443), Segmento', sub: 'Entrega fim a fim / confiabilidade', expectedRight: 'lvl-4' },
          { id: 'el-l3', label: 'Roteador, Endereço IP, Pacote, OSPF', sub: 'Interligação e roteamento entre redes', expectedRight: 'lvl-3' },
          { id: 'el-l23', label: 'Switch Multilayer (Sub-redes + MAC)', sub: 'Comutação L2 + Roteamento IP', expectedRight: 'lvl-23' },
          { id: 'el-l2', label: 'Switch L2, Endereço MAC, Quadro, Ethernet', sub: 'Entrega local na LAN + FCS', expectedRight: 'lvl-2' },
          { id: 'el-l1', label: 'Bits, Cabo UTP, Fibra Óptica, Sinais RF', sub: 'Transmissão bruta no meio físico', expectedRight: 'lvl-1' }
        ],
        rightItems: [
          { id: 'lvl-1', label: 'Camada 1 — Física', sub: 'Impulsos elétricos, luz, ondas' },
          { id: 'lvl-2', label: 'Camada 2 — Enlace (Data Link)', sub: 'Comutação local por endereço físico' },
          { id: 'lvl-23', label: 'Camadas 2 e 3 (Switch Camada 3)', sub: 'Opera tanto com MAC quanto com IP' },
          { id: 'lvl-3', label: 'Camada 3 — Rede', sub: 'Endereçamento lógico e melhor rota' },
          { id: 'lvl-4', label: 'Camada 4 — Transporte', sub: 'Multiplexação por portas lógicas' },
          { id: 'lvl-7', label: 'Camada 7 — Aplicação', sub: 'Protocolos de software do usuário' }
        ],
        hints: [
          'Cuidado comum em provas: DNS e SMTP NÃO são da Camada de Transporte. Na Camada 4 operam protocolos de transporte como TCP e UDP.',
          'Relacione as PDUs corretamente: Bits = L1, Quadro (Frame) = L2, Pacote (Packet) = L3, Segmento = L4.',
          'O Switch L2 opera exclusivamente na Camada 2 (MAC), o Roteador na Camada 3 (IP) e o Switch Multilayer combina as Camadas 2 e 3.'
        ],
        successMessage:
          'Classificação 100% precisa! Você dominou a separação exata entre Camada Física, Enlace, Rede, Transporte, Aplicação e Switches L3.'
      },

      /* ==================== LAB 1.5 (AVANÇADO) ==================== */
      {
        id: 'lab-1-5',
        code: 'LAB 1.5',
        difficulty: 'Avançado',
        type: 'packet-builder',
        source: 'Encapsulamento Real (Wireshark / CCNA)',
        title: 'Encapsulamento Real — Tráfego na Mesma LAN vs. Rede Remota',
        summary: 'Monte a estrutura de cabeçalhos de um quadro Ethernet e configure os endereços MAC, IP e Portas tanto para comunicação local quanto para tráfego roteado pela Internet.',
        instructions:
          'Complete os DOIS cenários (Cenário A e Cenário B nas abas abaixo). Em ambos, monte a ordem correta do encapsulamento no fio (da borda externa L2 até o trailer FCS) e preencha os campos exatos do quadro quando ele sai da placa de rede do Notebook.',
        scenarios: [
          {
            id: 'sc-local',
            tabLabel: 'Cenário A: Mesma LAN (HTTP)',
            title: 'Requisição HTTP para servidor dentro da mesma LAN (192.168.1.0/24)',
            context:
              'O Notebook (porta efêmera 49380) acessa a página interna http://192.168.1.2 hospedada no Servidor Web da mesma rede local, passando por um Switch L2.',
            devices: [
              { name: 'Notebook (Origem)', specs: ['IP: 192.168.1.10', 'MAC: 00:0A:41:24:9C:05', 'Porta Origem: 49380'] },
              { name: 'Switch-L2', specs: ['Camada 2 (Enlace)', 'Encaminha via MAC', 'Não altera MAC nem IP'] },
              { name: 'Servidor-Web (Destino)', specs: ['IP: 192.168.1.2', 'MAC: 00:90:2B:52:19:18', 'Serviço: HTTP'] }
            ],
            orderTokens: [
              { id: 'l4', label: 'Cabeçalho L4 (TCP)' },
              { id: 'fcs', label: 'Trailer L2 (FCS/CRC)' },
              { id: 'l2', label: 'Cabeçalho L2 (MAC)' },
              { id: 'data', label: 'Dados L7 (HTTP Request)' },
              { id: 'l3', label: 'Cabeçalho L3 (IP)' }
            ],
            expectedOrder: ['l2', 'l3', 'l4', 'data', 'fcs'],
            fields: [
              {
                id: 'srcMac',
                label: 'MAC de Origem (L2)',
                options: ['00:0A:41:24:9C:05', '00:90:2B:52:19:18', 'D4:CA:6D:00:00:01'],
                expected: '00:0A:41:24:9C:05'
              },
              {
                id: 'dstMac',
                label: 'MAC de Destino (L2)',
                options: ['00:0A:41:24:9C:05', '00:90:2B:52:19:18', 'FF:FF:FF:FF:FF:FF'],
                expected: '00:90:2B:52:19:18'
              },
              {
                id: 'srcIp',
                label: 'IP de Origem (L3)',
                options: ['192.168.1.10', '192.168.1.2', '192.168.1.1'],
                expected: '192.168.1.10'
              },
              {
                id: 'dstIp',
                label: 'IP de Destino (L3)',
                options: ['192.168.1.10', '192.168.1.2', '203.0.113.50'],
                expected: '192.168.1.2'
              },
              {
                id: 'dstPort',
                label: 'Protocolo e Porta Destino (L4)',
                options: ['TCP / 80', 'TCP / 443', 'UDP / 53', 'TCP / 22'],
                expected: 'TCP / 80'
              },
              {
                id: 'pduL2',
                label: 'Nome da PDU na Camada 2',
                options: ['Segmento', 'Pacote', 'Quadro (Frame)', 'Bits'],
                expected: 'Quadro (Frame)'
              }
            ]
          },
          {
            id: 'sc-remote',
            tabLabel: 'Cenário B: Rede Remota (HTTPS)',
            title: 'Requisição HTTPS para servidor fora da LAN (passando pelo Gateway)',
            context:
              'Agora o mesmo Notebook (192.168.1.10) acessa https://203.0.113.50 na Internet. Atenção crítica: defina exatamente quais endereços L2 e L3 vão no quadro no momento em que ele sai do Notebook rumo ao Roteador!',
            devices: [
              { name: 'Notebook (Origem)', specs: ['IP: 192.168.1.10', 'MAC: 00:0A:41:24:9C:05', 'Gateway: 192.168.1.1'] },
              { name: 'Roteador (Default Gateway)', specs: ['IP LAN: 192.168.1.1', 'MAC LAN: D4:CA:6D:00:00:01', 'Roteia para a WAN'] },
              { name: 'Servidor Remoto (Internet)', specs: ['IP: 203.0.113.50', 'MAC Remoto: AA:BB:CC:11:22:33', 'Serviço: HTTPS'] }
            ],
            orderTokens: [
              { id: 'data', label: 'Dados L7 (HTTPS / TLS)' },
              { id: 'l3', label: 'Cabeçalho L3 (IP)' },
              { id: 'fcs', label: 'Trailer L2 (FCS/CRC)' },
              { id: 'l4', label: 'Cabeçalho L4 (TCP)' },
              { id: 'l2', label: 'Cabeçalho L2 (MAC)' }
            ],
            expectedOrder: ['l2', 'l3', 'l4', 'data', 'fcs'],
            fields: [
              {
                id: 'srcMac',
                label: 'MAC de Origem (L2)',
                options: ['00:0A:41:24:9C:05', 'D4:CA:6D:00:00:01', 'AA:BB:CC:11:22:33'],
                expected: '00:0A:41:24:9C:05'
              },
              {
                id: 'dstMac',
                label: 'MAC de Destino (L2) ao sair do Notebook',
                options: ['AA:BB:CC:11:22:33', 'D4:CA:6D:00:00:01', '00:0A:41:24:9C:05'],
                expected: 'D4:CA:6D:00:00:01'
              },
              {
                id: 'srcIp',
                label: 'IP de Origem (L3)',
                options: ['192.168.1.10', '192.168.1.1', '203.0.113.50'],
                expected: '192.168.1.10'
              },
              {
                id: 'dstIp',
                label: 'IP de Destino (L3)',
                options: ['192.168.1.1', '203.0.113.50', '192.168.1.10'],
                expected: '203.0.113.50'
              },
              {
                id: 'dstPort',
                label: 'Protocolo e Porta Destino (L4)',
                options: ['TCP / 80', 'TCP / 443', 'UDP / 443', 'TCP / 25'],
                expected: 'TCP / 443'
              },
              {
                id: 'pduL3',
                label: 'Nome da PDU na Camada 3',
                options: ['Quadro (Frame)', 'Pacote (Packet)', 'Segmento', 'Datagrama'],
                expected: 'Pacote (Packet)'
              }
            ]
          }
        ],
        hints: [
          'A ordem física no cabo Ethernet encapsula de fora para dentro: primeiro Cabeçalho L2 (MAC), depois L3 (IP), depois L4 (TCP), depois os Dados da Aplicação e por fim o Trailer L2 (FCS/CRC) fechando o quadro.',
          'HTTP padrão usa TCP porta 80. HTTPS padrão usa TCP porta 443. A PDU da Camada 2 é Quadro (Frame) e a da Camada 3 é Pacote (Packet).',
          'Regra fundamental de roteamento: no Cenário B (rede remota), quadros L2 só existem na LAN! Por isso, o IP de Destino continua sendo o do servidor final (203.0.113.50), mas o MAC de Destino precisa ser o MAC do Default Gateway (D4:CA:6D:00:00:01).'
        ],
        successMessage:
          'Domínio avançado comprovado! Você encapsulou corretamente ambos os quadros e aplicou a regra de ouro de roteamento: IP ponta a ponta, MAC salto a salto (Gateway).'
      },

      /* ==================== LAB 1.6 (AVANÇADO) ==================== */
      {
        id: 'lab-1-6',
        code: 'LAB 1.6',
        difficulty: 'Avançado',
        type: 'troubleshoot',
        source: 'Diagnóstico OSI • Prática SOC/NOC',
        title: 'Incidente em Produção — Diagnóstico por Camadas OSI (2 Casos)',
        summary: 'Inspecione a telemetria real dos dispositivos no terminal, isole a camada OSI da falha e escolha a ação corretiva exata para dois incidentes corporativos.',
        instructions:
          'Você está de plantão no NOC/SOC. Resolva os 2 incidentes (abas abaixo): clique nos equipamentos para ler as saídas do terminal, identifique a camada OSI da causa raiz e registre o diagnóstico correto.',
        incidents: [
          {
            tabLabel: 'Incidente 01: Sem Internet',
            title: 'PC-Financeiro acessa a Intranet local, mas não alcança a Internet',
            symptom:
              'O analista financeiro abriu chamado: o sistema interno (Servidor-Intranet) abre normalmente, mas nenhum site externo ou ping para 8.8.8.8 funciona.',
            devices: [
              {
                name: 'PC-Financeiro',
                role: 'Host Final (Windows)',
                icon: '🖥️',
                telemetry:
                  'Interface eth0: UP (1000Mbps Full-Duplex)\nMAC Address:    54:EE:75:1A:22:09\nIPv4 Address:   192.168.10.25\nSubnet Mask:    255.255.255.0\nDefault Gateway: 192.168.10.254\n\n> ping 192.168.10.5 (Servidor-Intranet)\nReply from 192.168.10.5: bytes=32 time<1ms TTL=64\n\n> ping 8.8.8.8\nRequest timed out.\n> arp -a\n192.168.10.5    00-1B-44-11-3A-B7  dynamic\n192.168.10.254  incomplete (no response)'
              },
              {
                name: 'Switch-L2',
                role: 'Switch Acesso (L2)',
                icon: '🔀',
                telemetry:
                  'Port Gi0/1 (PC-Financeiro):   UP / Connected (0 CRC errors)\nPort Gi0/2 (Servidor-Intranet): UP / Connected (0 CRC errors)\nPort Gi0/24 (Roteador-Borda): UP / Connected (0 CRC errors)\n\nMAC Address Table:\nGi0/1  -> 54:EE:75:1A:22:09\nGi0/2  -> 00:1B:44:11:3A:B7\nGi0/24 -> D4:CA:6D:99:00:01'
              },
              {
                name: 'Roteador-Borda',
                role: 'Gateway da LAN (L3)',
                icon: '🌐',
                telemetry:
                  'Interface Gi0/0 (LAN): UP\n  IPv4 Address: 192.168.10.1 / 255.255.255.0\n  MAC Address:  D4:CA:6D:99:00:01\n\nInterface Gi0/1 (WAN): UP\n  IPv4 Address: 198.51.100.14\n  Ping 8.8.8.8: 100% success (12ms)'
              },
              {
                name: 'Servidor-Intranet',
                role: 'Host Servidor (LAN)',
                icon: '🗄️',
                telemetry:
                  'Interface eth0: UP (1000Mbps)\nIPv4 Address:   192.168.10.5 /24\nDefault Gateway: 192.168.10.1\nStatus HTTP:    Listening on TCP/80\nAcesso externo: OK (ping 8.8.8.8 -> 13ms)'
              }
            ],
            layerOptions: [
              'Camada 1 — Física',
              'Camada 2 — Enlace',
              'Camada 3 — Rede',
              'Camada 4 — Transporte',
              'Camada 7 — Aplicação'
            ],
            causeOptions: [
              'Cabo UTP rompido entre PC-Financeiro e Switch-L2',
              'Default Gateway configurado incorretamente no PC-Financeiro (aponta para IP inexistente)',
              'Bloqueio da porta TCP 80 no Servidor-Intranet',
              'Falha na interface WAN do Roteador-Borda'
            ],
            actionOptions: [
              'Trocar o cabo UTP do PC-Financeiro por Fibra Óptica',
              'Alterar o Default Gateway do PC-Financeiro de 192.168.10.254 para 192.168.10.1',
              'Reiniciar o Switch-L2 para limpar a tabela MAC',
              'Alterar o IP do Roteador-Borda para 8.8.8.8'
            ],
            expected: {
              layer: 'Camada 3 — Rede',
              cause: 'Default Gateway configurado incorretamente no PC-Financeiro (aponta para IP inexistente)',
              action: 'Alterar o Default Gateway do PC-Financeiro de 192.168.10.254 para 192.168.10.1'
            }
          },
          {
            tabLabel: 'Incidente 02: Galpão Offline',
            title: 'Novo galpão logístico não estabelece link estável com o Rack Principal',
            symptom:
              'Após a equipe terceirizada lançar o cabo até o galpão anexo, o switch remoto oscila constantemente e os quadros chegam corrompidos.',
            devices: [
              {
                name: 'Switch-Principal',
                role: 'Rack Matriz (L2)',
                icon: '🔀',
                telemetry:
                  'Interface Gi0/12 -> Uplink Galpão Anexo\nLink Status:  DOWN / FLAPPING\nMedium Type:  Copper UTP Cat6 (RJ-45)\nTDR Cable Test: Comprimento medido = 142 metros\nRx Errors:    48.920 CRC / Alignment Errors\nSignal Level: Severely Attenuated'
              },
              {
                name: 'Switch-Galpão',
                role: 'Switch Remoto (L2)',
                icon: '📦',
                telemetry:
                  'Power:        OK\nInterface Gi0/1 (Uplink Matriz): NO CARRIER / LINK DOWN\nPortas locais (PCs do galpão): UP (comunicação interna entre PCs do galpão OK)'
              },
              {
                name: 'Roteador-Matriz',
                role: 'Gateway Matriz (L3)',
                icon: '🌐',
                telemetry:
                  'CPU: 8% | Memória: 24%\nInterface LAN: UP (192.168.20.1/24)\nRotas ativas:  OK\nSem alertas de roteamento ou firewall.'
              },
              {
                name: 'PC-Expedição',
                role: 'Host no Galpão',
                icon: '💻',
                telemetry:
                  'IPv4 Address:    192.168.20.40/24\nDefault Gateway: 192.168.20.1\nPing para outro PC no galpão: OK (<1ms)\nPing para Gateway 192.168.20.1: Destination Host Unreachable'
              }
            ],
            layerOptions: [
              'Camada 1 — Física',
              'Camada 2 — Enlace',
              'Camada 3 — Rede',
              'Camada 4 — Transporte',
              'Camada 7 — Aplicação'
            ],
            causeOptions: [
              'Atenuação severa de sinal por exceder o limite de 100m do cabo metálico UTP (142m medidos)',
              'Gateway Padrão incorreto no PC-Expedição',
              'Conflito de endereços IP entre Switch-Principal e Roteador-Matriz',
              'Porta TCP 443 bloqueada no Switch-Galpão'
            ],
            actionOptions: [
              'Reconfigurar o IP do PC-Expedição para 192.168.20.1',
              'Substituir o enlace de 142m por Fibra Óptica (com transceivers/conversores adequados)',
              'Trocar o protocolo TCP por UDP nos computadores do galpão',
              'Substituir o Switch-Galpão por um cabo Bluetooth'
            ],
            expected: {
              layer: 'Camada 1 — Física',
              cause: 'Atenuação severa de sinal por exceder o limite de 100m do cabo metálico UTP (142m medidos)',
              action: 'Substituir o enlace de 142m por Fibra Óptica (com transceivers/conversores adequados)'
            }
          }
        ],
        hints: [
          'No Incidente 01, compare o campo "Default Gateway" do PC-Financeiro com o endereço IP da interface LAN do Roteador-Borda.',
          'No Incidente 02, observe o teste TDR na interface Gi0/12 do Switch-Principal: qual é o comprimento do cabo metálico UTP e qual é o limite máximo desse meio físico?',
          'Erro de Gateway / roteamento pertence à Camada 3 (Rede). Atenuação de sinal por distância acima de 100m em cabo UTP pertence à Camada 1 (Física) e exige Fibra Óptica.'
        ],
        successMessage:
          'Ambos os incidentes diagnosticados com precisão cirúrgica! Isolar a camada OSI pela telemetria é a habilidade central de um analista de Redes e Cibersegurança.'
      },

      /* ==================== LAB 1.7 (AVANÇADO — MERCADO & CYBER) ==================== */
      {
        id: 'lab-1-7',
        code: 'LAB 1.7',
        difficulty: 'Avançado',
        type: 'layer-match',
        source: 'Mercado Cyber • CCNA / Network+ / SOC L1',
        title: 'Patch Panel SOC — Ataques, Mecânicas Reais e Camadas OSI',
        summary: 'Conecte ataques reais, mecânicas de mercado (ARP, 3-Way Handshake, TTL, Domínio de Broadcast, SMF/MMF) e técnicas de diagnóstico às camadas OSI exatas onde ocorrem.',
        instructions:
          'Um profissional de cibersegurança identifica imediatamente em qual camada OSI um ataque ou mecanismo de rede opera. Conecte cada cenário real de mercado à sua camada OSI correspondente:',
        leftTitle: 'Mecânicas de Mercado & Vetores de Ataque',
        rightTitle: 'Camada OSI de Atuação',
        oneToOne: true,
        leftItems: [
          { id: 'cy-l1', label: 'Fibra Monomodo (SMF) vs. Multimodo (MMF), Jamming RF e Corte Físico', sub: 'Meio físico, sinal óptico e interferência de rádio', expectedRight: 'c-l1' },
          { id: 'cy-l2', label: 'ARP Spoofing (MITM), MAC Flooding e Separação de Domínio de Colisão', sub: 'Tabela CAM de switch e resolução IP → MAC na LAN', expectedRight: 'c-l2' },
          { id: 'cy-l3', label: 'Separação de Domínio de Broadcast, Campo TTL (traceroute) e IP Spoofing', sub: 'Roteamento entre redes e controle de saltos', expectedRight: 'c-l3' },
          { id: 'cy-l4', label: 'TCP 3-Way Handshake (SYN/SYN-ACK/ACK), SYN Flood e Port Scan (nmap)', sub: 'Estado de conexão e portas IANA (0–65535)', expectedRight: 'c-l4' },
          { id: 'cy-l6', label: 'Criptografia TLS/SSL e Codificação de Dados (UTF-8 / Base64)', sub: 'Proteção de confidencialidade e formato de dados', expectedRight: 'c-l6' },
          { id: 'cy-l7', label: 'Interceptação de Credenciais em HTTP Claro e DNS Spoofing', sub: 'Protocolos diretamente consumidos por aplicações', expectedRight: 'c-l7' }
        ],
        rightItems: [
          { id: 'c-l1', label: 'Camada 1 — Física', sub: 'Meios, conectores, luz, eletricidade e RF' },
          { id: 'c-l2', label: 'Camada 2 — Enlace', sub: 'Quadros, MAC, ARP na LAN e Switch L2' },
          { id: 'c-l3', label: 'Camada 3 — Rede', sub: 'Pacotes IP, roteadores e TTL' },
          { id: 'c-l4', label: 'Camada 4 — Transporte', sub: 'TCP/UDP, handshake e portas' },
          { id: 'c-l6', label: 'Camada 6 — Apresentação', sub: 'Criptografia, compressão e sintaxe' },
          { id: 'c-l7', label: 'Camada 7 — Aplicação', sub: 'HTTP, DNS, SMTP, SSH' }
        ],
        hints: [
          'Lembre-se: Jamming de rádio e especificação de fibra SMF/MMF lidam com o sinal físico (Camada 1). Já ARP Spoofing e MAC Flooding exploram endereços MAC e tabela CAM de switches (Camada 2).',
          'O campo TTL fica no cabeçalho IP e roteadores separam domínios de broadcast (Camada 3). Handshake SYN/SYN-ACK/ACK e varredura de portas pertencem ao TCP (Camada 4).',
          'No modelo OSI de 7 camadas, criptografia/codificação (TLS/UTF-8) é associada à Camada 6 (Apresentação), enquanto HTTP e DNS operam na Camada 7 (Aplicação).'
        ],
        successMessage:
          'Excelente! Você conectou a teoria do modelo OSI diretamente à realidade de defesa, análise de pacotes e segurança ofensiva/defensiva do mercado.'
      }
    ],

    exam: {
      passingScore: 7.0,
      questions: [
        {
          id: 'q1',
          topic: 'Fundamentos e Classificações',
          question: 'Em uma rede corporativa local (LAN) com vários switches, servidores e estações de trabalho, qual elemento determina tecnicamente onde termina a abrangência dessa LAN?',
          options: [
            'A interface do roteador (gateway) que interliga a rede local a outra rede.',
            'O primeiro switch de camada 2 encontrado no rack.',
            'O cabo de alimentação elétrica do servidor principal.',
            'O navegador web instalado nas estações de trabalho.'
          ],
          correctIndex: 0,
          reference: 'IEEE 802 / Cisco CCNA',
          explanation: 'Uma LAN termina na interface do roteador (gateway), que atua como fronteira de Camada 3 (domínio de broadcast) ligando a rede local a outras redes ou à Internet.'
        },
        {
          id: 'q2',
          topic: 'Fundamentos e Classificações',
          question: 'Assinale a alternativa que apresenta os significados tecnicamente corretos das siglas PAN e SAN segundo os padrões internacionais de redes:',
          options: [
            'PAN = Public Access Network; SAN = System Access Network.',
            'PAN = Personal Area Network; SAN = Storage Area Network.',
            'PAN = Personal Local Area Network; SAN = Storage Local Area Network.',
            'PAN = Private Area Network; SAN = Secure Area Network.'
          ],
          correctIndex: 1,
          reference: 'IEEE 802.15 / CompTIA Network+',
          explanation: 'PAN significa Personal Area Network (alcance pessoal, ex.: Bluetooth) e SAN significa Storage Area Network (rede dedicada de armazenamento em data centers). Não há a palavra "Local" nessas siglas.'
        },
        {
          id: 'q3',
          topic: 'Fundamentos e Classificações',
          question: 'Qual é a diferença técnica correta entre "Internet" (com inicial maiúscula) e "internet" / "internetworking" (com inicial minúscula), e quem gerencia regras e domínios .br no Brasil?',
          options: [
            'Não há diferença técnica; ambos são controlados exclusivamente pela Anatel.',
            'Internet (maiúsculo) é a rede mundial pública de gestão descentralizada; internet (minúsculo) é qualquer interligação genérica de redes via TCP/IP. No Brasil, o CGI.br define regras e o registro .br.',
            'Internet (maiúsculo) refere-se apenas à Web (HTTP); internet (minúsculo) refere-se apenas a redes Wi-Fi domésticas.',
            'Internet (maiúsculo) é privada de operadoras; o IETF controla diretamente todos os domínios .br.'
          ],
          correctIndex: 1,
          reference: 'IETF / ICANN / CGI.br',
          explanation: 'Internet (maiúsculo) é o nome próprio da rede global descentralizada (IETF, ICANN, IAB). internet/internetworking (minúsculo) indica qualquer conjunto de redes interligadas usando TCP/IP. No Brasil, o CGI.br atua sobre políticas e domínios .br.'
        },
        {
          id: 'q4',
          topic: 'Modelos OSI e TCP/IP',
          question: 'Por que a indústria migrou de arquiteturas monolíticas (anos 1960-1970) para arquiteturas em camadas como OSI e TCP/IP?',
          options: [
            'Para obrigar clientes a comprarem hardware e software do mesmo fabricante.',
            'Para eliminar a necessidade de endereçamento IP e MAC.',
            'Para garantir independência entre níveis de evolução e interoperabilidade entre equipamentos de fabricantes distintos.',
            'Para impedir que desenvolvedores de software criassem novas aplicações de rede.'
          ],
          correctIndex: 2,
          reference: 'ISO/IEC 7498-1',
          explanation: 'Modelos em camadas separam responsabilidades por meio de interfaces padronizadas. Assim, uma evolução na camada física (ex.: fibra óptica) não exige reescrever protocolos da camada de aplicação, garantindo interoperabilidade entre fabricantes.'
        },
        {
          id: 'q5',
          topic: 'Modelos OSI e TCP/IP',
          question: 'No mapeamento oficial entre o Modelo OSI (7 camadas) e a Arquitetura TCP/IP (4 camadas), quais camadas do OSI correspondem respectivamente à "Camada de Aplicação" e à "Camada de Acesso à Rede" do TCP/IP?',
          options: [
            'Aplicação TCP/IP = OSI 6 e 7; Acesso à Rede TCP/IP = OSI 1, 2 e 3.',
            'Aplicação TCP/IP = OSI 5, 6 e 7; Acesso à Rede TCP/IP = OSI 1 e 2.',
            'Aplicação TCP/IP = OSI 4, 5, 6 e 7; Acesso à Rede TCP/IP = OSI 1.',
            'Aplicação TCP/IP = OSI 7; Acesso à Rede TCP/IP = OSI 2 e 3.'
          ],
          correctIndex: 1,
          reference: 'RFC 1122 / ISO/IEC 7498-1',
          explanation: 'No TCP/IP (4 camadas), as camadas OSI 5 (Sessão), 6 (Apresentação) e 7 (Aplicação) são agrupadas em Aplicação; as camadas OSI 1 (Física) e 2 (Enlace) formam Acesso à Rede; L3 = Internet e L4 = Transporte.'
        },
        {
          id: 'q6',
          topic: 'Modelos OSI e TCP/IP',
          question: 'Quais são os dois principais protocolos da Camada de Transporte na arquitetura TCP/IP e seus significados exatos segundo as RFCs?',
          options: [
            'DNS (Domain Name System) e SMTP (Simple Mail Transfer Protocol).',
            'TCP (Transfer Control Protocol) e IP (Internet Protocol).',
            'TCP (Transmission Control Protocol) e UDP (User Datagram Protocol).',
            'Ethernet (IEEE 802.3) e ARP (Address Resolution Protocol).'
          ],
          correctIndex: 2,
          reference: 'RFC 9293 (RFC 793) & RFC 768',
          explanation: 'A Camada de Transporte opera com TCP (Transmission Control Protocol — orientado à conexão e confiável) e UDP (User Datagram Protocol — sem conexão e de baixa sobrecarga). DNS e SMTP são da Camada de Aplicação.'
        },
        {
          id: 'q7',
          topic: 'Encapsulamento, PDUs e Portas',
          question: 'Qual sequência apresenta corretamente os nomes das PDUs (Protocol Data Units) ao descer da Camada 4 (Transporte TCP) até a Camada 1 (Física)?',
          options: [
            'Pacote → Segmento → Quadro → Bits.',
            'Segmento → Pacote → Quadro → Bits.',
            'Quadro → Pacote → Segmento → Dados.',
            'Dados → Quadro → Segmento → Pacote.'
          ],
          correctIndex: 1,
          reference: 'ISO/IEC 7498-1 / Cisco CCNA',
          explanation: 'Na descida do encapsulamento: L4 (TCP) = Segmento (UDP = Datagrama), L3 (Rede/IP) = Pacote, L2 (Enlace) = Quadro (Frame) e L1 (Física) = Bits.'
        },
        {
          id: 'q8',
          topic: 'Encapsulamento, PDUs e Portas',
          question: 'Um host na LAN (192.168.1.10) envia um pacote IP para um servidor remoto na Internet (203.0.113.50). Qual endereço IP de destino e qual endereço MAC de destino constam no quadro ao sair da placa de rede do host?',
          options: [
            'IP de destino = 192.168.1.1 (Gateway); MAC de destino = MAC do servidor remoto.',
            'IP de destino = 203.0.113.50 (Servidor remoto); MAC de destino = MAC do servidor remoto.',
            'IP de destino = 203.0.113.50 (Servidor remoto); MAC de destino = MAC da interface LAN do Default Gateway (roteador).',
            'IP de destino = 192.168.1.1 (Gateway); MAC de destino = MAC da interface LAN do Gateway.'
          ],
          correctIndex: 2,
          reference: 'RFC 791 / IEEE 802.3',
          explanation: 'O endereçamento IP (L3) é fim a fim, mantendo o IP do destino final (203.0.113.50). Já o quadro Ethernet (L2) só existe dentro da LAN, logo o MAC de destino deve ser o da interface do Default Gateway para que o roteador receba e encaminhe o pacote.'
        },
        {
          id: 'q9',
          topic: 'Encapsulamento, PDUs e Portas',
          question: 'Qual é a função dos números de porta (gerenciados oficialmente pela IANA) adicionados na Camada de Transporte durante uma comunicação cliente-servidor?',
          options: [
            'Definir a velocidade elétrica do cabo de rede em Mbps.',
            'Substituir o endereço MAC em redes sem fio.',
            'Identificar especificamente a aplicação de origem e a aplicação de destino dentro dos hosts (ex.: TCP 80 para HTTP, TCP 443 para HTTPS).',
            'Escolher o melhor caminho entre roteadores no backbone da Internet.'
          ],
          correctIndex: 2,
          reference: 'RFC 6335 (IANA)',
          explanation: 'As portas lógicas (TCP/UDP) realizam a multiplexação de aplicações no mesmo host: o IP identifica o dispositivo na rede, e a porta entrega o segmento ao processo correto.'
        },
        {
          id: 'q10',
          topic: 'Dispositivos e Meios Físicos',
          question: 'Uma empresa precisa interligar dois prédios a 280 metros de distância atravessando uma área com cabos de alta tensão (forte interferência eletromagnética). Qual meio físico deve ser escolhido e por quê?',
          options: [
            'Cabo metálico UTP Cat5e, pois transmite impulsos elétricos imunes a campos magnéticos até 500 metros.',
            'Fibra óptica, pois transmite dados como pulsos de luz, suporta longas distâncias sem atenuação crítica e é totalmente imune à interferência eletromagnética (EMI).',
            'Bluetooth, pois oferece largura de banda de 100 Gbps em longas distâncias.',
            'Cabo UTP com conector RJ-45, pois o padrão TIA/EIA-568 garante 300 metros por segmento.'
          ],
          correctIndex: 1,
          reference: 'TIA/EIA-568',
          explanation: 'Cabos metálicos UTP têm limite padrão de 100 metros e sofrem interferência eletromagnética (EMI). A fibra óptica usa luz, vence centenas de metros ou quilômetros e é imune à EMI.'
        },
        {
          id: 'q11',
          topic: 'Dispositivos e Meios Físicos',
          question: 'Qual é a diferença técnica correta entre um Switch de Camada 2 e um Switch de Camada 3 (Multilayer)?',
          options: [
            'O Switch L2 opera apenas com sinais sem fio Wi-Fi, enquanto o Switch L3 usa cabos de cobre.',
            'O Switch L2 encaminha quadros na LAN usando endereços MAC; o Switch L3 mantém as funções L2 e também analisa endereços IP para rotear pacotes entre sub-redes/VLANs.',
            'O Switch L2 substitui completamente a Internet; o Switch L3 só funciona em redes PAN Bluetooth.',
            'O Switch L2 atua na Camada de Aplicação (HTTP) e o Switch L3 atua na Camada Física (Bits).'
          ],
          correctIndex: 1,
          reference: 'IEEE 802.1D / Cisco CCNA',
          explanation: 'Switches L2 comutam quadros Ethernet pela tabela MAC (formando topologia física estrela). Switches L3 somam a isso a capacidade de encaminhamento L3 baseada em endereço IP (roteamento entre sub-redes e serviços como DHCP).'
        },
        {
          id: 'q12',
          topic: 'Dispositivos e Meios Físicos',
          question: 'Compare corretamente o papel de um Access Point (AP) corporativo dedicado e o de um Roteador Wireless residencial:',
          options: [
            'O Access Point dedicado apenas fornece acesso sem fio conectando dispositivos móveis à LAN cabeada (normalmente ligado a um switch), enquanto o Roteador Wireless integra Wi-Fi, roteamento entre redes, DHCP e firewall.',
            'O Access Point realiza roteamento BGP na Internet e o Roteador Wireless não possui antenas.',
            'Ambos operam exclusivamente na Camada 7 e não utilizam radiofrequência.',
            'O Access Point substitui o servidor web e o Roteador Wireless funciona apenas via cabo óptico.'
          ],
          correctIndex: 0,
          reference: 'IEEE 802.11 / CompTIA Network+',
          explanation: 'Em redes corporativas, APs ligam-se a switches para estender a LAN por radiofrequência (Camada 2). Já roteadores wireless residenciais/SOHO combinam ponto de acesso Wi-Fi com funções L3 de roteamento, DHCP e firewall.'
        },
        {
          id: 'q13',
          topic: 'Mercado & Cibersegurança (CCNA / SOC L1)',
          question: 'Sobre domínios de colisão e domínios de broadcast em dispositivos de rede, qual afirmação está tecnicamente correta segundo os padrões de mercado (CCNA / Network+)?',
          options: [
            'Um Switch Camada 2 cria um único domínio de colisão compartilhado por todas as portas.',
            'Cada porta de um Switch Camada 2 é um domínio de colisão separado, mas todas as portas (na mesma VLAN) compartilham o mesmo domínio de broadcast; já o Roteador separa domínios de broadcast.',
            'Um Roteador une todos os domínios de broadcast em uma única rede plana.',
            'Um Hub Camada 1 separa domínios de broadcast e roteia pacotes IP.'
          ],
          correctIndex: 1,
          reference: 'Cisco CCNA / CompTIA Network+ / IEEE 802.3',
          explanation: 'Switches L2 isolam colisões porta a porta (Full-Duplex), mas encaminham broadcasts (FF:FF:FF:FF:FF:FF) para todas as portas da mesma VLAN. Roteadores (L3) não encaminham broadcasts L2 por padrão, delimitando domínios de broadcast.'
        },
        {
          id: 'q14',
          topic: 'Mercado & Cibersegurança (CCNA / SOC L1)',
          question: 'Um analista SOC detectou milhares de pacotes TCP com apenas a flag SYN direcionados à porta 443 de um servidor web, sem que os clientes concluam o 3-Way Handshake. Qual ataque está ocorrendo e em qual camada OSI?',
          options: [
            'ARP Spoofing na Camada 2 (Enlace).',
            'SYN Flood (negação de serviço / exaustão de conexões semiabertas) na Camada 4 (Transporte).',
            'DNS Tunneling na Camada 1 (Física).',
            'Atenuação de sinal óptico na Camada 3 (Rede).'
          ],
          correctIndex: 1,
          reference: 'RFC 9293 (TCP) / RFC 4987 (TCP SYN Flooding)',
          explanation: 'O TCP 3-Way Handshake segue SYN → SYN-ACK → ACK na Camada 4. No ataque SYN Flood, o atacante envia múltiplos pacotes SYN sem retornar o ACK final, esgotando a fila de conexões semiabertas do servidor.'
        },
        {
          id: 'q15',
          topic: 'Mercado & Cibersegurança (CCNA / SOC L1)',
          question: 'Qual é a diferença técnica correta entre Fibra Óptica Multimodo (MMF) e Fibra Óptica Monomodo (SMF), e como a IANA classifica as faixas de portas lógicas?',
          options: [
            'MMF usa laser para dezenas de quilômetros e SMF só funciona até 10 metros; portas bem conhecidas vão de 49152 a 65535.',
            'MMF é indicada para curtas distâncias (prédios/data centers, núcleo mais largo) e SMF usa laser para longas distâncias (quilômetros, WAN/MAN); portas IANA: 0–1023 (Bem Conhecidas), 1024–49151 (Registradas) e 49152–65535 (Dinâmicas/Efêmeras).',
            'MMF transmite impulsos elétricos e SMF transmite ondas Wi-Fi; portas bem conhecidas vão de 0 a 100.',
            'Não há diferença técnica entre MMF e SMF; portas IANA são fixas e nunca podem ser efêmeras.'
          ],
          correctIndex: 1,
          reference: 'TIA-568 Optical Fiber / RFC 6335 (IANA Port Ranges)',
          explanation: 'Fibra Multimodo (MMF) tem núcleo mais largo (50/62,5 µm) para curtas distâncias em LAN/Data Center; Monomodo (SMF) tem núcleo fino (9 µm) com laser para longas distâncias (WAN/MAN). As faixas IANA oficiais são 0–1023, 1024–49151 e 49152–65535.'
        }
      ],
      questionsAlt: [
        {
          id: 'm1b1',
          topic: 'Fundamentos e Classificações',
          question: 'Por que a ARPANET adotou a comutação de pacotes (packet switching) em vez da comutação de circuitos tradicional da telefonia?',
          options: [
            'Para reservar um fio físico exclusivo entre dois computadores mesmo sem envio de dados.',
            'Para dividir dados em pacotes independentes que podem seguir rotas alternativas, tolerando falhas parciais e compartilhando melhor os enlaces.',
            'Para eliminar a necessidade de qualquer protocolo de endereçamento.',
            'Para impedir que universidades interligassem redes diferentes.'
          ],
          correctIndex: 1,
          reference: 'História da Internet / RFC 1122',
          explanation: 'A comutação de pacotes fragmenta a comunicação em pacotes roteados dinamicamente, garantindo resiliência a falhas e uso eficiente da largura de banda.'
        },
        {
          id: 'm1b2',
          topic: 'Fundamentos e Classificações',
          question: 'Uma empresa interliga sua matriz em São Paulo a uma filial no Rio de Janeiro por meio de um link dedicado de operadora. Como essa interconexão é classificada?',
          options: [
            'PAN (Personal Area Network)',
            'WAN (Wide Area Network)',
            'WLAN (Wireless Local Area Network)',
            'SAN (Storage Area Network)'
          ],
          correctIndex: 1,
          reference: 'Cisco CCNA / CompTIA Network+',
          explanation: 'Conexões que ultrapassam grandes distâncias geográficas (entre cidades, estados ou países) utilizando infraestrutura de operadoras são classificadas como WAN.'
        },
        {
          id: 'm1b3',
          topic: 'Modelos OSI e TCP/IP',
          question: 'Em qual camada do Modelo OSI ocorrem a criptografia TLS/SSL, a compressão GZIP e a codificação de caracteres (UTF-8 / JSON)?',
          options: [
            'Camada 2 — Enlace de Dados',
            'Camada 4 — Transporte',
            'Camada 6 — Apresentação',
            'Camada 1 — Física'
          ],
          correctIndex: 2,
          reference: 'ISO/IEC 7498-1 (Modelo OSI)',
          explanation: 'A Camada 6 (Apresentação) traduz formatos de dados, aplica compressão e realiza criptografia/descriptografia antes de entregar os dados à Camada de Aplicação.'
        },
        {
          id: 'm1b4',
          topic: 'Modelos OSI e TCP/IP',
          question: 'Qual é a diferença operacional principal entre TCP e UDP na Camada de Transporte?',
          options: [
            'TCP é orientado à conexão, confiável e ordenado (com 3-Way Handshake); UDP é sem conexão, leve e de menor latência.',
            'UDP exige 3-Way Handshake e retransmissão; TCP não usa números de porta.',
            'TCP funciona apenas em redes Wi-Fi; UDP funciona apenas em fibra óptica.',
            'Ambos operam na Camada 2 usando endereços MAC.'
          ],
          correctIndex: 0,
          reference: 'RFC 9293 (TCP) & RFC 768 (UDP)',
          explanation: 'O TCP garante entrega confiável e ordenada via handshake, ACKs e controle de fluxo. O UDP prioriza baixa sobrecarga e rapidez, sem estabelecer sessão prévia.'
        },
        {
          id: 'm1b5',
          topic: 'Encapsulamento, PDUs e Portas',
          question: 'Ao receber bits do cabo Ethernet e subir até o navegador (desencapsulamento), qual é a ordem correta de processamento das PDUs?',
          options: [
            'Dados → Segmento → Pacote → Quadro → Bits.',
            'Bits → Quadro (Frame) → Pacote (Packet) → Segmento → Dados.',
            'Bits → Pacote → Quadro → Dados → Segmento.',
            'Quadro → Bits → Segmento → Pacote → Dados.'
          ],
          correctIndex: 1,
          reference: 'ISO/IEC 7498-1 / Cisco CCNA',
          explanation: 'No destino, o desencapsulamento sobe da Camada 1 para a 7: Bits (L1) → Quadro (L2) → Pacote (L3) → Segmento/Datagrama (L4) → Dados (L7).'
        },
        {
          id: 'm1b6',
          topic: 'Encapsulamento, PDUs e Portas',
          question: 'Qual campo adicionado como trailer (rodapé) na Camada 2 do quadro Ethernet permite à placa de rede verificar se houve corrupção de bits no meio físico?',
          options: [
            'TTL (Time to Live)',
            'FCS (Frame Check Sequence / CRC-32)',
            'Porta Efêmera',
            'Window Size'
          ],
          correctIndex: 1,
          reference: 'IEEE 802.3 (Ethernet)',
          explanation: 'O campo FCS (Frame Check Sequence) no final do quadro Ethernet utiliza CRC-32 para detectar erros de transmissão e descartar quadros corrompidos.'
        },
        {
          id: 'm1b7',
          topic: 'Encapsulamento, PDUs e Portas',
          question: 'Quando um computador acessa um servidor Web dentro da MESMA rede local (LAN) passando apenas por um Switch Camada 2, o que o switch faz com os endereços IP e MAC do quadro?',
          options: [
            'Substitui o IP de origem pelo IP do switch.',
            'Substitui o MAC de destino pelo MAC do roteador.',
            'Mantém intactos tanto os endereços IP quanto os endereços MAC de origem e destino, apenas comutando o quadro pela porta correta.',
            'Remove o cabeçalho TCP e reencapsula em UDP.'
          ],
          correctIndex: 2,
          reference: 'IEEE 802.1D / Cisco CCNA',
          explanation: 'Switches Camada 2 são transparentes ao endereçamento: eles leem o MAC para encaminhar o quadro, sem alterar o cabeçalho L2 nem o pacote IP L3.'
        },
        {
          id: 'm1b8',
          topic: 'Encapsulamento, PDUs e Portas',
          question: 'Em uma requisição de cliente para um servidor HTTPS, qual faixa de portas IANA o sistema operacional do cliente normalmente escolhe como porta de ORIGEM?',
          options: [
            'Porta fixa 443 obrigatoriamente.',
            'Uma porta dinâmica/efêmera (faixa oficial IANA 49152–65535).',
            'Porta 0 reservada.',
            'Apenas portas entre 1 e 20.'
          ],
          correctIndex: 1,
          reference: 'RFC 6335 (IANA Port Ranges)',
          explanation: 'O cliente abre uma porta efêmera aleatória na origem (49152–65535) para diferenciar múltiplas sessões simultâneas rumo à porta bem conhecida de destino (TCP 443).'
        },
        {
          id: 'm1b9',
          topic: 'Dispositivos e Meios Físicos',
          question: 'Qual é o comprimento máximo padronizado de um enlace metálico de par trançado UTP (Cat5e/Cat6/Cat6a) em redes Ethernet segundo a norma TIA/EIA-568?',
          options: [
            '25 metros',
            '100 metros',
            '550 metros',
            '2 quilômetros'
          ],
          correctIndex: 1,
          reference: 'TIA/EIA-568 / IEEE 802.3',
          explanation: 'O padrão TIA/EIA-568 define o limite de 100 metros por canal UTP (90m de cabeamento horizontal + 10m de patch cords) antes que a atenuação degrade o sinal.'
        },
        {
          id: 'm1b10',
          topic: 'Dispositivos e Meios Físicos',
          question: 'Por que um Hub (Camada 1) foi substituído pelo Switch (Camada 2) em redes corporativas modernas?',
          options: [
            'Porque o Hub repete o sinal elétrico para todas as portas em um único domínio de colisão (Half-Duplex), reduzindo desempenho e facilitando sniffing.',
            'Porque o Hub só aceita fibra óptica monomodo.',
            'Porque o Switch elimina a necessidade de cabos de rede.',
            'Porque o Hub opera na Camada 7 filtrando URLs.'
          ],
          correctIndex: 0,
          reference: 'IEEE 802.3 / Cisco CCNA',
          explanation: 'Hubs replicam bits em todas as portas em um domínio de colisão único (half-duplex). Switches L2 criam um domínio de colisão dedicado por porta em full-duplex.'
        },
        {
          id: 'm1b11',
          topic: 'Mercado & Cibersegurança (CCNA / SOC L1)',
          question: 'Em qual camada do modelo OSI atua um ataque de ARP Spoofing (envenenamento de cache ARP) dentro de uma LAN?',
          options: [
            'Camada 1 — Física',
            'Camada 2 — Enlace de Dados',
            'Camada 4 — Transporte',
            'Camada 7 — Aplicação'
          ],
          correctIndex: 1,
          reference: 'RFC 826 / CompTIA Security+',
          explanation: 'O ARP Spoofing envia respostas ARP falsas na rede local para associar o MAC do atacante ao IP do gateway, configurando um ataque MITM na Camada 2.'
        },
        {
          id: 'm1b12',
          topic: 'Mercado & Cibersegurança (CCNA / SOC L1)',
          question: 'Qual organização internacional publica as especificações técnicas oficiais (RFCs) dos protocolos TCP/IP da Internet?',
          options: [
            'IETF (Internet Engineering Task Force)',
            'W3C (World Wide Web Consortium) apenas',
            'ISO apenas para cabos coaxiais',
            'Anatel'
          ],
          correctIndex: 0,
          reference: 'IETF / RFC 2026',
          explanation: 'O IETF desenvolve e publica os padrões abertos da Internet na forma de documentos RFC (Request for Comments).'
        }
      ]
    }
  };

  window.NetSecPlatform.registerModule(module01);
})();
