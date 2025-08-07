"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Phone, Mail, Clock, MapPin, Users, Headphones, Edit, Save, X, Plus, Trash2 } from 'lucide-react'
import { useToast } from "@/components/ui/use-toast"
import { PasswordModal } from "@/components/password-modal"
import { ContactsManager, SectorsManager } from "@/lib/storage"

interface Contact {
  name: string
  role: string
  phone: string
  email: string
  hours: string
}

interface SectorContacts {
  sector: string
  description: string
  contacts: Contact[]
  emergency: string
  icon: React.ReactNode
}

export default function ContatosPage() {
  const [editingGeneral, setEditingGeneral] = useState(false)
  const [editingContact, setEditingContact] = useState<string | null>(null)
  const [showPasswordModal, setShowPasswordModal] = useState(false)
  const [pendingAction, setPendingAction] = useState(() => {})
  const [generalInfo, setGeneralInfo] = useState(null)
  const [contacts, setContacts] = useState<SectorContacts[]>([])
  const { toast } = useToast()

  // Carregar dados do storage
  useEffect(() => {
    const contactsManager = ContactsManager.getInstance()
    const sectorsManager = SectorsManager.getInstance()
    
    setGeneralInfo(contactsManager.getGeneralInfo())
    
    // Carregar contatos dos setores
    const sectorsData = [
      {
        slug: "sac",
        sector: "SAC - Atendimento ao Cliente",
        description: "Primeiro contato para informações gerais e suporte básico",
        emergency: "(11) 0800-123-456",
        icon: <Phone className="h-6 w-6" />
      },
      {
        slug: "suporte-tecnico",
        sector: "Suporte Técnico",
        description: "Suporte especializado para problemas técnicos complexos",
        emergency: "(11) 0800-TECH-24",
        icon: <Headphones className="h-6 w-6" />
      },
      {
        slug: "financeiro",
        sector: "Financeiro",
        description: "Questões de cobrança, negociação e faturamento",
        emergency: "Não disponível",
        icon: <Mail className="h-6 w-6" />
      },
      {
        slug: "noc",
        sector: "NOC - Centro de Operações",
        description: "Monitoramento 24/7 da infraestrutura de rede",
        emergency: "(11) 0800-NOC-911",
        icon: <Users className="h-6 w-6" />
      }
    ]

    const loadedContacts = sectorsData.map(sectorInfo => {
      const sectorData = sectorsManager.getSector(sectorInfo.slug)
      return {
        ...sectorInfo,
        contacts: sectorData?.contacts?.map(contact => ({
          ...contact,
          hours: contact.hours || "Segunda a Sexta: 8h às 18h"
        })) || []
      }
    })

    setContacts(loadedContacts)
  }, [])

  const requestPassword = (action) => {
    setPendingAction(() => action)
    setShowPasswordModal(true)
  }

  const handlePasswordSuccess = () => {
    pendingAction()
  }

  const handleSaveGeneral = (newInfo) => {
    requestPassword(() => {
      const manager = ContactsManager.getInstance()
      manager.updateGeneralInfo(newInfo)
      setGeneralInfo(newInfo)
      setEditingGeneral(false)
      toast({
        title: "Informações atualizadas",
        description: "As informações gerais foram atualizadas com sucesso.",
      })
    })
  }

  const handleSaveContact = (sectorIndex: number, contactIndex: number, newContact: Contact) => {
    requestPassword(() => {
      const newContacts = [...contacts]
      newContacts[sectorIndex].contacts[contactIndex] = newContact
      setContacts(newContacts)
      
      // Salvar no storage do setor
      const sectorsManager = SectorsManager.getInstance()
      const sectorSlug = getSectorSlug(newContacts[sectorIndex].sector)
      if (sectorSlug) {
        sectorsManager.updateSectorContacts(sectorSlug, newContacts[sectorIndex].contacts)
      }
      
      setEditingContact(null)
      toast({
        title: "Contato atualizado",
        description: "As informações do contato foram atualizadas com sucesso.",
      })
    })
  }

  const handleAddContact = (sectorIndex: number) => {
    requestPassword(() => {
      const newContact: Contact = {
        name: "Novo Contato",
        role: "Cargo",
        phone: "(11) 9999-0000",
        email: "contato@empresa.com",
        hours: "Segunda a Sexta: 8h às 18h"
      }
      const newContacts = [...contacts]
      newContacts[sectorIndex].contacts.push(newContact)
      setContacts(newContacts)
      
      // Salvar no storage do setor
      const sectorsManager = SectorsManager.getInstance()
      const sectorSlug = getSectorSlug(newContacts[sectorIndex].sector)
      if (sectorSlug) {
        sectorsManager.updateSectorContacts(sectorSlug, newContacts[sectorIndex].contacts)
      }
      
      setEditingContact(`${sectorIndex}-${newContacts[sectorIndex].contacts.length - 1}`)
    })
  }

  const handleDeleteContact = (sectorIndex: number, contactIndex: number) => {
    requestPassword(() => {
      const newContacts = [...contacts]
      newContacts[sectorIndex].contacts.splice(contactIndex, 1)
      setContacts(newContacts)
      
      // Salvar no storage do setor
      const sectorsManager = SectorsManager.getInstance()
      const sectorSlug = getSectorSlug(newContacts[sectorIndex].sector)
      if (sectorSlug) {
        sectorsManager.updateSectorContacts(sectorSlug, newContacts[sectorIndex].contacts)
      }
      
      toast({
        title: "Contato removido",
        description: "O contato foi removido com sucesso.",
      })
    })
  }

  const getSectorSlug = (sectorName: string) => {
    const slugMap = {
      "SAC - Atendimento ao Cliente": "sac",
      "Suporte Técnico": "suporte-tecnico",
      "Financeiro": "financeiro",
      "NOC - Centro de Operações": "noc"
    }
    return slugMap[sectorName]
  }

  if (!generalInfo) {
    return <div className="min-h-screen bg-black text-white flex items-center justify-center">Carregando...</div>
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
            <Link href="/contatos/" className="text-white transition-colors border-b-2 border-blue-500 pb-1">
              Contatos
            </Link>
          </nav>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12">
        <section className="mb-12">
          <div className="mb-12">
            <h1 className="text-4xl font-bold mb-2">Contatos Úteis</h1>
            <p className="text-gray-500 text-sm mb-4">Desenvolvido por Pedro Junior</p>
            <p className="text-gray-400 text-lg mb-8">
              Lista completa de contatos por setor para escalação e comunicação interna.
            </p>
          </div>

          {/* Informações Gerais */}
          <GeneralInfoCard
            generalInfo={generalInfo}
            isEditing={editingGeneral}
            onEdit={() => setEditingGeneral(true)}
            onSave={handleSaveGeneral}
            onCancel={() => setEditingGeneral(false)}
          />

          {/* Contatos por Setor */}
          <div className="grid lg:grid-cols-2 gap-6">
            {contacts.map((sector, sectorIndex) => (
              <SectorContactCard
                key={sectorIndex}
                sector={sector}
                sectorIndex={sectorIndex}
                editingContact={editingContact}
                onEditContact={(contactIndex) => setEditingContact(`${sectorIndex}-${contactIndex}`)}
                onSaveContact={handleSaveContact}
                onCancelEdit={() => setEditingContact(null)}
                onAddContact={() => handleAddContact(sectorIndex)}
                onDeleteContact={handleDeleteContact}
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
              </ul>
            </div>
            <div>
              <h3 className="font-medium mb-4">Recursos</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><Link href="/procedimentos/" className="hover:text-white">Procedimentos</Link></li>
                <li><Link href="/politicas/" className="hover:text-white">Políticas</Link></li>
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

function GeneralInfoCard({ generalInfo, isEditing, onEdit, onSave, onCancel }) {
  const [editData, setEditData] = useState(generalInfo)

  const handleSave = () => {
    onSave(editData)
  }

  const handleCancel = () => {
    setEditData(generalInfo)
    onCancel()
  }

  return (
    <Card className="bg-gray-900 border-gray-800 mb-8">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <MapPin className="h-5 w-5 text-blue-500" />
            Informações Gerais da Empresa
          </CardTitle>
          <Button variant="ghost" size="sm" onClick={onEdit}>
            <Edit className="h-4 w-4" />
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        {isEditing ? (
          <div className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Endereço</label>
                <Input
                  value={editData.address}
                  onChange={(e) => setEditData({ ...editData, address: e.target.value })}
                  className="bg-black border-gray-700"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">CEP</label>
                <Input
                  value={editData.cep}
                  onChange={(e) => setEditData({ ...editData, cep: e.target.value })}
                  className="bg-black border-gray-700"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Telefone Principal</label>
                <Input
                  value={editData.mainPhone}
                  onChange={(e) => setEditData({ ...editData, mainPhone: e.target.value })}
                  className="bg-black border-gray-700"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">WhatsApp</label>
                <Input
                  value={editData.whatsapp}
                  onChange={(e) => setEditData({ ...editData, whatsapp: e.target.value })}
                  className="bg-black border-gray-700"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">E-mail</label>
                <Input
                  value={editData.email}
                  onChange={(e) => setEditData({ ...editData, email: e.target.value })}
                  className="bg-black border-gray-700"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Website</label>
                <Input
                  value={editData.website}
                  onChange={(e) => setEditData({ ...editData, website: e.target.value })}
                  className="bg-black border-gray-700"
                />
              </div>
            </div>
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
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <MapPin className="h-4 w-4 text-gray-400" />
                <div>
                  <div className="font-medium">Endereço</div>
                  <div className="text-sm text-gray-400">{generalInfo.address}</div>
                  <div className="text-sm text-gray-400">CEP: {generalInfo.cep}</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-gray-400" />
                <div>
                  <div className="font-medium">Telefone Principal</div>
                  <div className="text-sm text-gray-400">{generalInfo.mainPhone}</div>
                </div>
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-gray-400" />
                <div>
                  <div className="font-medium">E-mail</div>
                  <div className="text-sm text-gray-400">{generalInfo.email}</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-gray-400" />
                <div>
                  <div className="font-medium">WhatsApp</div>
                  <div className="text-sm text-gray-400">{generalInfo.whatsapp}</div>
                </div>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

function SectorContactCard({ sector, sectorIndex, editingContact, onEditContact, onSaveContact, onCancelEdit, onAddContact, onDeleteContact }) {
  const [editData, setEditData] = useState({})

  const handleEditContact = (contactIndex) => {
    setEditData(sector.contacts[contactIndex])
    onEditContact(contactIndex)
  }

  const handleSaveContact = (contactIndex) => {
    onSaveContact(sectorIndex, contactIndex, editData)
  }

  const handleCancelEdit = () => {
    setEditData({})
    onCancelEdit()
  }

  return (
    <Card className="bg-gray-900 border-gray-800">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <div className="bg-blue-500/10 p-2 rounded-lg text-blue-500">
              {sector.icon}
            </div>
            {sector.sector}
          </CardTitle>
          <Button onClick={onAddContact} variant="ghost" size="sm">
            <Plus className="h-4 w-4" />
          </Button>
        </div>
        <CardDescription>{sector.description}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Contatos Individuais */}
        <div className="space-y-4">
          {sector.contacts.map((contact, contactIndex) => {
            const isEditing = editingContact === `${sectorIndex}-${contactIndex}`
            
            return (
              <div key={contactIndex} className="border border-gray-800 rounded-lg p-4">
                <div className="flex items-start justify-between mb-3">
                  {isEditing ? (
                    <div className="flex-1 space-y-3">
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-sm font-medium mb-1">Nome</label>
                          <Input
                            value={editData.name || ''}
                            onChange={(e) => setEditData({ ...editData, name: e.target.value })}
                            className="bg-black border-gray-700"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-1">Cargo</label>
                          <Input
                            value={editData.role || ''}
                            onChange={(e) => setEditData({ ...editData, role: e.target.value })}
                            className="bg-black border-gray-700"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-1">Telefone</label>
                          <Input
                            value={editData.phone || ''}
                            onChange={(e) => setEditData({ ...editData, phone: e.target.value })}
                            className="bg-black border-gray-700"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-1">E-mail</label>
                          <Input
                            value={editData.email || ''}
                            onChange={(e) => setEditData({ ...editData, email: e.target.value })}
                            className="bg-black border-gray-700"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-1">Horário</label>
                        <Input
                          value={editData.hours || ''}
                          onChange={(e) => setEditData({ ...editData, hours: e.target.value })}
                          className="bg-black border-gray-700"
                        />
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" onClick={() => handleSaveContact(contactIndex)}>
                          <Save className="h-4 w-4 mr-1" />
                          Salvar
                        </Button>
                        <Button size="sm" variant="outline" onClick={handleCancelEdit}>
                          <X className="h-4 w-4 mr-1" />
                          Cancelar
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <>
                      <div>
                        <h4 className="font-medium">{contact.name}</h4>
                        <p className="text-sm text-gray-400">{contact.role}</p>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="ghost" size="sm" onClick={() => handleEditContact(contactIndex)}>
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm" onClick={() => onDeleteContact(sectorIndex, contactIndex)} className="text-red-400 hover:text-red-300">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </>
                  )}
                </div>
                
                {!isEditing && (
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <Phone className="h-4 w-4 text-gray-400" />
                      <span>{contact.phone}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Mail className="h-4 w-4 text-gray-400" />
                      <span>{contact.email}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-gray-400" />
                      <span>{contact.hours}</span>
                    </div>
                  </div>
                )}
              </div>
            )
          })}
        </div>

        {/* Contato de Emergência */}
        {sector.emergency !== "Não disponível" && (
          <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-4">
            <h4 className="font-medium text-red-400 mb-2">Emergência 24h</h4>
            <div className="flex items-center gap-2 text-sm">
              <Phone className="h-4 w-4 text-red-400" />
              <span>{sector.emergency}</span>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
