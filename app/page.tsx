"use client"

import { useState, useRef, type FormEvent } from "react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Headphones, Phone, DollarSign, UserPlus, Wrench, Settings, Shield, Network, Clock, Eye, Search, Edit, Save, X } from 'lucide-react'
import { useToast } from "@/components/ui/use-toast"

export default function Home() {
  const [searchTerm, setSearchTerm] = useState("")
  const { toast } = useToast()
  const searchRef = useRef<HTMLElement>(null)

  const scrollToSearch = () => {
    searchRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  const handleSearch = () => {
    if (searchTerm.trim()) {
      // Redirecionar para a página de procedimentos com o termo de busca
      window.location.href = `/procedimentos/?search=${encodeURIComponent(searchTerm.trim())}`
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch()
    }
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <header className="container mx-auto py-6">
        <div className="flex items-center justify-between">
          <Link href="/" className="text-xl font-bold tracking-tighter">
            <span className="text-green-500">Manual</span><span className="text-blue-500">Conexão Link</span>
            <p className="leading-10 tracking-normal text-sm">Desenvolvido por Pedro Junior</p>
          </Link>
          <nav className="hidden md:flex items-center space-x-6 text-sm">
            <Link href="/" className="text-white transition-colors border-b-2 border-blue-500 pb-1">
              Início
            </Link>
            <Link href="/setores/" className="text-gray-400 hover:text-white transition-colors">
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
            onClick={scrollToSearch}
          >
            <Search className="h-4 w-4 mr-2" />
            Buscar
          </Button>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12">
        <section className="mb-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                <span className="text-green-500">Manual</span> <span className="text-blue-500">Conexão Link</span>
              </h1>
              <p className="text-gray-400 text-lg md:text-xl">
                Guia completo para a operação da conexão link - internet banda larga. Manuais de procedimentos, políticas e diretrizes por setor.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button className="bg-blue-600 hover:bg-blue-700">
                  <Link href="/setores/">Ver Setores</Link>
                </Button>
                <Button variant="outline" className="border-gray-700 hover:bg-gray-900" onClick={scrollToSearch}>
                  Buscar Procedimento
                </Button>
              </div>
            </div>
            <div className="relative h-[400px] rounded-xl overflow-hidden border border-gray-800">
              <Image
                src="/network-operations-center.png"
                alt="Centro de operações de rede com múltiplos monitores"
                fill
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent"></div>
            </div>
          </div>
        </section>

        <section className="mb-20">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold">Setores Operacionais</h2>
            <Link href="/setores/" className="text-blue-500 hover:text-blue-400 text-sm flex items-center gap-2">
              Ver todos <Eye className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <SectorCard
              title="Suporte Técnico"
              description="Atendimento técnico especializado, resolução de problemas de conectividade, configuração de equipamentos e diagnósticos avançados."
              icon={<Headphones className="h-5 w-5" />}
              category="Técnico"
              procedures={["Diagnóstico de Conexão", "Reset de Equipamentos", "Configuração Wi-Fi"]}
              slug="suporte-tecnico"
            />
            <SectorCard
              title="SAC - Atendimento ao Cliente"
              description="Primeiro contato com clientes, informações gerais, agendamentos, reclamações e orientações básicas sobre serviços."
              icon={<Phone className="h-5 w-5" />}
              category="Atendimento"
              procedures={["Abertura de Chamados", "Agendamento Técnico", "Informações de Conta"]}
              slug="sac"
            />
            <SectorCard
              title="Financeiro"
              description="Gestão de cobranças, negociação de débitos, parcelamentos, cancelamentos e questões relacionadas a faturamento."
              icon={<DollarSign className="h-5 w-5" />}
              category="Financeiro"
              procedures={["Negociação de Débitos", "Parcelamentos", "Cancelamentos"]}
              slug="financeiro"
            />
          </div>
        </section>

        <section className="mb-20">
          <h2 className="text-2xl font-bold mb-8">Outros Setores</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <SectorMiniCard
              title="Cadastro"
              description="Cadastro de novos clientes, alterações de dados e documentação."
              icon={<UserPlus className="h-5 w-5" />}
              slug="cadastro"
            />
            <SectorMiniCard
              title="Técnicos de Campo"
              description="Instalações, manutenções e reparos em campo."
              icon={<Wrench className="h-5 w-5" />}
              slug="tecnicos-campo"
            />
            <SectorMiniCard
              title="NOC - Centro de Operações"
              description="Monitoramento de rede e infraestrutura."
              icon={<Network className="h-5 w-5" />}
              slug="noc"
            />
            <SectorMiniCard
              title="Segurança da Informação"
              description="Políticas de segurança e proteção de dados."
              icon={<Shield className="h-5 w-5" />}
              slug="seguranca"
            />
          </div>
        </section>

        <section ref={searchRef} id="search" className="bg-gray-900 rounded-xl p-8 mb-20">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-2xl font-bold mb-4 text-center">Buscar no Manual</h2>
            <p className="text-gray-400 text-center mb-6">
              Digite palavras-chave para encontrar procedimentos específicos
            </p>
            <div className="flex gap-2">
              <Input
                type="text"
                placeholder="Ex: reset modem, negociação débito, instalação..."
                className="bg-black border-gray-800 focus-visible:ring-blue-500"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onKeyPress={handleKeyPress}
              />
              <Button 
                className="bg-blue-600 hover:bg-blue-700 whitespace-nowrap"
                onClick={handleSearch}
              >
                <Search className="h-4 w-4 mr-2" />
                Buscar
              </Button>
            </div>
          </div>
        </section>

        <section className="mb-20">
          <h2 className="text-2xl font-bold mb-8">Procedimentos em Destaque</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <ProcedureCard
              title="Atendimento de Primeira Linha - SAC"
              description="Protocolo completo para atendimento inicial ao cliente, identificação de problemas e direcionamento adequado."
              category="SAC"
              priority="Alta"
              slug="atendimento-primeira-linha"
              lastUpdated="15 de Janeiro, 2025"
            />
            <ProcedureCard
              title="Diagnóstico Remoto de Conectividade"
              description="Passo a passo para diagnóstico remoto de problemas de conexão, testes de velocidade e identificação de falhas."
              category="Suporte Técnico"
              priority="Alta"
              slug="diagnostico-remoto"
              lastUpdated="10 de Janeiro, 2025"
            />
            <ProcedureCard
              title="Processo de Negociação de Débitos"
              description="Diretrizes para negociação com clientes inadimplentes, opções de parcelamento e acordos especiais."
              category="Financeiro"
              priority="Média"
              slug="negociacao-debitos"
              lastUpdated="8 de Janeiro, 2025"
            />
            <ProcedureCard
              title="Instalação Residencial Padrão"
              description="Procedimento completo para instalação de internet residencial, desde a chegada até os testes finais."
              category="Técnicos"
              priority="Alta"
              slug="instalacao-residencial"
              lastUpdated="5 de Janeiro, 2025"
            />
            <ProcedureCard
              title="Cadastro de Novo Cliente"
              description="Processo completo de cadastramento, documentação necessária e validações obrigatórias."
              category="Cadastro"
              priority="Média"
              slug="cadastro-cliente"
              lastUpdated="3 de Janeiro, 2025"
            />
            <ProcedureCard
              title="Monitoramento de Rede - NOC"
              description="Procedimentos de monitoramento contínuo, alertas críticos e escalação de incidentes."
              category="NOC"
              priority="Crítica"
              slug="monitoramento-rede"
              lastUpdated="1 de Janeiro, 2025"
            />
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
                <li><Link href="/setores/tecnicos/" className="hover:text-white">Técnicos</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-medium mb-4">Recursos</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><Link href="/procedimentos/" className="hover:text-white">Procedimentos</Link></li>
                <li><Link href="/politicas/" className="hover:text-white">Políticas</Link></li>
                <li><Link href="/formularios/" className="hover:text-white">Formulários</Link></li>
                <li><Link href="/contatos/" className="hover:text-white">Contatos Úteis</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-medium mb-4">Suporte</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><Link href="/ajuda/" className="hover:text-white">Central de Ajuda</Link></li>
                <li><Link href="/atualizacoes/" className="hover:text-white">Atualizações</Link></li>
                <li><Link href="/feedback/" className="hover:text-white">Feedback</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-12 pt-6 text-sm text-gray-400">
            <p>© {new Date().getFullYear()} Manual Conexão Link. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

function SectorCard({ title, description, icon, category, procedures, slug = "" }) {
  return (
    <Card className="bg-gray-900 border-gray-800 overflow-hidden hover:border-blue-500/50 transition-colors">
      <CardHeader>
        <div className="flex items-center gap-2 text-sm text-blue-500 mb-2">
          {icon}
          <span>{category}</span>
        </div>
        <CardTitle className="text-xl">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <CardDescription className="text-gray-400 mb-4">{description}</CardDescription>
        <div className="space-y-2">
          <p className="text-sm font-medium text-gray-300">Principais Procedimentos:</p>
          <ul className="text-sm text-gray-400 space-y-1">
            {procedures.map((proc, index) => (
              <li key={index}>• {proc}</li>
            ))}
          </ul>
        </div>
      </CardContent>
      <CardFooter>
        <Link href={`/setores/${slug}/`} className="text-blue-500 hover:text-blue-400 text-sm">
          Ver detalhes →
        </Link>
      </CardFooter>
    </Card>
  )
}

function SectorMiniCard({ title, description, icon, slug = "" }) {
  return (
    <Link href={`/setores/${slug}/`} className="group">
      <Card className="bg-gray-900 border-gray-800 hover:border-blue-500/50 transition-colors h-full">
        <CardHeader>
          <div className="bg-blue-500/10 p-3 rounded-lg text-blue-500 w-fit mb-3">
            {icon}
          </div>
          <CardTitle className="text-lg group-hover:text-blue-400 transition-colors">{title}</CardTitle>
        </CardHeader>
        <CardContent>
          <CardDescription className="text-gray-400 text-sm">{description}</CardDescription>
        </CardContent>
      </Card>
    </Link>
  )
}

function ProcedureCard({ title, description, category, priority, slug = "", lastUpdated }) {
  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "Crítica": return "text-red-500"
      case "Alta": return "text-orange-500"
      case "Média": return "text-yellow-500"
      default: return "text-green-500"
    }
  }

  return (
    <Card className="bg-gray-900 border-gray-800 hover:border-blue-500/50 transition-colors">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm text-blue-500">
            <Settings className="h-4 w-4" />
            <span>{category}</span>
          </div>
          <div className={`text-xs px-2 py-1 rounded-full bg-gray-800 ${getPriorityColor(priority)}`}>
            {priority}
          </div>
        </div>
        <CardTitle className="text-lg">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <CardDescription className="text-gray-400">{description}</CardDescription>
      </CardContent>
      <CardFooter className="flex justify-between text-sm text-gray-500">
        <div className="flex items-center gap-1">
          <Clock className="h-4 w-4" />
          <span>{lastUpdated}</span>
        </div>
        <Link href={`/procedimentos/${slug}/`} className="text-blue-500 hover:text-blue-400">
          Ver procedimento →
        </Link>
      </CardFooter>
    </Card>
  )
}
