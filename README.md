# LabSec — Plataforma Interativa de Estudos em Redes e Cibersegurança

Plataforma web **open source**, 100% interativa e sem dependências externas, criada para ajudar estudantes a praticar **Engenharia de Redes** e **Cibersegurança** com laboratórios práticos, diagramas visuais e simulados comentados.

## Acesso Direto pelo Navegador (Sem Baixar Código)

Não precisa instalar nada nem entender de programação. Basta clicar no link abaixo para abrir a plataforma direto no navegador (celular ou computador):

👉 **[CLIQUE AQUI PARA ABRIR O LABSEC ONLINE](https://nicoladadev.github.io/LabSec/)**

---

## Como Usar Offline (Opcional para Desenvolvedores)

Você não precisa instalar banco de dados, servidor nem pacotes externos:

1. Faça o clone ou baixe o ZIP deste repositório.
2. Abra o arquivo `index.html` diretamente em qualquer navegador moderno (Chrome, Edge, Brave ou Firefox) — ou publique gratuitamente via **GitHub Pages**.
3. Seu progresso fica salvo localmente no navegador (`localStorage`) e pode ser exportado/importado em `.json` pelos botões no rodapé do menu lateral.

---

## Metodologia de Estudo (Zero Spoiler)

- **Base Técnica & Visual:** Resumos objetivos acompanhados de inspetores interativos e diagramas SVG baseados em normas abertas (`IETF RFCs`, `IEEE 802`, `NIST`, `ISO/IEC` e `OWASP`).
- **6 Motores de Laboratórios Práticos:** Topologia e cabeamento, Patch Panel, montagem de pacotes TCP/IP, diagnóstico de incidentes SOC/NOC, matriz de sub-redes/configuração e simulador Top-Down de ACL/Firewall.
- **Dicas Progressivas sem Entregar Gabarito:** Ao errar, a plataforma aponta o diagnóstico técnico sem revelar a resposta. Você pode liberar até 3 níveis de dicas:
  - `0 dicas` = nota máxima `10.0`
  - `1 dica` = `8.5`
  - `2 dicas` = `7.0`
  - `3 dicas` = `5.5`
- **Progressão por Domínio:** Cada módulo possui uma **Prova Final** comentada (peso 60%) somada aos laboratórios (peso 40%). Obter nota `>= 7.0` na prova desbloqueia o próximo módulo da fase.

---

## Organização por Fases (Planos de Estudo)

O projeto é estruturado em **Fases independentes**, facilitando a adição contínua de novos planos de estudo:

| Fase | Status | Escopo Técnico |
| :--- | :--- | :--- |
| **Fase 01** | Ativa (6 Módulos) | OSI/TCP-IP, Switching/VLANs, IPv4/VLSM, OSPF/BGP/IPv6, Governança SI/Aplicação/DMZ, Wi-Fi WPA3/AAA/Camada 2, ACL/VPN IPsec/Firewall/IDS-IPS |
| **Fase 02** | Em breve | Estrutura modular reservada em `phases/fase-02/` |
| **Fase 03** | Em breve | Estrutura modular reservada em `phases/fase-03/` |
| **Fase 04** | Em breve | Estrutura modular reservada em `phases/fase-04/` |

---

## Estrutura do Projeto

```text
├── index.html                        # Interface principal com Content Security Policy (CSP)
├── css/
│   └── styles.css                    # Tema escuro responsivo e estilos das bancadas
├── js/
│   ├── engine.js                     # Motor multi-fases, cálculo de notas e validação segura
│   ├── labs-renderer.js              # Renderizadores dos 6 tipos de laboratórios interativos
│   └── boot.js                       # Inicialização segura sem scripts inline
├── phases/
│   ├── phases-config.js              # Catálogo das Fases 01, 02, 03 e 04
│   ├── fase-01/                      # Módulos 01 a 06 + diagramas SVG da Fase 1
│   ├── fase-02/                      # Template pronto para novos módulos da Fase 2
│   ├── fase-03/                      # Template pronto para novos módulos da Fase 3
│   └── fase-04/                      # Template pronto para novos módulos da Fase 4
├── docs/
│   └── ARQUITETURA-MODULAR.md        # Guia passo a passo para criar novas Fases e Módulos
├── SECURITY.md                       # Práticas de segurança e privacidade aplicadas
└── LICENSE                           # Licença MIT
```

---

## Como Adicionar Novos Módulos ou Fases

Consulte o guia completo em [`docs/ARQUITETURA-MODULAR.md`](docs/ARQUITETURA-MODULAR.md) para criar novos módulos ou ativar as Fases 2, 3 e 4 sem alterar o motor principal.

---

## Privacidade e Segurança

- **Zero Coleta de Dados:** A plataforma opera com `connect-src 'none'` via Content Security Policy, bloqueando qualquer conexão de rede externa ou telemetria.
- **Conteúdo Independente:** Todo o conteúdo de estudo é autoral e fundamentado em padrões técnicos públicos internacionais.

---

## Licença

Distribuído sob a [Licença MIT](LICENSE). Livre para estudar, adaptar e compartilhar.
