"use client"

import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { FileText, Download, Users, DollarSign, Wrench, Phone } from 'lucide-react'

const forms = [
  {
    title: "Formulário de Abertura de Chamado",
    description: "Para registrar novos chamados técnicos e de suporte",
    category: "SAC",
    icon: <Phone className="h-5 w-5" />,
    fields: [
      "Nome completo do cliente",
      "CPF/CNPJ",
      "Telefone de contato",
      "Endereço da instalação",
      "Descrição do problema",
      "Prioridade (Baixa/Média/Alta/Crítica)"
    ]
  },
  {
    title: "Formulário de Cadastro de Cliente",
    description: "Para cadastramento de novos clientes no sistema",
    category: "Cadastro",
    icon: <Users className="h-5 w-5" />,
    fields: [
      "Dados pessoais completos",
      "Documentos (RG, CPF, Comprovante de renda)",
      "Endereço de instalação",
      "Plano contratado",
      "Forma de pagamento",
      "Referências comerciais"
    ]
  },
  {
    title: "Formulário de Negociação de Débito",
    description: "Para registrar acordos e parcelamentos de débitos",
    category: "Financeiro",
    icon: <DollarSign className="h-5 w-5" />,
    fields: [
      "Dados do cliente",
      "Valor total em aberto",
      "Proposta de pagamento",
      "Desconto aplicado (%)",
      "Número de parcelas",
      "Data de vencimento das parcelas"
    ]
  },
  {
    title: "Relatório de Instalação",
    description: "Para documentar instalações realizadas em campo",
    category: "Técnicos",
    icon: <Wrench className="h-5 w-5" />,
    fields: [
      "Dados do cliente e endereço",
      "Equipamentos instalados",
      "Testes de velocidade realizados",
      "Configurações aplicadas",
      "Observações técnicas",
      "Assinatura do cliente"
    ]
  },
  {
    title: "Formulário de Cancelamento",
    description: "Para processar cancelamentos de contratos",
    category: "Financeiro",
    icon: <FileText className="h-5 w-5" />,
    fields: [
      "Dados do cliente",
      "Motivo do cancelamento",
      "Data solicitada para cancelamento",
      "Multas aplicáveis",
      "Agendamento de retirada de equipamentos",
      "Termo de cancelamento"
    ]
  },
  {
    title: "Checklist de Manutenção Preventiva",
    description: "Para registrar manutenções preventivas em equipamentos",
    category: "NOC",
    icon: <Wrench className="h-5 w-5" />,
    fields: [
      "Identificação do equipamento",
      "Data da manutenção",
      "Itens verificados",
      "Problemas encontrados",
      "Ações corretivas aplicadas",
      "Próxima manutenção programada"
    ]
  }
]

export default function FormulariosPage() {
  const getCategoryColor = (category: string) => {
    const colors = {
      "SAC": "bg-blue-500/10 text-blue-500 border-blue-500/20",
      "Cadastro": "bg-green-500/10 text-green-500 border-green-500/20",
      "Financeiro": "bg-yellow-500/10 text-yellow-500 border-yellow-500/20",
      "Técnicos": "bg-purple-500/10 text-purple-500 border-purple-500/20",
      "NOC": "bg-red-500/10 text-red-500 border-red-500/20"
    }
    return colors[category] || "bg-gray-500/10 text-gray-500 border-gray-500/20"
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
            <Link href="/formularios/" className="text-white transition-colors border-b-2 border-blue-500 pb-1">
              Formulários
            </Link>
          </nav>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12">
        <section className="mb-12">
          <div className="mb-12">
            <h1 className="text-4xl font-bold mb-2">Formulários e Documentos</h1>
            <p className="text-gray-500 text-sm mb-4">Desenvolvido por Pedro Junior</p>
            <p className="text-gray-400 text-lg mb-8">
              Modelos de formulários utilizados nos diferentes setores da empresa.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {forms.map((form, index) => (
              <Card key={index} className="bg-gray-900 border-gray-800 hover:border-blue-500/50 transition-colors">
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <div className="bg-blue-500/10 p-2 rounded-lg text-blue-500">
                      {form.icon}
                    </div>
                    <div className={`px-2 py-1 rounded-full text-xs font-medium border ${getCategoryColor(form.category)}`}>
                      {form.category}
                    </div>
                  </div>
                  <CardTitle className="text-lg">{form.title}</CardTitle>
                  <CardDescription>{form.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <h4 className="font-medium text-gray-300">Campos obrigatórios:</h4>
                    <ul className="space-y-1">
                      {form.fields.slice(0, 4).map((field, fieldIndex) => (
                        <li key={fieldIndex} className="flex items-start gap-2 text-sm text-gray-400">
                          <span className="text-blue-500 mt-1">•</span>
                          <span>{field}</span>
                        </li>
                      ))}
                      {form.fields.length > 4 && (
                        <li className="text-sm text-gray-500">
                          +{form.fields.length - 4} campos adicionais
                        </li>
                      )}
                    </ul>
                  </div>
                  <div className="mt-4 pt-4 border-t border-gray-800">
                    <Button variant="outline" className="w-full" size="sm">
                      <Download className="h-4 w-4 mr-2" />
                      Baixar Formulário
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section className="bg-gray-900 rounded-xl p-8">
          <h2 className="text-2xl font-bold mb-4">Instruções Gerais</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-medium mb-3 text-blue-400">Preenchimento</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>• Preencher todos os campos obrigatórios</li>
                <li>• Usar letra legível ou digitação</li>
                <li>• Verificar dados antes de enviar</li>
                <li>• Anexar documentos quando solicitado</li>
              </ul>
            </div>
            <div>
              <h3 className="font-medium mb-3 text-blue-400">Envio e Arquivo</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>• Enviar via sistema interno ou email</li>
                <li>• Manter cópia para controle</li>
                <li>• Arquivar por ordem cronológica</li>
                <li>• Backup digital obrigatório</li>
              </ul>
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
