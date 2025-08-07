"use client"

import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Search, HelpCircle, Book, Phone, Mail, MessageCircle } from 'lucide-react'
import { useState } from "react"

const faqItems = [
  {
    question: "Como editar um procedimento no manual?",
    answer: "Para editar qualquer procedimento, clique no ícone de edição ao lado do item desejado. Será solicitada uma senha de autorização. Após inserir a senha correta, você poderá modificar o conteúdo e salvar as alterações."
  },
  {
    question: "Qual é a senha para editar o manual?",
    answer: "A senha de edição é fornecida apenas para supervisores e gestores autorizados. Entre em contato com seu supervisor para obter acesso de edição."
  },
  {
    question: "Como buscar um procedimento específico?",
    answer: "Use a barra de busca na página inicial ou na seção de procedimentos. Digite palavras-chave relacionadas ao que você procura. Você também pode filtrar por setor ou prioridade."
  },
  {
    question: "Como adicionar um novo procedimento?",
    answer: "Na página do setor desejado, clique em 'Adicionar Procedimento'. Será solicitada autorização por senha. Após autorizado, preencha os campos necessários e salve."
  },
  {
    question: "O que fazer se encontrar informações desatualizadas?",
    answer: "Reporte imediatamente ao seu supervisor ou use o formulário de feedback. Informações desatualizadas podem comprometer a qualidade do atendimento."
  },
  {
    question: "Como acessar os contatos de emergência?",
    answer: "Os contatos de emergência estão disponíveis na seção 'Contatos' do manual. Cada setor possui seus próprios contatos de emergência 24h quando aplicável."
  }
]

const helpTopics = [
  {
    title: "Navegação no Manual",
    description: "Como navegar e encontrar informações rapidamente",
    icon: <Book className="h-5 w-5" />,
    items: [
      "Usar a busca global",
      "Filtrar por setores",
      "Navegar pelas categorias",
      "Usar atalhos de teclado"
    ]
  },
  {
    title: "Edição de Conteúdo",
    description: "Como editar e atualizar procedimentos",
    icon: <HelpCircle className="h-5 w-5" />,
    items: [
      "Solicitar senha de edição",
      "Editar procedimentos existentes",
      "Adicionar novos passos",
      "Salvar alterações"
    ]
  },
  {
    title: "Contatos e Suporte",
    description: "Como obter ajuda e reportar problemas",
    icon: <Phone className="h-5 w-5" />,
    items: [
      "Contatos por setor",
      "Emergências 24h",
      "Reportar problemas",
      "Solicitar atualizações"
    ]
  }
]

export default function AjudaPage() {
  const [searchTerm, setSearchTerm] = useState("")

  const filteredFAQ = faqItems.filter(item =>
    item.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.answer.toLowerCase().includes(searchTerm.toLowerCase())
  )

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
            <Link href="/ajuda/" className="text-white transition-colors border-b-2 border-blue-500 pb-1">
              Ajuda
            </Link>
          </nav>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12">
        <section className="mb-12">
          <div className="mb-12">
            <h1 className="text-4xl font-bold mb-2">Central de Ajuda</h1>
            <p className="text-gray-500 text-sm mb-4">Desenvolvido por Pedro Junior</p>
            <p className="text-gray-400 text-lg mb-8">
              Encontre respostas para suas dúvidas sobre o uso do manual operacional.
            </p>
          </div>

          {/* Busca */}
          <div className="bg-gray-900 rounded-xl p-6 mb-8">
            <div className="max-w-2xl mx-auto">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  type="text"
                  placeholder="Buscar na central de ajuda..."
                  className="bg-black border-gray-800 focus-visible:ring-blue-500 pl-10"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
          </div>

          {/* Tópicos de Ajuda */}
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {helpTopics.map((topic, index) => (
              <Card key={index} className="bg-gray-900 border-gray-800">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="bg-blue-500/10 p-2 rounded-lg text-blue-500">
                      {topic.icon}
                    </div>
                    <CardTitle className="text-lg">{topic.title}</CardTitle>
                  </div>
                  <CardDescription>{topic.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {topic.items.map((item, itemIndex) => (
                      <li key={itemIndex} className="flex items-start gap-2 text-sm text-gray-400">
                        <span className="text-blue-500 mt-1">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* FAQ */}
          <section>
            <h2 className="text-2xl font-bold mb-6">Perguntas Frequentes</h2>
            <div className="space-y-4">
              {filteredFAQ.map((item, index) => (
                <Card key={index} className="bg-gray-900 border-gray-800">
                  <CardHeader>
                    <CardTitle className="text-lg flex items-start gap-3">
                      <HelpCircle className="h-5 w-5 text-blue-500 mt-0.5 flex-shrink-0" />
                      {item.question}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-400 leading-relaxed">{item.answer}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            {filteredFAQ.length === 0 && searchTerm && (
              <div className="text-center py-8">
                <p className="text-gray-400">Nenhuma resposta encontrada para "{searchTerm}"</p>
                <p className="text-gray-500 text-sm mt-2">Tente usar termos diferentes ou entre em contato conosco</p>
              </div>
            )}
          </section>

          {/* Contato */}
          <section className="mt-12 bg-gray-900 rounded-xl p-8">
            <h2 className="text-2xl font-bold mb-4">Ainda precisa de ajuda?</h2>
            <p className="text-gray-400 mb-6">
              Se não encontrou a resposta que procurava, entre em contato conosco:
            </p>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="flex items-center gap-3 p-4 bg-black rounded-lg">
                <Mail className="h-5 w-5 text-blue-500" />
                <div>
                  <div className="font-medium">Email</div>
                  <div className="text-sm text-gray-400">suporte@empresa.com</div>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 bg-black rounded-lg">
                <Phone className="h-5 w-5 text-blue-500" />
                <div>
                  <div className="font-medium">Telefone</div>
                  <div className="text-sm text-gray-400">(11) 3000-1234</div>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 bg-black rounded-lg">
                <MessageCircle className="h-5 w-5 text-blue-500" />
                <div>
                  <div className="font-medium">Chat</div>
                  <div className="text-sm text-gray-400">Segunda a Sexta, 8h-18h</div>
                </div>
              </div>
            </div>
          </section>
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
