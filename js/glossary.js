(function () {
  'use strict';

  /**
   * Glossário Técnico Interativo do LabSec.
   * Para adicionar termos nas Fases 2, 3 e 4, basta incluir novas entradas abaixo
   * ou chamar window.LabSecGlossary.registerTerms({...}).
   *
   * Campos de cada entrada:
   * - full: Nome completo por extenso
   * - cat:  Categoria / Camada curta
   * - desc: Explicação breve e direta em português
   * - ci:   (opcional) true para aceitar maiúsculas/minúsculas (padrão: false para siglas)
   */
  const TERMS = {
    // --- Conceitos de Camadas, PDUs e Arquitetura ---
    'PDU da camada': {
      full: 'Protocol Data Unit (Unidade de Dados de Protocolo)',
      cat: 'OSI / TCP-IP',
      desc: 'Nome técnico do bloco de dados em cada camada: Dados (L7), Segmento/Datagrama (L4), Pacote (L3), Quadro (L2) e Bits (L1).',
      ci: true
    },
    'PDU': {
      full: 'Protocol Data Unit (Unidade de Dados de Protocolo)',
      cat: 'OSI / TCP-IP',
      desc: 'Nome técnico do bloco de dados em cada camada: Dados (L7), Segmento (L4), Pacote (L3), Quadro (L2) e Bits (L1).'
    },
    'PDUs': {
      full: 'Protocol Data Units',
      cat: 'OSI / TCP-IP',
      desc: 'Unidades de dados específicas de cada camada do modelo OSI/TCP-IP (Dados, Segmento, Pacote, Quadro e Bits).'
    },
    'OSI': {
      full: 'Open Systems Interconnection (ISO/IEC 7498-1)',
      cat: 'Arquitetura',
      desc: 'Modelo conceitual de 7 camadas criado pela ISO para padronizar e explicar como dados trafegam em redes.'
    },
    'TCP/IP': {
      full: 'Transmission Control Protocol / Internet Protocol',
      cat: 'Arquitetura',
      desc: 'Conjunto prático de protocolos em 4 camadas que sustenta a Internet moderna (Aplicação, Transporte, Internet e Acesso à Rede).'
    },
    'Encapsulamento': {
      full: 'Encapsulamento de Dados',
      cat: 'OSI / TCP-IP',
      desc: 'Processo de adicionar cabeçalhos (e trailer FCS na L2) conforme o dado desce da Camada 7 até o meio físico.',
      ci: true
    },

    // --- Endereçamento e Protocolos Fundamentais ---
    'Endereço MAC': {
      full: 'Media Access Control Address',
      cat: 'Camada 2 • Enlace',
      desc: 'Identificador físico de 48 bits (6 bytes em hexadecimal) gravado na placa de rede para entrega local (salto a salto) na LAN.',
      ci: true
    },
    'Tabela MAC': {
      full: 'Tabela MAC / CAM (Content Addressable Memory)',
      cat: 'Camada 2 • Switch',
      desc: 'Tabela interna do switch que associa cada endereço MAC de origem à porta física onde o dispositivo está conectado.',
      ci: true
    },
    'MAC': {
      full: 'Media Access Control',
      cat: 'Camada 2 • Enlace',
      desc: 'Endereço físico de 48 bits usado por switches e placas de rede para entregar quadros dentro da mesma rede local (LAN).'
    },
    'Endereço IP': {
      full: 'Internet Protocol Address',
      cat: 'Camada 3 • Rede',
      desc: 'Endereço lógico hierárquico (IPv4 de 32 bits ou IPv6 de 128 bits) que identifica um dispositivo e sua rede para roteamento fim a fim.',
      ci: true
    },
    'IPv4': {
      full: 'Internet Protocol version 4 (RFC 791)',
      cat: 'Camada 3 • Rede',
      desc: 'Versão de 32 bits do protocolo IP (4 octetos decimais, ex.: 192.168.1.10), totalizando cerca de 4,3 bilhões de endereços.'
    },
    'IPv6': {
      full: 'Internet Protocol version 6 (RFC 8200)',
      cat: 'Camada 3 • Rede',
      desc: 'Versão moderna de 128 bits em hexadecimal com cabeçalho fixo de 40 bytes, sem broadcast e criada para superar o esgotamento do IPv4.'
    },
    'IP': {
      full: 'Internet Protocol',
      cat: 'Camada 3 • Rede',
      desc: 'Protocolo responsável pelo endereçamento lógico e pelo encaminhamento (roteamento) de pacotes entre redes distintas.'
    },
    'TCP': {
      full: 'Transmission Control Protocol (RFC 9293)',
      cat: 'Camada 4 • Transporte',
      desc: 'Protocolo orientado à conexão (3-Way Handshake) que garante entrega confiável, ordenada e com controle de fluxo e retransmissão.'
    },
    'UDP': {
      full: 'User Datagram Protocol (RFC 768)',
      cat: 'Camada 4 • Transporte',
      desc: 'Protocolo sem conexão, leve e rápido, sem garantia de entrega — ideal para DNS, DHCP, streaming, VoIP e QUIC/HTTP/3.'
    },
    '3-Way Handshake': {
      full: 'Aperto de Mão em 3 Vias do TCP',
      cat: 'Camada 4 • TCP',
      desc: 'Sequência SYN → SYN-ACK → ACK usada pelo TCP para sincronizar números de sequência e abrir uma conexão confiável.',
      ci: true
    },
    'SYN': {
      full: 'Synchronize (Flag TCP)',
      cat: 'Camada 4 • TCP',
      desc: 'Sinalização inicial enviada pelo cliente para solicitar abertura de conexão TCP e sincronizar números de sequência.'
    },
    'ARP': {
      full: 'Address Resolution Protocol (RFC 826)',
      cat: 'Interface L2 / L3',
      desc: 'Protocolo usado em redes IPv4 para descobrir o endereço MAC correspondente a um endereço IP dentro da mesma LAN.'
    },
    'ICMPv6': {
      full: 'Internet Control Message Protocol for IPv6',
      cat: 'Camada 3 • IPv6',
      desc: 'Protocolo essencial no IPv6 para diagnóstico (ping), resolução de vizinhos (NDP), SLAAC e descoberta de MTU.'
    },
    'ICMP': {
      full: 'Internet Control Message Protocol',
      cat: 'Camada 3 • Rede',
      desc: 'Protocolo de controle e diagnóstico de rede usado por ferramentas como ping e traceroute para reportar erros e alcance.'
    },

    // --- Classificação de Redes e Dispositivos ---
    'LAN': {
      full: 'Local Area Network (Rede Local)',
      cat: 'Topologia',
      desc: 'Rede de alta velocidade restrita a uma área geográfica pequena (casa, escritório ou prédio), delimitada por um roteador.'
    },
    'WAN': {
      full: 'Wide Area Network (Rede de Longa Distância)',
      cat: 'Topologia',
      desc: 'Rede que interliga LANs distantes entre cidades, países ou continentes — a Internet é o maior exemplo de WAN.'
    },
    'MAN': {
      full: 'Metropolitan Area Network',
      cat: 'Topologia',
      desc: 'Rede de abrangência metropolitana que interliga unidades ou campi dentro de uma mesma cidade.'
    },
    'WLAN': {
      full: 'Wireless Local Area Network',
      cat: 'Wireless',
      desc: 'Rede local sem fio baseada nos padrões IEEE 802.11 (Wi-Fi), que conecta dispositivos móveis à LAN.'
    },
    'PAN': {
      full: 'Personal Area Network',
      cat: 'Topologia',
      desc: 'Rede de curtíssimo alcance ao redor de uma pessoa (alguns metros), como conexões Bluetooth entre celular e fone.'
    },
    'SAN': {
      full: 'Storage Area Network',
      cat: 'Data Center',
      desc: 'Rede dedicada de altíssima velocidade e baixa latência que interliga servidores a sistemas de armazenamento (storages).'
    },
    'Default Gateway': {
      full: 'Gateway Padrão (Roteador de Saída)',
      cat: 'Camada 3 • Rede',
      desc: 'Interface do roteador para onde os dispositivos da LAN enviam pacotes destinados a qualquer rede externa.',
      ci: true
    },
    'Gateway': {
      full: 'Gateway de Rede',
      cat: 'Camada 3 • Rede',
      desc: 'Ponto de saída (normalmente uma interface de roteador) que interliga uma rede local a outras redes ou à Internet.',
      ci: true
    },
    'NIC': {
      full: 'Network Interface Card (Placa de Rede)',
      cat: 'Camadas 1 e 2',
      desc: 'Interface física ou virtual que conecta um computador à rede e possui um endereço MAC único.'
    },
    'Access Point': {
      full: 'Ponto de Acesso Sem Fio (AP)',
      cat: 'Camada 2 • Wi-Fi',
      desc: 'Equipamento que converte a rede cabeada em sinal Wi-Fi (802.11), integrando dispositivos móveis à LAN.',
      ci: true
    },

    // --- Camada Física e Meios ---
    'UTP': {
      full: 'Unshielded Twisted Pair (Par Trançado Não Blindado)',
      cat: 'Camada 1 • Cobre',
      desc: 'Cabo metálico de rede mais comum em LANs (Cat5e/6/6a), com limite padrão de 100 metros e sensível a interferência EMI.'
    },
    'EMI': {
      full: 'Electromagnetic Interference',
      cat: 'Camada 1 • Física',
      desc: 'Interferência eletromagnética causada por motores ou cabos elétricos que degrada sinais em cabos metálicos (não afeta fibra óptica).'
    },
    'MMF': {
      full: 'Multimode Fiber (Fibra Óptica Multimodo)',
      cat: 'Camada 1 • Óptica',
      desc: 'Fibra óptica de núcleo mais largo (LED/VCSEL) usada em curtas distâncias (até ~550 m) dentro de prédios e data centers.'
    },
    'SMF': {
      full: 'Single-Mode Fiber (Fibra Óptica Monomodo)',
      cat: 'Camada 1 • Óptica',
      desc: 'Fibra óptica de núcleo fino com laser para longas distâncias (dezenas de quilômetros) em backbones, MANs e WANs.'
    },
    'FCS': {
      full: 'Frame Check Sequence (CRC-32)',
      cat: 'Camada 2 • Ethernet',
      desc: 'Campo de verificação no final (trailer) do quadro Ethernet usado para detectar se houve corrupção de bits durante a transmissão.'
    },
    'OUI': {
      full: 'Organizationally Unique Identifier',
      cat: 'Camada 2 • MAC',
      desc: 'Primeiros 24 bits (3 bytes) de um endereço MAC, atribuídos pelo IEEE para identificar o fabricante da placa de rede.'
    },
    'Full-Duplex': {
      full: 'Transmissão Bidirecional Simultânea',
      cat: 'Camada 1/2 • Ethernet',
      desc: 'Modo em que a interface envia e recebe dados ao mesmo tempo sem colisões (padrão em switches modernos e Gigabit Ethernet).',
      ci: true
    },
    'Half-Duplex': {
      full: 'Transmissão Unidirecional Alternada',
      cat: 'Camada 1/2 • Ethernet',
      desc: 'Modo legado em que apenas um lado transmite por vez, sujeito a colisões controladas por CSMA/CD.',
      ci: true
    },

    // --- Switching, VLANs e IPv4 ---
    'VLAN': {
      full: 'Virtual Local Area Network (IEEE 802.1Q)',
      cat: 'Camada 2 • Switching',
      desc: 'Segmentação lógica que divide um mesmo switch físico em múltiplos domínios de broadcast isolados por segurança e desempenho.'
    },
    'VLANs': {
      full: 'Virtual Local Area Networks (IEEE 802.1Q)',
      cat: 'Camada 2 • Switching',
      desc: 'Redes locais virtuais que isolam departamentos (ex.: TI, Financeiro) no mesmo switch físico usando tags 802.1Q.'
    },
    'RSTP': {
      full: 'Rapid Spanning Tree Protocol (IEEE 802.1w)',
      cat: 'Camada 2 • Switching',
      desc: 'Evolução rápida do STP que bloqueia links redundantes para evitar loops de Camada 2 e tempestades de broadcast.'
    },
    'STP': {
      full: 'Spanning Tree Protocol (IEEE 802.1D)',
      cat: 'Camada 2 • Switching',
      desc: 'Protocolo que elege uma Root Bridge e bloqueia caminhos redundantes entre switches para impedir loops de broadcast.'
    },
    'SVI': {
      full: 'Switch Virtual Interface',
      cat: 'Camada 3 • Switch L3',
      desc: 'Interface lógica configurada em um Switch Camada 3 para atuar como gateway de uma VLAN e rotear tráfego Inter-VLAN.'
    },
    'SVIs': {
      full: 'Switch Virtual Interfaces',
      cat: 'Camada 3 • Switch L3',
      desc: 'Interfaces virtuais de Camada 3 usadas por switches multilayer para realizar roteamento entre VLANs.'
    },
    'CIDR': {
      full: 'Classless Inter-Domain Routing (RFC 4632)',
      cat: 'IPv4 / Roteamento',
      desc: 'Notação de prefixo de máscara em bits (ex.: /24, /26) que substituiu as antigas classes fixas A, B e C.'
    },
    'VLSM': {
      full: 'Variable Length Subnet Mask',
      cat: 'Engenharia IPv4',
      desc: 'Técnica de dividir uma rede em sub-redes de tamanhos diferentes (da maior para a menor) para evitar desperdício de IPs.'
    },
    'APIPA': {
      full: 'Automatic Private IP Addressing (RFC 3927)',
      cat: 'IPv4 • Link-Local',
      desc: 'Faixa 169.254.0.0/16 atribuída automaticamente pelo sistema operacional quando o cliente não recebe resposta do servidor DHCP.'
    },
    'CGNAT': {
      full: 'Carrier-Grade NAT (RFC 6598)',
      cat: 'IPv4 • ISP',
      desc: 'Compartilhamento de endereços IPv4 públicos em provedores usando o bloco 100.64.0.0/10 para mitigar a escassez de IPv4.'
    },
    'NAT64': {
      full: 'Network Address Translation IPv6-to-IPv4 (RFC 6052)',
      cat: 'Transição IPv6',
      desc: 'Mecanismo que traduz pacotes entre redes apenas IPv6 e destinos apenas IPv4 usando o prefixo 64:ff9b::/96.'
    },
    'NAT': {
      full: 'Network Address Translation',
      cat: 'Camada 3/4',
      desc: 'Tradução entre endereços IP privados internos (RFC 1918) e endereços IP públicos na borda da rede.'
    },
    'Broadcast': {
      full: 'Envio para Todos os Nós do Segmento',
      cat: 'Camada 2/3',
      desc: 'Tráfego enviado simultaneamente a todos os dispositivos da mesma LAN/VLAN (ex.: MAC FF:FF:FF:FF:FF:FF). Não existe em IPv6.',
      ci: true
    },
    'Multicast': {
      full: 'Envio para um Grupo Específico',
      cat: 'Camada 2/3',
      desc: 'Transmissão direcionada apenas a dispositivos inscritos em um grupo (no IPv6 usa o prefixo ff00::/8).',
      ci: true
    },
    'Loopback': {
      full: 'Interface / Endereço de Retorno Local',
      cat: 'Camada 3 • Rede',
      desc: 'Endereço interno do próprio dispositivo (127.0.0.1 em IPv4 ou ::1 em IPv6) usado para testes da pilha TCP/IP e identificação de roteadores.',
      ci: true
    },

    // --- Roteamento & IPv6 ---
    'LPM': {
      full: 'Longest Prefix Match',
      cat: 'Roteamento',
      desc: 'Regra número 1 do roteador: entre múltiplas rotas que casam com um destino, sempre vence a máscara (/x) mais longa e específica.'
    },
    'OSPF': {
      full: 'Open Shortest Path First (RFC 2328 / 5340)',
      cat: 'Roteamento • IGP',
      desc: 'Protocolo interno Link-State (AD 110) que usa o algoritmo de Dijkstra (SPF), métrica por largura de banda e hierarquia com Área 0.'
    },
    'BGP': {
      full: 'Border Gateway Protocol (RFC 4271)',
      cat: 'Roteamento • EGP',
      desc: 'Protocolo Path-Vector sobre TCP porta 179 que interliga Sistemas Autônomos (ASNs) e sustenta o roteamento global da Internet.'
    },
    'BGP-4': {
      full: 'Border Gateway Protocol version 4 (RFC 4271)',
      cat: 'Roteamento • EGP',
      desc: 'Versão padrão do protocolo BGP que troca rotas entre provedores e grandes redes usando atributos como AS-PATH e LOCAL_PREF.'
    },
    'EIGRP': {
      full: 'Enhanced Interior Gateway Routing Protocol (RFC 7868)',
      cat: 'Roteamento • IGP',
      desc: 'Protocolo interno avançado (AD 90) com algoritmo DUAL e convergência rápida baseado em largura de banda e atraso.'
    },
    'IGP': {
      full: 'Interior Gateway Protocol',
      cat: 'Roteamento',
      desc: 'Protocolo de roteamento usado dentro de um mesmo Sistema Autônomo (empresa ou provedor), como OSPF e EIGRP.'
    },
    'EGP': {
      full: 'Exterior Gateway Protocol',
      cat: 'Roteamento',
      desc: 'Categoria de protocolo usada para trocar rotas entre Sistemas Autônomos diferentes na Internet (hoje representada pelo BGP).'
    },
    'ABR': {
      full: 'Area Border Router',
      cat: 'OSPF',
      desc: 'Roteador OSPF que conecta áreas regulares diretamente à Área 0 (Backbone) e sumariza rotas entre áreas.'
    },
    'ASBR': {
      full: 'Autonomous System Boundary Router',
      cat: 'OSPF / BGP',
      desc: 'Roteador de borda que redistribui rotas entre o domínio OSPF interno e redes externas (como BGP ou rotas estáticas).'
    },
    'ASN': {
      full: 'Autonomous System Number',
      cat: 'BGP / Internet',
      desc: 'Número único que identifica uma rede ou provedor independente (Sistema Autônomo) no roteamento BGP da Internet.'
    },
    'AS-PATH': {
      full: 'Autonomous System Path',
      cat: 'BGP',
      desc: 'Lista ordenada de ASNs pelos quais um anúncio BGP passou; usada para escolher caminhos mais curtos e impedir loops.'
    },
    'LOCAL_PREF': {
      full: 'Local Preference',
      cat: 'BGP',
      desc: 'Atributo propagado internamente (iBGP) para definir qual saída do Sistema Autônomo tem preferência (maior valor vence).'
    },
    'LSDB': {
      full: 'Link-State Database',
      cat: 'OSPF',
      desc: 'Mapa topológico completo da área mantido por todos os roteadores OSPF para calcular o menor caminho via Dijkstra.'
    },
    'NDP': {
      full: 'Neighbor Discovery Protocol (RFC 4861)',
      cat: 'IPv6 • ICMPv6',
      desc: 'Protocolo sobre ICMPv6 que substitui o ARP no IPv6, descobre roteadores, detecta duplicidade (DAD) e habilita SLAAC.'
    },
    'SLAAC': {
      full: 'Stateless Address Autoconfiguration',
      cat: 'IPv6',
      desc: 'Mecanismo pelo qual dispositivos IPv6 geram seu próprio endereço global automaticamente a partir de anúncios (RA) do roteador.'
    },
    'DAD': {
      full: 'Duplicate Address Detection',
      cat: 'IPv6 • NDP',
      desc: 'Verificação automática via NDP antes de ativar um endereço IPv6 para garantir que nenhum outro host na LAN usa o mesmo IP.'
    },
    'Dual-Stack': {
      full: 'Pilha Dupla (IPv4 + IPv6)',
      cat: 'Transição IPv6',
      desc: 'Estratégia recomendada de transição em que dispositivos e redes executam IPv4 e IPv6 simultaneamente.',
      ci: true
    },
    'RPKI': {
      full: 'Resource Public Key Infrastructure',
      cat: 'Segurança BGP',
      desc: 'Infraestrutura criptográfica que valida se um ASN está autorizado a anunciar determinado prefixo IP, combatendo BGP Hijacking.'
    },

    // --- Camada de Aplicação e Fundamentos de SI ---
    'HTTP/3': {
      full: 'Hypertext Transfer Protocol version 3 (RFC 9114)',
      cat: 'Aplicação • L7',
      desc: 'Versão moderna do protocolo Web que roda sobre QUIC/UDP porta 443 com TLS 1.3 integrado e menor latência.'
    },
    'HTTPS': {
      full: 'Hypertext Transfer Protocol Secure',
      cat: 'Aplicação • TCP 443',
      desc: 'Versão segura do HTTP protegida por criptografia TLS (porta TCP 443), garantindo confidencialidade e integridade na Web.'
    },
    'HTTP': {
      full: 'Hypertext Transfer Protocol',
      cat: 'Aplicação • TCP 80',
      desc: 'Protocolo base de transferência de páginas Web. Sem TLS (porta 80), trafega dados e credenciais em texto claro.'
    },
    'QUIC': {
      full: 'Quick UDP Internet Connections (RFC 9000)',
      cat: 'Transporte • UDP 443',
      desc: 'Protocolo de transporte moderno sobre UDP com criptografia TLS 1.3 nativa e multiplexação sem bloqueio de fila, base do HTTP/3.'
    },
    'DNSSEC': {
      full: 'Domain Name System Security Extensions',
      cat: 'Segurança DNS',
      desc: 'Extensão que adiciona assinaturas criptográficas às respostas DNS para proteger contra falsificação (DNS Spoofing).'
    },
    'DNS': {
      full: 'Domain Name System (UDP/TCP 53)',
      cat: 'Aplicação • L7',
      desc: 'Serviço distribuído que traduz nomes de domínio legíveis (ex.: site.com) em endereços IPv4 (A) ou IPv6 (AAAA).'
    },
    'FQDN': {
      full: 'Fully Qualified Domain Name',
      cat: 'DNS',
      desc: 'Nome completo e inequívoco de um host na hierarquia DNS (ex.: www.empresa.com.br).'
    },
    'DHCP Snooping': {
      full: 'Inspeção de DHCP no Switch L2',
      cat: 'Segurança Camada 2',
      desc: 'Recurso do switch que bloqueia servidores DHCP falsos (Rogue DHCP) em portas Untrusted e alimenta a Binding Table.',
      ci: true
    },
    'DHCP': {
      full: 'Dynamic Host Configuration Protocol (UDP 67/68)',
      cat: 'Aplicação • L7',
      desc: 'Protocolo que entrega automaticamente IP, máscara, gateway e DNS aos hosts da rede seguindo o fluxo DORA.'
    },
    'DORA': {
      full: 'Discover → Offer → Request → Acknowledge',
      cat: 'DHCP',
      desc: 'As 4 mensagens trocadas entre cliente e servidor DHCP para negociar e confirmar o empréstimo (lease) de um endereço IP.'
    },
    'SSH': {
      full: 'Secure Shell (TCP 22)',
      cat: 'Aplicação • Seguro',
      desc: 'Protocolo criptografado para administração remota de servidores e roteadores, substituto seguro do Telnet.'
    },
    'SFTP': {
      full: 'SSH File Transfer Protocol (TCP 22)',
      cat: 'Aplicação • Seguro',
      desc: 'Transferência criptografada de arquivos operando sobre o túnel SSH, substituindo o FTP em texto claro.'
    },
    'SMTP': {
      full: 'Simple Mail Transfer Protocol (TCP 25/587)',
      cat: 'Aplicação • E-mail',
      desc: 'Protocolo de envio e retransmissão de e-mails entre clientes e servidores (usa TCP 587 com STARTTLS na submissão moderna).'
    },
    'IMAPS': {
      full: 'Internet Message Access Protocol Secure (TCP 993)',
      cat: 'Aplicação • E-mail',
      desc: 'Protocolo seguro (com TLS) para leitura e sincronização de caixas de e-mail diretamente no servidor.'
    },
    'TLS': {
      full: 'Transport Layer Security (TLS 1.2 / 1.3)',
      cat: 'Criptografia',
      desc: 'Protocolo criptográfico que protege comunicações na rede (HTTPS, VPN, e-mail) com sigilo, integridade e autenticação por certificado.'
    },
    'SSL': {
      full: 'Secure Sockets Layer (Obsoleto)',
      cat: 'Criptografia • Legado',
      desc: 'Antecessor descontinuado do TLS (RFC 7568). Versões SSL 2.0 e 3.0 são inseguras e devem ser desativadas.'
    },
    'DMZ': {
      full: 'Demilitarized Zone (Zona de Perímetro)',
      cat: 'Arquitetura Segura',
      desc: 'Sub-rede isolada pelo firewall para hospedar servidores expostos à Internet (Web, DNS), protegendo a LAN interna.'
    },
    'SPF': {
      full: 'Sender Policy Framework / Shortest Path First',
      cat: 'E-mail / OSPF',
      desc: 'Em DNS/e-mail, registro TXT que lista IPs autorizados a enviar e-mails do domínio. Em OSPF, algoritmo de Dijkstra de menor caminho.'
    },
    'DKIM': {
      full: 'DomainKeys Identified Mail',
      cat: 'Segurança E-mail',
      desc: 'Assinatura criptográfica adicionada aos cabeçalhos de e-mail para comprovar autenticidade e integridade da mensagem.'
    },
    'DMARC': {
      full: 'Domain-based Message Authentication, Reporting & Conformance',
      cat: 'Segurança E-mail',
      desc: 'Política DNS que define o que fazer com e-mails que falham em SPF/DKIM (monitorar, quarentena ou rejeitar).'
    },
    'NIST': {
      full: 'National Institute of Standards and Technology',
      cat: 'Padrões & Governança',
      desc: 'Instituto norte-americano que publica frameworks e guias técnicos amplamente adotados em cibersegurança (CSF 2.0, SP 800-41, 800-94).'
    },
    'CVSS': {
      full: 'Common Vulnerability Scoring System (FIRST)',
      cat: 'Gestão de Riscos',
      desc: 'Escala padronizada de 0.0 a 10.0 para classificar a severidade técnica de vulnerabilidades (Crítica: 9.0 a 10.0).'
    },
    'CID': {
      full: 'Confidencialidade, Integridade e Disponibilidade',
      cat: 'Segurança da Informação',
      desc: 'Tríade fundamental da Segurança da Informação (CIA em inglês) que orienta todos os controles de proteção.'
    },
    'Kerckhoffs': {
      full: 'Princípio de Kerckhoffs',
      cat: 'Criptografia',
      desc: 'Regra da criptografia moderna: o algoritmo deve ser público e auditado; a segurança depende exclusivamente do sigilo da chave.',
      ci: true
    },
    'RFC': {
      full: 'Request for Comments (IETF)',
      cat: 'Padronização',
      desc: 'Documentos técnicos oficiais publicados pelo IETF que especificam os protocolos e padrões abertos da Internet.'
    },
    'RFCs': {
      full: 'Requests for Comments (IETF)',
      cat: 'Padronização',
      desc: 'Especificações técnicas oficiais que definem o funcionamento dos protocolos da Internet (IP, TCP, BGP, TLS, etc.).'
    },
    'IANA': {
      full: 'Internet Assigned Numbers Authority',
      cat: 'Governança Internet',
      desc: 'Entidade responsável pela coordenação global de blocos IP, números de portas TCP/UDP e zona raiz do DNS.'
    },
    'IEEE': {
      full: 'Institute of Electrical and Electronics Engineers',
      cat: 'Padronização',
      desc: 'Organização que publica padrões de rede física e enlace, como Ethernet (802.3), Wi-Fi (802.11), VLAN (802.1Q) e 802.1X.'
    },

    // --- Wireless, AAA e Camada 2 ---
    'WPA3': {
      full: 'Wi-Fi Protected Access 3',
      cat: 'Segurança Wireless',
      desc: 'Padrão moderno de segurança Wi-Fi que usa SAE (Dragonfly), Forward Secrecy e proteção obrigatória de quadros de gerenciamento (PMF).'
    },
    'WPA2': {
      full: 'Wi-Fi Protected Access 2 (IEEE 802.11i)',
      cat: 'Segurança Wireless',
      desc: 'Padrão Wi-Fi consolidado baseado em criptografia AES-CCMP; em empresas deve ser usado no modo Enterprise com 802.1X.'
    },
    'SAE': {
      full: 'Simultaneous Authentication of Equals (Dragonfly)',
      cat: 'WPA3-Personal',
      desc: 'Protocolo de autenticação e troca de chaves do WPA3-Personal resistente a ataques de dicionário offline.'
    },
    'PMF': {
      full: 'Protected Management Frames (IEEE 802.11w)',
      cat: 'Segurança Wireless',
      desc: 'Protege quadros de gerenciamento Wi-Fi (como Deauthentication) contra falsificação; obrigatório no WPA3.'
    },
    'SSID': {
      full: 'Service Set Identifier',
      cat: 'Wireless • 802.11',
      desc: 'Nome identificador de uma rede Wi-Fi. Ocultar o broadcast do SSID não oferece segurança real contra atacantes.'
    },
    'WEP': {
      full: 'Wired Equivalent Privacy (Quebrado)',
      cat: 'Wireless • Legado',
      desc: 'Protocolo Wi-Fi antigo (RC4 com IV de 24 bits) completamente vulnerável e quebrado em minutos; proibido em produção.'
    },
    'AAA': {
      full: 'Authentication, Authorization & Accounting',
      cat: 'Controle de Acesso',
      desc: 'Arquitetura que centraliza quem entra (Autenticação), o que pode fazer (Autorização) e o registro de ações (Auditoria).'
    },
    'RADIUS': {
      full: 'Remote Authentication Dial-In User Service (RFC 2865)',
      cat: 'AAA • UDP 1812/1813',
      desc: 'Protocolo AAA sobre UDP amplamente usado para controle de acesso de usuários em Wi-Fi Enterprise (802.1X) e VPNs.'
    },
    'TACACS+': {
      full: 'Terminal Access Controller Access-Control System Plus (RFC 8907)',
      cat: 'AAA • TCP 49',
      desc: 'Protocolo AAA sobre TCP 49 que separa os 3 As e permite autorizar e auditar cada comando CLI em roteadores e switches.'
    },
    '802.1X': {
      full: 'IEEE 802.1X (Port-Based Network Access Control)',
      cat: 'Controle de Acesso • NAC',
      desc: 'Padrão que bloqueia portas de switch ou acesso Wi-Fi até o Supplicant autenticar-se junto ao servidor RADIUS.'
    },
    'Port Security': {
      full: 'Segurança de Porta em Switch L2',
      cat: 'Segurança Camada 2',
      desc: 'Limita o número de endereços MAC permitidos em uma porta Access para bloquear ataques de MAC Flooding e acessos físicos indevidos.',
      ci: true
    },
    'DAI': {
      full: 'Dynamic ARP Inspection',
      cat: 'Segurança Camada 2',
      desc: 'Intercepta pacotes ARP em portas Untrusted e valida IP↔MAC contra a tabela do DHCP Snooping da mesma VLAN, barrando ARP Spoofing.'
    },
    'BPDU Guard': {
      full: 'Bridge Protocol Data Unit Guard',
      cat: 'Segurança STP',
      desc: 'Desliga imediatamente (err-disabled) uma porta de acesso caso receba um quadro BPDU de um switch não autorizado.',
      ci: true
    },
    'BPDU': {
      full: 'Bridge Protocol Data Unit',
      cat: 'Camada 2 • STP',
      desc: 'Mensagens de controle trocadas entre switches para eleger a Root Bridge e calcular a topologia livre de loops do STP/RSTP.'
    },
    'DTP': {
      full: 'Dynamic Trunking Protocol',
      cat: 'Switching • Segurança',
      desc: 'Protocolo Cisco que negocia portas Trunk automaticamente; deve ser desativado (nonegotiate) para evitar VLAN Hopping.'
    },
    'Evil Twin': {
      full: 'Ponto de Acesso Gêmeo Malicioso',
      cat: 'Ameaça Wireless',
      desc: 'Access Point falso criado por um atacante com o mesmo SSID da rede legítima para enganar usuários e roubar credenciais.',
      ci: true
    },

    // --- ACLs, VPNs, Firewalls e IDS/IPS ---
    'ACL': {
      full: 'Access Control List (Lista de Controle de Acesso)',
      cat: 'Filtragem L3/L4',
      desc: 'Conjunto ordenado de regras (permit/deny) avaliadas de cima para baixo (Top-Down) em roteadores para filtrar pacotes.'
    },
    'ACLs': {
      full: 'Access Control Lists',
      cat: 'Filtragem L3/L4',
      desc: 'Listas sequenciais de regras de filtragem de pacotes (Padrão ou Estendidas) encerradas sempre por um Implicit Deny.'
    },
    'Wildcard Mask': {
      full: 'Máscara Curinga (Inversa da Máscara de Rede)',
      cat: 'ACLs / OSPF',
      desc: 'Máscara onde bit 0 exige correspondência exata e bit 1 ignora o bit (calculada como 255.255.255.255 menos a máscara de sub-rede).',
      ci: true
    },
    'Implicit Deny': {
      full: 'Negação Implícita Final',
      cat: 'ACLs / Firewall',
      desc: 'Regra oculta obrigatória ao final de toda ACL/Firewall que descarta qualquer pacote não permitido explicitamente acima.',
      ci: true
    },
    'VPN': {
      full: 'Virtual Private Network',
      cat: 'Segurança de Perímetro',
      desc: 'Túnel criptografado sobre uma rede pública (como a Internet) que conecta matriz/filiais (Site-to-Site) ou usuários remotos.'
    },
    'IPsec': {
      full: 'Internet Protocol Security (RFC 4301)',
      cat: 'VPN • Camada 3',
      desc: 'Suíte de protocolos que protege pacotes IP na Camada 3 usando IKEv2 para troca de chaves e ESP para criptografia e integridade.'
    },
    'IKEv2': {
      full: 'Internet Key Exchange version 2 (RFC 7296)',
      cat: 'VPN • IPsec',
      desc: 'Protocolo moderno (UDP 500/4500) usado no IPsec para autenticar peers e negociar chaves criptográficas com segurança.'
    },
    'ESP': {
      full: 'Encapsulating Security Payload (RFC 4303)',
      cat: 'VPN • IPsec',
      desc: 'Protocolo IPsec (IP nº 50) que fornece confidencialidade (criptografia), integridade e autenticação aos pacotes.'
    },
    'AH': {
      full: 'Authentication Header (RFC 4302)',
      cat: 'VPN • IPsec',
      desc: 'Protocolo IPsec (IP nº 51) que fornece integridade e autenticação, mas NÃO criptografa os dados.'
    },
    'NGFW': {
      full: 'Next-Generation Firewall',
      cat: 'Perímetro • L3–L7',
      desc: 'Firewall avançado que combina inspeção Stateful, identificação de aplicações na Camada 7 (DPI), IPS integrado e controle de usuários.'
    },
    'WAF': {
      full: 'Web Application Firewall',
      cat: 'Camada 7 • Web',
      desc: 'Firewall especializado em analisar requisições HTTP/HTTPS para bloquear ataques Web (OWASP Top 10, como SQL Injection e XSS).'
    },
    'IDS': {
      full: 'Intrusion Detection System (NIST SP 800-94)',
      cat: 'Monitoramento • Passivo',
      desc: 'Sensor passivo (out-of-band via SPAN/TAP) que analisa cópia do tráfego e gera alertas de ataque sem bloquear pacotes.'
    },
    'IPS': {
      full: 'Intrusion Prevention System (NIST SP 800-94)',
      cat: 'Perímetro • Inline',
      desc: 'Sistema ativo instalado em linha (inline) no tráfego que detecta e descarta/bloqueia ataques automaticamente em tempo real.'
    },
    'SPAN': {
      full: 'Switched Port Analyzer (Espelhamento de Porta)',
      cat: 'Monitoramento L2',
      desc: 'Recurso do switch que envia uma cópia do tráfego de portas/VLANs para uma porta dedicada ligada a um IDS ou analisador.'
    },
    'SOC': {
      full: 'Security Operations Center',
      cat: 'Operações Cyber',
      desc: 'Centro de operações responsável por monitorar alertas, investigar incidentes e coordenar respostas a ataques em tempo real.'
    },
    'SIEM': {
      full: 'Security Information and Event Management',
      cat: 'Operações SOC',
      desc: 'Plataforma que coleta, correlaciona e analisa logs de firewalls, switches, servidores e IDS/IPS para detectar ameaças.'
    },
    'OWASP': {
      full: 'Open Worldwide Application Security Project',
      cat: 'Segurança Web',
      desc: 'Comunidade aberta referência global em segurança de aplicações Web, autora da lista OWASP Top 10.'
    },
    'DDoS': {
      full: 'Distributed Denial of Service',
      cat: 'Ameaça • Disponibilidade',
      desc: 'Ataque coordenado a partir de múltiplos dispositivos para esgotar recursos de um serviço e derrubar sua disponibilidade.'
    },
    'MITM': {
      full: 'Man-in-the-Middle (Homem no Meio)',
      cat: 'Ameaça • Interceptação',
      desc: 'Ataque em que o invasor se posiciona silenciosamente entre duas partes para espionar ou alterar o tráfego (ex.: ARP Spoofing).'
    },
    'Sniffing': {
      full: 'Captura Passiva de Pacotes',
      cat: 'Ameaça / Análise',
      desc: 'Interceptação de tráfego na rede (como no Wireshark). Protocolos sem criptografia expõem senhas e dados ao sniffing.',
      ci: true
    }
  };

  let compiledRegex = null;
  let lookupMap = {};

  function escapeRegex(str) {
    return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  function rebuildMatcher() {
    lookupMap = {};
    const keys = Object.keys(TERMS);
    // Longer phrases first so "Endereço MAC" matches before "MAC" and "IPv6" before "IP"
    keys.sort((a, b) => b.length - a.length);

    const caseSensitiveKeys = [];
    const caseInsensitiveKeys = [];

    keys.forEach((k) => {
      const entry = TERMS[k];
      if (entry.ci) {
        lookupMap[k.toLowerCase()] = { key: k, entry, ci: true };
        caseInsensitiveKeys.push(escapeRegex(k));
      } else {
        lookupMap[k] = { key: k, entry, ci: false };
        caseSensitiveKeys.push(escapeRegex(k));
      }
    });

    // Build combined pattern:
    // Group 1: HTML entities (&amp;, &#39;, etc.) -> preserved untouched
    // Group 2: Glossary term surrounded by non-word boundaries (supporting accented PT-BR letters)
    const allTerms = keys.map(escapeRegex).join('|');
    compiledRegex = new RegExp(
      `(&[a-zA-Z0-9#]+;)|(?<![A-Za-zÀ-ÖØ-öø-ÿ0-9_])(${allTerms})(?![A-Za-zÀ-ÖØ-öø-ÿ0-9_])`,
      'gi'
    );
  }

  function resolveEntry(matchedText) {
    if (Object.prototype.hasOwnProperty.call(lookupMap, matchedText)) {
      return lookupMap[matchedText];
    }
    const lower = matchedText.toLowerCase();
    if (Object.prototype.hasOwnProperty.call(lookupMap, lower) && lookupMap[lower].ci) {
      return lookupMap[lower];
    }
    return null;
  }

  function escapeHtml(str) {
    if (window.NetSecPlatform && typeof window.NetSecPlatform.escapeHtml === 'function') {
      return window.NetSecPlatform.escapeHtml(str);
    }
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function annotate(rawText) {
    const safeText = escapeHtml(rawText);
    if (!compiledRegex) rebuildMatcher();

    return safeText.replace(compiledRegex, (fullMatch, entity, termMatch) => {
      if (entity) return entity;
      const found = resolveEntry(termMatch);
      if (!found) return fullMatch;
      const attrKey = escapeHtml(found.key);
      return `<span class="glossary-term" tabindex="0" data-glossary-key="${attrKey}">${termMatch}</span>`;
    });
  }

  // --- Shared Floating Tooltip Controller ---
  let tooltipEl = null;
  let activeTrigger = null;

  function ensureTooltipEl() {
    if (tooltipEl) return tooltipEl;
    tooltipEl = document.createElement('div');
    tooltipEl.id = 'labsec-glossary-tooltip';
    tooltipEl.className = 'glossary-tooltip';
    tooltipEl.setAttribute('role', 'tooltip');
    tooltipEl.setAttribute('aria-hidden', 'true');

    const header = document.createElement('div');
    header.className = 'glossary-tt-header';

    const termSpan = document.createElement('span');
    termSpan.className = 'glossary-tt-term';
    const catSpan = document.createElement('span');
    catSpan.className = 'glossary-tt-cat';
    header.appendChild(termSpan);
    header.appendChild(catSpan);

    const fullDiv = document.createElement('div');
    fullDiv.className = 'glossary-tt-full';

    const descDiv = document.createElement('div');
    descDiv.className = 'glossary-tt-desc';

    tooltipEl.appendChild(header);
    tooltipEl.appendChild(fullDiv);
    tooltipEl.appendChild(descDiv);
    document.body.appendChild(tooltipEl);
    return tooltipEl;
  }

  function positionTooltip(triggerEl) {
    const tt = ensureTooltipEl();
    const rect = triggerEl.getBoundingClientRect();
    const margin = 12;
    const gap = 10;

    // Measure tooltip dimensions
    tt.style.left = '0px';
    tt.style.top = '0px';
    const ttRect = tt.getBoundingClientRect();

    let left = rect.left + (rect.width / 2) - (ttRect.width / 2);
    const maxLeft = window.innerWidth - ttRect.width - margin;
    left = Math.max(margin, Math.min(left, maxLeft));

    let top = rect.top - ttRect.height - gap;
    let placement = 'top';
    if (top < margin) {
      top = rect.bottom + gap;
      placement = 'bottom';
    }

    tt.style.left = `${Math.round(left)}px`;
    tt.style.top = `${Math.round(top)}px`;
    tt.setAttribute('data-placement', placement);
  }

  function showTooltip(triggerEl) {
    const key = triggerEl.getAttribute('data-glossary-key');
    const entry = key && TERMS[key];
    if (!entry) return;

    const tt = ensureTooltipEl();
    tt.querySelector('.glossary-tt-term').textContent = key;
    tt.querySelector('.glossary-tt-cat').textContent = entry.cat;
    tt.querySelector('.glossary-tt-full').textContent = entry.full;
    tt.querySelector('.glossary-tt-desc').textContent = entry.desc;

    activeTrigger = triggerEl;
    tt.classList.add('visible');
    tt.setAttribute('aria-hidden', 'false');
    positionTooltip(triggerEl);
  }

  function hideTooltip() {
    if (!tooltipEl) return;
    tooltipEl.classList.remove('visible');
    tooltipEl.setAttribute('aria-hidden', 'true');
    activeTrigger = null;
  }

  function bindTooltipEvents() {
    if (typeof document === 'undefined' || !document.addEventListener) return;

    document.addEventListener('mouseover', (ev) => {
      const target = ev.target && ev.target.closest ? ev.target.closest('.glossary-term') : null;
      if (target) showTooltip(target);
    });

    document.addEventListener('mouseout', (ev) => {
      const target = ev.target && ev.target.closest ? ev.target.closest('.glossary-term') : null;
      if (target && target === activeTrigger) {
        const rel = ev.relatedTarget;
        if (!rel || !target.contains(rel)) {
          hideTooltip();
        }
      }
    });

    document.addEventListener('focusin', (ev) => {
      const target = ev.target && ev.target.closest ? ev.target.closest('.glossary-term') : null;
      if (target) showTooltip(target);
    });

    document.addEventListener('focusout', (ev) => {
      const target = ev.target && ev.target.closest ? ev.target.closest('.glossary-term') : null;
      if (target) hideTooltip();
    });

    document.addEventListener('click', (ev) => {
      const target = ev.target && ev.target.closest ? ev.target.closest('.glossary-term') : null;
      if (target) {
        if (activeTrigger === target) {
          hideTooltip();
        } else {
          showTooltip(target);
        }
      } else if (activeTrigger) {
        hideTooltip();
      }
    });

    document.addEventListener('keydown', (ev) => {
      if (ev.key === 'Escape' && activeTrigger) {
        hideTooltip();
      }
    });

    window.addEventListener('scroll', () => {
      if (activeTrigger) hideTooltip();
    }, true);

    window.addEventListener('resize', () => {
      if (activeTrigger) hideTooltip();
    });
  }

  rebuildMatcher();
  bindTooltipEvents();

  window.LabSecGlossary = {
    terms: TERMS,
    annotate,
    registerTerms(extraTerms) {
      if (!extraTerms || typeof extraTerms !== 'object') return;
      Object.keys(extraTerms).forEach((k) => {
        const val = extraTerms[k];
        if (val && typeof val.full === 'string' && typeof val.desc === 'string') {
          TERMS[k] = {
            full: val.full,
            cat: String(val.cat || 'Glossário'),
            desc: val.desc,
            ci: Boolean(val.ci)
          };
        }
      });
      rebuildMatcher();
    }
  };
})();
