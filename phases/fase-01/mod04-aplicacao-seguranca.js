(function () {
  'use strict';

  const module04 = {
    id: 'mod04-aplicacao-seguranca',
    phaseId: 'fase-01',
    code: 'MÓDULO 04',
    shortTitle: 'Aplicação & Fundamentos de SI',
    title: 'Camada de Aplicação, Fundamentos de Segurança da Informação e Defesa de Redes',
    unitScope: 'Governança SI, App Layer & DMZ',
    description:
      'Una protocolos da Camada de Aplicação (HTTP/HTTPS/HTTP3, DNS, DHCP, SSH, SMTP/IMAPS) aos pilares de Segurança da Informação (CID/CIANA, NIST CSF 2.0, CVSS v3.1, Kerckhoffs e DMZ).',

    interactiveInspector: {
      title: 'Inspetor de Protocolos de Aplicação & Segurança (Portas IANA Reais)',
      subtitle: 'Clique em cada serviço para ver porta correta (TCP/UDP), versão segura recomendada e riscos reais de mercado',
      badge: 'RFC 9114 • IANA • CompTIA Security+',
      items: [
        {
          code: 'Web',
          title: 'HTTP (80) → HTTPS (443) & HTTP/3 (QUIC)',
          tag: 'TCP 80/443 • UDP 443',
          summary: 'HTTP/1.1 e HTTP/2 rodam sobre TCP; HTTPS protege com TLS 1.2/1.3 na porta TCP 443. HTTP/3 (RFC 9114) roda sobre QUIC/UDP porta 443.',
          specs: [
            { k: 'HTTP EM CLARO', v: 'TCP 80 (vulnerável a sniffing/MITM)' },
            { k: 'HTTPS (TLS)', v: 'TCP 443 (confidencialidade + integridade)' },
            { k: 'HTTP/3 (MODERNO)', v: 'UDP 443 via QUIC (TLS 1.3 nativo)' },
            { k: 'BOAS PRÁTICAS', v: 'HSTS, TLS 1.3, desativar SSL/TLS 1.0–1.1' }
          ]
        },
        {
          code: 'DNS',
          title: 'Domain Name System (Portas 53 UDP/TCP)',
          tag: 'UDP 53 (consultas) • TCP 53',
          summary: 'Traduz FQDNs em IPs (A para IPv4, AAAA para IPv6, MX para e-mail, CNAME para apelidos, TXT para SPF/DKIM/DMARC).',
          specs: [
            { k: 'CONSULTAS PADRÃO', v: 'UDP 53 (respostas rápidas)' },
            { k: 'ZONA / RESPOSTAS GRANDES', v: 'TCP 53 (AXFR / DNSSEC > 512B)' },
            { k: 'VERSÕES CRIPTOGRAFADAS', v: 'DoT (TCP 853) e DoH (TCP 443)' },
            { k: 'PROTEÇÃO DE INTEGRIDADE', v: 'DNSSEC (assinaturas criptográficas)' }
          ]
        },
        {
          code: 'Acesso',
          title: 'Telnet (23 — Obsoleto) → SSH (TCP 22)',
          tag: 'TCP 22 (Apenas TCP)',
          summary: 'Telnet trafega usuário e senha em texto claro. No mercado, administração remota exige SSHv2 sobre TCP 22 (preferencialmente com chaves assimétricas).',
          specs: [
            { k: 'SSH (SEGURO)', v: 'TCP 22 (criptografado fim a fim)' },
            { k: 'TELNET (INSEGURO)', v: 'TCP 23 (proibido em produção)' },
            { k: 'TRANSFERÊNCIA SEGURA', v: 'SFTP (sobre SSH TCP 22) / SCP' },
            { k: 'FTP LEGADO', v: 'TCP 20/21 em texto claro (usar SFTP/FTPS)' }
          ]
        },
        {
          code: 'DHCP',
          title: 'DHCP — Processo DORA (UDP 67/68)',
          tag: 'UDP 67 (Srv) / 68 (Cli)',
          summary: 'Atribui IP, máscara, gateway e DNS automaticamente em 4 etapas: Discover → Offer → Request → Acknowledge (DORA).',
          specs: [
            { k: 'PORTAS IANA', v: 'UDP 67 (Servidor) / UDP 68 (Cliente)' },
            { k: 'FLUXO DORA', v: 'Discover (Bcast) → Offer → Request → ACK' },
            { k: 'RISCO EM LAN', v: 'Rogue DHCP Server / DHCP Starvation' },
            { k: 'MITIGAÇÃO L2', v: 'DHCP Snooping no switch' }
          ]
        },
        {
          code: 'E-mail',
          title: 'SMTP (25/587), IMAP (143/993) e POP3 (110/995)',
          tag: 'Apenas TCP',
          summary: 'SMTP envia e-mails entre servidores (TCP 25) ou submissão autenticada com TLS (TCP 587). IMAP sincroniza pastas no servidor (IMAPS TCP 993).',
          specs: [
            { k: 'ENVIO (SMTP)', v: 'TCP 25 (relay) / TCP 587 (STARTTLS)' },
            { k: 'LEITURA (IMAPS)', v: 'TCP 993 (TLS) — substitui 143 claro' },
            { k: 'LEITURA (POP3S)', v: 'TCP 995 (TLS) — substitui 110 claro' },
            { k: 'ANTI-SPOOFING', v: 'Registros DNS TXT: SPF, DKIM e DMARC' }
          ]
        },
        {
          code: 'SI / NIST',
          title: 'Tríade CID, NIST CSF 2.0 e CVSS v3.1',
          tag: 'Governança & Risco',
          summary: 'CID (Confidencialidade, Integridade, Disponibilidade) + Autenticidade e Não-Repúdio. NIST CSF 2.0 (2024) possui 6 funções incluindo Govern.',
          specs: [
            { k: 'NIST CSF 2.0 (6 FUNÇÕES)', v: 'Govern, Identify, Protect, Detect, Respond, Recover' },
            { k: 'NIST RMF REV 2 (7 ETAPAS)', v: 'Prepare, Categorize, Select, Implement, Assess, Authorize, Monitor' },
            { k: 'CVSS v3.1', v: 'None (0.0), Low, Medium, High, Critical (9.0–10.0)' },
            { k: 'KERCKHOFFS', v: 'Segurança depende do sigilo da CHAVE, nunca do algoritmo' }
          ]
        }
      ]
    },

    studySections: [
      {
        title: 'Unidade 01 — Fundamentos de Segurança da Informação (Mercado Atual)',
        source: 'Referências: NIST CSF 2.0 (2024) • NIST SP 800-37 Rev 2 • FIRST CVSS v3.1',
        cards: [
          {
            heading: 'CID + Autenticidade e Não-Repúdio (CIANA)',
            body: 'Confidencialidade (acesso apenas a autorizados — criptografia/controle de acesso), Integridade (dados não alterados indevidamente — hashes/assinaturas), Disponibilidade (sistemas acessíveis quando necessários — redundância/anti-DDoS), Autenticidade (provar identidade) e Não-Repúdio (impedir negação de autoria).'
          },
          {
            heading: 'Ativo, Vulnerabilidade, Ameaça e Risco',
            body: 'Vulnerabilidade é uma fraqueza; Ameaça é o agente/evento capaz de explorá-la; Risco combina probabilidade e impacto. Tratamentos de risco: Mitigar (reduzir), Transferir (seguro/terceiro), Evitar/Eliminar ou Aceitar. Sempre resta o Risco Residual.'
          },
          {
            heading: 'NIST CSF 2.0 e NIST RMF Rev 2',
            body: 'O NIST Cybersecurity Framework 2.0 (2024) expandiu as 5 funções originais para 6, colocando GOVERN no centro (junto a Identify, Protect, Detect, Respond e Recover). O NIST RMF Rev 2 (SP 800-37) tem 7 etapas começando por Prepare.'
          },
          {
            heading: 'Princípio de Kerckhoffs & Defesa em Profundidade',
            body: 'Um sistema criptográfico deve ser seguro mesmo que o algoritmo seja totalmente público — o segredo está exclusivamente na CHAVE (Kerckhoffs). Defesa em Profundidade aplica controles em múltiplas camadas (perímetro, rede, host, aplicação e dados).'
          }
        ]
      },
      {
        title: 'Unidade 02 — Camada de Aplicação, Portas e Segurança de Redes',
        source: 'Referências: RFC 9114 (HTTP/3) • IANA Registry • CompTIA Security+',
        cards: [
          {
            heading: 'Sockets e Protocolos de Aplicação Modernos',
            body: 'Um socket é o par Endereço IP + Porta L4 (ex.: 192.0.2.10:443). Na Web moderna, HTTP/1.1 e HTTP/2 usam TCP, enquanto HTTP/3 (RFC 9114) usa QUIC sobre UDP/443 com criptografia TLS 1.3 integrada.'
          },
          {
            heading: 'DNS na Prática de Cibersegurança',
            body: 'A hierarquia DNS vai de Root (.) → TLD (.br/.com) → Servidor Autoritativo. Registros essenciais: A (IPv4), AAAA (IPv6), CNAME (alias), MX (e-mail), NS (nameserver) e TXT (SPF/DKIM/DMARC). Proteja contra DNS Spoofing com DNSSEC e privacidade com DoT/DoH.'
          },
          {
            heading: 'Eliminação de Protocolos em Texto Claro',
            body: 'Nunca utilize Telnet (TCP 23), FTP (TCP 20/21), HTTP (TCP 80) ou POP3/IMAP sem TLS em ambientes corporativos: um atacante na rede captura credenciais via sniffing. Substitua por SSH (TCP 22), SFTP, HTTPS (TCP 443) e IMAPS (TCP 993).'
          },
          {
            heading: 'Segmentação de Perímetro e Zona DMZ',
            body: 'Servidores acessíveis pela Internet (Web, Proxy Reverso, DNS externo) devem ficar em uma DMZ (rede de perímetro) isolada pelo Firewall. Bancos de dados e estações corporativas ficam na LAN interna sem acesso direto da Internet.'
          }
        ]
      }
    ],

    labs: [
      /* ==================== LAB 4.1 (BÁSICO) ==================== */
      {
        id: 'lab-4-1',
        code: 'LAB 4.1',
        difficulty: 'Básico',
        type: 'layer-match',
        source: 'IANA & Segurança de Aplicação',
        title: 'Patch Panel — Protocolos de Aplicação, Portas IANA e Alternativas Seguras',
        summary: 'Conecte cada serviço corporativo à sua porta IANA correta (TCP/UDP) e à implementação segura usada em produção.',
        instructions:
          'Ligue cada cenário de aplicação da esquerda ao protocolo e porta exatos à direita.',
        leftTitle: 'Serviço / Requisito Corporativo',
        rightTitle: 'Protocolo & Porta IANA Correta',
        oneToOne: true,
        leftItems: [
          { id: 'app-ssh', label: 'Acesso administrativo remoto criptografado (substituto do Telnet)', sub: 'Apenas TCP + transferência segura via SFTP', expectedRight: 'prt-22' },
          { id: 'app-https', label: 'Navegação Web protegida por TLS (HTTP/2 e HTTP/3 QUIC)', sub: 'Confidencialidade e integridade na Web', expectedRight: 'prt-443' },
          { id: 'app-dns', label: 'Resolução de nomes FQDN (A, AAAA, MX, TXT) e transferência de zona', sub: 'UDP para consultas / TCP para zonas', expectedRight: 'prt-53' },
          { id: 'app-dhcp', label: 'Atribuição automática de IPv4, máscara, gateway e DNS (DORA)', sub: 'Servidor e cliente sobre UDP', expectedRight: 'prt-67' },
          { id: 'app-smtp', label: 'Submissão autenticada de e-mail com STARTTLS', sub: 'Envio seguro sobre TCP', expectedRight: 'prt-587' },
          { id: 'app-imaps', label: 'Sincronização criptografada de caixa de e-mail no servidor', sub: 'Substitui IMAP 143 em claro', expectedRight: 'prt-993' }
        ],
        rightItems: [
          { id: 'prt-22', label: 'SSH / SFTP — TCP 22', sub: 'Nunca opera em UDP' },
          { id: 'prt-443', label: 'HTTPS — TCP 443 (HTTP/3: UDP 443)', sub: 'TLS 1.2 / TLS 1.3' },
          { id: 'prt-53', label: 'DNS — UDP/TCP 53', sub: 'Proteger com DNSSEC / DoT / DoH' },
          { id: 'prt-67', label: 'DHCP — UDP 67 / 68', sub: 'Discover → Offer → Request → ACK' },
          { id: 'prt-587', label: 'SMTP Submission — TCP 587', sub: 'Apenas TCP (relay: TCP 25)' },
          { id: 'prt-993', label: 'IMAPS — TCP 993', sub: 'Leitura segura de mensagens' }
        ],
        hints: [
          'SSH/SFTP usa exclusivamente TCP 22; HTTPS usa TCP 443 (e HTTP/3 usa UDP 443 via QUIC).',
          'DNS usa UDP/TCP 53; DHCP usa UDP 67 (servidor) e UDP 68 (cliente).',
          'E-mail seguro: envio SMTP autenticado usa TCP 587 e leitura sincronizada IMAPS usa TCP 993.'
        ],
        successMessage:
          'Portas IANA e versões seguras 100% dominadas! Conhecer portas de cor é pré-requisito para análise de logs, Wireshark e regras de firewall.'
      },

      /* ==================== LAB 4.2 (BÁSICO) ==================== */
      {
        id: 'lab-4-2',
        code: 'LAB 4.2',
        difficulty: 'Básico',
        type: 'layer-match',
        source: 'Governança & Princípios de SI (NIST / ISO)',
        title: 'Patch Panel — Tríade CID, NIST CSF 2.0, Kerckhoffs e Gestão de Riscos',
        summary: 'Conecte cada cenário real de cibersegurança ao pilar, framework ou princípio técnico exato correspondente.',
        instructions:
          'Associe cada situação prática da esquerda ao conceito oficial de Segurança da Informação à direita.',
        leftTitle: 'Cenário Real de Segurança da Informação',
        rightTitle: 'Pilar / Princípio / Framework',
        oneToOne: true,
        leftItems: [
          { id: 'si-conf', label: 'Criptografar backups e tráfego TLS para impedir leitura por terceiros', sub: 'Proteção contra divulgação indevida', expectedRight: 'p-conf' },
          { id: 'si-int', label: 'Validar hash SHA-256 de um instalador para garantir que não foi adulterado', sub: 'Detecção de modificação não autorizada', expectedRight: 'p-int' },
          { id: 'si-disp', label: 'Implantar links redundantes e mitigação anti-DDoS no portal web', sub: 'Continuidade de serviço para usuários', expectedRight: 'p-disp' },
          { id: 'si-nrep', label: 'Assinar digitalmente um contrato com chave privada para impedir negação de autoria', sub: 'Rastreabilidade jurídica e criptográfica', expectedRight: 'p-nrep' },
          { id: 'si-kerck', label: 'Usar algoritmo aberto e auditado (AES-256) protegendo apenas o sigilo da chave', sub: 'Rejeita "segurança por obscuridade"', expectedRight: 'p-kerck' },
          { id: 'si-nist', label: 'Adotar o framework com 6 funções (Govern, Identify, Protect, Detect, Respond, Recover)', sub: 'Atualização oficial de 2024', expectedRight: 'p-nist' }
        ],
        rightItems: [
          { id: 'p-conf', label: 'Confidencialidade', sub: 'Pilar C da Tríade CID' },
          { id: 'p-int', label: 'Integridade', sub: 'Pilar I da Tríade CID' },
          { id: 'p-disp', label: 'Disponibilidade', sub: 'Pilar D da Tríade CID' },
          { id: 'p-nrep', label: 'Não-Repúdio (Irretratabilidade)', sub: 'Garantia de autoria' },
          { id: 'p-kerck', label: 'Princípio de Kerckhoffs', sub: 'Base da criptografia moderna' },
          { id: 'p-nist', label: 'NIST CSF 2.0', sub: 'Cybersecurity Framework 2.0' }
        ],
        hints: [
          'Criptografia de sigilo → Confidencialidade; verificação por hash SHA-256 → Integridade; redundância/anti-DDoS → Disponibilidade.',
          'Assinatura digital que impede alguém de negar ter enviado uma transação garante Não-Repúdio.',
          'Algoritmo público + chave secreta define o Princípio de Kerckhoffs; o framework de 6 funções (com Govern) é o NIST CSF 2.0.'
        ],
        successMessage:
          'Fundamentos de Segurança da Informação validados com rigor de mercado (NIST CSF 2.0 + Kerckhoffs + CIANA)!'
      },

      /* ==================== LAB 4.3 (INTERMEDIÁRIO) ==================== */
      {
        id: 'lab-4-3',
        code: 'LAB 4.3',
        difficulty: 'Intermediário',
        type: 'cable-connect',
        source: 'Defesa em Profundidade & Zona DMZ',
        title: 'Arquitetura Segura de Perímetro — Isolamento DMZ vs. LAN Interna',
        summary: 'Estruture a rede corporativa separando Internet (não confiável), DMZ (servidores públicos) e LAN Interna (usuários e banco de dados) através do Firewall de Borda.',
        instructions:
          'Monte a topologia de segurança em três zonas (WAN, DMZ e LAN) seguindo o princípio de Defesa em Profundidade — jamais exponha o Banco de Dados ou a LAN diretamente à Internet:',
        requirements: [
          'Conecte a nuvem Internet (WAN) à interface externa do Firewall-Borda via Enlace WAN (Não Confiável).',
          'Conecte o Switch-DMZ à interface DMZ dedicada do Firewall-Borda via Enlace DMZ.',
          'Conecte Servidor-Web (HTTPS) e DNS-Externo ao Switch-DMZ via Enlace DMZ.',
          'Conecte o Switch-LAN ao Firewall-Borda (interface interna) via Enlace LAN Interna.',
          'Conecte PC-Corporativo e Banco-de-Dados ao Switch-LAN via Enlace LAN Interna (isolados da Internet direta).'
        ],
        mediaTools: [
          { id: 'wan', label: 'Enlace WAN (Zona Não Confiável)', shortLabel: 'WAN', color: '#f43f5e', dashed: true },
          { id: 'dmz', label: 'Enlace DMZ (Zona Desmilitarizada)', shortLabel: 'DMZ', color: '#f59e0b', dashed: false },
          { id: 'lan', label: 'Enlace LAN Interna (Zona Confiável)', shortLabel: 'LAN INT', color: '#10b981', dashed: false }
        ],
        zones: [
          { x: 3, y: 24, w: 18, h: 52, label: 'Internet (WAN)' },
          { x: 40, y: 5, w: 56, h: 42, label: 'DMZ — Servidores Públicos Isolados' },
          { x: 40, y: 52, w: 56, h: 43, label: 'LAN Interna — Rede Corporativa & Dados' }
        ],
        nodes: [
          { id: 'inet', label: 'Internet (WAN)', sub: 'Tráfego Externo', icon: '☁️', x: 12, y: 50 },
          { id: 'fw', label: 'Firewall-Borda', sub: '3 Zonas (WAN/DMZ/LAN)', icon: '🛡️', x: 30, y: 50 },
          { id: 'swdmz', label: 'Switch-DMZ', sub: 'Segmento DMZ', icon: '🔀', x: 56, y: 26 },
          { id: 'web', label: 'Servidor-Web', sub: 'HTTPS 443 (Público)', icon: '🌐', x: 83, y: 17 },
          { id: 'dns', label: 'DNS-Externo', sub: 'UDP/TCP 53 (Público)', icon: '📇', x: 83, y: 36 },
          { id: 'swlan', label: 'Switch-LAN', sub: 'Segmento Interno', icon: '🔀', x: 56, y: 74 },
          { id: 'pc', label: 'PC-Corporativo', sub: 'Estação Interna', icon: '💻', x: 83, y: 65 },
          { id: 'db', label: 'Banco-de-Dados', sub: 'Dados Críticos (Privado)', icon: '🗄️', x: 83, y: 84 }
        ],
        expectedLinks: [
          { from: 'inet', to: 'fw', medium: 'wan' },
          { from: 'fw', to: 'swdmz', medium: 'dmz' },
          { from: 'swdmz', to: 'web', medium: 'dmz' },
          { from: 'swdmz', to: 'dns', medium: 'dmz' },
          { from: 'fw', to: 'swlan', medium: 'lan' },
          { from: 'swlan', to: 'pc', medium: 'lan' },
          { from: 'swlan', to: 'db', medium: 'lan' }
        ],
        hints: [
          'Todo tráfego externo passa obrigatoriamente pelo Firewall-Borda (Internet ↔ Firewall via WAN).',
          'A DMZ (Switch-DMZ ligado ao Firewall) abriga apenas serviços públicos: Servidor-Web e DNS-Externo.',
          'A LAN Interna (Switch-LAN ligado ao Firewall) protege PC-Corporativo e Banco-de-Dados, impedindo acesso direto da Internet caso a DMZ seja comprometida.'
        ],
        successMessage:
          'Arquitetura de 3 zonas (WAN / DMZ / LAN) implementada corretamente! Mesmo que o Servidor-Web na DMZ sofra ataque, o Firewall impede movimento lateral livre para o Banco de Dados.'
      },

      /* ==================== LAB 4.4 (AVANÇADO) ==================== */
      {
        id: 'lab-4-4',
        code: 'LAB 4.4',
        difficulty: 'Avançado',
        type: 'config-matrix',
        source: 'DNS, DHCP DORA & HTTP/3 (RFC 9114)',
        title: 'Engenharia da Camada de Aplicação — DNS, DHCP e HTTP/3',
        summary: 'Configure registros DNS reais de uma empresa, valide o fluxo completo DHCP DORA e identifique corretamente protocolos de transporte da Web moderna.',
        instructions:
          'Preencha os parâmetros técnicos de DNS, DHCP e Web abaixo com precisão de mercado.',
        tasks: [
          {
            shortLabel: 'DNS & E-mail',
            title: 'Zona DNS Corporativa — empresa.com.br',
            tag: 'Registros DNS + Segurança',
            description: 'Selecione o tipo de registro DNS exato para cada necessidade operacional e de segurança.',
            fields: [
              {
                id: 'dns_v4',
                label: 'Apontar "www.empresa.com.br" para o IPv4 203.0.113.10',
                options: ['A', 'AAAA', 'CNAME', 'MX', 'TXT'],
                expected: 'A'
              },
              {
                id: 'dns_v6',
                label: 'Apontar "www.empresa.com.br" para o IPv6 2001:db8::10',
                options: ['A', 'AAAA', 'CNAME', 'MX', 'PTR'],
                expected: 'AAAA'
              },
              {
                id: 'dns_mx',
                label: 'Indicar o servidor responsável por receber e-mails do domínio',
                options: ['A', 'CNAME', 'MX', 'NS', 'TXT'],
                expected: 'MX'
              },
              {
                id: 'dns_txt',
                label: 'Publicar políticas SPF e DMARC contra falsificação de e-mails',
                options: ['A', 'AAAA', 'MX', 'TXT', 'CNAME'],
                expected: 'TXT'
              },
              {
                id: 'dhcp_seq',
                label: 'Ordem correta das 4 mensagens do processo DHCP (DORA)',
                options: [
                  'Discover → Offer → Request → Acknowledge',
                  'Offer → Discover → Acknowledge → Request',
                  'Request → Discover → Offer → Acknowledge',
                  'SYN → SYN-ACK → ACK → FIN'
                ],
                expected: 'Discover → Offer → Request → Acknowledge'
              },
              {
                id: 'http3_trans',
                label: 'Qual protocolo de transporte é utilizado pelo HTTP/3 (RFC 9114)?',
                options: ['TCP porta 80', 'TCP porta 443', 'UDP porta 443 (QUIC)', 'ICMPv6'],
                expected: 'UDP porta 443 (QUIC)'
              }
            ]
          }
        ],
        hints: [
          'Registros DNS: A = IPv4 (32 bits), AAAA = IPv6 (128 bits), MX = Mail Exchanger (e-mail), TXT = texto livre (SPF/DKIM/DMARC).',
          'O acrônimo DORA no DHCP representa exatamente: Discover → Offer → Request → Acknowledge.',
          'Diferente de HTTP/1.1 e HTTP/2 (TCP), o HTTP/3 (RFC 9114) roda sobre QUIC utilizando UDP na porta 443.'
        ],
        successMessage:
          'Domínio total da Camada de Aplicação! Registros DNS, fluxo DORA e arquitetura HTTP/3 validados sem erros.'
      },

      /* ==================== LAB 4.5 (AVANÇADO) ==================== */
      {
        id: 'lab-4-5',
        code: 'LAB 4.5',
        difficulty: 'Avançado',
        type: 'troubleshoot',
        source: 'Auditoria SOC • Camada de Aplicação',
        title: 'Auditoria SOC — Vazamento de Credenciais em Texto Claro & Falha DNS',
        summary: 'Inspecione capturas de pacotes e logs de rede no terminal para diagnosticar uma vulnerabilidade grave de texto claro e um incidente de resolução de nomes.',
        instructions:
          'Analise a telemetria de cada incidente e registre o diagnóstico correto.',
        incidents: [
          {
            tabLabel: 'Incidente 01: Sniffing LAN',
            title: 'Analista SOC captura senha administrativa em captura Wireshark na rede interna',
            symptom:
              'Durante auditoria de segurança, uma captura passiva de pacotes revelou a senha do administrador de servidores trafegando legível na rede.',
            devices: [
              {
                name: 'Sensor-Wireshark',
                role: 'Captura de Pacotes',
                icon: '🔎',
                telemetry:
                  'Frame 412: 10.10.1.15:51022 -> 10.10.2.50:23 [TCP]\nProtocol: TELNET\nPayload ASCII: "login: admin\\r\\nPassword: Str0ng@2026\\r\\n"\n\nFrame 509: 10.10.1.15:51044 -> 10.10.2.50:21 [TCP]\nProtocol: FTP\nPayload ASCII: "USER deploy\\r\\nPASS ProdKey#99\\r\\n"'
              },
              {
                name: 'Servidor-Linux-01',
                role: 'Servidor Alvo',
                icon: '🗄️',
                telemetry:
                  'Portas abertas (ss -tulnp):\n  TCP 21  (vsftpd — FTP sem TLS)\n  TCP 22  (sshd — OpenSSH 9.6 ativo)\n  TCP 23  (telnetd — ATIVO)\n  TCP 443 (nginx — HTTPS TLS 1.3)'
              }
            ],
            layerOptions: ['Camada 1 — Física', 'Camada 2 — Enlace', 'Camada 4 — Transporte', 'Camada 7 — Aplicação (Protocolos em Claro)'],
            causeOptions: [
              'Uso dos protocolos legados Telnet (TCP 23) e FTP (TCP 21), que transmitem credenciais em texto claro sem criptografia',
              'Falha no protocolo TLS 1.3 da porta 443',
              'Cabo UTP com mais de 100 metros',
              'Conflito de registro DNS MX'
            ],
            actionOptions: [
              'Desativar telnetd (TCP 23) e FTP claro (TCP 21), padronizando acesso via SSH (TCP 22) e transferência via SFTP, e rotacionar as senhas expostas',
              'Mudar a porta do Telnet para UDP 23 para criptografar o tráfego',
              'Ocultar o nome do servidor no DNS para aplicar segurança por obscuridade',
              'Desativar o OpenSSH na porta 22'
            ],
            expected: {
              layer: 'Camada 7 — Aplicação (Protocolos em Claro)',
              cause: 'Uso dos protocolos legados Telnet (TCP 23) e FTP (TCP 21), que transmitem credenciais em texto claro sem criptografia',
              action: 'Desativar telnetd (TCP 23) e FTP claro (TCP 21), padronizando acesso via SSH (TCP 22) e transferência via SFTP, e rotacionar as senhas expostas'
            }
          },
          {
            tabLabel: 'Incidente 02: Site Inacessível por Nome',
            title: 'Usuários acessam portal pelo IP 203.0.113.20, mas "portal.empresa.local" falha',
            symptom:
              'Após migração do servidor web interno, digitar https://203.0.113.20 abre normalmente, mas digitar https://portal.empresa.local retorna ERR_NAME_NOT_RESOLVED.',
            devices: [
              {
                name: 'PC-Usuario',
                role: 'Estação de Trabalho',
                icon: '💻',
                telemetry:
                  '> ping 203.0.113.20 -> Reply time=2ms (OK)\n> curl -I https://203.0.113.20 -> HTTP/2 200 OK\n> nslookup portal.empresa.local\nServer: 10.10.2.53\n** server can\'t find portal.empresa.local: NXDOMAIN'
              },
              {
                name: 'Servidor-DNS',
                role: 'DNS Interno (10.10.2.53)',
                icon: '📇',
                telemetry:
                  'Zona: empresa.local (Status: RUNNING, UDP/TCP 53 OK)\nRegistros cadastrados:\n  mail.empresa.local    IN  A    10.10.2.25\n  intranet.empresa.local IN A    10.10.2.30\n  (nenhum registro A encontrado para portal.empresa.local)'
              }
            ],
            layerOptions: ['Camada 1 — Física', 'Camada 3 — Rede (IP)', 'Camada 4 — Transporte', 'Camada 7 — Aplicação (DNS)'],
            causeOptions: [
              'Ausência do registro DNS do tipo A para "portal.empresa.local" apontando para 203.0.113.20 (retornando NXDOMAIN)',
              'Servidor Web offline na porta 443',
              'Default Gateway incorreto no PC-Usuario',
              'Bloqueio de VLAN no switch de acesso'
            ],
            actionOptions: [
              'Criar o registro DNS tipo A para "portal.empresa.local" apontando para 203.0.113.20 no Servidor-DNS',
              'Alterar o endereço IP do PC-Usuario para 203.0.113.20',
              'Substituir TCP por UDP no servidor Nginx',
              'Reiniciar o cabo de fibra óptica da matriz'
            ],
            expected: {
              layer: 'Camada 7 — Aplicação (DNS)',
              cause: 'Ausência do registro DNS do tipo A para "portal.empresa.local" apontando para 203.0.113.20 (retornando NXDOMAIN)',
              action: 'Criar o registro DNS tipo A para "portal.empresa.local" apontando para 203.0.113.20 no Servidor-DNS'
            }
          }
        ],
        hints: [
          'No Incidente 01, veja as portas 23 (TELNET) e 21 (FTP) na captura Wireshark: ambas exibem usuário e senha em ASCII puro.',
          'Além de substituir Telnet/FTP por SSH/SFTP, em resposta a incidentes reais toda credencial exposta em claro precisa ser rotacionada!',
          'No Incidente 02, o acesso por IP funciona (L1–L4 OK!), mas nslookup retorna NXDOMAIN porque falta o registro DNS tipo A na zona do Servidor-DNS.'
        ],
        successMessage:
          'Diagnósticos aprovados! Eliminar protocolos em texto claro e isolar falhas de DNS com nslookup/dig são competências essenciais em cibersegurança.'
      }
    ],

    exam: {
      passingScore: 7.0,
      questions: [
        {
          id: 'm4q1',
          topic: 'Fundamentos de SI',
          question: 'Qual função foi adicionada no NIST Cybersecurity Framework (CSF) 2.0 em 2024, elevando o framework de 5 para 6 funções principais?',
          options: ['Encrypt', 'Govern', 'Patch', 'Audit'],
          correctIndex: 1,
          reference: 'NIST CSF 2.0 (2024)',
          explanation: 'O NIST CSF 2.0 adicionou a função GOVERN ao centro das 5 funções anteriores (Identify, Protect, Detect, Respond, Recover).'
        },
        {
          id: 'm4q2',
          topic: 'Fundamentos de SI',
          question: 'O que estabelece o Princípio de Kerckhoffs na criptografia moderna?',
          options: [
            'O algoritmo criptográfico deve permanecer secreto para garantir segurança.',
            'Um sistema criptográfico deve ser seguro mesmo que tudo sobre o algoritmo seja público, dependendo exclusivamente do sigilo da CHAVE.',
            'Senhas devem ser transmitidas em texto claro para facilitar auditoria.',
            'A criptografia substitui a necessidade de controle de acesso e backups.'
          ],
          correctIndex: 1,
          reference: 'Princípio de Kerckhoffs / NIST',
          explanation: 'Segurança por obscuridade falha. Algoritmos abertos e revisados por pares (como AES e ChaCha20) são seguros porque apenas a chave criptográfica é secreta.'
        },
        {
          id: 'm4q3',
          topic: 'Fundamentos de SI',
          question: 'Na gestão de riscos de Segurança da Informação, qual afirmação relaciona corretamente Vulnerabilidade, Ameaça e Risco Residual?',
          options: [
            'Vulnerabilidade é uma fraqueza no ativo; Ameaça é o evento/agente que pode explorá-la; Risco Residual é o nível de risco que permanece mesmo após aplicar controles de mitigação.',
            'Mitigar um risco sempre o reduz matematicamente a zero absoluto.',
            'Vulnerabilidade e Ameaça são sinônimos exatos.',
            'Transferir risco significa desligar o servidor permanentemente.'
          ],
          correctIndex: 0,
          reference: 'ISO/IEC 27005 / NIST RMF',
          explanation: 'Controles reduzem o risco, mas nunca o eliminam por completo; o risco remanescente após os controles é o Risco Residual.'
        },
        {
          id: 'm4q4',
          topic: 'Camada de Aplicação',
          question: 'Qual é o protocolo de transporte utilizado pelo HTTP/3 segundo a RFC 9114?',
          options: [
            'TCP porta 80 exclusivamente.',
            'QUIC sobre UDP (tipicamente porta 443) com TLS 1.3 integrado.',
            'ICMP sobre Camada 3.',
            'Telnet sobre TCP porta 23.'
          ],
          correctIndex: 1,
          reference: 'RFC 9114 (HTTP/3)',
          explanation: 'HTTP/1.1 e HTTP/2 rodam sobre TCP, mas o HTTP/3 utiliza QUIC sobre UDP/443 para reduzir latência de handshake e eliminar head-of-line blocking do TCP.'
        },
        {
          id: 'm4q5',
          topic: 'Camada de Aplicação',
          question: 'Sobre os protocolos SSH (porta 22), Telnet (porta 23) e SMTP (porta 25/587), qual protocolo de Camada de Transporte eles utilizam oficialmente?',
          options: [
            'Todos utilizam exclusivamente UDP.',
            'Todos utilizam exclusivamente TCP.',
            'SSH usa UDP e SMTP usa ICMP.',
            'Telnet usa UDP e SSH usa ARP.'
          ],
          correctIndex: 1,
          reference: 'IANA Service Registry / RFC 4251 / RFC 5321',
          explanation: 'SSH, Telnet e SMTP exigem entrega confiável e ordenada, operando exclusivamente sobre TCP.'
        },
        {
          id: 'm4q6',
          topic: 'Camada de Aplicação',
          question: 'Qual tipo de registro DNS resolve um nome de domínio para um endereço IPv6 (128 bits) e qual registro é usado para publicar políticas SPF/DMARC?',
          options: [
            'A para IPv6; MX para SPF.',
            'AAAA para IPv6; TXT para SPF/DMARC.',
            'CNAME para IPv6; NS para SPF.',
            'PTR para IPv6; A para DMARC.'
          ],
          correctIndex: 1,
          reference: 'RFC 3596 (AAAA) / RFC 7208 (SPF)',
          explanation: 'O registro AAAA armazena endereços IPv6 (4× o tamanho de um IPv4). Registros TXT armazenam SPF, DKIM e DMARC.'
        },
        {
          id: 'm4q7',
          topic: 'Camada de Aplicação',
          question: 'Qual é a sequência exata de mensagens do processo DHCP (DORA) e quais portas UDP ele utiliza?',
          options: [
            'Discover → Offer → Request → Acknowledge, usando UDP 67 (servidor) e UDP 68 (cliente).',
            'SYN → SYN-ACK → ACK → FIN, usando TCP 80.',
            'Discover → Request → Offer → Acknowledge, usando TCP 53.',
            'Request → Reply → Confirm → Close, usando UDP 69.'
          ],
          correctIndex: 0,
          reference: 'RFC 2131 (DHCP)',
          explanation: 'No DHCP (UDP 67 servidor / 68 cliente), o cliente envia Discover, o servidor responde Offer, o cliente envia Request e o servidor confirma com Acknowledge.'
        },
        {
          id: 'm4q8',
          topic: 'Camada de Aplicação',
          question: 'Qual par substitui com segurança os protocolos legados em texto claro Telnet (TCP 23) e FTP (TCP 20/21)?',
          options: [
            'HTTP (TCP 80) e TFTP (UDP 69).',
            'SSH (TCP 22) e SFTP (sobre SSH TCP 22) ou FTPS.',
            'SNMPv1 e POP3 (TCP 110).',
            'Finger (TCP 79) e Gopher (TCP 70).'
          ],
          correctIndex: 1,
          reference: 'CompTIA Security+ / RFC 4251',
          explanation: 'SSH substitui Telnet com criptografia forte na porta TCP 22, e SFTP (subsistema do SSH) ou FTPS substituem o FTP em texto claro.'
        },
        {
          id: 'm4q9',
          topic: 'Segurança de Redes',
          question: 'Por que servidores públicos (como servidores Web e DNS externos) devem ser posicionados em uma zona DMZ separada da LAN interna?',
          options: [
            'Para aumentar a velocidade de download dos funcionários.',
            'Para isolar ativos expostos à Internet; caso sejam comprometidos, o firewall restringe o movimento lateral até a LAN interna e bancos de dados.',
            'Para permitir que a Internet acesse diretamente o banco de dados interno.',
            'Para eliminar a necessidade de certificados HTTPS.'
          ],
          correctIndex: 1,
          reference: 'Defesa em Profundidade / NIST SP 800-41',
          explanation: 'A DMZ cria uma zona tampão controlada pelo firewall entre a rede externa não confiável e os ativos críticos internos.'
        },
        {
          id: 'm4q10',
          topic: 'Fundamentos de SI',
          question: 'Na escala CVSS v3.1, qual faixa de pontuação representa vulnerabilidades de severidade Crítica (Critical) e qual nota representa severidade Nenhuma (None)?',
          options: [
            'Crítica: 9.0 a 10.0; Nenhuma (None): 0.0.',
            'Crítica: 5.0 a 7.0; Nenhuma: 1.0.',
            'Crítica: 7.0 a 8.9; Nenhuma: 2.0.',
            'CVSS v3.1 vai apenas de 1 a 5.'
          ],
          correctIndex: 0,
          reference: 'FIRST CVSS v3.1 Specification',
          explanation: 'Na especificação oficial FIRST CVSS v3.1: None = 0.0, Low = 0.1–3.9, Medium = 4.0–6.9, High = 7.0–8.9 e Critical = 9.0–10.0.'
        },
        {
          id: 'm4q11',
          topic: 'Segurança de Redes',
          question: 'Qual propriedade da Segurança da Informação é violada por um ataque DDoS que derruba um portal bancário impedindo clientes legítimos de acessá-lo?',
          options: [
            'Confidencialidade',
            'Integridade',
            'Disponibilidade',
            'Não-Repúdio'
          ],
          correctIndex: 2,
          reference: 'ISO/IEC 27000 / Tríade CID',
          explanation: 'Ataques de negação de serviço (DoS/DDoS) visam exaurir recursos e tornar o serviço inacessível, atacando diretamente o pilar de Disponibilidade.'
        },
        {
          id: 'm4q12',
          topic: 'Segurança de Redes',
          question: 'Em uma lista de controle de acesso (ACL) Cisco IOS, qual é a função real da palavra-chave "log" ao final de uma regra?',
          options: [
            'Solicitar login e senha do usuário na tela.',
            'Gerar mensagens informativas de auditoria (syslog) quando pacotes casam com aquela regra.',
            'Desligar a interface do roteador automaticamente.',
            'Converter a ACL em criptografia IPsec.'
          ],
          correctIndex: 1,
          reference: 'Cisco IOS Security Command Reference',
          explanation: 'A palavra-chave "log" registra eventos de correspondência no syslog para auditoria e monitoramento de segurança, sem relação com autenticação/login.'
        }
      ],
      questionsAlt: [
        {
          id: 'm4b1',
          topic: 'Fundamentos de SI',
          question: 'Qual pilar adicional à Tríade CID impede que o autor de uma transação ou documento assinado digitalmente negue posteriormente tê-lo enviado?',
          options: [
            'Disponibilidade',
            'Não-Repúdio (Irretratabilidade)',
            'Compressão de dados',
            'Fragmentação IP'
          ],
          correctIndex: 1,
          reference: 'ISO/IEC 27000 / CIANA',
          explanation: 'O Não-Repúdio (garantido por assinaturas digitais com chave privada e logs íntegros) comprova a autoria e impede negação posterior.'
        },
        {
          id: 'm4b2',
          topic: 'Fundamentos de SI',
          question: 'Uma empresa decide contratar um seguro cibernético para cobrir perdas financeiras caso ocorra um incidente de ransomware. Qual estratégia de tratamento de risco foi aplicada?',
          options: [
            'Evitar o risco',
            'Transferir (ou compartilhar) o risco',
            'Ignorar a vulnerabilidade',
            'Eliminar o ativo'
          ],
          correctIndex: 1,
          reference: 'ISO/IEC 27005 / NIST RMF',
          explanation: 'Transferir risco significa repassar parte do impacto financeiro ou operacional a terceiros (como seguradoras ou contratos com cláusulas de responsabilidade).'
        },
        {
          id: 'm4b3',
          topic: 'Fundamentos de SI',
          question: 'Quantas etapas compõem o NIST Risk Management Framework (RMF — SP 800-37 Rev 2) e qual etapa inicia o ciclo?',
          options: [
            '5 etapas, iniciando em Recover.',
            '7 etapas, iniciando em Prepare.',
            '3 etapas, iniciando em Monitor.',
            '4 etapas, iniciando em Authorize.'
          ],
          correctIndex: 1,
          reference: 'NIST SP 800-37 Rev 2',
          explanation: 'O NIST RMF Rev 2 possui 7 etapas: Prepare, Categorize, Select, Implement, Assess, Authorize e Monitor.'
        },
        {
          id: 'm4b4',
          topic: 'Camada de Aplicação',
          question: 'O que define tecnicamente um "Socket" na comunicação em redes TCP/IP?',
          options: [
            'Apenas o endereço MAC da placa de rede.',
            'A combinação de um Endereço IP com um número de Porta de Transporte (ex.: 203.0.113.10:443).',
            'O cabo de fibra óptica conectado ao switch.',
            'O nome do fabricante do roteador.'
          ],
          correctIndex: 1,
          reference: 'RFC 9293 / Engenharia de Redes',
          explanation: 'Um socket (IP + Porta L4) identifica unicamente um ponto de extremidade de comunicação de uma aplicação em um host da rede.'
        },
        {
          id: 'm4b5',
          topic: 'Camada de Aplicação',
          question: 'Em qual situação o protocolo DNS utiliza TCP porta 53 em vez de UDP porta 53?',
          options: [
            'Nunca; DNS só funciona em UDP.',
            'Em transferências de zona (AXFR/IXFR) e quando respostas DNS (como com DNSSEC) excedem o limite de tamanho padrão em UDP.',
            'Apenas quando o computador não tem endereço IP.',
            'Apenas para enviar e-mails SMTP.'
          ],
          correctIndex: 1,
          reference: 'RFC 1035 / RFC 7766 (DNS over TCP)',
          explanation: 'Consultas simples usam UDP/53 pela baixa latência, mas transferências de zona e respostas truncadas/grandes usam TCP/53.'
        },
        {
          id: 'm4b6',
          topic: 'Camada de Aplicação',
          question: 'Quais protocolos criptografam consultas DNS em trânsito para proteger a privacidade do usuário contra espionagem na rede local ou no ISP?',
          options: [
            'Telnet e FTP.',
            'DoT (DNS over TLS — TCP 853) e DoH (DNS over HTTPS — TCP 443).',
            'ARP e ICMP.',
            'HTTP/1.0 e POP3.'
          ],
          correctIndex: 1,
          reference: 'RFC 7858 (DoT) & RFC 8484 (DoH)',
          explanation: 'DoT encapsula consultas DNS em TLS na porta TCP 853, e DoH encapsula consultas DNS em HTTPS na porta TCP 443.'
        },
        {
          id: 'm4b7',
          topic: 'Camada de Aplicação',
          question: 'Qual porta e protocolo são recomendados atualmente para submissão autenticada de e-mails com criptografia STARTTLS e para leitura sincronizada segura (IMAPS)?',
          options: [
            'SMTP TCP 587 (submissão) e IMAPS TCP 993.',
            'UDP 25 e UDP 110.',
            'TCP 23 e TCP 21.',
            'UDP 67 e UDP 68.'
          ],
          correctIndex: 0,
          reference: 'RFC 6409 / RFC 8314 / IANA',
          explanation: 'TCP 587 com STARTTLS é o padrão para submissão autenticada de e-mail, e IMAPS (TCP 993) protege a leitura/sincronização com TLS.'
        },
        {
          id: 'm4b8',
          topic: 'Segurança de Redes',
          question: 'Qual é o risco imediato de manter um servidor administrativo acessível via Telnet (TCP 23) em uma rede corporativa?',
          options: [
            'Telnet consome mais fibra óptica que SSH.',
            'Credenciais de login e comandos trafegam em texto claro, podendo ser capturados trivialmente por sniffing na rede.',
            'Telnet bloqueia automaticamente o servidor DNS.',
            'Telnet só funciona em redes IPv6.'
          ],
          correctIndex: 1,
          reference: 'CompTIA Security+ / RFC 4251',
          explanation: 'Telnet não possui criptografia; qualquer atacante com acesso ao segmento de rede lê usuário, senha e sessão inteira no Wireshark.'
        },
        {
          id: 'm4b9',
          topic: 'Segurança de Redes',
          question: 'O que caracteriza o conceito de "Defesa em Profundidade" (Defense in Depth) em arquitetura de cibersegurança?',
          options: [
            'Confiar em um único firewall potente na borda e deixar a rede interna sem controles.',
            'Aplicar múltiplas camadas independentes de controles (perímetro, segmentação de rede, host, aplicação, identidade e dados) para que uma falha isolada não comprometa tudo.',
            'Ocultar o nome do algoritmo de criptografia usado.',
            'Desligar todos os logs para economizar disco.'
          ],
          correctIndex: 1,
          reference: 'NIST SP 800-53 / CompTIA Security+',
          explanation: 'Defesa em Profundidade cria barreiras redundantes em várias camadas: se um controle falhar, o próximo contém ou detecta o atacante.'
        },
        {
          id: 'm4b10',
          topic: 'Fundamentos de SI',
          question: 'Um arquivo de software disponibilizado para download vem acompanhado de seu hash SHA-256 oficial. Qual pilar da Segurança da Informação o usuário valida ao conferir esse hash?',
          options: [
            'Confidencialidade',
            'Integridade',
            'Disponibilidade',
            'Balanceamento de carga'
          ],
          correctIndex: 1,
          reference: 'ISO/IEC 27000 / Criptografia Aplicada',
          explanation: 'Funções hash criptográficas (como SHA-256) permitem verificar se o arquivo permanece íntegro e sem adulteração desde a origem.'
        },
        {
          id: 'm4b11',
          topic: 'Camada de Aplicação',
          question: 'Qual tipo de registro DNS aponta qual servidor de correio é responsável por receber os e-mails destinados a um domínio?',
          options: [
            'Registro A',
            'Registro MX (Mail Exchanger)',
            'Registro PTR',
            'Registro AAAA'
          ],
          correctIndex: 1,
          reference: 'RFC 1035 / RFC 5321',
          explanation: 'Registros MX indicam os servidores de recebimento de e-mail do domínio e suas respectivas prioridades.'
        },
        {
          id: 'm4b12',
          topic: 'Segurança de Redes',
          question: 'Por que protocolos como SSL 3.0 e TLS 1.0/1.1 foram descontinuados em servidores HTTPS modernos?',
          options: [
            'Porque exigem portas acima de 65535.',
            'Porque possuem vulnerabilidades criptográficas conhecidas (como POODLE e BEAST), devendo ser substituídos por TLS 1.2 ou TLS 1.3.',
            'Porque não funcionam em navegadores desktop.',
            'Porque só suportam redes Bluetooth.'
          ],
          correctIndex: 1,
          reference: 'RFC 7568 / RFC 8996 / RFC 8446 (TLS 1.3)',
          explanation: 'As RFCs 7568 e 8996 depreciaram formalmente SSL 3.0 e TLS 1.0/1.1 devido a falhas criptográficas; hoje recomenda-se TLS 1.3 (RFC 8446) ou TLS 1.2 endurecido.'
        }
      ]
    }
  };

  window.NetSecPlatform.registerModule(module04);
})();
