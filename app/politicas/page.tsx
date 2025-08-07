"use client"

import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Shield, Users, Clock, AlertTriangle, FileText, Settings } from 'lucide-react'

const policies = [
  {
    title: "Política de Atendimento ao Cliente",
    description: "Diretrizes para garantir excelência no atendimento e satisfação do cliente",
    icon: <Users className="h-6 w-6" />,
    items: [
      "Tempo máximo de espera: 3 minutos para SAC, 5 minutos para suporte técnico",
      "Sempre manter tom cordial e profissional em todos os contatos",
      "Identificar corretamente o cliente antes de fornecer informações",
      "Registrar todos os contatos e interações no sistema CRM",
      "Escalar problemas complexos para supervisores quando necessário"
    ]
  },
  {
    title: "Política de Segurança da Informação",
    description: "Normas para proteção de dados e informações confidenciais",
    icon: <Shield className="h-6 w-6" />,
    items: [
      "Senhas devem ter no mínimo 8 caracteres com letras, números e símbolos",
      "Não compartilhar credenciais de acesso com terceiros",
      "Fazer logout de sistemas ao se ausentar da estação de trabalho",
      "Reportar imediatamente qualquer suspeita de violação de segurança",
      "Backup de dados críticos deve ser realizado diariamente"
    ]
  },
  {
    title: "Política de Horários e Plantões",
    description: "Definições sobre horários de trabalho, plantões e escalas",
    icon: <Clock className="h-6 w-6" />,
    items: [
      "Horário comercial: Segunda a Sexta das 8h às 18h, Sábado das 8h às 12h",
      "Plantão 24h para NOC e emergências técnicas críticas",
      "Tolerância de 10 minutos para entrada, após isso é considerado atraso",
      "Pausas: 15 minutos pela manhã, 1 hora para almoço, 15 minutos à tarde",
      "Horas extras devem ser pré-aprovadas pela supervisão"
    ]
  },
  {
    title: "Política de Escalação de Problemas",
    description: "Procedimentos para escalação de incidentes e problemas técnicos",
    icon: <AlertTriangle className="h-6 w-6" />,
    items: [
      "Nível 1: SAC resolve problemas básicos e informações gerais",
      "Nível 2: Suporte Técnico para problemas de conectividade e configuração",
      "Nível 3: Técnicos de campo para problemas físicos e instalações",
      "Emergências críticas: Escalar imediatamente para NOC e supervisão",
      "Documentar todas as escalações com justificativa detalhada"
    ]
  },
  {
    title: "Política de Qualidade e Treinamento",
    description: "Diretrizes para manutenção da qualidade e desenvolvimento profissional",
    icon: <FileText className="h-6 w-6" />,
    items: [
      "Treinamento obrigatório para novos funcionários: 40 horas",
      "Reciclagem trimestral sobre novos procedimentos e tecnologias",
      "Avaliação de desempenho semestral com feedback construtivo",
      "Metas de qualidade: 95% de satisfação do cliente, máximo 2% de retrabalho",
      "Certificações técnicas são incentivadas e podem ser custeadas pela empresa"
    ]
  },
  {
    title: "Política de Uso de Equipamentos",
    description: "Normas para uso adequado de equipamentos e recursos da empresa",
    icon: <Settings className="h-6 w-6" />,
    items: [
      "Equipamentos são de uso exclusivo para atividades profissionais",
      "Proibido instalar softwares não autorizados nos computadores",
      "Reportar imediatamente qualquer defeito ou mau funcionamento",
      "Manter estação de trabalho organizada e limpa",
      "Uso de internet monitorado, sites não relacionados ao trabalho são bloqueados"
    ]
  }
]

export default function PoliticasPage() {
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
            <Link href="/politicas/" className="text-white transition-colors border-b-2 border-blue-500 pb-1">
              Políticas
            </Link>
          </nav>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12">
        <section className="mb-12">
          <div className="mb-12">
            <h1 className="text-4xl font-bold mb-2">Políticas da Empresa</h1>
            <p className="text-gray-500 text-sm mb-4">Desenvolvido por Pedro Junior</p>
            <p className="text-gray-400 text-lg mb-8">
              Conjunto de políticas e diretrizes que regem as operações da empresa.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-6">
            {policies.map((policy, index) => (
              <Card key={index} className="bg-gray-900 border-gray-800">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="bg-blue-500/10 p-2 rounded-lg text-blue-500">
                      {policy.icon}
                    </div>
                    <CardTitle className="text-xl">{policy.title}</CardTitle>
                  </div>
                  <CardDescription>{policy.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {policy.items.map((item, itemIndex) => (
                      <li key={itemIndex} className="flex items-start gap-3">
                        <span className="text-blue-500 mt-1 flex-shrink-0">•</span>
                        <span className="text-gray-300 text-sm">{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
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
