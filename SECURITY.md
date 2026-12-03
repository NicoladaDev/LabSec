# Política de Segurança (Security Policy)

## Arquitetura de Segurança do LabSec

Este projeto segue práticas rigorosas de segurança client-side e proteção de privacidade:

1. **Execução 100% Offline / Sem Exfiltração (`connect-src 'none'`):**
   O arquivo `index.html` aplica uma **Content Security Policy (CSP)** restritiva que bloqueia conexões externas (`fetch`, `XMLHttpRequest`, `WebSocket`, beacons), objetos embutidos e execução de scripts inline.
2. **Validação Estrita na Importação de Progresso:**
   O importador de JSON em `js/engine.js` limita o tamanho do arquivo a `256 KB`, valida identificadores por expressão regular segura, ignora chaves perigosas (prevenção contra *Prototype Pollution*) e converte todos os campos para tipos primitivos limitados (`boolean`, `number` e `ISO Date`).
3. **Prevenção contra DOM XSS:**
   Dados dinâmicos e estados persistidos passam por escape de caracteres HTML (`escapeHtml`) e coerção numérica antes da renderização.
4. **Proteção de Arquivos Locais (`.gitignore`):**
   Pastas de rascunho/estudo privado (`_materiais_locais/`, `_fontes_locais/`), documentos (`*.pdf`, `*.docx`, `*.pptx`, `*.xlsx`) e credenciais (`*.env`, `*.pem`, `*.key`, `*.ovpn`) estão bloqueados no `.gitignore`.

## Como Reportar Vulnerabilidades

Caso identifique qualquer falha de segurança no código desta plataforma, abra uma *Issue* descrevendo o vetor técnico sem expor dados sensíveis de terceiros, ou entre em contato diretamente com o mantenedor do repositório.
