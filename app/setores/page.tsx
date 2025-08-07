"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Headphones, Phone, DollarSign, UserPlus, Wrench, Network, Shield, Users, ArrowRight, Edit, Save, X } from 'lucide-react'
import { useToast } from "@/components/ui/use-toast"
import { PasswordModal } from "@/components/password-modal"

const initialSectors = [
  {
    title: "Suporte Técnico",
    description: "Atendimento técnico especializado para resolução de problemas complexos de conectividade, configuração de equipamentos e diagnósticos avançados.",
    icon: <Headphones className="h-6 w-6" />,
    procedures: 15,
    priority: "Alta",
    slug: "suporte-tecnico",
    responsibilities: [
      "Diagnóstico remoto de problemas",
      "Configuração de equipamentos",
      "Suporte técnico avançado",
      "Escalação para técnicos de campo"
    ]
  },
  {
    title: "SAC - Atendimento ao Cliente",
    description: "Primeiro contato com clientes, responsável por informações gerais, agendamentos, reclamações e orientações básicas sobre serviços.",
    icon: <Phone className="h-6 w-6" />,
    procedures: 12,
    priority: "Crítica",
    slug: "sac",
    responsibilities: [
      "Atendimento de primeira linha",
      "Abertura de chamados",
      "Agendamento de visitas técnicas",
      "Informações sobre serviços"
    ]
  },
  {
    title: "Financeiro",
    description: "Gestão completa de cobranças, negociação de débitos, parcelamentos, cancelamentos e todas as questões relacionadas ao faturamento.",
    icon: <DollarSign className="h-6 w-6" />,
    procedures: 10,
    priority: "Alta",
    slug: "financeiro",
    responsibilities: [
      "Negociação de débitos",
      "Parcelamentos e acordos",
      "Processamento de cancelamentos",
      "Análise de crédito"
    ]
  },
  {
    title: "Cadastro",
    description: "Responsável pelo cadastro de novos clientes, alterações de dados pessoais, validação de documentos e manutenção da base de dados.",
    icon: <UserPlus className="h-6 w-6" />,
    procedures: 8,
    priority: "Média",
    slug: "cadastro",
    responsibilities: [
      "Cadastro de novos clientes",
      "Alteração de dados",
      "Validação de documentos"
    ]
  },
  {
    title: "Técnicos de Campo",
    description: "Equipe responsável por instalações, manutenções preventivas e corretivas, reparos em campo e atendimento presencial aos clientes.",
    icon: <Wrench className="h-6 w-6" />,
    procedures: 20,
    priority: "Crítica",
    slug: "tecnicos-campo",
    responsibilities: [
      "Instalações residenciais e empresariais",
      "Manutenções preventivas",
      "Reparos em campo",
      "Upgrades de equipamentos"
    ]
  },
  {
    title: "NOC - Centro de Operações",
    description: "Monitoramento 24/7 da infraestrutura de rede, identificação proativa de problemas e coordenação de respostas a incidentes críticos.",
    icon: <Network className="h-6 w-6" />,
    procedures: 18,
    priority: "Crítica",
    slug: "noc",
    responsibilities: [
      "Monitoramento de rede 24/7",
      "Identificação de incidentes",
      "Coordenação de respostas",
      "Manutenção preventiva de equipamentos"
    ]
  },
  {
    title: "Segurança da Informação",
    description: "Implementação e manutenção de políticas de segurança, proteção de dados dos clientes e monitoramento de ameaças cibernéticas.",
    icon: <Shield className="h-6 w-6" />,
    procedures: 12,
    priority: "Alta",
    slug: "seguranca",
    responsibilities: [
      "Políticas de segurança",
      "Proteção de dados",
      "Monitoramento de ameaças",
      "Treinamento em segurança"
    ]
  },
  {
    title: "Recursos Humanos",
    description: "Gestão de pessoal, treinamentos, avaliações de desempenho e desenvolvimento de competências técnicas e comportamentais.",
    icon: <Users className="h-6 w-6" />,
    procedures: 14,
    priority: "Média",
    slug: "recursos-humanos",
    responsibilities: [
      "Recrutamento e seleção",
      "Treinamentos técnicos",
      "Avaliações de desempenho",
      "Desenvolvimento de competências"
    ]
  }
]

export default function SetoresPage() {
  const { toast } = useToast()
  const [sectors, setSectors] = useState(initialSectors)
  const [editingSector, setEditingSector] = useState<number | null>(null)
  const [showPasswordModal, setShowPasswordModal] = useState(false)
  const [pendingAction, setPendingAction] = useState<() => void>(() => {})

  const handleSearchClick = () => {
    window.location.href = "/#search"
  }

  const requestPassword = (action: () => void) => {
    setPendingAction(() => action)
    setShowPasswordModal(true)
  }

  const handlePasswordSuccess = () => {
    pendingAction()
  }

  const handleSaveSector = (index: number, updatedSector: any) => {
    requestPassword(() => {
      setSectors(prev => 
        prev.map((sector, i) => i === index ? updatedSector : sector)
      )
      setEditingSector(null)
      toast({
        title: "Setor atualizado",
        description: "As informações do setor foram atualizadas com sucesso.",
      })
    })
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "Crítica": return "text-red-500 bg-red-500/10"
      case "Alta": return "text-orange-500 bg-orange-500/10"
      case "Média": return "text-yellow-500 bg-yellow-500/10"
      default: return "text-green-500 bg-green-500/10"
    }
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <header className="container mx-auto py-6">
        <div className="flex items-center justify-between">
          <Link href="/" className="text-xl font-bold tracking-tighter">
            <span className="text-green-500">Manual</span><span className="text-blue-500">Conexão Link</span>
          </Link>
          <nav className="hidden md:flex items-center space-x-6 text-sm">
            <Link href="/" className="text-gray-400 hover:text-white transition-colors">
              Início
            </Link>
            <Link href="/setores/" className="text-white transition-colors border-b-2 border-blue-500 pb-1">
              Setores
            </Link>
            <Link href="/procedimentos/" className="text-gray-400 hover:text-white transition-colors">
              Procedimentos
            </Link>
            <Link href="/contatos/" className="text-gray-400 hover:text-white transition-colors">
              Contatos
            </Link>
          </nav>
          <Button
            variant="outline"
            className="border-blue-500 text-blue-500 hover:bg-blue-950 hover:text-white"
            onClick={handleSearchClick}
          >
            Buscar Manual
          </Button>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12">
        <section className="mb-12">
          <div className="mb-12">
            <h1 className="text-4xl font-bold mb-2">Setores Operacionais</h1>
            <p className="text-gray-500 text-sm mb-4">Desenvolvido por Pedro Junior</p>
            <p className="text-gray-400 text-lg mb-8">
              Conheça todos os setores da empresa, suas responsabilidades e procedimentos específicos.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sectors.map((sector, index) => (
              <SectorDetailCard
                key={index}
                sector={sector}
                index={index}
                isEditing={editingSector === index}
                onEdit={() => setEditingSector(index)}
                onSave={(updatedSector: any) => handleSaveSector(index, updatedSector)}
                onCancel={() => setEditingSector(null)}
                getPriorityColor={getPriorityColor}
              />
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-gray-800 py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <Link href="/" className="text-xl font-bold tracking-tighter">
                <span className="text-green-500">Manual</span><span className="text-blue-500">Conexão Link</span>
              </Link>
              <p className="text-gray-400 text-sm">
                Manual operacional completo para provedores de internet.
              </p>
              <p className="text-gray-500 text-xs">
                Desenvolvido por Pedro Junior
              </p>
            </div>
            <div>
              <h3 className="font-medium mb-4">Setores</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><Link href="/setores/suporte-tecnico/" className="hover:text-white">Suporte Técnico</Link></li>
                <li><Link href="/setores/sac/" className="hover:text-white">SAC</Link></li>
                <li><Link href="/setores/financeiro/" className="hover:text-white">Financeiro</Link></li>
                <li><Link href="/setores/cadastro/" className="hover:text-white">Cadastro</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-medium mb-4">Recursos</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><Link href="/procedimentos/" className="hover:text-white">Procedimentos</Link></li>
                <li><Link href="/politicas/" className="hover:text-white">Políticas</Link></li>
                <li><Link href="/formularios/" className="hover:text-white">Formulários</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-medium mb-4">Suporte</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><Link href="/ajuda/" className="hover:text-white">Central de Ajuda</Link></li>
                <li><Link href="/atualizacoes/" className="hover:text-white">Atualizações</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-12 pt-6 text-sm text-gray-400">
            <p>© {new Date().getFullYear()} Manual Conexão Link. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>

      <PasswordModal
        isOpen={showPasswordModal}
        onClose={() => setShowPasswordModal(false)}
        onSuccess={handlePasswordSuccess}
        title="Autorização para Edição"
      />
    </div>
  )
}

function SectorDetailCard({ sector, index, isEditing, onEdit, onSave, onCancel, getPriorityColor }: any) {
  const [editData, setEditData] = useState(sector)

  const handleSave = () => {
    onSave(editData)
  }

  const handleCancel = () => {
    setEditData(sector)
    onCancel()
  }

  return (
    <Card className="bg-gray-900 border-gray-800 hover:border-blue-500/50 transition-colors h-full">
      <CardHeader>
        <div className="flex items-center justify-between mb-4">
          <div className="bg-blue-500/10 p-3 rounded-lg text-blue-500">
            {sector.icon}
          </div>
          <div className="flex items-center gap-2">
            <div className={`px-3 py-1 rounded-full text-xs font-medium ${getPriorityColor(sector.priority)}`}>
              {isEditing ? (
                <select
                  value={editData.priority}
                  onChange={(e) => setEditData({...editData, priority: e.target.value})}
                  className="bg-transparent border-none text-xs focus:outline-none"
                >
                  <option value="Crítica">Crítica</option>
                  <option value="Alta">Alta</option>
                  <option value="Média">Média</option>
                  <option value="Baixa">Baixa</option>
                </select>
              ) : (
                sector.priority
              )}
            </div>
            <Button variant="ghost" size="sm" onClick={onEdit}>
              <Edit className="h-4 w-4" />
            </Button>
          </div>
        </div>
        
        {isEditing ? (
          <div className="space-y-4">
            <Input
              value={editData.title}
              onChange={(e) => setEditData({...editData, title: e.target.value})}
              className="bg-black border-gray-700"
            />
            <textarea
              value={editData.description}
              onChange={(e) => setEditData({...editData, description: e.target.value})}
              className="w-full h-20 bg-black border border-gray-700 rounded p-2 text-sm resize-none"
            />
            <div className="flex gap-2">
              <Button size="sm" onClick={handleSave}>
                <Save className="h-4 w-4 mr-1" />
                Salvar
              </Button>
              <Button size="sm" variant="outline" onClick={handleCancel}>
                <X className="h-4 w-4 mr-1" />
                Cancelar
              </Button>
            </div>
          </div>
        ) : (
          <>
            <CardTitle className="text-xl mb-2">{sector.title}</CardTitle>
            <CardDescription className="text-gray-400">{sector.description}</CardDescription>
          </>
        )}
      </CardHeader>
      
      {!isEditing && (
        <CardContent className="space-y-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-500">{sector.procedures}</div>
            <div className="text-gray-400">Procedimentos</div>
          </div>
          
          <div>
            <h4 className="font-medium text-gray-300 mb-2">Principais Responsabilidades:</h4>
            <ul className="text-sm text-gray-400 space-y-1">
              {sector.responsibilities.map((resp: string, index: number) => (
                <li key={index} className="flex items-start gap-2">
                  <span className="text-blue-500 mt-1">•</span>
                  <span>{resp}</span>
                </li>
              ))}
            </ul>
          </div>
          
          <Link 
            href={`/setores/${sector.slug}/`} 
            className="inline-flex items-center gap-2 text-blue-500 hover:text-blue-400 text-sm font-medium"
          >
            Ver detalhes completos
            <ArrowRight className="h-4 w-4" />
          </Link>
        </CardContent>
      )}
    </Card>
  )
}
