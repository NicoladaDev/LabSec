(function () {
  'use strict';

  const phases = [
    {
      id: 'fase-01',
      code: 'FASE 01',
      shortTitle: 'Redes & Perímetro',
      title: 'Fase 1 — Fundamentos de Redes, Roteamento e Segurança de Perímetro',
      description:
        'Plano de estudos completo cobrindo arquitetura OSI/TCP-IP, switching L2/L3, sub-redes IPv4/IPv6, roteamento dinâmico (OSPF/BGP), segurança wireless, AAA e proteção de perímetro (ACL, VPN IPsec, Firewall e IDS/IPS).'
    },
    {
      id: 'fase-02',
      code: 'FASE 02',
      shortTitle: 'Em breve',
      title: 'Fase 2 — Novo Plano de Estudos',
      description:
        'Espaço reservado para os módulos, laboratórios práticos e avaliações da Fase 2 do curso.'
    },
    {
      id: 'fase-03',
      code: 'FASE 03',
      shortTitle: 'Em breve',
      title: 'Fase 3 — Novo Plano de Estudos',
      description:
        'Espaço reservado para os módulos, laboratórios práticos e avaliações da Fase 3 do curso.'
    },
    {
      id: 'fase-04',
      code: 'FASE 04',
      shortTitle: 'Em breve',
      title: 'Fase 4 — Novo Plano de Estudos',
      description:
        'Espaço reservado para os módulos, laboratórios práticos e avaliações da Fase 4 do curso.'
    }
  ];

  phases.forEach((phase) => {
    window.NetSecPlatform.registerPhase(phase);
  });
})();
