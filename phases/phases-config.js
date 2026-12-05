(function () {
  'use strict';

  const phases = [
    {
      id: 'fase-01',
      code: 'Redes',
      shortTitle: 'Redes & Perímetro',
      title: 'Redes — Fundamentos, Roteamento e Segurança de Perímetro',
      description:
        'Trilha completa cobrindo arquitetura OSI/TCP-IP, switching L2/L3, sub-redes IPv4/IPv6, roteamento dinâmico (OSPF/BGP), segurança wireless, AAA e proteção de perímetro (ACL, VPN IPsec, Firewall e IDS/IPS).'
    },
    {
      id: 'fase-02',
      code: 'Sistemas Op.',
      shortTitle: 'Sistemas Operacionais',
      title: 'Sistemas Operacionais — Linux, Windows, Processos e Hardening',
      description:
        'Espaço reservado para módulos práticos de administração Linux e Windows, sistema de arquivos, permissões, processos, serviços, logs e hardening.'
    },
    {
      id: 'fase-03',
      code: 'Python',
      shortTitle: 'Linguagem Python',
      title: 'Python — Lógica, Automação de Redes e Scripts de Segurança',
      description:
        'Espaço reservado para módulos práticos de programação em Python, automação de tarefas, manipulação de arquivos, sockets e scripts para cibersegurança.'
    },
    {
      id: 'fase-04',
      code: 'Segurança',
      shortTitle: 'Cibersegurança',
      title: 'Segurança — Defesa, Análise de Vulnerabilidades e SOC',
      description:
        'Espaço reservado para módulos práticos de defesa cibernética, monitoramento SOC, resposta a incidentes, criptografia aplicada e segurança ofensiva ética.'
    }
  ];

  phases.forEach((phase) => {
    window.NetSecPlatform.registerPhase(phase);
  });
})();
