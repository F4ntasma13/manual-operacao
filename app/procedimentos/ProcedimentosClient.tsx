"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Search, Filter, Clock, Edit, Plus, Trash2 } from 'lucide-react'
import { useToast } from "@/components/ui/use-toast"
import { useSearchParams } from 'next/navigation'
import { ProceduresManager } from "@/lib/storage"
import { PasswordModal } from "@/components/password-modal"
import type { ProcedureData } from "@/data/procedures"

interface ProcedureListItem {
  id: string
  slug: string
  title: string
  description: string
  sector: string
  priority: string
  lastUpdated: string
  estimatedTime: string
}

export default function ProcedimentosClient() {
  const searchParams = useSearchParams()
  const { toast } = useToast()

  const [searchTerm, setSearchTerm] = useState(searchParams?.get('search') || "")
  const [selectedSector, setSelectedSector] = useState("Todos")
  const [selectedPriority, setSelectedPriority] = useState("Todas")
  const [procedures, setProcedures] = useState<ProcedureListItem[]>([])
  const [showPasswordModal, setShowPasswordModal] = useState(false)
  const [pendingAction, setPendingAction] = useState<() => void>(() => {})

  const sectors = ["Todos", "SAC", "Suporte Técnico", "Financeiro", "Técnicos", "Cadastro", "NOC"]
  const priorities = ["Todas", "Crítica", "Alta", "Média", "Baixa"]

  // Carregar procedimentos do storage
  useEffect(() => {
    const manager = ProceduresManager.getInstance()
    const allProcedures = manager.getAllProcedures()
    
    const proceduresList: ProcedureListItem[] = Object.entries(allProcedures).map(([slug, data]) => ({
      id: slug,
      slug,
      title: data.title,
      description: data.description,
      sector: data.sector,
      priority: data.priority,
      lastUpdated: data.lastUpdated,
      estimatedTime: data.estimatedTime
    }))
    
    setProcedures(proceduresList)
  }, [])

  const filteredProcedures = procedures.filter(procedure => {
    const matchesSearch = procedure.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         procedure.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesSector = selectedSector === "Todos" || procedure.sector === selectedSector
    const matchesPriority = selectedPriority === "Todas" || procedure.priority === selectedPriority
    
    return matchesSearch && matchesSector && matchesPriority
  })

  const requestPassword = (action: () => void) => {
    setPendingAction(() => action)
    setShowPasswordModal(true)
  }

  const handlePasswordSuccess = () => {
    pendingAction()
  }

  const handleDeleteProcedure = (slug: string) => {
    requestPassword(() => {
      const manager = ProceduresManager.getInstance()
      manager.deleteProcedure(slug)
      
      // Atualizar lista local
      setProcedures(prev => prev.filter(p => p.slug !== slug))
      
      toast({
        title: "Procedimento removido",
        description: "O procedimento foi removido com sucesso.",
      })
    })
  }

  const handleCreateProcedure = () => {
    requestPassword(() => {
      const newSlug = `novo-procedimento-${Date.now()}`
      const newProcedure: ProcedureData = {
        title: "Novo Procedimento",
        description: "Descrição do novo procedimento",
        sector: "SAC",
        priority: "Média",
        estimatedTime: "10-15 min",
        lastUpdated: new Date().toLocaleDateString('pt-BR'),
        author: "Sistema",
        steps: [
          {
            title: "Primeiro Passo",
            description: "Descrição do primeiro passo",
            details: "Detalhes do primeiro passo"
          }
        ],
        tips: ["Dica importante"],
        warnings: ["Aviso importante"]
      }
      
      const manager = ProceduresManager.getInstance()
      manager.createProcedure(newSlug, newProcedure)
      
      // Atualizar lista local
      const newListItem: ProcedureListItem = {
        id: newSlug,
        slug: newSlug,
        title: newProcedure.title,
        description: newProcedure.description,
        sector: newProcedure.sector,
        priority: newProcedure.priority,
        lastUpdated: newProcedure.lastUpdated,
        estimatedTime: newProcedure.estimatedTime
      }
      
      setProcedures(prev => [...prev, newListItem])
      
      toast({
        title: "Procedimento criado",
        description: "Novo procedimento foi criado com sucesso.",
      })
    })
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "Crítica": return "bg-red-500/10 text-red-500 border-red-500/20"
      case "Alta": return "bg-orange-500/10 text-orange-500 border-orange-500/20"
      case "Média": return "bg-yellow-500/10 text-yellow-500 border-yellow-500/20"
      default: return "bg-green-500/10 text-green-500 border-green-500/20"
    }
  }

  const getSectorColor = (sector: string) => {
    const colors = {
      "SAC": "bg-blue-500/10 text-blue-500 border-blue-500/20",
      "Suporte Técnico": "bg-purple-500/10 text-purple-500 border-purple-500/20",
      "Financeiro": "bg-green-500/10 text-green-500 border-green-500/20",
      "Técnicos": "bg-orange-500/10 text-orange-500 border-orange-500/20",
      "Cadastro": "bg-pink-500/10 text-pink-500 border-pink-500/20",
      "NOC": "bg-red-500/10 text-red-500 border-red-500/20"
    }
    return colors[sector] || "bg-gray-500/10 text-gray-500 border-gray-500/20"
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
            <Link href="/setores/" className="text-gray-400 hover:text-white transition-colors">
              Setores
            </Link>
            <Link href="/procedimentos/" className="text-white transition-colors border-b-2 border-blue-500 pb-1">
              Procedimentos
            </Link>
            <Link href="/contatos/" className="text-gray-400 hover:text-white transition-colors">
              Contatos
            </Link>
          </nav>
          <Button onClick={handleCreateProcedure} className="bg-blue-600 hover:bg-blue-700">
            <Plus className="h-4 w-4 mr-2" />
            Novo Procedimento
          </Button>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12">
        <section className="mb-8">
          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-2">Procedimentos Operacionais</h1>
            <p className="text-gray-500 text-sm mb-4">Desenvolvido por Pedro Junior</p>
            <p className="text-gray-400 text-lg mb-8">
              Todos os procedimentos organizados por setor, com filtros e busca avançada.
            </p>
          </div>

          {/* Filtros e Busca */}
          <div className="bg-gray-900 rounded-xl p-6 mb-8">
            <div className="grid md:grid-cols-4 gap-4">
              <div className="md:col-span-2">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input
                    type="text"
                    placeholder="Buscar procedimentos..."
                    className="bg-black border-gray-800 focus-visible:ring-blue-500 pl-10"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
              </div>
              <div>
                <select
                  value={selectedSector}
                  onChange={(e) => setSelectedSector(e.target.value)}
                  className="w-full bg-black border border-gray-800 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {sectors.map(sector => (
                    <option key={sector} value={sector}>{sector}</option>
                  ))}
                </select>
              </div>
              <div>
                <select
                  value={selectedPriority}
                  onChange={(e) => setSelectedPriority(e.target.value)}
                  className="w-full bg-black border border-gray-800 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {priorities.map(priority => (
                    <option key={priority} value={priority}>{priority}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Resultados */}
          <div className="flex items-center justify-between mb-6">
            <p className="text-gray-400">
              {filteredProcedures.length} procedimento{filteredProcedures.length !== 1 ? 's' : ''} encontrado{filteredProcedures.length !== 1 ? 's' : ''}
            </p>
            <div className="flex items-center gap-2">
              <Filter className="h-4 w-4 text-gray-400" />
              <span className="text-sm text-gray-400">Filtros ativos</span>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProcedures.map((procedure) => (
              <ProcedureCard
                key={procedure.id}
                procedure={procedure}
                getPriorityColor={getPriorityColor}
                getSectorColor={getSectorColor}
                onDelete={() => handleDeleteProcedure(procedure.slug)}
              />
            ))}
          </div>

          {filteredProcedures.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-400 text-lg mb-4">Nenhum procedimento encontrado</p>
              <p className="text-gray-500">Tente ajustar os filtros ou termos de busca</p>
            </div>
          )}
        </section>
      </main>

      <PasswordModal
        isOpen={showPasswordModal}
        onClose={() => setShowPasswordModal(false)}
        onSuccess={handlePasswordSuccess}
        title="Autorização para Edição"
      />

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
            <p>© {new Date().getFullYear()} Manual ISP. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

function ProcedureCard({ procedure, getPriorityColor, getSectorColor, onDelete }) {
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)

  const handleDelete = () => {
    onDelete()
    setShowDeleteConfirm(false)
  }

  return (
    <Card className="bg-gray-900 border-gray-800 hover:border-blue-500/50 transition-colors h-full">
      <CardHeader>
        <div className="flex items-center justify-between mb-3">
          <Badge className={getSectorColor(procedure.sector)}>
            {procedure.sector}
          </Badge>
          <div className="flex items-center gap-2">
            <Badge className={getPriorityColor(procedure.priority)}>
              {procedure.priority}
            </Badge>
            <Button
              variant="ghost"
              size="sm"
              className="h-8 w-8 p-0 text-red-400 hover:text-red-300"
              onClick={() => setShowDeleteConfirm(true)}
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
        
        <CardTitle className="text-lg leading-tight">{procedure.title}</CardTitle>
      </CardHeader>
      
      <CardContent className="flex-1">
        <CardDescription className="text-gray-400 mb-4">{procedure.description}</CardDescription>
        
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <Clock className="h-4 w-4" />
            <span>{procedure.estimatedTime}</span>
          </div>
          <div className="text-xs text-gray-500">
            Atualizado em {procedure.lastUpdated}
          </div>
        </div>
      </CardContent>
      
      <div className="p-6 pt-0">
        <Link 
          href={`/procedimentos/${procedure.slug}/`}
          className="text-blue-500 hover:text-blue-400 text-sm font-medium"
        >
          Ver procedimento completo →
        </Link>
      </div>

      {/* Modal de confirmação de exclusão */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-gray-900 border border-gray-800 rounded-lg p-6 max-w-md mx-4">
            <h3 className="text-lg font-bold mb-4">Confirmar Exclusão</h3>
            <p className="text-gray-400 mb-6">
              Tem certeza que deseja excluir o procedimento "{procedure.title}"? Esta ação não pode ser desfeita.
            </p>
            <div className="flex gap-3">
              <Button
                variant="destructive"
                onClick={handleDelete}
                className="flex-1"
              >
                Excluir
              </Button>
              <Button
                variant="outline"
                onClick={() => setShowDeleteConfirm(false)}
                className="flex-1"
              >
                Cancelar
              </Button>
            </div>
          </div>
        </div>
      )}
    </Card>
  )
}
