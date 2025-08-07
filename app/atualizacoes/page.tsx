"use client"

import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, User, FileText, AlertCircle } from 'lucide-react'

const updates = [
  {
    date: "15 de Janeiro, 2025",
    title: "Atualização do Procedimento SAC",
    description: "Revisão completa do protocolo de atendimento de primeira linha com novos scripts e diretrizes.",
    author: "Ana Costa",
    type: "Procedimento",
    priority: "Alta",
    changes: [
      "Novo script de identificação do cliente",
      "Tempo máximo de atendimento reduzido para 3 minutos",
      "Inclusão de verificação de autenticidade obrigatória"
    ]
  },
  {
    date: "10 de Janeiro, 2025",
    title: "Nova Política de Segurança",
    description: "Implementação de novas diretrizes de segurança da informação e proteção de dados.",
    author: "Carlos Silva",
    type: "Política",
    priority: "Crítica",
    changes: [
      "Senhas devem ser alteradas a cada 90 dias",
      "Implementação de autenticação em dois fatores",
      "Novo protocolo de backup de dados"
    ]
  },
  {
    date: "8 de Janeiro, 2025",
    title: "Atualização de Contatos",
    description: "Novos contatos de emergência e alterações nos ramais internos.",
    author: "Roberto Lima",
    type: "Contatos",
    priority: "Média",
    changes: [
      "Novo número de emergência NOC: (11) 0800-NOC-911",
      "Alteração do ramal do financeiro: 2030",
      "Inclusão de WhatsApp corporativo"
    ]
  },
  {
    date: "5 de Janeiro, 2025",
    title: "Procedimento de Instalação Atualizado",
    description: "Revisão do processo de instalação residencial com novos equipamentos.",
    author: "João Mendes",
    type: "Procedimento",
    priority: "Alta",
    changes: [
      "Inclusão de teste de velocidade obrigatório",
      "Novo modelo de modem/roteador",
      "Configuração automática de Wi-Fi"
    ]
  },
  {
    date: "3 de Janeiro, 2025",
    title: "Formulários Atualizados",
    description: "Novos modelos de formulários para cadastro e cancelamento.",
    author: "Mariana Santos",
    type: "Formulário",
    priority: "Baixa",
    changes: [
      "Campo adicional para referências comerciais",
      "Novo termo de cancelamento",
      "Formulário de feedback do cliente"
    ]
  }
]

export default function AtualizacoesPage() {
  const getTypeColor = (type: string) => {
    const colors = {
      "Procedimento": "bg-blue-500/10 text-blue-500 border-blue-500/20",
      "Política": "bg-red-500/10 text-red-500 border-red-500/20",
      "Contatos": "bg-green-500/10 text-green-500 border-green-500/20",
      "Formulário": "bg-purple-500/10 text-purple-500 border-purple-500/20"
    }
    return colors[type as keyof typeof colors] || "bg-gray-500/10 text-gray-500 border-gray-500/20"
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "Crítica": return "text-red-500"
      case "Alta": return "text-orange-500"
      case "Média": return "text-yellow-500"
      default: return "text-green-500"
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
            <Link href="/setores/" className="text-gray-400 hover:text-white transition-colors">
              Setores
            </Link>
            <Link href="/procedimentos/" className="text-gray-400 hover:text-white transition-colors">
              Procedimentos
            </Link>
            <Link href="/atualizacoes/" className="text-white transition-colors border-b-2 border-blue-500 pb-1">
              Atualizações
            </Link>
          </nav>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12">
        <section className="mb-12">
          <div className="mb-12">
            <h1 className="text-4xl font-bold mb-2">Atualizações do Manual</h1>
            <p className="text-gray-500 text-sm mb-4">Desenvolvido por Pedro Junior</p>
            <p className="text-gray-400 text-lg mb-8">
              Histórico de todas as atualizações, revisões e melhorias implementadas no manual operacional.
            </p>
          </div>

          <div className="space-y-6">
            {updates.map((update, index) => (
              <Card key={index} className="bg-gray-900 border-gray-800">
                <CardHeader>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <Badge className={getTypeColor(update.type)}>
                        {update.type}
                      </Badge>
                      <span className={`text-sm font-medium ${getPriorityColor(update.priority)}`}>
                        {update.priority}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-400">
                      <Calendar className="h-4 w-4" />
                      <span>{update.date}</span>
                    </div>
                  </div>
                  <CardTitle className="text-xl">{update.title}</CardTitle>
                  <CardDescription>{update.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 text-sm text-gray-400">
                      <User className="h-4 w-4" />
                      <span>Atualizado por: {update.author}</span>
                    </div>
                    
                    <div>
                      <h4 className="font-medium text-gray-300 mb-2 flex items-center gap-2">
                        <FileText className="h-4 w-4" />
                        Principais Alterações:
                      </h4>
                      <ul className="space-y-1">
                        {update.changes.map((change, changeIndex) => (
                          <li key={changeIndex} className="flex items-start gap-2 text-sm text-gray-400">
                            <span className="text-blue-500 mt-1">•</span>
                            <span>{change}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section className="bg-gray-900 rounded-xl p-8">
          <div className="flex items-start gap-4">
            <AlertCircle className="h-6 w-6 text-blue-500 mt-1 flex-shrink-0" />
            <div>
              <h3 className="font-medium mb-2">Notificações de Atualizações</h3>
              <p className="text-gray-400 text-sm mb-4">
                Para receber notificações sobre atualizações do manual, entre em contato com seu supervisor 
                ou envie um email para suporte@empresa.com solicitando inclusão na lista de notificações.
              </p>
              <p className="text-gray-500 text-xs">
                Todas as atualizações críticas são comunicadas imediatamente via email e sistema interno.
              </p>
            </div>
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
            </div>
            <div>
              <h3 className="font-medium mb-4">Setores</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><Link href="/setores/suporte-tecnico/" className="hover:text-white">Suporte Técnico</Link></li>
                <li><Link href="/setores/sac/" className="hover:text-white">SAC</Link></li>
                <li><Link href="/setores/financeiro/" className="hover:text-white">Financeiro</Link></li>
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
