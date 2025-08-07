import { proceduresData, type ProcedureData } from "@/data/procedures"

// Chaves para localStorage
const STORAGE_KEYS = {
  PROCEDURES: 'manual-procedures',
  SECTORS: 'manual-sectors',
  CONTACTS: 'manual-contacts',
  POLICIES: 'manual-policies'
}

// Função para salvar dados no localStorage
export function saveToStorage<T>(key: string, data: T): void {
  if (typeof window !== 'undefined') {
    try {
      localStorage.setItem(key, JSON.stringify(data))
    } catch (error) {
      console.error('Erro ao salvar no localStorage:', error)
    }
  }
}

// Função para carregar dados do localStorage
export function loadFromStorage<T>(key: string, defaultValue: T): T {
  if (typeof window !== 'undefined') {
    try {
      const stored = localStorage.getItem(key)
      return stored ? JSON.parse(stored) : defaultValue
    } catch (error) {
      console.error('Erro ao carregar do localStorage:', error)
      return defaultValue
    }
  }
  return defaultValue
}

// Gerenciador de procedimentos
export class ProceduresManager {
  private static instance: ProceduresManager
  private procedures: Record<string, ProcedureData>

  private constructor() {
    this.procedures = loadFromStorage(STORAGE_KEYS.PROCEDURES, proceduresData)
  }

  static getInstance(): ProceduresManager {
    if (!ProceduresManager.instance) {
      ProceduresManager.instance = new ProceduresManager()
    }
    return ProceduresManager.instance
  }

  getAllProcedures(): Record<string, ProcedureData> {
    return this.procedures
  }

  getProcedure(slug: string): ProcedureData | undefined {
    return this.procedures[slug]
  }

  updateProcedure(slug: string, data: ProcedureData): void {
    this.procedures[slug] = data
    this.save()
  }

  deleteProcedure(slug: string): void {
    delete this.procedures[slug]
    this.save()
  }

  createProcedure(slug: string, data: ProcedureData): void {
    this.procedures[slug] = data
    this.save()
  }

  private save(): void {
    saveToStorage(STORAGE_KEYS.PROCEDURES, this.procedures)
  }
}

// Interface para dados de setor
export interface SectorData {
  title: string
  description: string
  procedures: any[]
  contacts: any[]
  policies: string[]
}

// Gerenciador de setores
export class SectorsManager {
  private static instance: SectorsManager
  private sectors: Record<string, SectorData>

  private constructor() {
    // Dados iniciais dos setores
    const defaultSectors = {
      "suporte-tecnico": {
        title: "Suporte Técnico",
        description: "Setor responsável pelo atendimento técnico especializado aos clientes",
        procedures: [
          {
            id: 1,
            title: "Diagnóstico Remoto de Conectividade",
            description: "Procedimento para identificar problemas de conexão remotamente",
            steps: [
              "Verificar status da conexão no sistema",
              "Realizar ping test para o modem do cliente",
              "Verificar configurações de DNS",
              "Testar velocidade de conexão",
              "Identificar possíveis interferências"
            ],
            priority: "Alta",
            media: []
          },
          {
            id: 2,
            title: "Reset de Equipamentos",
            description: "Procedimento para reset remoto de modems e roteadores",
            steps: [
              "Acessar sistema de gerenciamento",
              "Localizar equipamento do cliente",
              "Executar comando de reset",
              "Aguardar reinicialização (2-3 minutos)",
              "Confirmar reconexão do equipamento"
            ],
            priority: "Média",
            media: []
          }
        ],
        contacts: [
          { name: "João Silva", role: "Supervisor", phone: "(11) 9999-1234", email: "joao.silva@empresa.com" },
          { name: "Maria Santos", role: "Técnica Sênior", phone: "(11) 9999-5678", email: "maria.santos@empresa.com" }
        ],
        policies: [
          "Tempo máximo de atendimento: 15 minutos",
          "Escalação para técnico de campo após 3 tentativas sem sucesso",
          "Documentar todas as ações realizadas no sistema",
          "Sempre confirmar resolução com o cliente"
        ]
      },
      "sac": {
        title: "SAC - Atendimento ao Cliente",
        description: "Primeiro contato com o cliente, responsável por informações gerais e direcionamentos",
        procedures: [
          {
            id: 1,
            title: "Atendimento de Primeira Linha",
            description: "Protocolo padrão para primeiro contato com cliente",
            steps: [
              "Cumprimentar o cliente de forma cordial",
              "Identificar o cliente (CPF/CNPJ)",
              "Verificar autenticidade (dados pessoais)",
              "Identificar o motivo do contato",
              "Direcionar para setor apropriado ou resolver"
            ],
            priority: "Crítica",
            media: []
          }
        ],
        contacts: [
          { name: "Ana Costa", role: "Supervisora SAC", phone: "(11) 9999-9999", email: "ana.costa@empresa.com" },
          { name: "Carlos Oliveira", role: "Atendente Sênior", phone: "(11) 9999-8888", email: "carlos.oliveira@empresa.com" }
        ],
        policies: [
          "Tempo máximo de espera: 3 minutos",
          "Sempre manter tom cordial e profissional",
          "Não prometer o que não pode cumprir",
          "Registrar todos os contatos no sistema"
        ]
      },
      "financeiro": {
        title: "Financeiro",
        description: "Setor responsável por cobranças, negociações e questões financeiras",
        procedures: [
          {
            id: 1,
            title: "Negociação de Débitos",
            description: "Processo para negociação com clientes inadimplentes",
            steps: [
              "Verificar histórico de pagamentos",
              "Calcular valor total em aberto",
              "Oferecer opções de parcelamento",
              "Registrar acordo no sistema",
              "Enviar boleto ou link de pagamento"
            ],
            priority: "Alta",
            media: []
          }
        ],
        contacts: [
          { name: "Roberto Lima", role: "Gerente Financeiro", phone: "(11) 9999-7777", email: "roberto.lima@empresa.com" },
          { name: "Fernanda Rocha", role: "Analista de Cobrança", phone: "(11) 9999-6666", email: "fernanda.rocha@empresa.com" }
        ],
        policies: [
          "Máximo de 60% de desconto em negociações",
          "Parcelamento máximo em 12x",
          "Sempre documentar acordos",
          "Confirmar dados bancários antes de processar"
        ]
      },
      "cadastro": {
        title: "Cadastro",
        description: "Setor responsável pelo cadastro de novos clientes e manutenção da base de dados",
        procedures: [],
        contacts: [
          { name: "Mariana Silva", role: "Supervisora de Cadastro", phone: "(11) 9999-4444", email: "mariana.silva@empresa.com" },
          { name: "Paulo Santos", role: "Analista de Cadastro", phone: "(11) 9999-3333", email: "paulo.santos@empresa.com" }
        ],
        policies: [
          "Validar todos os documentos antes do cadastro",
          "Verificar CPF/CNPJ nos órgãos competentes",
          "Manter dados atualizados no sistema",
          "Backup diário da base de clientes"
        ]
      },
      "tecnicos-campo": {
        title: "Técnicos de Campo",
        description: "Equipe responsável por instalações, manutenções e reparos presenciais",
        procedures: [],
        contacts: [
          { name: "Ricardo Alves", role: "Coordenador de Campo", phone: "(11) 9999-2222", email: "ricardo.alves@empresa.com" },
          { name: "Juliana Costa", role: "Técnica Sênior", phone: "(11) 9999-1111", email: "juliana.costa@empresa.com" }
        ],
        policies: [
          "Sempre portar equipamentos de segurança",
          "Confirmar agendamento antes da visita",
          "Testar conexão após instalação",
          "Documentar todos os serviços realizados"
        ]
      },
      "noc": {
        title: "NOC - Centro de Operações",
        description: "Monitoramento 24/7 da infraestrutura de rede e sistemas críticos",
        procedures: [],
        contacts: [
          { name: "André Ferreira", role: "Gerente NOC", phone: "(11) 9999-0000", email: "andre.ferreira@empresa.com" },
          { name: "Camila Rodrigues", role: "Analista de Monitoramento", phone: "(11) 9999-9876", email: "camila.rodrigues@empresa.com" }
        ],
        policies: [
          "Monitoramento contínuo 24/7",
          "Escalação imediata para incidentes críticos",
          "Documentar todos os eventos de rede",
          "Manter logs de sistema atualizados"
        ]
      },
      "seguranca": {
        title: "Segurança da Informação",
        description: "Proteção de dados, políticas de segurança e compliance",
        procedures: [],
        contacts: [
          { name: "Daniel Oliveira", role: "Especialista em Segurança", phone: "(11) 9999-8765", email: "daniel.oliveira@empresa.com" },
          { name: "Larissa Mendes", role: "Analista de Compliance", phone: "(11) 9999-7654", email: "larissa.mendes@empresa.com" }
        ],
        policies: [
          "Auditoria mensal de segurança",
          "Treinamento obrigatório em LGPD",
          "Backup criptografado de dados sensíveis",
          "Relatório semanal de vulnerabilidades"
        ]
      },
      "recursos-humanos": {
        title: "Recursos Humanos",
        description: "Gestão de pessoas, treinamentos e desenvolvimento organizacional",
        procedures: [],
        contacts: [
          { name: "Patrícia Lima", role: "Gerente de RH", phone: "(11) 9999-6543", email: "patricia.lima@empresa.com" },
          { name: "Marcos Pereira", role: "Analista de Treinamento", phone: "(11) 9999-5432", email: "marcos.pereira@empresa.com" }
        ],
        policies: [
          "Avaliação de desempenho semestral",
          "Programa de treinamento contínuo",
          "Política de benefícios transparente",
          "Canal aberto para feedback dos funcionários"
        ]
      }
    }

    this.sectors = loadFromStorage(STORAGE_KEYS.SECTORS, defaultSectors)
  }

  static getInstance(): SectorsManager {
    if (!SectorsManager.instance) {
      SectorsManager.instance = new SectorsManager()
    }
    return SectorsManager.instance
  }

  getSector(slug: string): SectorData | undefined {
    return this.sectors[slug]
  }

  updateSector(slug: string, data: SectorData): void {
    this.sectors[slug] = data
    this.save()
  }

  updateSectorProcedures(slug: string, procedures: any[]): void {
    if (this.sectors[slug]) {
      this.sectors[slug].procedures = procedures
      this.save()
    }
  }

  updateSectorContacts(slug: string, contacts: any[]): void {
    if (this.sectors[slug]) {
      this.sectors[slug].contacts = contacts
      this.save()
    }
  }

  updateSectorPolicies(slug: string, policies: string[]): void {
    if (this.sectors[slug]) {
      this.sectors[slug].policies = policies
      this.save()
    }
  }

  private save(): void {
    saveToStorage(STORAGE_KEYS.SECTORS, this.sectors)
  }
}

// Gerenciador de contatos gerais
export interface GeneralInfo {
  address: string
  cep: string
  mainPhone: string
  whatsapp: string
  email: string
  website: string
}

export class ContactsManager {
  private static instance: ContactsManager
  private generalInfo: GeneralInfo

  private constructor() {
    const defaultInfo: GeneralInfo = {
      address: "Rua das Telecomunicações, 123 - Centro - São Paulo/SP",
      cep: "01234-567",
      mainPhone: "(11) 3000-1234",
      whatsapp: "(11) 99999-0000",
      email: "contato@empresa.com",
      website: "www.empresa.com"
    }

    this.generalInfo = loadFromStorage(STORAGE_KEYS.CONTACTS, defaultInfo)
  }

  static getInstance(): ContactsManager {
    if (!ContactsManager.instance) {
      ContactsManager.instance = new ContactsManager()
    }
    return ContactsManager.instance
  }

  getGeneralInfo(): GeneralInfo {
    return this.generalInfo
  }

  updateGeneralInfo(info: GeneralInfo): void {
    this.generalInfo = info
    this.save()
  }

  private save(): void {
    saveToStorage(STORAGE_KEYS.CONTACTS, this.generalInfo)
  }
}
