(function () {
  'use strict';

  const NetSecVisuals = {
    'mod01-fundamentos-redes': [
      {
        title: 'Exemplo Visual 1 — Encapsulamento Real e Regra de Ouro (MAC vs. IP)',
        subtitle: 'Clique em qualquer bloco do diagrama (como HTTP, TCP, IP, MAC, FCS ou Roteador) para entender o que acontece em cada etapa',
        badge: 'Interativo • Camadas 1 a 7',
        defaultHotspot: 'http',
        hotspots: {
          http: {
            label: 'Dados (HTTP)',
            title: 'Dados da Aplicação (HTTP / HTTPS)',
            layer: 'Camada 7 • Aplicação (PDU: Dados)',
            what: 'É a informação útil criada pelo navegador ou aplicativo (por exemplo, um pedido GET para abrir uma página web). Nessa etapa ainda não existem portas, IP nem endereço MAC.',
            tip: 'Tudo o que vem das camadas inferiores serve apenas para embalar e entregar esses dados com segurança até o servidor.'
          },
          tcp: {
            label: 'TCP (L4)',
            title: 'TCP — Transmission Control Protocol (Segmento)',
            layer: 'Camada 4 • Transporte (PDU: Segmento)',
            what: 'Adiciona o cabeçalho TCP com a porta de origem (ex.: 51422), porta de destino (ex.: 443), números de sequência e controle de entrega confiável.',
            tip: 'É o TCP que detecta segmentos perdidos e pede retransmissão. Se fosse vídeo ao vivo ou DNS simples, essa camada usaria UDP.'
          },
          ip: {
            label: 'IP (L3)',
            title: 'IP — Internet Protocol (Pacote)',
            layer: 'Camada 3 • Rede (PDU: Pacote)',
            what: 'Adiciona o endereço lógico IP de origem (192.168.1.10) e o IP de destino final (203.0.113.50), além do campo TTL.',
            tip: 'Regra de ouro: os endereços IP de origem e destino permanecem os mesmos de ponta a ponta (salvo quando há NAT).'
          },
          mac: {
            label: 'MAC (L2)',
            title: 'Cabeçalho MAC — Media Access Control (Quadro)',
            layer: 'Camada 2 • Enlace (PDU: Quadro / Frame)',
            what: 'Adiciona o endereço físico de 48 bits da placa de rede de origem e o endereço físico do próximo salto na rede local (Switch/Gateway).',
            tip: 'Diferente do IP, o endereço MAC só vale dentro da rede local (LAN) e é trocado toda vez que o pacote atravessa um roteador.'
          },
          fcs: {
            label: 'FCS (CRC-32)',
            title: 'FCS — Frame Check Sequence (Sequência de Verificação de Quadro)',
            layer: 'Camada 2 • Trailer no Final do Quadro Ethernet (4 bytes / 32 bits)',
            what: 'É um código matemático (CRC-32) calculado pela placa de rede sobre todo o quadro antes de transformá-lo em bits no cabo. A placa receptora refaz o cálculo: se o resultado não bater por ruído ou cabo ruim, o quadro corrompido é descartado.',
            tip: 'Atenção em prova: o FCS apenas detecta erro e descarta o quadro. Quem percebe a falta e pede retransmissão é o TCP na Camada 4.'
          },
          host: {
            label: 'Notebook (Origem)',
            title: 'Host de Origem (192.168.1.10)',
            layer: 'Origem • Encapsulamento L7 → L1',
            what: 'Compara seu IP e máscara com o IP de destino (203.0.113.50). Ao perceber que o servidor está em outra rede, descobre via ARP o MAC do Gateway (BB:BB:BB:01).',
            tip: 'Um computador nunca envia um quadro diretamente para o MAC de um servidor na internet — ele sempre envia para o MAC do Gateway.'
          },
          'gw-headers': {
            label: 'MAC Dst vs. IP Dst',
            title: 'Regra de Ouro na LAN: MAC do Gateway + IP do Servidor',
            layer: 'Camada 2 (Local) + Camada 3 (Global)',
            what: 'Dentro da rede local, o quadro sai com MAC de destino = BB:BB (Gateway) para chegar ao roteador, mas com IP de destino = 203.0.113.50 (Servidor Remoto).',
            tip: 'Se uma questão perguntar qual MAC de destino vai no quadro para acessar a internet, a resposta é sempre o MAC do Default Gateway.'
          },
          router: {
            label: 'Roteador (Gateway)',
            title: 'Roteador / Default Gateway (Camada 3)',
            layer: 'Camada 3 • Fronteira entre Redes',
            what: 'Recebe o quadro Ethernet, valida o FCS, descarta o cabeçalho MAC antigo (Camada 2), consulta a tabela de rotas pelo IP 203.0.113.50 e decrementa o TTL em 1.',
            tip: 'O quadro de Camada 2 termina no roteador. Para sair pela interface externa, o roteador cria um quadro totalmente novo.'
          },
          'wan-frame': {
            label: 'Novo Quadro WAN',
            title: 'Reencapsulamento L2 para o Próximo Salto',
            layer: 'Camada 2 (Novo) + Camada 3 (Intacto)',
            what: 'O roteador envolve o mesmo pacote IP (com IP Dst 203.0.113.50 intacto) dentro de um novo cabeçalho L2 (e novo FCS) direcionado ao próximo roteador do provedor.',
            tip: 'Esse processo se repete a cada salto (hop) na internet até o pacote alcançar a rede do servidor final.'
          },
          server: {
            label: 'Servidor Remoto',
            title: 'Destino Final (203.0.113.50)',
            layer: 'Destino • Desencapsulamento L1 → L7',
            what: 'Recebe os bits, valida o FCS, remove o cabeçalho MAC, confirma o IP 203.0.113.50, entrega o segmento TCP à porta correta e passa os dados HTTP para a aplicação.',
            tip: 'O desencapsulamento no destino faz exatamente o caminho inverso do encapsulamento na origem.'
          }
        },
        svg: `
          <svg viewBox="0 0 920 310" class="visual-svg" role="img" aria-label="Diagrama interativo de encapsulamento TCP/IP e regra MAC vs IP">
            <!-- Top: Encapsulation pipeline -->
            <text x="16" y="24" fill="#a1a1aa" font-size="11.5" font-family="monospace">1) ENCAPSULAMENTO NA ORIGEM (CLIQUE EM CADA BLOCO PARA INSPECIONAR)</text>

            <!-- L7 -->
            <g class="visual-hotspot" data-inspect="http" tabindex="0" role="button" aria-label="Inspecionar Dados HTTP">
              <rect x="16" y="38" width="160" height="44" rx="7" fill="#18181c" stroke="#34343d" stroke-width="1.5"/>
              <text x="96" y="57" text-anchor="middle" fill="#22c55e" font-size="11" font-family="monospace" font-weight="700">L7 — APLICAÇÃO</text>
              <text x="96" y="73" text-anchor="middle" fill="#f4f4f5" font-size="11.5" font-family="monospace">Dados (HTTP)</text>
            </g>

            <path d="M 180 60 L 204 60" stroke="#71717a" stroke-width="2"/>

            <!-- L4 -->
            <g class="visual-hotspot" data-inspect="tcp" tabindex="0" role="button" aria-label="Inspecionar TCP Camada 4">
              <rect x="208" y="38" width="180" height="44" rx="7" fill="#18181c" stroke="#f59e0b" stroke-width="1.5"/>
              <rect x="214" y="45" width="54" height="30" rx="4" fill="#272012" stroke="#f59e0b"/>
              <text x="241" y="64" text-anchor="middle" fill="#fbbf24" font-size="10.5" font-family="monospace" font-weight="700">TCP</text>
              <text x="328" y="57" text-anchor="middle" fill="#a1a1aa" font-size="10" font-family="monospace">L4 — SEGMENTO</text>
              <text x="328" y="72" text-anchor="middle" fill="#f4f4f5" font-size="11" font-family="monospace">Portas + Dados</text>
            </g>

            <path d="M 392 60 L 416 60" stroke="#71717a" stroke-width="2"/>

            <!-- L3 -->
            <g class="visual-hotspot" data-inspect="ip" tabindex="0" role="button" aria-label="Inspecionar IP Camada 3">
              <rect x="420" y="38" width="210" height="44" rx="7" fill="#18181c" stroke="#a855f7" stroke-width="1.5"/>
              <rect x="426" y="45" width="44" height="30" rx="4" fill="#22142e" stroke="#a855f7"/>
              <text x="448" y="64" text-anchor="middle" fill="#d8b4fe" font-size="10.5" font-family="monospace" font-weight="700">IP</text>
              <rect x="474" y="45" width="44" height="30" rx="4" fill="#272012" stroke="#f59e0b"/>
              <text x="496" y="64" text-anchor="middle" fill="#fbbf24" font-size="10.5" font-family="monospace" font-weight="700">TCP</text>
              <text x="572" y="57" text-anchor="middle" fill="#a1a1aa" font-size="10" font-family="monospace">L3 — PACOTE</text>
              <text x="572" y="72" text-anchor="middle" fill="#f4f4f5" font-size="11" font-family="monospace">Dados</text>
            </g>

            <path d="M 634 60 L 656 60" stroke="#71717a" stroke-width="2"/>

            <!-- L2 frame container -->
            <rect x="660" y="38" width="244" height="44" rx="7" fill="#18181c" stroke="#22c55e" stroke-width="1.8"/>
            <g class="visual-hotspot" data-inspect="mac" tabindex="0" role="button" aria-label="Inspecionar Cabeçalho MAC">
              <rect x="666" y="45" width="42" height="30" rx="4" fill="#0d2618" stroke="#22c55e"/>
              <text x="687" y="64" text-anchor="middle" fill="#4ade80" font-size="10" font-family="monospace" font-weight="700">MAC</text>
            </g>
            <g class="visual-hotspot" data-inspect="ip" tabindex="0" role="button" aria-label="Inspecionar Cabeçalho IP no Quadro">
              <rect x="711" y="45" width="32" height="30" rx="4" fill="#22142e" stroke="#a855f7"/>
              <text x="727" y="64" text-anchor="middle" fill="#d8b4fe" font-size="10" font-family="monospace" font-weight="700">IP</text>
            </g>
            <g class="visual-hotspot" data-inspect="tcp" tabindex="0" role="button" aria-label="Inspecionar Cabeçalho TCP no Quadro">
              <rect x="746" y="45" width="36" height="30" rx="4" fill="#272012" stroke="#f59e0b"/>
              <text x="764" y="64" text-anchor="middle" fill="#fbbf24" font-size="10" font-family="monospace" font-weight="700">TCP</text>
            </g>
            <g class="visual-hotspot" data-inspect="http" tabindex="0" role="button" aria-label="Inspecionar Dados no Quadro">
              <rect x="786" y="45" width="64" height="30" rx="4" fill="#141418" stroke="#34343d"/>
              <text x="818" y="64" text-anchor="middle" fill="#f4f4f5" font-size="10.5" font-family="monospace">Dados</text>
            </g>
            <g class="visual-hotspot" data-inspect="fcs" tabindex="0" role="button" aria-label="Inspecionar FCS Frame Check Sequence">
              <rect x="854" y="45" width="44" height="30" rx="4" fill="#0d2618" stroke="#22c55e" stroke-width="1.6"/>
              <text x="876" y="64" text-anchor="middle" fill="#4ade80" font-size="10" font-family="monospace" font-weight="700">FCS</text>
            </g>
            <text x="782" y="98" text-anchor="middle" fill="#4ade80" font-size="10.5" font-family="monospace">L2 — QUADRO (FRAME) → L1: BITS (010110...)</text>

            <!-- Divider -->
            <line x1="16" y1="118" x2="904" y2="118" stroke="#232329" stroke-width="1"/>

            <!-- Bottom: Remote routing MAC vs IP -->
            <text x="16" y="142" fill="#a1a1aa" font-size="11.5" font-family="monospace">2) TRÁFEGO PARA OUTRA REDE: IP É PONTA A PONTA • MAC É SALTO A SALTO (GATEWAY)</text>

            <!-- Host -->
            <g class="visual-hotspot" data-inspect="host" tabindex="0" role="button" aria-label="Inspecionar Notebook Origem">
              <rect x="16" y="160" width="185" height="74" rx="8" fill="#111114" stroke="#34343d" stroke-width="1.5"/>
              <text x="108" y="182" text-anchor="middle" fill="#f4f4f5" font-size="12" font-weight="700">Notebook (Origem)</text>
              <text x="108" y="201" text-anchor="middle" fill="#a1a1aa" font-size="10.5" font-family="monospace">IP: 192.168.1.10</text>
              <text x="108" y="218" text-anchor="middle" fill="#71717a" font-size="10.5" font-family="monospace">MAC: AA:AA:AA:01</text>
            </g>

            <!-- Link 1 -->
            <line x1="201" y1="197" x2="365" y2="197" stroke="#22c55e" stroke-width="2.5"/>
            <g class="visual-hotspot" data-inspect="gw-headers" tabindex="0" role="button" aria-label="Inspecionar MAC Dst e IP Dst na LAN">
              <rect x="216" y="162" width="136" height="28" rx="5" fill="#0d2618" stroke="#22c55e"/>
              <text x="284" y="180" text-anchor="middle" fill="#4ade80" font-size="10" font-family="monospace">MAC Dst: BB:BB (GW)</text>
              <rect x="216" y="205" width="136" height="28" rx="5" fill="#22142e" stroke="#a855f7"/>
              <text x="284" y="223" text-anchor="middle" fill="#d8b4fe" font-size="10" font-family="monospace">IP Dst: 203.0.113.50</text>
            </g>

            <!-- Router -->
            <g class="visual-hotspot" data-inspect="router" tabindex="0" role="button" aria-label="Inspecionar Roteador Gateway">
              <rect x="365" y="160" width="190" height="74" rx="8" fill="#18181c" stroke="#22c55e" stroke-width="1.8"/>
              <text x="460" y="182" text-anchor="middle" fill="#22c55e" font-size="12" font-weight="700">Roteador (Gateway)</text>
              <text x="460" y="201" text-anchor="middle" fill="#a1a1aa" font-size="10.5" font-family="monospace">IP LAN: 192.168.1.1</text>
              <text x="460" y="218" text-anchor="middle" fill="#4ade80" font-size="10.5" font-family="monospace">MAC LAN: BB:BB:BB:01</text>
            </g>

            <!-- Link 2 -->
            <line x1="555" y1="197" x2="718" y2="197" stroke="#f59e0b" stroke-width="2.5" stroke-dasharray="7 5"/>
            <g class="visual-hotspot" data-inspect="wan-frame" tabindex="0" role="button" aria-label="Inspecionar Novo Quadro WAN">
              <rect x="572" y="162" width="130" height="28" rx="5" fill="#272012" stroke="#f59e0b"/>
              <text x="637" y="180" text-anchor="middle" fill="#fbbf24" font-size="10" font-family="monospace">Novo Quadro WAN</text>
              <rect x="572" y="205" width="130" height="28" rx="5" fill="#22142e" stroke="#a855f7"/>
              <text x="637" y="223" text-anchor="middle" fill="#d8b4fe" font-size="10" font-family="monospace">IP Dst: 203.0.113.50</text>
            </g>

            <!-- Remote Server -->
            <g class="visual-hotspot" data-inspect="server" tabindex="0" role="button" aria-label="Inspecionar Servidor Remoto">
              <rect x="718" y="160" width="186" height="74" rx="8" fill="#111114" stroke="#a855f7" stroke-width="1.5"/>
              <text x="811" y="182" text-anchor="middle" fill="#f4f4f5" font-size="12" font-weight="700">Servidor Remoto</text>
              <text x="811" y="201" text-anchor="middle" fill="#d8b4fe" font-size="10.5" font-family="monospace">IP: 203.0.113.50</text>
              <text x="811" y="218" text-anchor="middle" fill="#71717a" font-size="10.5" font-family="monospace">MAC: CC:CC:CC:99</text>
            </g>

            <!-- Callout Footer -->
            <rect x="16" y="254" width="888" height="40" rx="6" fill="#0d0d10" stroke="#232329"/>
            <text x="460" y="279" text-anchor="middle" fill="#e4e4e7" font-size="11.5" font-family="monospace">REGRA PRÁTICA: O quadro L2 morre no Roteador (MAC muda a cada salto), mas o pacote L3 mantém o IP final intacto.</text>
          </svg>
        `
      },
      {
        title: 'Exemplo Visual 2 — Meios Físicos (100m vs. Fibra) e Domínios de Colisão/Broadcast',
        subtitle: 'Clique nos cabos ou nos equipamentos para entender limites de distância, imunidade EMI e isolamento de tráfego',
        badge: 'Interativo • TIA/EIA-568 • IEEE 802.3',
        defaultHotspot: 'utp',
        hotspots: {
          utp: {
            label: 'Cabo UTP',
            title: 'Cabo UTP — Unshielded Twisted Pair (Par Trançado de Cobre)',
            layer: 'Camada 1 • Meio Físico Elétrico (Cat5e / Cat6 / Cat6a)',
            what: 'Transmite pulsos elétricos por 4 pares de cobre trançados. O padrão TIA/EIA-568 limita o enlace a 100 metros (90m cabeamento fixo + 10m patch cords).',
            tip: 'Por ser elétrico e sem blindagem, sofre atenuação após 100m e interferência eletromagnética (EMI) perto de motores ou cabos de alta tensão.'
          },
          mmf: {
            label: 'Fibra Multimodo',
            title: 'MMF — Multi-Mode Fiber (Fibra Óptica Multimodo)',
            layer: 'Camada 1 • Meio Óptico (LED / VCSEL)',
            what: 'Usa feixes de luz em múltiplos modos dentro de um núcleo mais largo (50 ou 62,5 µm). Ideal para interligar andares e switches dentro do mesmo prédio ou campus.',
            tip: 'Alcance típico de 300 a 550 metros em 10 Gbps (OM3/OM4) e totalmente imune a ruído elétrico (EMI).'
          },
          smf: {
            label: 'Fibra Monomodo',
            title: 'SMF — Single-Mode Fiber (Fibra Óptica Monomodo)',
            layer: 'Camada 1 • Meio Óptico (Laser)',
            what: 'Usa um único feixe de laser em núcleo estreito (~9 µm), eliminando dispersão modal e permitindo enlaces de dezenas de quilômetros.',
            tip: 'Escolha obrigatória para conectar prédios distantes, redes metropolitanas (MAN) e links WAN de operadoras.'
          },
          switch: {
            label: 'Switch L2',
            title: 'Switch de Camada 2 (Domínio de Colisão por Porta)',
            layer: 'Camada 2 • Enlace (Tabela MAC)',
            what: 'Cria um domínio de colisão separado para cada porta (comunicação Full-Duplex dedicada). Porém, encaminha quadros de Broadcast para todas as portas da mesma VLAN.',
            tip: 'Switch L2 elimina colisões, mas NÃO barra Broadcast. Para separar Broadcast no Switch, é preciso criar VLANs.'
          },
          'router-l3': {
            label: 'Roteador L3',
            title: 'Roteador de Camada 3 (Barreira de Broadcast)',
            layer: 'Camada 3 • Rede (Separação de Sub-redes)',
            what: 'Cada interface do roteador encerra um domínio de broadcast diferente. Quadros destinados a FF:FF:FF:FF:FF:FF (como ARP Request) não atravessam o roteador.',
            tip: 'Resumo de prova: Switch L2 quebra domínio de colisão; Roteador L3 quebra domínio de colisão e domínio de broadcast.'
          }
        },
        svg: `
          <svg viewBox="0 0 920 265" class="visual-svg" role="img" aria-label="Comparação visual interativa de meios físicos e domínios">
            <!-- Left box: Media comparison -->
            <rect x="14" y="14" width="435" height="236" rx="10" fill="#0c0c0f" stroke="#232329"/>
            <text x="32" y="38" fill="#22c55e" font-size="11.5" font-family="monospace" font-weight="700">MEIOS FÍSICOS — DISTÂNCIA E IMUNIDADE EMI</text>

            <!-- UTP bar -->
            <g class="visual-hotspot" data-inspect="utp" tabindex="0" role="button" aria-label="Inspecionar Cabo UTP">
              <rect x="24" y="50" width="414" height="54" rx="6" fill="transparent" stroke="transparent"/>
              <text x="32" y="68" fill="#f4f4f5" font-size="12" font-weight="600">Cabo UTP (Cat5e/6/6a — Cobre)</text>
              <rect x="32" y="76" width="115" height="20" rx="4" fill="#f59e0b"/>
              <text x="155" y="90" fill="#fbbf24" font-size="11" font-family="monospace">Máx. 100m • Sensível a EMI</text>
            </g>

            <!-- MMF bar -->
            <g class="visual-hotspot" data-inspect="mmf" tabindex="0" role="button" aria-label="Inspecionar Fibra Multimodo">
              <rect x="24" y="108" width="414" height="54" rx="6" fill="transparent" stroke="transparent"/>
              <text x="32" y="126" fill="#f4f4f5" font-size="12" font-weight="600">Fibra Multimodo (MMF — LED/VCSEL)</text>
              <rect x="32" y="134" width="230" height="20" rx="4" fill="#22c55e"/>
              <text x="270" y="148" fill="#4ade80" font-size="11" font-family="monospace">~300–550m • Imune a EMI</text>
            </g>

            <!-- SMF bar -->
            <g class="visual-hotspot" data-inspect="smf" tabindex="0" role="button" aria-label="Inspecionar Fibra Monomodo">
              <rect x="24" y="166" width="414" height="72" rx="6" fill="transparent" stroke="transparent"/>
              <text x="32" y="184" fill="#f4f4f5" font-size="12" font-weight="600">Fibra Monomodo (SMF — Laser)</text>
              <rect x="32" y="192" width="390" height="20" rx="4" fill="#a855f7"/>
              <text x="32" y="230" fill="#d8b4fe" font-size="11" font-family="monospace">Dezenas de km (WAN/MAN/Backbone) • 100% Imune a EMI</text>
            </g>

            <!-- Right box: Collision vs Broadcast -->
            <rect x="468" y="14" width="438" height="236" rx="10" fill="#0c0c0f" stroke="#232329"/>
            <text x="486" y="38" fill="#22c55e" font-size="11.5" font-family="monospace" font-weight="700">DOMÍNIO DE COLISÃO vs. BROADCAST</text>

            <!-- Broadcast box 1 -->
            <rect x="484" y="54" width="180" height="145" rx="8" fill="rgba(245,158,11,0.06)" stroke="#f59e0b" stroke-dasharray="6 4"/>
            <text x="574" y="72" text-anchor="middle" fill="#fbbf24" font-size="10" font-family="monospace">DOMÍNIO BROADCAST A</text>
            <g class="visual-hotspot" data-inspect="switch" tabindex="0" role="button" aria-label="Inspecionar Switch L2">
              <rect x="530" y="84" width="88" height="32" rx="6" fill="#18181c" stroke="#22c55e" stroke-width="1.6"/>
              <text x="574" y="104" text-anchor="middle" fill="#f4f4f5" font-size="11" font-weight="700">Switch L2</text>
            </g>
            <line x1="550" y1="116" x2="520" y2="152" stroke="#22c55e" stroke-width="2"/>
            <line x1="598" y1="116" x2="628" y2="152" stroke="#22c55e" stroke-width="2"/>
            <rect x="494" y="152" width="56" height="28" rx="5" fill="#111114" stroke="#34343d"/>
            <text x="522" y="170" text-anchor="middle" fill="#e4e4e7" font-size="10.5" font-family="monospace">PC-1</text>
            <rect x="598" y="152" width="56" height="28" rx="5" fill="#111114" stroke="#34343d"/>
            <text x="626" y="170" text-anchor="middle" fill="#e4e4e7" font-size="10.5" font-family="monospace">PC-2</text>

            <!-- Router wall -->
            <g class="visual-hotspot" data-inspect="router-l3" tabindex="0" role="button" aria-label="Inspecionar Roteador Camada 3">
              <rect x="678" y="88" width="66" height="72" rx="8" fill="#18181c" stroke="#ef4444" stroke-width="2"/>
              <text x="711" y="120" text-anchor="middle" fill="#f87171" font-size="11" font-weight="700">Roteador</text>
              <text x="711" y="137" text-anchor="middle" fill="#a1a1aa" font-size="9.5" font-family="monospace">Camada 3</text>
            </g>
            <line x1="618" y1="100" x2="678" y2="124" stroke="#e4e4e7" stroke-width="2"/>
            <line x1="744" y1="124" x2="778" y2="124" stroke="#e4e4e7" stroke-width="2"/>

            <!-- Broadcast box 2 -->
            <rect x="758" y="54" width="132" height="145" rx="8" fill="rgba(168,85,247,0.07)" stroke="#a855f7" stroke-dasharray="6 4"/>
            <text x="824" y="72" text-anchor="middle" fill="#d8b4fe" font-size="10" font-family="monospace">BROADCAST B</text>
            <rect x="778" y="108" width="92" height="34" rx="6" fill="#18181c" stroke="#a855f7"/>
            <text x="824" y="129" text-anchor="middle" fill="#f4f4f5" font-size="11" font-weight="700">Rede L3 B</text>

            <text x="687" y="226" text-anchor="middle" fill="#a1a1aa" font-size="10.5" font-family="monospace">Switch L2 = 1 domínio de colisão POR PORTA • Roteador = quebra Broadcast</text>
          </svg>
        `
      }
    ],

    'mod02-switching-ipv4': [
      {
        title: 'Exemplo Visual 1 — Como a Tag VLAN (IEEE 802.1Q) Viaja no Trunk',
        subtitle: 'Portas Access entregam quadros normais aos PCs; portas Trunk inserem a tag de 4 bytes entre switches',
        badge: 'IEEE 802.1Q • Tabela MAC',
        svg: `
          <svg viewBox="0 0 920 265" class="visual-svg" role="img" aria-label="Diagrama VLAN 802.1Q Access vs Trunk">
            <rect x="16" y="34" width="128" height="52" rx="7" fill="#111114" stroke="#22c55e" stroke-width="1.5"/>
            <text x="80" y="56" text-anchor="middle" fill="#4ade80" font-size="11.5" font-weight="700">PC-TI (VLAN 10)</text>
            <text x="80" y="73" text-anchor="middle" fill="#71717a" font-size="10" font-family="monospace">Sem Tag (Access)</text>

            <rect x="16" y="114" width="128" height="52" rx="7" fill="#111114" stroke="#a855f7" stroke-width="1.5"/>
            <text x="80" y="136" text-anchor="middle" fill="#d8b4fe" font-size="11.5" font-weight="700">PC-FIN (VLAN 20)</text>
            <text x="80" y="153" text-anchor="middle" fill="#71717a" font-size="10" font-family="monospace">Sem Tag (Access)</text>

            <line x1="144" y1="60" x2="226" y2="96" stroke="#22c55e" stroke-width="2.5"/>
            <line x1="144" y1="140" x2="226" y2="108" stroke="#a855f7" stroke-width="2.5"/>

            <rect x="226" y="68" width="120" height="66" rx="8" fill="#18181c" stroke="#e4e4e7" stroke-width="1.8"/>
            <text x="286" y="96" text-anchor="middle" fill="#f4f4f5" font-size="12" font-weight="700">Switch-A</text>
            <text x="286" y="114" text-anchor="middle" fill="#22c55e" font-size="10" font-family="monospace">Insere Tag 802.1Q</text>

            <!-- Trunk line -->
            <line x1="346" y1="101" x2="574" y2="101" stroke="#f59e0b" stroke-width="4" stroke-dasharray="9 5"/>
            <rect x="384" y="54" width="152" height="28" rx="5" fill="#272012" stroke="#f59e0b"/>
            <text x="460" y="72" text-anchor="middle" fill="#fbbf24" font-size="10.5" font-family="monospace" font-weight="700">TRUNK IEEE 802.1Q</text>
            <text x="460" y="122" text-anchor="middle" fill="#a1a1aa" font-size="10" font-family="monospace">Transporta VLAN 10 + VLAN 20</text>

            <rect x="574" y="68" width="120" height="66" rx="8" fill="#18181c" stroke="#e4e4e7" stroke-width="1.8"/>
            <text x="634" y="96" text-anchor="middle" fill="#f4f4f5" font-size="12" font-weight="700">Switch-B</text>
            <text x="634" y="114" text-anchor="middle" fill="#fbbf24" font-size="10" font-family="monospace">Remove Tag 802.1Q</text>

            <line x1="694" y1="96" x2="776" y2="60" stroke="#22c55e" stroke-width="2.5"/>
            <line x1="694" y1="108" x2="776" y2="140" stroke="#a855f7" stroke-width="2.5"/>

            <rect x="776" y="34" width="128" height="52" rx="7" fill="#111114" stroke="#22c55e" stroke-width="1.5"/>
            <text x="840" y="56" text-anchor="middle" fill="#4ade80" font-size="11.5" font-weight="700">Srv-TI (VLAN 10)</text>
            <text x="840" y="73" text-anchor="middle" fill="#71717a" font-size="10" font-family="monospace">Porta Access</text>

            <rect x="776" y="114" width="128" height="52" rx="7" fill="#111114" stroke="#a855f7" stroke-width="1.5"/>
            <text x="840" y="136" text-anchor="middle" fill="#d8b4fe" font-size="11.5" font-weight="700">Srv-FIN (VLAN 20)</text>
            <text x="840" y="153" text-anchor="middle" fill="#71717a" font-size="10" font-family="monospace">Porta Access</text>

            <!-- 802.1Q Frame anatomy -->
            <text x="16" y="198" fill="#a1a1aa" font-size="11" font-family="monospace">ANATOMIA DO QUADRO NO TRUNK (TAG DE 4 BYTES INSERIDA APÓS MAC DE ORIGEM):</text>
            <rect x="16" y="210" width="130" height="36" rx="4" fill="#18181c" stroke="#34343d"/>
            <text x="81" y="232" text-anchor="middle" fill="#e4e4e7" font-size="11" font-family="monospace">MAC Destino</text>
            <rect x="150" y="210" width="130" height="36" rx="4" fill="#18181c" stroke="#22c55e"/>
            <text x="215" y="232" text-anchor="middle" fill="#4ade80" font-size="11" font-family="monospace">MAC Origem*</text>
            <rect x="284" y="210" width="205" height="36" rx="4" fill="#272012" stroke="#f59e0b" stroke-width="2"/>
            <text x="386" y="232" text-anchor="middle" fill="#fbbf24" font-size="11" font-family="monospace" font-weight="700">Tag 802.1Q (4B • VID 10/20)</text>
            <rect x="493" y="210" width="105" height="36" rx="4" fill="#18181c" stroke="#34343d"/>
            <text x="545" y="232" text-anchor="middle" fill="#a1a1aa" font-size="11" font-family="monospace">EtherType</text>
            <rect x="602" y="210" width="210" height="36" rx="4" fill="#18181c" stroke="#34343d"/>
            <text x="707" y="232" text-anchor="middle" fill="#e4e4e7" font-size="11" font-family="monospace">Payload (Pacote IP)</text>
            <rect x="816" y="210" width="88" height="36" rx="4" fill="#18181c" stroke="#34343d"/>
            <text x="860" y="232" text-anchor="middle" fill="#a1a1aa" font-size="11" font-family="monospace">FCS</text>
          </svg>
        `
      },
      {
        title: 'Exemplo Visual 2 — Mapa Visual de Subnetting IPv4 (Divisão de um /24)',
        subtitle: 'Enxergue a divisão em blocos de potência de 2: cada bit emprestado dobra o número de sub-redes e corta o bloco pela metade',
        badge: 'CIDR / VLSM Visual',
        svg: `
          <svg viewBox="0 0 920 260" class="visual-svg" role="img" aria-label="Mapa visual de subnetting IPv4">
            <!-- /24 -->
            <text x="16" y="26" fill="#a1a1aa" font-size="11" font-family="monospace">/24 (255.255.255.0) — 1 BLOCO DE 256 IPs (254 HOSTS ÚTEIS)</text>
            <rect x="16" y="34" width="888" height="32" rx="5" fill="#14291d" stroke="#22c55e" stroke-width="1.5"/>
            <text x="460" y="54" text-anchor="middle" fill="#4ade80" font-size="11.5" font-family="monospace" font-weight="700">192.168.10.0 (Rede)  ◄────────  .1 até .254 (254 Hosts Úteis)  ────────►  .255 (Broadcast)</text>

            <!-- /25 -->
            <text x="16" y="92" fill="#a1a1aa" font-size="11" font-family="monospace">/25 (255.255.255.128) — 2 BLOCOS DE 128 IPs (126 HOSTS CADA)</text>
            <rect x="16" y="100" width="438" height="32" rx="5" fill="#18181c" stroke="#e4e4e7"/>
            <text x="235" y="120" text-anchor="middle" fill="#f4f4f5" font-size="11" font-family="monospace">.0 /25  (.0 Rede | .1–.126 | .127 Bcast)</text>
            <rect x="466" y="100" width="438" height="32" rx="5" fill="#18181c" stroke="#e4e4e7"/>
            <text x="685" y="120" text-anchor="middle" fill="#f4f4f5" font-size="11" font-family="monospace">.128 /25  (.128 Rede | .129–.254 | .255 Bcast)</text>

            <!-- /26 -->
            <text x="16" y="158" fill="#a1a1aa" font-size="11" font-family="monospace">/26 (255.255.255.192) — 4 BLOCOS DE 64 IPs (62 HOSTS CADA)</text>
            <rect x="16" y="166" width="214" height="34" rx="5" fill="#18181c" stroke="#f59e0b"/>
            <text x="123" y="187" text-anchor="middle" fill="#fbbf24" font-size="10.5" font-family="monospace">.0 – .63 (62 úteis)</text>
            <rect x="240" y="166" width="214" height="34" rx="5" fill="#272012" stroke="#f59e0b" stroke-width="2"/>
            <text x="347" y="187" text-anchor="middle" fill="#fde68a" font-size="10.5" font-family="monospace" font-weight="700">.64 – .127 (ex: .75 aqui!)</text>
            <rect x="466" y="166" width="214" height="34" rx="5" fill="#18181c" stroke="#f59e0b"/>
            <text x="573" y="187" text-anchor="middle" fill="#fbbf24" font-size="10.5" font-family="monospace">.128 – .191 (62 úteis)</text>
            <rect x="690" y="166" width="214" height="34" rx="5" fill="#18181c" stroke="#f59e0b"/>
            <text x="797" y="187" text-anchor="middle" fill="#fbbf24" font-size="10.5" font-family="monospace">.192 – .255 (62 úteis)</text>

            <!-- VLSM example bar -->
            <text x="16" y="224" fill="#a1a1aa" font-size="11" font-family="monospace">EXEMPLO VLSM (ALOCAR DO MAIOR PARA O MENOR SEM SOBREPOSIÇÃO):</text>
            <rect x="16" y="232" width="380" height="22" rx="4" fill="#0d2618" stroke="#22c55e"/>
            <text x="206" y="247" text-anchor="middle" fill="#4ade80" font-size="10" font-family="monospace">Engenharia /26 (.0–.63)</text>
            <rect x="402" y="232" width="200" height="22" rx="4" fill="#22142e" stroke="#a855f7"/>
            <text x="502" y="247" text-anchor="middle" fill="#d8b4fe" font-size="10" font-family="monospace">Operações /27 (.64–.95)</text>
            <rect x="608" y="232" width="110" height="22" rx="4" fill="#272012" stroke="#f59e0b"/>
            <text x="663" y="247" text-anchor="middle" fill="#fbbf24" font-size="10" font-family="monospace">P2P /30 (.96–.99)</text>
            <rect x="724" y="232" width="180" height="22" rx="4" fill="#111114" stroke="#34343d" stroke-dasharray="4 3"/>
            <text x="814" y="247" text-anchor="middle" fill="#71717a" font-size="10" font-family="monospace">Livre (.100–.255)</text>
          </svg>
        `
      }
    ],

    'mod03-roteamento-ipv6': [
      {
        title: 'Exemplo Visual 1 — Hierarquia OSPF Multi-Área, eBGP e Funil LPM',
        subtitle: 'Entenda visualmente como áreas OSPF convergem na Área 0, saem via eBGP e como o roteador decide pelo prefixo mais longo',
        badge: 'OSPF • BGP-4 • LPM',
        svg: `
          <svg viewBox="0 0 920 265" class="visual-svg" role="img" aria-label="Arquitetura OSPF BGP e Longest Prefix Match">
            <!-- Left: OSPF + BGP topology -->
            <rect x="14" y="14" width="540" height="236" rx="10" fill="#0c0c0f" stroke="#232329"/>
            <text x="30" y="38" fill="#22c55e" font-size="11.5" font-family="monospace" font-weight="700">ARQUITETURA IGP (OSPF) + EGP (eBGP)</text>

            <!-- Area 1 -->
            <rect x="28" y="54" width="128" height="176" rx="8" fill="rgba(34,197,94,0.06)" stroke="#22c55e" stroke-dasharray="5 4"/>
            <text x="92" y="72" text-anchor="middle" fill="#4ade80" font-size="10" font-family="monospace">OSPF ÁREA 1</text>
            <rect x="44" y="114" width="96" height="44" rx="6" fill="#18181c" stroke="#22c55e"/>
            <text x="92" y="134" text-anchor="middle" fill="#f4f4f5" font-size="11" font-weight="700">Filial</text>
            <text x="92" y="149" text-anchor="middle" fill="#71717a" font-size="9.5" font-family="monospace">Internal</text>

            <!-- Area 0 -->
            <rect x="172" y="54" width="230" height="176" rx="8" fill="rgba(228,228,231,0.04)" stroke="#e4e4e7" stroke-dasharray="5 4"/>
            <text x="287" y="72" text-anchor="middle" fill="#f4f4f5" font-size="10" font-family="monospace">OSPF ÁREA 0 (BACKBONE • AS 65100)</text>

            <rect x="184" y="114" width="84" height="44" rx="6" fill="#18181c" stroke="#22c55e"/>
            <text x="226" y="134" text-anchor="middle" fill="#4ade80" font-size="11" font-weight="700">ABR</text>
            <text x="226" y="149" text-anchor="middle" fill="#a1a1aa" font-size="9.5" font-family="monospace">A1 ↔ A0</text>

            <rect x="304" y="114" width="86" height="44" rx="6" fill="#18181c" stroke="#f59e0b"/>
            <text x="347" y="134" text-anchor="middle" fill="#fbbf24" font-size="11" font-weight="700">ASBR</text>
            <text x="347" y="149" text-anchor="middle" fill="#a1a1aa" font-size="9.5" font-family="monospace">Borda BGP</text>

            <line x1="140" y1="136" x2="184" y2="136" stroke="#22c55e" stroke-width="2.5"/>
            <line x1="268" y1="136" x2="304" y2="136" stroke="#e4e4e7" stroke-width="2.5"/>

            <!-- ISP -->
            <rect x="444" y="96" width="96" height="80" rx="8" fill="#272012" stroke="#f59e0b" stroke-width="1.8"/>
            <text x="492" y="128" text-anchor="middle" fill="#fbbf24" font-size="11.5" font-weight="700">ISP</text>
            <text x="492" y="146" text-anchor="middle" fill="#fde68a" font-size="10" font-family="monospace">AS 65200</text>
            <text x="492" y="162" text-anchor="middle" fill="#a1a1aa" font-size="9.5" font-family="monospace">TCP/179</text>
            <line x1="390" y1="136" x2="444" y2="136" stroke="#f59e0b" stroke-width="3" stroke-dasharray="6 4"/>
            <text x="417" y="124" text-anchor="middle" fill="#fbbf24" font-size="9.5" font-family="monospace">eBGP</text>

            <!-- Right: LPM Decision Funnel -->
            <rect x="572" y="14" width="334" height="236" rx="10" fill="#0c0c0f" stroke="#232329"/>
            <text x="588" y="38" fill="#22c55e" font-size="11.5" font-family="monospace" font-weight="700">LONGEST PREFIX MATCH (LPM)</text>
            <text x="588" y="56" fill="#a1a1aa" font-size="10.5" font-family="monospace">Destino: 10.20.30.140 — qual vence?</text>

            <rect x="588" y="70" width="302" height="34" rx="5" fill="#0d2618" stroke="#22c55e" stroke-width="2"/>
            <text x="600" y="91" fill="#4ade80" font-size="11" font-family="monospace" font-weight="700">1º  10.20.30.128/25  →  VENCE! (25 bits)</text>

            <rect x="588" y="112" width="302" height="32" rx="5" fill="#18181c" stroke="#34343d"/>
            <text x="600" y="132" fill="#a1a1aa" font-size="11" font-family="monospace">2º  10.20.30.0/24    (menos específica)</text>

            <rect x="588" y="152" width="302" height="32" rx="5" fill="#18181c" stroke="#34343d"/>
            <text x="600" y="172" fill="#71717a" font-size="11" font-family="monospace">3º  10.20.0.0/16     (menos específica)</text>

            <rect x="588" y="192" width="302" height="32" rx="5" fill="#111114" stroke="#232329"/>
            <text x="600" y="212" fill="#71717a" font-size="11" font-family="monospace">4º  0.0.0.0/0        (rota padrão)</text>
          </svg>
        `
      },
      {
        title: 'Exemplo Visual 2 — Compressão Canônica IPv6 Passo a Passo (RFC 5952)',
        subtitle: 'Visualize a remoção de zeros à esquerda e a regra de desempate para uso único de "::"',
        badge: 'RFC 5952 • 128 bits',
        svg: `
          <svg viewBox="0 0 920 235" class="visual-svg" role="img" aria-label="Compressão visual IPv6 RFC 5952">
            <!-- Step 1 -->
            <text x="16" y="24" fill="#a1a1aa" font-size="11" font-family="monospace">PASSO 1 — ENDEREÇO EXPANDIDO (8 HEXTETOS = 128 BITS)</text>
            <rect x="16" y="34" width="888" height="38" rx="6" fill="#111114" stroke="#34343d"/>
            <text x="460" y="58" text-anchor="middle" fill="#f4f4f5" font-size="15" font-family="monospace" font-weight="700">2001 : 0DB8 : 0000 : 0000 : 0001 : 0000 : 0000 : 0042</text>

            <!-- Step 2 -->
            <text x="16" y="98" fill="#fbbf24" font-size="11" font-family="monospace">PASSO 2 — MINÚSCULAS + REMOVER ZEROS À ESQUERDA DE CADA BLOCO</text>
            <rect x="16" y="108" width="888" height="38" rx="6" fill="#18181c" stroke="#f59e0b"/>
            <text x="460" y="132" text-anchor="middle" fill="#fde68a" font-size="15" font-family="monospace" font-weight="700">2001 : db8 : [ 0 : 0 ] : 1 : [ 0 : 0 ] : 42</text>

            <!-- Step 3 -->
            <text x="16" y="172" fill="#4ade80" font-size="11" font-family="monospace">PASSO 3 — EMPATE DE BLOCOS ZERADOS? COMPRIMIR APENAS A PRIMEIRA SEQUÊNCIA COM "::"</text>
            <rect x="16" y="182" width="520" height="42" rx="7" fill="#0d2618" stroke="#22c55e" stroke-width="2"/>
            <text x="276" y="209" text-anchor="middle" fill="#4ade80" font-size="17" font-family="monospace" font-weight="700">2001:db8::1:0:0:42</text>

            <rect x="554" y="182" width="350" height="42" rx="7" fill="#231013" stroke="#ef4444"/>
            <text x="729" y="201" text-anchor="middle" fill="#fca5a5" font-size="11" font-family="monospace" font-weight="700">INVÁLIDO: 2001:db8::1::42</text>
            <text x="729" y="216" text-anchor="middle" fill="#a1a1aa" font-size="10" font-family="monospace">("::" só pode aparecer UMA vez!)</text>
          </svg>
        `
      }
    ],

    'mod04-aplicacao-seguranca': [
      {
        title: 'Exemplo Visual 1 — Fluxo Completo DHCP (DORA) & Conexão Web Segura (DNS → TLS → HTTPS)',
        subtitle: 'Veja na linha do tempo exatamente o que acontece antes de uma página abrir no navegador',
        badge: 'DORA • DNS • TLS 1.3',
        svg: `
          <svg viewBox="0 0 920 265" class="visual-svg" role="img" aria-label="Diagrama de sequência DHCP DORA e DNS HTTPS">
            <!-- Left: DHCP DORA -->
            <rect x="14" y="14" width="435" height="236" rx="10" fill="#0c0c0f" stroke="#232329"/>
            <text x="30" y="38" fill="#22c55e" font-size="11.5" font-family="monospace" font-weight="700">DHCP DORA (UDP 68 ↔ UDP 67)</text>
            <rect x="36" y="50" width="90" height="28" rx="5" fill="#18181c" stroke="#34343d"/>
            <text x="81" y="68" text-anchor="middle" fill="#f4f4f5" font-size="11" font-weight="700">Cliente</text>
            <rect x="320" y="50" width="106" height="28" rx="5" fill="#18181c" stroke="#22c55e"/>
            <text x="373" y="68" text-anchor="middle" fill="#4ade80" font-size="11" font-weight="700">Servidor DHCP</text>
            <line x1="81" y1="78" x2="81" y2="234" stroke="#232329" stroke-width="2"/>
            <line x1="373" y1="78" x2="373" y2="234" stroke="#232329" stroke-width="2"/>

            <line x1="81" y1="106" x2="365" y2="106" stroke="#f59e0b" stroke-width="2"/>
            <text x="227" y="100" text-anchor="middle" fill="#fbbf24" font-size="10.5" font-family="monospace">1. DISCOVER (Broadcast) →</text>

            <line x1="373" y1="142" x2="89" y2="142" stroke="#22c55e" stroke-width="2"/>
            <text x="227" y="136" text-anchor="middle" fill="#4ade80" font-size="10.5" font-family="monospace">← 2. OFFER (IP + Máscara + GW)</text>

            <line x1="81" y1="178" x2="365" y2="178" stroke="#e4e4e7" stroke-width="2"/>
            <text x="227" y="172" text-anchor="middle" fill="#e4e4e7" font-size="10.5" font-family="monospace">3. REQUEST (Aceita IP) →</text>

            <line x1="373" y1="214" x2="89" y2="214" stroke="#22c55e" stroke-width="2"/>
            <text x="227" y="208" text-anchor="middle" fill="#4ade80" font-size="10.5" font-family="monospace">← 4. ACKNOWLEDGE (Lease ativo)</text>

            <!-- Right: DNS + HTTPS -->
            <rect x="468" y="14" width="438" height="236" rx="10" fill="#0c0c0f" stroke="#232329"/>
            <text x="486" y="38" fill="#22c55e" font-size="11.5" font-family="monospace" font-weight="700">ACESSO WEB SEGURO (DNS → TCP → TLS → HTTPS)</text>

            <rect x="486" y="54" width="402" height="36" rx="6" fill="#18181c" stroke="#a855f7"/>
            <text x="500" y="76" fill="#d8b4fe" font-size="11" font-family="monospace">1) DNS (UDP 53): site.com → Registro A (203.0.113.10)</text>

            <rect x="486" y="100" width="402" height="36" rx="6" fill="#18181c" stroke="#f59e0b"/>
            <text x="500" y="122" fill="#fbbf24" font-size="11" font-family="monospace">2) TCP 3-Way Handshake (Porta 443): SYN → SYN-ACK → ACK</text>

            <rect x="486" y="146" width="402" height="36" rx="6" fill="#0d2618" stroke="#22c55e"/>
            <text x="500" y="168" fill="#4ade80" font-size="11" font-family="monospace">3) TLS 1.3 Handshake: Certificado + Chaves de Sessão</text>

            <rect x="486" y="192" width="402" height="40" rx="6" fill="#111114" stroke="#e4e4e7"/>
            <text x="500" y="210" fill="#f4f4f5" font-size="11" font-family="monospace" font-weight="700">4) HTTPS (TCP 443) ou HTTP/3 (QUIC / UDP 443)</text>
            <text x="500" y="225" fill="#71717a" font-size="9.5" font-family="monospace">Dados criptografados: protegido contra sniffing na LAN/WAN</text>
          </svg>
        `
      },
      {
        title: 'Exemplo Visual 2 — Arquitetura de Perímetro DMZ (Defesa em Profundidade)',
        subtitle: 'Por que servidores públicos ficam na DMZ e nunca na mesma zona do Banco de Dados interno',
        badge: 'Segurança de Redes • DMZ',
        svg: `
          <svg viewBox="0 0 920 220" class="visual-svg" role="img" aria-label="Arquitetura visual de DMZ e LAN interna">
            <!-- Internet -->
            <rect x="16" y="64" width="150" height="92" rx="8" fill="#231013" stroke="#ef4444" stroke-width="1.5"/>
            <text x="91" y="104" text-anchor="middle" fill="#fca5a5" font-size="12.5" font-weight="700">Internet (WAN)</text>
            <text x="91" y="124" text-anchor="middle" fill="#a1a1aa" font-size="10" font-family="monospace">Zona Não Confiável</text>

            <!-- Arrow WAN -> FW -->
            <line x1="166" y1="110" x2="250" y2="110" stroke="#ef4444" stroke-width="2.5"/>
            <text x="208" y="98" text-anchor="middle" fill="#fca5a5" font-size="9.5" font-family="monospace">Só TCP 443</text>

            <!-- Firewall -->
            <rect x="250" y="42" width="150" height="136" rx="10" fill="#18181c" stroke="#22c55e" stroke-width="2"/>
            <text x="325" y="96" text-anchor="middle" fill="#22c55e" font-size="13" font-weight="700">FIREWALL</text>
            <text x="325" y="116" text-anchor="middle" fill="#e4e4e7" font-size="10.5" font-family="monospace">Stateful / NGFW</text>
            <text x="325" y="136" text-anchor="middle" fill="#71717a" font-size="9.5" font-family="monospace">Isola as 3 zonas</text>

            <!-- DMZ -->
            <line x1="400" y1="72" x2="490" y2="56" stroke="#f59e0b" stroke-width="2.5"/>
            <rect x="490" y="18" width="412" height="78" rx="8" fill="#201a0f" stroke="#f59e0b" stroke-dasharray="6 4"/>
            <text x="508" y="40" fill="#fbbf24" font-size="11" font-family="monospace" font-weight="700">ZONA DMZ — SERVIDORES EXPOSTOS AO PÚBLICO</text>
            <rect x="508" y="50" width="175" height="34" rx="5" fill="#111114" stroke="#f59e0b"/>
            <text x="595" y="71" text-anchor="middle" fill="#f4f4f5" font-size="11" font-family="monospace">Servidor Web (HTTPS)</text>
            <rect x="700" y="50" width="184" height="34" rx="5" fill="#111114" stroke="#f59e0b"/>
            <text x="792" y="71" text-anchor="middle" fill="#f4f4f5" font-size="11" font-family="monospace">DNS Externo (53)</text>

            <!-- Internal LAN -->
            <line x1="400" y1="146" x2="490" y2="160" stroke="#22c55e" stroke-width="2.5"/>
            <rect x="490" y="118" width="412" height="84" rx="8" fill="#0d2015" stroke="#22c55e"/>
            <text x="508" y="140" fill="#4ade80" font-size="11" font-family="monospace" font-weight="700">LAN INTERNA — ISOLADA DA INTERNET DIRETA</text>
            <rect x="508" y="152" width="175" height="36" rx="5" fill="#111114" stroke="#22c55e"/>
            <text x="595" y="174" text-anchor="middle" fill="#f4f4f5" font-size="11" font-family="monospace">Banco de Dados</text>
            <rect x="700" y="152" width="184" height="36" rx="5" fill="#111114" stroke="#22c55e"/>
            <text x="792" y="174" text-anchor="middle" fill="#f4f4f5" font-size="11" font-family="monospace">Estações Corporativas</text>
          </svg>
        `
      }
    ],

    'mod05-wireless-aaa-l2sec': [
      {
        title: 'Exemplo Visual 1 — Canais Não Sobrepostos (2.4 GHz) & Fluxo 802.1X / AAA',
        subtitle: 'Visualize os 3 canais limpos em 2.4 GHz (1, 6, 11) e o papel de Supplicant, Authenticator e RADIUS',
        badge: 'IEEE 802.11 • 802.1X',
        svg: `
          <svg viewBox="0 0 920 250" class="visual-svg" role="img" aria-label="Canais Wi-Fi 1 6 11 e arquitetura 802.1X">
            <!-- Left: 2.4 GHz non-overlapping channels -->
            <rect x="14" y="14" width="420" height="222" rx="10" fill="#0c0c0f" stroke="#232329"/>
            <text x="30" y="38" fill="#22c55e" font-size="11.5" font-family="monospace" font-weight="700">FAIXA 2.4 GHz — CANAIS 1, 6 E 11 (SEM SOBREPOSIÇÃO)</text>
            <line x1="36" y1="184" x2="412" y2="184" stroke="#34343d" stroke-width="2"/>

            <!-- Channel 1 -->
            <path d="M 46 184 Q 100 62 154 184" fill="rgba(34,197,94,0.16)" stroke="#22c55e" stroke-width="2.5"/>
            <text x="100" y="106" text-anchor="middle" fill="#4ade80" font-size="12" font-family="monospace" font-weight="700">CH 1</text>
            <text x="100" y="202" text-anchor="middle" fill="#a1a1aa" font-size="10" font-family="monospace">2.412 GHz</text>

            <!-- Channel 6 -->
            <path d="M 170 184 Q 224 62 278 184" fill="rgba(245,158,11,0.16)" stroke="#f59e0b" stroke-width="2.5"/>
            <text x="224" y="106" text-anchor="middle" fill="#fbbf24" font-size="12" font-family="monospace" font-weight="700">CH 6</text>
            <text x="224" y="202" text-anchor="middle" fill="#a1a1aa" font-size="10" font-family="monospace">2.437 GHz</text>

            <!-- Channel 11 -->
            <path d="M 294 184 Q 348 62 402 184" fill="rgba(168,85,247,0.16)" stroke="#a855f7" stroke-width="2.5"/>
            <text x="348" y="106" text-anchor="middle" fill="#d8b4fe" font-size="12" font-family="monospace" font-weight="700">CH 11</text>
            <text x="348" y="202" text-anchor="middle" fill="#a1a1aa" font-size="10" font-family="monospace">2.462 GHz</text>

            <text x="224" y="224" text-anchor="middle" fill="#71717a" font-size="10" font-family="monospace">Usar canais intermediários (ex.: 3 ou 8) gera interferência nos vizinhos</text>

            <!-- Right: 802.1X Architecture -->
            <rect x="452" y="14" width="454" height="222" rx="10" fill="#0c0c0f" stroke="#232329"/>
            <text x="470" y="38" fill="#22c55e" font-size="11.5" font-family="monospace" font-weight="700">ARQUITETURA IEEE 802.1X &amp; AAA</text>

            <rect x="468" y="76" width="118" height="72" rx="8" fill="#111114" stroke="#e4e4e7"/>
            <text x="527" y="106" text-anchor="middle" fill="#f4f4f5" font-size="11.5" font-weight="700">Supplicant</text>
            <text x="527" y="124" text-anchor="middle" fill="#a1a1aa" font-size="9.5" font-family="monospace">PC / Notebook</text>
            <text x="527" y="138" text-anchor="middle" fill="#71717a" font-size="9" font-family="monospace">EAPOL</text>

            <line x1="586" y1="112" x2="624" y2="112" stroke="#f59e0b" stroke-width="2.5"/>

            <rect x="624" y="76" width="120" height="72" rx="8" fill="#18181c" stroke="#f59e0b" stroke-width="1.8"/>
            <text x="684" y="106" text-anchor="middle" fill="#fbbf24" font-size="11.5" font-weight="700">Authenticator</text>
            <text x="684" y="124" text-anchor="middle" fill="#a1a1aa" font-size="9.5" font-family="monospace">Switch / AP</text>
            <text x="684" y="138" text-anchor="middle" fill="#71717a" font-size="9" font-family="monospace">Bloqueia porta</text>

            <line x1="744" y1="112" x2="780" y2="112" stroke="#22c55e" stroke-width="2.5"/>

            <rect x="780" y="76" width="112" height="72" rx="8" fill="#0d2618" stroke="#22c55e" stroke-width="1.8"/>
            <text x="836" y="106" text-anchor="middle" fill="#4ade80" font-size="11.5" font-weight="700">RADIUS</text>
            <text x="836" y="124" text-anchor="middle" fill="#e4e4e7" font-size="9.5" font-family="monospace">UDP 1812/13</text>
            <text x="836" y="138" text-anchor="middle" fill="#a1a1aa" font-size="9" font-family="monospace">Valida ID</text>

            <rect x="468" y="172" width="424" height="44" rx="6" fill="#141418" stroke="#232329"/>
            <text x="680" y="191" text-anchor="middle" fill="#e4e4e7" font-size="10.5" font-family="monospace">Acesso de usuários (802.1X/Wi-Fi) → RADIUS (UDP 1812/1813)</text>
            <text x="680" y="207" text-anchor="middle" fill="#d8b4fe" font-size="10.5" font-family="monospace">Administração CLI de switches/roteadores → TACACS+ (TCP 49)</text>
          </svg>
        `
      },
      {
        title: 'Exemplo Visual 2 — Blindagem de Switch L2 (Port Security + DHCP Snooping + DAI)',
        subtitle: 'Veja como o switch separa portas Trusted e Untrusted para derrubar ataques de Rogue DHCP e ARP Spoofing',
        badge: 'Camada 2 • Anti-MITM',
        svg: `
          <svg viewBox="0 0 920 225" class="visual-svg" role="img" aria-label="Blindagem de switch Camada 2">
            <!-- Attacker -->
            <rect x="16" y="34" width="188" height="72" rx="8" fill="#231013" stroke="#ef4444" stroke-width="1.8"/>
            <text x="110" y="60" text-anchor="middle" fill="#fca5a5" font-size="12" font-weight="700">Atacante na LAN</text>
            <text x="110" y="78" text-anchor="middle" fill="#a1a1aa" font-size="10" font-family="monospace">MAC Flood / Rogue DHCP</text>
            <text x="110" y="93" text-anchor="middle" fill="#f87171" font-size="10" font-family="monospace">ARP Spoofing (MITM)</text>

            <!-- Blocked line -->
            <line x1="204" y1="70" x2="352" y2="104" stroke="#ef4444" stroke-width="2.5" stroke-dasharray="6 4"/>
            <rect x="220" y="42" width="114" height="24" rx="4" fill="#231013" stroke="#ef4444"/>
            <text x="277" y="58" text-anchor="middle" fill="#f87171" font-size="10" font-family="monospace" font-weight="700">✕ BLOQUEADO</text>

            <!-- Normal User -->
            <rect x="16" y="132" width="188" height="60" rx="8" fill="#111114" stroke="#34343d"/>
            <text x="110" y="158" text-anchor="middle" fill="#f4f4f5" font-size="12" font-weight="700">PC Legítimo (VLAN 10)</text>
            <text x="110" y="176" text-anchor="middle" fill="#71717a" font-size="10" font-family="monospace">Porta Untrusted + PortSec</text>
            <line x1="204" y1="162" x2="352" y2="128" stroke="#22c55e" stroke-width="2"/>

            <!-- Switch L2 Hardened -->
            <rect x="352" y="44" width="236" height="142" rx="10" fill="#18181c" stroke="#22c55e" stroke-width="2"/>
            <text x="470" y="68" text-anchor="middle" fill="#22c55e" font-size="12.5" font-weight="700">SWITCH L2 BLINDADO</text>
            <rect x="370" y="80" width="200" height="28" rx="5" fill="#111114" stroke="#f59e0b"/>
            <text x="470" y="98" text-anchor="middle" fill="#fbbf24" font-size="10" font-family="monospace">1. Port Security (Máx MACs)</text>
            <rect x="370" y="114" width="200" height="28" rx="5" fill="#111114" stroke="#22c55e"/>
            <text x="470" y="132" text-anchor="middle" fill="#4ade80" font-size="10" font-family="monospace">2. DHCP Snooping (VLAN 10)</text>
            <rect x="370" y="148" width="200" height="28" rx="5" fill="#111114" stroke="#a855f7"/>
            <text x="470" y="166" text-anchor="middle" fill="#d8b4fe" font-size="10" font-family="monospace">3. DAI valida ARP (VLAN 10)</text>

            <!-- Trusted Uplink -->
            <line x1="588" y1="115" x2="720" y2="115" stroke="#22c55e" stroke-width="3"/>
            <rect x="606" y="84" width="96" height="22" rx="4" fill="#0d2618" stroke="#22c55e"/>
            <text x="654" y="99" text-anchor="middle" fill="#4ade80" font-size="10" font-family="monospace" font-weight="700">TRUSTED</text>

            <!-- Official DHCP -->
            <rect x="720" y="76" width="184" height="78" rx="8" fill="#0d2618" stroke="#22c55e" stroke-width="1.8"/>
            <text x="812" y="106" text-anchor="middle" fill="#4ade80" font-size="12" font-weight="700">Servidor DHCP Oficial</text>
            <text x="812" y="125" text-anchor="middle" fill="#e4e4e7" font-size="10" font-family="monospace">Alimenta Binding Table</text>
            <text x="812" y="141" text-anchor="middle" fill="#a1a1aa" font-size="9.5" font-family="monospace">(IP ↔ MAC ↔ Porta)</text>
          </svg>
        `
      }
    ],

    'mod06-acl-vpn-firewall': [
      {
        title: 'Exemplo Visual 1 — Pipeline Top-Down de ACL & Posicionamento CCNA',
        subtitle: 'A primeira regra correspondente encerra a análise — se nenhuma casar, o pacote morre no Implicit Deny',
        badge: 'ACL Top-Down • CCNA',
        svg: `
          <svg viewBox="0 0 920 250" class="visual-svg" role="img" aria-label="Pipeline Top-Down de ACL">
            <!-- Left: Top-Down pipeline -->
            <rect x="14" y="14" width="470" height="222" rx="10" fill="#0c0c0f" stroke="#232329"/>
            <text x="30" y="38" fill="#22c55e" font-size="11.5" font-family="monospace" font-weight="700">AVALIAÇÃO SEQUENCIAL TOP-DOWN (FIRST-MATCH)</text>

            <rect x="30" y="52" width="320" height="32" rx="5" fill="#0d2618" stroke="#22c55e"/>
            <text x="42" y="72" fill="#4ade80" font-size="11" font-family="monospace">#10 PERMIT tcp host Admin → BD eq 22</text>
            <text x="362" y="72" fill="#4ade80" font-size="10" font-family="monospace">← Específica 1º</text>

            <rect x="30" y="92" width="320" height="32" rx="5" fill="#231013" stroke="#ef4444"/>
            <text x="42" y="112" fill="#fca5a5" font-size="11" font-family="monospace">#20 DENY   tcp LAN/24 → BD eq 22</text>
            <text x="362" y="112" fill="#a1a1aa" font-size="10" font-family="monospace">← Genérica 2º</text>

            <rect x="30" y="132" width="320" height="32" rx="5" fill="#0d2618" stroke="#22c55e"/>
            <text x="42" y="152" fill="#4ade80" font-size="11" font-family="monospace">#30 PERMIT tcp LAN/24 → Web eq 443</text>

            <rect x="30" y="176" width="438" height="38" rx="5" fill="#231013" stroke="#ef4444" stroke-dasharray="6 4"/>
            <text x="249" y="199" text-anchor="middle" fill="#f87171" font-size="11.5" font-family="monospace" font-weight="700">FINAL FIXO: IMPLICIT DENY IP ANY ANY (Descarta o resto)</text>

            <!-- Right: Placement rule -->
            <rect x="502" y="14" width="404" height="222" rx="10" fill="#0c0c0f" stroke="#232329"/>
            <text x="520" y="38" fill="#22c55e" font-size="11.5" font-family="monospace" font-weight="700">ONDE APLICAR (REGRA DE OURO CCNA)</text>

            <rect x="520" y="64" width="90" height="52" rx="6" fill="#18181c" stroke="#e4e4e7"/>
            <text x="565" y="94" text-anchor="middle" fill="#f4f4f5" font-size="11" font-weight="700">Origem</text>

            <line x1="610" y1="90" x2="796" y2="90" stroke="#71717a" stroke-width="2.5"/>

            <rect x="796" y="64" width="92" height="52" rx="6" fill="#18181c" stroke="#e4e4e7"/>
            <text x="842" y="94" text-anchor="middle" fill="#f4f4f5" font-size="11" font-weight="700">Destino</text>

            <!-- Extended marker -->
            <circle cx="634" cy="90" r="8" fill="#22c55e"/>
            <rect x="520" y="132" width="180" height="82" rx="6" fill="#0d2618" stroke="#22c55e"/>
            <text x="610" y="154" text-anchor="middle" fill="#4ade80" font-size="11" font-family="monospace" font-weight="700">ACL EXTENDED</text>
            <text x="610" y="172" text-anchor="middle" fill="#e4e4e7" font-size="10">Perto da ORIGEM</text>
            <text x="610" y="189" text-anchor="middle" fill="#a1a1aa" font-size="9.5" font-family="monospace">Descarta cedo (economiza</text>
            <text x="610" y="203" text-anchor="middle" fill="#a1a1aa" font-size="9.5" font-family="monospace">banda na rede)</text>

            <!-- Standard marker -->
            <circle cx="772" cy="90" r="8" fill="#f59e0b"/>
            <rect x="712" y="132" width="176" height="82" rx="6" fill="#272012" stroke="#f59e0b"/>
            <text x="800" y="154" text-anchor="middle" fill="#fbbf24" font-size="11" font-family="monospace" font-weight="700">ACL STANDARD</text>
            <text x="800" y="172" text-anchor="middle" fill="#e4e4e7" font-size="10">Perto do DESTINO</text>
            <text x="800" y="189" text-anchor="middle" fill="#a1a1aa" font-size="9.5" font-family="monospace">Só olha IP de origem</text>
            <text x="800" y="203" text-anchor="middle" fill="#a1a1aa" font-size="9.5" font-family="monospace">(evita bloquear tudo)</text>
          </svg>
        `
      },
      {
        title: 'Exemplo Visual 2 — Pacote VPN IPsec (Modo Túnel ESP) & Posicionamento IPS vs. IDS',
        subtitle: 'Compare o encapsulamento criptografado do IPsec ESP com a diferença física entre IPS Inline e IDS via SPAN',
        badge: 'RFC 4301 • NIST SP 800-94',
        svg: `
          <svg viewBox="0 0 920 250" class="visual-svg" role="img" aria-label="IPsec ESP Modo Túnel e IPS Inline vs IDS SPAN">
            <!-- Top: IPsec Tunnel ESP packet -->
            <text x="16" y="24" fill="#22c55e" font-size="11.5" font-family="monospace" font-weight="700">1) VPN IPSEC MODO TÚNEL COM ESP (SITE-TO-SITE)</text>
            <rect x="16" y="34" width="150" height="44" rx="5" fill="#18181c" stroke="#e4e4e7"/>
            <text x="91" y="54" text-anchor="middle" fill="#f4f4f5" font-size="10.5" font-family="monospace" font-weight="700">Novo IP Público</text>
            <text x="91" y="69" text-anchor="middle" fill="#71717a" font-size="9.5" font-family="monospace">Gateways VPN</text>

            <rect x="170" y="34" width="110" height="44" rx="5" fill="#272012" stroke="#f59e0b"/>
            <text x="225" y="60" text-anchor="middle" fill="#fbbf24" font-size="10.5" font-family="monospace" font-weight="700">ESP Header</text>

            <rect x="284" y="34" width="460" height="44" rx="5" fill="#0d2618" stroke="#22c55e" stroke-width="2"/>
            <text x="514" y="54" text-anchor="middle" fill="#4ade80" font-size="11.5" font-family="monospace" font-weight="700">🔒 CRIPTOGRAFADO (AES-256-GCM): [IP Interno Original + TCP + Dados]</text>
            <text x="514" y="69" text-anchor="middle" fill="#a1a1aa" font-size="9.5" font-family="monospace">Oculta inclusive os endereços IP internos da matriz/filial</text>

            <rect x="748" y="34" width="156" height="44" rx="5" fill="#22142e" stroke="#a855f7"/>
            <text x="826" y="54" text-anchor="middle" fill="#d8b4fe" font-size="10.5" font-family="monospace" font-weight="700">ESP Auth (ICV)</text>
            <text x="826" y="69" text-anchor="middle" fill="#a1a1aa" font-size="9.5" font-family="monospace">Integridade</text>

            <!-- Divider -->
            <line x1="16" y1="96" x2="904" y2="96" stroke="#232329"/>

            <!-- Bottom: IPS Inline vs IDS Out-of-Band -->
            <text x="16" y="120" fill="#22c55e" font-size="11.5" font-family="monospace" font-weight="700">2) POSICIONAMENTO REAL: IPS (INLINE / BLOQUEIA) vs. IDS (PASSIVO / ALERTA)</text>

            <!-- IPS Inline -->
            <rect x="16" y="136" width="430" height="98" rx="8" fill="#0c0c0f" stroke="#ef4444"/>
            <text x="32" y="156" fill="#f87171" font-size="11" font-family="monospace" font-weight="700">IPS — INLINE (EM SÉRIE NO TRÁFEGO)</text>
            <rect x="32" y="170" width="84" height="42" rx="5" fill="#18181c" stroke="#34343d"/>
            <text x="74" y="195" text-anchor="middle" fill="#f4f4f5" font-size="10.5">WAN</text>
            <line x1="116" y1="191" x2="162" y2="191" stroke="#ef4444" stroke-width="2.5"/>
            <rect x="162" y="170" width="132" height="42" rx="5" fill="#231013" stroke="#ef4444" stroke-width="1.8"/>
            <text x="228" y="189" text-anchor="middle" fill="#fca5a5" font-size="11" font-weight="700">IPS Ativo</text>
            <text x="228" y="204" text-anchor="middle" fill="#a1a1aa" font-size="9.5" font-family="monospace">Dropa ataques</text>
            <line x1="294" y1="191" x2="342" y2="191" stroke="#22c55e" stroke-width="2.5"/>
            <rect x="342" y="170" width="88" height="42" rx="5" fill="#18181c" stroke="#22c55e"/>
            <text x="386" y="195" text-anchor="middle" fill="#4ade80" font-size="10.5">LAN</text>

            <!-- IDS Out-of-Band -->
            <rect x="468" y="136" width="436" height="98" rx="8" fill="#0c0c0f" stroke="#a855f7"/>
            <text x="484" y="156" fill="#d8b4fe" font-size="11" font-family="monospace" font-weight="700">IDS — OUT-OF-BAND (CÓPIA VIA SPAN / TAP)</text>
            <rect x="484" y="168" width="110" height="36" rx="5" fill="#18181c" stroke="#e4e4e7"/>
            <text x="539" y="190" text-anchor="middle" fill="#f4f4f5" font-size="10.5">Switch Core</text>
            <line x1="594" y1="186" x2="690" y2="186" stroke="#22c55e" stroke-width="2.5"/>
            <text x="642" y="178" text-anchor="middle" fill="#4ade80" font-size="9" font-family="monospace">Fluxo normal</text>
            <rect x="690" y="168" width="94" height="36" rx="5" fill="#18181c" stroke="#22c55e"/>
            <text x="737" y="190" text-anchor="middle" fill="#4ade80" font-size="10.5">Servidores</text>
            <!-- SPAN branch -->
            <line x1="539" y1="204" x2="539" y2="220" stroke="#a855f7" stroke-width="2" stroke-dasharray="4 3"/>
            <line x1="539" y1="220" x2="796" y2="220" stroke="#a855f7" stroke-width="2" stroke-dasharray="4 3"/>
            <rect x="796" y="168" width="96" height="58" rx="5" fill="#22142e" stroke="#a855f7" stroke-width="1.8"/>
            <text x="844" y="192" text-anchor="middle" fill="#d8b4fe" font-size="11" font-weight="700">IDS</text>
            <text x="844" y="208" text-anchor="middle" fill="#a1a1aa" font-size="9" font-family="monospace">Alerta SIEM</text>
          </svg>
        `
      }
    ]
  };

  if (window.NetSecPlatform && window.NetSecPlatform.registerVisuals) {
    window.NetSecPlatform.registerVisuals(NetSecVisuals);
  }
  window.NetSecVisuals = Object.assign(window.NetSecVisuals || {}, NetSecVisuals);
})();
