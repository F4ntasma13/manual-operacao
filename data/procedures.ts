export interface MediaItem {
  id: string
  type: 'image' | 'youtube'
  url: string
  title: string
  description?: string
}

export interface ProcedureStep {
  title: string
  description: string
  details: string
  media?: MediaItem[]
}

export interface ProcedureData {
  title: string
  description: string
  sector: string
  priority: string
  estimatedTime: string
  lastUpdated: string
  author: string
  steps: ProcedureStep[]
  tips: string[]
  warnings: string[]
}

export const proceduresData: Record<string, ProcedureData> = {
  "atendimento-primeira-linha": {
    title: "Atendimento de Primeira Linha - SAC",
    description: "Protocolo completo para atendimento inicial ao cliente, identificação de problemas e direcionamento adequado.",
    sector: "SAC",
    priority: "Crítica",
    estimatedTime: "5-10 min",
    lastUpdated: "15 de Janeiro, 2025",
    author: "Ana Costa",
    steps: [
      {
        title: "Cumprimento Inicial",
        description: "Cumprimentar o cliente de forma cordial e profissional",
        details: "Use sempre: 'Bom dia/tarde/noite, aqui é [seu nome] da Conexão Link, como posso ajudá-lo hoje?'",
        media: [
          {
            id: "1",
            type: "image",
            url: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=300&fit=crop",
            title: "Atendimento Profissional",
            description: "Exemplo de postura profissional no atendimento"
          },
          {
            id: "2",
            type: "youtube",
            url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
            title: "Tutorial de Atendimento ao Cliente",
            description: "Vídeo demonstrativo de boas práticas"
          }
        ]
      },
      {
        title: "Identificação do Cliente",
        description: "Solicitar CPF/CNPJ para identificação no sistema",
        details: "Sempre confirmar os dados: nome completo, endereço de instalação e telefone de contato",
        media: [
          {
            id: "3",
            type: "image",
            url: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&h=300&fit=crop",
            title: "Sistema de Identificação",
            description: "Interface do sistema de cadastro"
          }
        ]
      },
      {
        title: "Verificação de Autenticidade",
        description: "Confirmar dados pessoais para validar a identidade",
        details: "Perguntar data de nascimento, nome da mãe ou últimos 4 dígitos do cartão cadastrado"
      },
      {
        title: "Identificação do Motivo",
        description: "Entender claramente qual é a necessidade do cliente",
        details: "Fazer perguntas abertas: 'Pode me explicar o que está acontecendo?' ou 'Como posso ajudá-lo?'"
      },
      {
        title: "Resolução ou Direcionamento",
        description: "Resolver o problema ou direcionar para o setor apropriado",
        details: "Se não conseguir resolver, explicar o motivo e transferir com todas as informações coletadas"
      }
    ],
    tips: [
      "Sempre manter tom cordial e profissional",
      "Não interromper o cliente enquanto ele explica o problema",
      "Anotar todas as informações importantes",
      "Confirmar o entendimento antes de prosseguir"
    ],
    warnings: [
      "Nunca fornecer informações sem confirmar a identidade",
      "Não prometer o que não pode cumprir",
      "Sempre registrar o atendimento no sistema"
    ]
  },
  "diagnostico-remoto": {
    title: "Diagnóstico Remoto de Conectividade",
    description: "Passo a passo para diagnóstico remoto de problemas de conexão, testes de velocidade e identificação de falhas.",
    sector: "Suporte Técnico",
    priority: "Alta",
    estimatedTime: "15-20 min",
    lastUpdated: "10 de Janeiro, 2025",
    author: "João Silva",
    steps: [
      {
        title: "Verificação Inicial do Sistema",
        description: "Acessar o sistema e verificar status da conexão do cliente",
        details: "Verificar se há alertas, interrupções ou manutenções programadas na região",
        media: [
          {
            id: "4",
            type: "image",
            url: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop",
            title: "Dashboard de Monitoramento",
            description: "Interface do sistema de monitoramento de rede"
          },
          {
            id: "5",
            type: "youtube",
            url: "https://www.youtube.com/watch?v=3JZ_D3ELwOQ",
            title: "Como usar o sistema de monitoramento",
            description: "Tutorial completo do dashboard"
          }
        ]
      },
      {
        title: "Teste de Conectividade",
        description: "Realizar ping test para o modem do cliente",
        details: "Usar comando ping no sistema de gerenciamento. Tempo de resposta normal: < 50ms"
      },
      {
        title: "Verificação de DNS",
        description: "Testar resolução de DNS e configurações",
        details: "Verificar se os servidores DNS estão respondendo corretamente (8.8.8.8, 8.8.4.4)"
      },
      {
        title: "Teste de Velocidade",
        description: "Executar teste de velocidade da conexão",
        details: "Comparar resultado com o plano contratado. Tolerância: até 10% abaixo do contratado"
      },
      {
        title: "Análise de Interferências",
        description: "Identificar possíveis interferências na rede",
        details: "Verificar logs de erro, qualidade do sinal e equipamentos conectados"
      }
    ],
    tips: [
      "Sempre explicar ao cliente o que está sendo testado",
      "Documentar todos os testes realizados",
      "Se possível, resolver o problema durante a ligação"
    ],
    warnings: [
      "Não realizar alterações sem autorização do cliente",
      "Sempre fazer backup das configurações antes de alterar",
      "Escalar para técnico de campo se necessário"
    ]
  },
  "negociacao-debitos": {
    title: "Processo de Negociação de Débitos",
    description: "Diretrizes para negociação com clientes inadimplentes, opções de parcelamento e acordos especiais.",
    sector: "Financeiro",
    priority: "Alta",
    estimatedTime: "10-15 min",
    lastUpdated: "8 de Janeiro, 2025",
    author: "Roberto Lima",
    steps: [
      {
        title: "Análise do Histórico",
        description: "Verificar histórico de pagamentos e inadimplência do cliente",
        details: "Analisar padrão de pagamento, motivos de atraso anteriores e acordos já realizados",
        media: [
          {
            id: "6",
            type: "image",
            url: "https://images.unsplash.com/photo-1554224154-26032fced8bd?w=400&h=300&fit=crop",
            title: "Análise Financeira",
            description: "Relatório de histórico de pagamentos"
          }
        ]
      },
      {
        title: "Cálculo do Débito Total",
        description: "Calcular valor total em aberto incluindo juros e multas",
        details: "Somar mensalidades em atraso + juros (2% ao mês) + multa (10% sobre valor em atraso)"
      },
      {
        title: "Apresentação de Opções",
        description: "Oferecer diferentes modalidades de pagamento",
        details: "À vista com desconto, parcelamento em até 12x, ou acordo especial conforme política"
      },
      {
        title: "Negociação de Desconto",
        description: "Aplicar desconto conforme autorização e política da empresa",
        details: "Desconto máximo: 60% para pagamento à vista, 30% para parcelamento em até 3x"
      }
    ],
    tips: [
      "Sempre demonstrar empatia com a situação do cliente",
      "Oferecer a melhor opção primeiro",
      "Confirmar capacidade de pagamento antes de fechar acordo"
    ],
    warnings: [
      "Não exceder limite de desconto autorizado",
      "Sempre registrar acordo no sistema",
      "Confirmar dados bancários antes de processar"
    ]
  },
  "instalacao-residencial": {
    title: "Instalação Residencial Padrão",
    description: "Procedimento completo para instalação de internet residencial, desde a chegada até os testes finais.",
    sector: "Técnicos",
    priority: "Alta",
    estimatedTime: "60-90 min",
    lastUpdated: "5 de Janeiro, 2025",
    author: "Carlos Mendes",
    steps: [
      {
        title: "Chegada e Apresentação",
        description: "Apresentar-se ao cliente e confirmar dados da instalação",
        details: "Portar identificação da empresa, confirmar endereço e plano contratado",
        media: [
          {
            id: "7",
            type: "image",
            url: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=400&h=300&fit=crop",
            title: "Técnico em Campo",
            description: "Apresentação profissional do técnico"
          }
        ]
      },
      {
        title: "Análise do Local",
        description: "Avaliar melhor local para instalação dos equipamentos",
        details: "Considerar sinal, ventilação, segurança e preferência do cliente"
      },
      {
        title: "Instalação da Antena/Cabo",
        description: "Instalar antena ou passar cabo conforme tecnologia",
        details: "Seguir normas de segurança, usar EPIs e fazer instalação limpa",
        media: [
          {
            id: "8",
            type: "youtube",
            url: "https://www.youtube.com/watch?v=2g811Eo7K8U",
            title: "Instalação de Fibra Óptica",
            description: "Tutorial de instalação residencial"
          }
        ]
      },
      {
        title: "Configuração do Modem",
        description: "Instalar e configurar modem/roteador",
        details: "Configurar rede Wi-Fi com nome e senha escolhidos pelo cliente"
      }
    ],
    tips: [
      "Sempre usar equipamentos de proteção individual",
      "Explicar cada etapa para o cliente",
      "Testar todos os dispositivos do cliente"
    ],
    warnings: [
      "Não iniciar sem confirmação de dados",
      "Seguir rigorosamente normas de segurança",
      "Não deixar instalação sem teste completo"
    ]
  },
  "cadastro-cliente": {
    title: "Cadastro de Novo Cliente",
    description: "Processo completo de cadastramento, documentação necessária e validações obrigatórias.",
    sector: "Cadastro",
    priority: "Média",
    estimatedTime: "20-30 min",
    lastUpdated: "3 de Janeiro, 2025",
    author: "Mariana Santos",
    steps: [
      {
        title: "Coleta de Dados Pessoais",
        description: "Coletar informações pessoais completas do cliente",
        details: "Nome completo, CPF/CNPJ, RG, data de nascimento, estado civil"
      },
      {
        title: "Endereço de Instalação",
        description: "Registrar endereço onde será instalado o serviço",
        details: "Endereço completo com CEP, pontos de referência e instruções de acesso"
      },
      {
        title: "Documentação",
        description: "Solicitar e validar documentos obrigatórios",
        details: "RG, CPF, comprovante de residência (máximo 90 dias) e comprovante de renda"
      }
    ],
    tips: [
      "Sempre validar autenticidade dos documentos",
      "Explicar claramente termos do contrato",
      "Confirmar todos os dados antes de finalizar"
    ],
    warnings: [
      "Não aprovar sem análise de crédito",
      "Documentos devem estar dentro da validade",
      "Sempre gerar protocolo de atendimento"
    ]
  },
  "monitoramento-rede": {
    title: "Monitoramento de Rede - NOC",
    description: "Procedimentos de monitoramento contínuo, alertas críticos e escalação de incidentes.",
    sector: "NOC",
    priority: "Crítica",
    estimatedTime: "Contínuo",
    lastUpdated: "1 de Janeiro, 2025",
    author: "André Ferreira",
    steps: [
      {
        title: "Monitoramento Ativo",
        description: "Acompanhar dashboards e sistemas de monitoramento",
        details: "Verificar status de equipamentos, links e serviços a cada 5 minutos",
        media: [
          {
            id: "9",
            type: "image",
            url: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=400&h=300&fit=crop",
            title: "Centro de Operações",
            description: "NOC com múltiplos monitores"
          }
        ]
      },
      {
        title: "Identificação de Alertas",
        description: "Analisar e classificar alertas recebidos",
        details: "Classificar por criticidade: Crítico, Alto, Médio, Baixo"
      },
      {
        title: "Investigação Inicial",
        description: "Realizar diagnóstico inicial do problema",
        details: "Verificar logs, histórico e possíveis causas do incidente"
      }
    ],
    tips: [
      "Manter atenção constante aos dashboards",
      "Priorizar incidentes por impacto no cliente",
      "Comunicar proativamente problemas identificados"
    ],
    warnings: [
      "Nunca ignorar alertas críticos",
      "Sempre documentar ações realizadas",
      "Escalar imediatamente problemas que afetem muitos clientes"
    ]
  },
  "reset-equipamentos": {
    title: "Reset de Equipamentos",
    description: "Procedimento para reset remoto de modems e roteadores dos clientes.",
    sector: "Suporte Técnico",
    priority: "Média",
    estimatedTime: "5-10 min",
    lastUpdated: "28 de Dezembro, 2024",
    author: "João Silva",
    steps: [
      {
        title: "Acesso ao Sistema",
        description: "Fazer login no sistema de gerenciamento",
        details: "Usar credenciais do suporte técnico e navegar até a seção de equipamentos"
      },
      {
        title: "Localizar Equipamento",
        description: "Buscar o modem/roteador do cliente",
        details: "Usar CPF, número do contrato ou endereço para localizar o equipamento"
      },
      {
        title: "Executar Reset",
        description: "Realizar o reset remoto do equipamento",
        details: "Clicar em 'Reset Remoto' e aguardar confirmação do sistema"
      },
      {
        title: "Verificar Reconexão",
        description: "Confirmar que o equipamento voltou online",
        details: "Aguardar 2-3 minutos e verificar status de conectividade"
      }
    ],
    tips: [
      "Sempre avisar o cliente antes do reset",
      "Aguardar tempo suficiente para reconexão",
      "Testar conectividade após o procedimento"
    ],
    warnings: [
      "Não fazer reset durante horário comercial crítico",
      "Documentar o procedimento no sistema",
      "Escalar se reset não resolver o problema"
    ]
  },
  "cancelamento-servicos": {
    title: "Cancelamento de Serviços",
    description: "Processo completo para cancelamento de contratos, incluindo retenção e procedimentos finais.",
    sector: "Financeiro",
    priority: "Média",
    estimatedTime: "15-25 min",
    lastUpdated: "25 de Dezembro, 2024",
    author: "Roberto Lima",
    steps: [
      {
        title: "Identificação do Motivo",
        description: "Entender o motivo do cancelamento",
        details: "Fazer perguntas abertas para identificar se é possível resolver o problema"
      },
      {
        title: "Tentativa de Retenção",
        description: "Oferecer alternativas para evitar o cancelamento",
        details: "Desconto, mudança de plano, melhoria de serviço ou outras soluções"
      },
      {
        title: "Cálculo de Pendências",
        description: "Verificar débitos e multas aplicáveis",
        details: "Calcular multa rescisória, mensalidades em aberto e taxas pendentes"
      },
      {
        title: "Agendamento de Retirada",
        description: "Agendar retirada dos equipamentos",
        details: "Coordenar com equipe técnica para retirada de modem, roteador e outros equipamentos"
      },
      {
        title: "Finalização do Contrato",
        description: "Processar o cancelamento no sistema",
        details: "Gerar termo de cancelamento e protocolo para o cliente"
      }
    ],
    tips: [
      "Sempre tentar retenção antes de cancelar",
      "Ser transparente sobre custos de cancelamento",
      "Manter relacionamento cordial para futuras oportunidades"
    ],
    warnings: [
      "Não cancelar sem autorização do titular",
      "Verificar todas as pendências financeiras",
      "Documentar motivo real do cancelamento"
    ]
  }
}
