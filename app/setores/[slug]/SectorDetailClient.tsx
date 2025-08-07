"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { ArrowLeft, Edit, Save, X, Plus, Trash2, Phone, Mail } from 'lucide-react'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { useToast } from "@/components/ui/use-toast"
import { PasswordModal } from "@/components/password-modal"
import { UrlMediaManager } from "@/components/url-media-manager"
import { SectorsManager } from "@/lib/storage"

interface Contact {
  name: string
  role: string
  phone: string
  email: string
}

export default function SectorDetailClient({ params }: { params: { slug: string } }) {
  const [editingProcedure, setEditingProcedure] = useState<number | null>(null)
  const [editingPolicy, setEditingPolicy] = useState<number | null>(null)
  const [editingContact, setEditingContact] = useState<number | null>(null)
  const [sector, setSector] = useState(null)
  const [procedures, setProcedures] = useState([])
  const [policies, setPolicies] = useState<string[]>([])
  const [contacts, setContacts] = useState<Contact[]>([])
  const [showPasswordModal, setShowPasswordModal] = useState(false)
  const [pendingAction, setPendingAction] = useState<() => void>(() => {})
  const { toast } = useToast()

  // Carregar dados do setor do storage
  useEffect(() => {
    const manager = SectorsManager.getInstance()
    const sectorData = manager.getSector(params.slug)
    
    if (sectorData) {
      setSector(sectorData)
      setProcedures(sectorData.procedures || [])
      setPolicies(sectorData.policies || [])
      setContacts(sectorData.contacts || [])
    }
  }, [params.slug])

  if (!sector) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold mb-4">Setor não encontrado</h1>
          <p className="mb-6">O setor solicitado não existe ou foi removido.</p>
          <Button asChild>
            <Link href="/setores/">Voltar aos Setores</Link>
          </Button>
        </div>
      </div>
    )
  }

  const requestPassword = (action: () => void) => {
    setPendingAction(() => action)
    setShowPasswordModal(true)
  }

  const handlePasswordSuccess = () => {
    pendingAction()
  }

  const handleSaveProcedure = (procedureId: number, updatedData: any) => {
    requestPassword(() => {
      const newProcedures = procedures.map(proc => 
        proc.id === procedureId ? { ...proc, ...updatedData } : proc
      )
      setProcedures(newProcedures)
      
      // Salvar no storage
      const manager = SectorsManager.getInstance()
      manager.updateSectorProcedures(params.slug, newProcedures)
      
      setEditingProcedure(null)
      toast({
        title: "Procedimento atualizado",
        description: "As alterações foram salvas com sucesso.",
      })
    })
  }

  const handleSavePolicy = (index: number, newPolicy: string) => {
    requestPassword(() => {
      const newPolicies = policies.map((policy, i) => i === index ? newPolicy : policy)
      setPolicies(newPolicies)
      
      // Salvar no storage
      const manager = SectorsManager.getInstance()
      manager.updateSectorPolicies(params.slug, newPolicies)
      
      setEditingPolicy(null)
      toast({
        title: "Política atualizada",
        description: "A política foi atualizada com sucesso.",
      })
    })
  }

  const handleSaveContact = (index: number, updatedContact: Contact) => {
    requestPassword(() => {
      const newContacts = contacts.map((contact, i) => i === index ? updatedContact : contact)
      setContacts(newContacts)
      
      // Salvar no storage
      const manager = SectorsManager.getInstance()
      manager.updateSectorContacts(params.slug, newContacts)
      
      setEditingContact(null)
      toast({
        title: "Contato atualizado",
        description: "As informações do contato foram atualizadas com sucesso.",
      })
    })
  }

  const handleAddProcedure = () => {
    requestPassword(() => {
      const newProcedure = {
        id: Math.max(...procedures.map(p => p.id), 0) + 1,
        title: "Novo Procedimento",
        description: "Descrição do procedimento",
        steps: ["Passo 1", "Passo 2"],
        priority: "Média",
        media: []
      }
      const newProcedures = [...procedures, newProcedure]
      setProcedures(newProcedures)
      
      // Salvar no storage
      const manager = SectorsManager.getInstance()
      manager.updateSectorProcedures(params.slug, newProcedures)
      
      setEditingProcedure(newProcedure.id)
    })
  }

  const handleDeleteProcedure = (procedureId: number) => {
    requestPassword(() => {
      const newProcedures = procedures.filter(proc => proc.id !== procedureId)
      setProcedures(newProcedures)
      
      // Salvar no storage
      const manager = SectorsManager.getInstance()
      manager.updateSectorProcedures(params.slug, newProcedures)
      
      toast({
        title: "Procedimento removido",
        description: "O procedimento foi removido com sucesso.",
      })
    })
  }

  const handleAddContact = () => {
    requestPassword(() => {
      const newContact: Contact = {
        name: "Novo Contato",
        role: "Cargo",
        phone: "(11) 9999-0000",
        email: "contato@empresa.com"
      }
      const newContacts = [...contacts, newContact]
      setContacts(newContacts)
      
      // Salvar no storage
      const manager = SectorsManager.getInstance()
      manager.updateSectorContacts(params.slug, newContacts)
      
      setEditingContact(contacts.length)
    })
  }

  const handleDeleteContact = (index: number) => {
    requestPassword(() => {
      const newContacts = contacts.filter((_, i) => i !== index)
      setContacts(newContacts)
      
      // Salvar no storage
      const manager = SectorsManager.getInstance()
      manager.updateSectorContacts(params.slug, newContacts)
      
      toast({
        title: "Contato removido",
        description: "O contato foi removido com sucesso.",
      })
    })
  }

  const handleAddPolicy = () => {
    requestPassword(() => {
      const newPolicies = [...policies, "Nova política"]
      setPolicies(newPolicies)
      
      // Salvar no storage
      const manager = SectorsManager.getInstance()
      manager.updateSectorPolicies(params.slug, newPolicies)
      
      setEditingPolicy(policies.length)
    })
  }

  const handleDeletePolicy = (index: number) => {
    requestPassword(() => {
      const newPolicies = policies.filter((_, i) => i !== index)
      setPolicies(newPolicies)
      
      // Salvar no storage
      const manager = SectorsManager.getInstance()
      manager.updateSectorPolicies(params.slug, newPolicies)
      
      toast({
        title: "Política removida",
        description: "A política foi removida com sucesso.",
      })
    })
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
          </nav>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <Link href="/setores/" className="inline-flex items-center text-gray-400 hover:text-white mb-8">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Voltar aos setores
          </Link>

          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold mb-2">{sector.title}</h1>
            <p className="text-gray-500 text-sm mb-4">Desenvolvido por Pedro Junior</p>
            <p className="text-gray-400 text-lg">{sector.description}</p>
          </div>

          {/* Procedimentos */}
          <section className="mb-12">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold">Procedimentos</h2>
              <Button onClick={handleAddProcedure} className="bg-blue-600 hover:bg-blue-700">
                <Plus className="h-4 w-4 mr-2" />
                Adicionar Procedimento
              </Button>
            </div>
            
            <div className="space-y-6">
              {procedures.map((procedure) => (
                <ProcedureCard
                  key={procedure.id}
                  procedure={procedure}
                  isEditing={editingProcedure === procedure.id}
                  onEdit={() => setEditingProcedure(procedure.id)}
                  onSave={(updatedData) => handleSaveProcedure(procedure.id, updatedData)}
                  onCancel={() => setEditingProcedure(null)}
                  onDelete={() => handleDeleteProcedure(procedure.id)}
                />
              ))}
            </div>
          </section>

          {/* Políticas */}
          <section className="mb-12">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold">Políticas e Diretrizes</h2>
              <Button onClick={handleAddPolicy} className="bg-blue-600 hover:bg-blue-700">
                <Plus className="h-4 w-4 mr-2" />
                Adicionar Política
              </Button>
            </div>
            <div className="space-y-4">
              {policies.map((policy, index) => (
                <PolicyItem
                  key={index}
                  policy={policy}
                  index={index}
                  isEditing={editingPolicy === index}
                  onEdit={() => setEditingPolicy(index)}
                  onSave={(newPolicy) => handleSavePolicy(index, newPolicy)}
                  onCancel={() => setEditingPolicy(null)}
                  onDelete={() => handleDeletePolicy(index)}
                />
              ))}
            </div>
          </section>

          {/* Contatos */}
          <section>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold">Contatos do Setor</h2>
              <Button onClick={handleAddContact} className="bg-blue-600 hover:bg-blue-700">
                <Plus className="h-4 w-4 mr-2" />
                Adicionar Contato
              </Button>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              {contacts.map((contact, index) => (
                <ContactCard
                  key={index}
                  contact={contact}
                  index={index}
                  isEditing={editingContact === index}
                  onEdit={() => setEditingContact(index)}
                  onSave={(updatedContact) => handleSaveContact(index, updatedContact)}
                  onCancel={() => setEditingContact(null)}
                  onDelete={() => handleDeleteContact(index)}
                />
              ))}
            </div>
          </section>
        </div>
      </main>

      <PasswordModal
        isOpen={showPasswordModal}
        onClose={() => setShowPasswordModal(false)}
        onSuccess={handlePasswordSuccess}
        title="Autorização para Edição"
      />
    </div>
  )
}

// Componentes auxiliares permanecem os mesmos, mas agora com persistência
function ProcedureCard({ procedure, isEditing, onEdit, onSave, onCancel, onDelete }) {
  const [editData, setEditData] = useState(procedure)

  const handleSave = () => {
    onSave(editData)
  }

  const handleCancel = () => {
    setEditData(procedure)
    onCancel()
  }

  const handleStepChange = (index: number, value: string) => {
    const newSteps = [...editData.steps]
    newSteps[index] = value
    setEditData({ ...editData, steps: newSteps })
  }

  const addStep = () => {
    setEditData({ ...editData, steps: [...editData.steps, "Novo passo"] })
  }

  const removeStep = (index: number) => {
    const newSteps = editData.steps.filter((_, i) => i !== index)
    setEditData({ ...editData, steps: newSteps })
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
    <Card className="bg-gray-900 border-gray-800">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className={`px-3 py-1 rounded-full text-xs font-medium ${getPriorityColor(procedure.priority)}`}>
            {procedure.priority}
          </div>
          <div className="flex gap-2">
            <Button variant="ghost" size="sm" onClick={onEdit}>
              <Edit className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="sm" onClick={onDelete} className="text-red-400 hover:text-red-300">
              <Trash2 className="h-4 w-4" />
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
            <Textarea
              value={editData.description}
              onChange={(e) => setEditData({...editData, description: e.target.value})}
              className="bg-black border-gray-700"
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
            <CardTitle className="text-xl">{procedure.title}</CardTitle>
            <CardDescription>{procedure.description}</CardDescription>
          </>
        )}
      </CardHeader>
      
      <CardContent>
        <h4 className="font-medium mb-3">Passos:</h4>
        {isEditing ? (
          <div className="space-y-3">
            {editData.steps.map((step, index) => (
              <div key={index} className="flex items-center gap-2">
                <span className="bg-blue-500 text-white text-xs rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0">
                  {index + 1}
                </span>
                <Input
                  value={step}
                  onChange={(e) => handleStepChange(index, e.target.value)}
                  className="bg-black border-gray-700 flex-1"
                />
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => removeStep(index)}
                  className="text-red-400 hover:text-red-300"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            ))}
            <Button
              variant="outline"
              size="sm"
              onClick={addStep}
              className="w-full"
            >
              <Plus className="h-4 w-4 mr-2" />
              Adicionar Passo
            </Button>
          </div>
        ) : (
          <ol className="space-y-2">
            {procedure.steps.map((step, index) => (
              <li key={index} className="flex items-start gap-3">
                <span className="bg-blue-500 text-white text-xs rounded-full w-6 h-6 flex items-center justify-center mt-0.5 flex-shrink-0">
                  {index + 1}
                </span>
                <span className="text-gray-300">{step}</span>
              </li>
            ))}
          </ol>
        )}
        {!isEditing && procedure.media && procedure.media.length > 0 && (
          <div className="mt-4 pt-4 border-t border-gray-700">
            <UrlMediaManager
              media={procedure.media}
              onMediaChange={() => {}}
              isEditing={false}
            />
          </div>
        )}

        {isEditing && (
          <div className="mt-4 pt-4 border-t border-gray-700">
            <UrlMediaManager
              media={editData.media || []}
              onMediaChange={(media) => setEditData({...editData, media})}
              isEditing={true}
            />
          </div>
        )}
      </CardContent>
    </Card>
  )
}

function PolicyItem({ policy, index, isEditing, onEdit, onSave, onCancel, onDelete }) {
  const [editValue, setEditValue] = useState(policy)

  const handleSave = () => {
    onSave(editValue)
  }

  const handleCancel = () => {
    setEditValue(policy)
    onCancel()
  }

  return (
    <Card className="bg-gray-900 border-gray-800">
      <CardContent className="pt-6">
        <div className="flex items-start justify-between gap-4">
          {isEditing ? (
            <div className="flex-1 space-y-3">
              <Textarea
                value={editValue}
                onChange={(e) => setEditValue(e.target.value)}
                className="bg-black border-gray-700"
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
              <div className="flex items-start gap-3 flex-1">
                <span className="text-blue-500 mt-1">•</span>
                <span className="text-gray-300">{policy}</span>
              </div>
              <div className="flex gap-2">
                <Button variant="ghost" size="sm" onClick={onEdit}>
                  <Edit className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="sm" onClick={onDelete} className="text-red-400 hover:text-red-300">
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </>
          )}
        </div>
      </CardContent>
    </Card>
  )
}

function ContactCard({ contact, index, isEditing, onEdit, onSave, onCancel, onDelete }) {
  const [editData, setEditData] = useState(contact)

  const handleSave = () => {
    onSave(editData)
  }

  const handleCancel = () => {
    setEditData(contact)
    onCancel()
  }

  return (
    <Card className="bg-gray-900 border-gray-800">
      <CardHeader>
        <div className="flex items-center justify-between">
          {isEditing ? (
            <div className="flex-1 space-y-3">
              <Input
                value={editData.name}
                onChange={(e) => setEditData({...editData, name: e.target.value})}
                placeholder="Nome completo"
                className="bg-black border-gray-700"
              />
              <Input
                value={editData.role}
                onChange={(e) => setEditData({...editData, role: e.target.value})}
                placeholder="Cargo/Função"
                className="bg-black border-gray-700"
              />
            </div>
          ) : (
            <div>
              <CardTitle className="text-lg">{contact.name}</CardTitle>
              <CardDescription>{contact.role}</CardDescription>
            </div>
          )}
          <div className="flex gap-2">
            <Button variant="ghost" size="sm" onClick={onEdit}>
              <Edit className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="sm" onClick={onDelete} className="text-red-400 hover:text-red-300">
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {isEditing ? (
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-gray-400" />
              <Input
                value={editData.phone}
                onChange={(e) => setEditData({...editData, phone: e.target.value})}
                placeholder="(11) 99999-9999"
                className="bg-black border-gray-700 flex-1"
              />
            </div>
            <div className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-gray-400" />
              <Input
                value={editData.email}
                onChange={(e) => setEditData({...editData, email: e.target.value})}
                placeholder="email@empresa.com"
                className="bg-black border-gray-700 flex-1"
              />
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
          <div className="space-y-2 text-sm">
            <div className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-gray-400" />
              <span>{contact.phone}</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-gray-400" />
              <span>{contact.email}</span>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
