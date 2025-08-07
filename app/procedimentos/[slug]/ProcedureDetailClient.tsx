"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { ArrowLeft, Edit, Save, X, Plus, Trash2, Clock, User, Calendar } from 'lucide-react'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { useToast } from "@/components/ui/use-toast"
import { PasswordModal } from "@/components/password-modal"
import { UrlMediaManager } from "@/components/url-media-manager"
import { ProceduresManager } from "@/lib/storage"
import type { ProcedureStep, ProcedureData } from "@/data/procedures"

export default function ProcedureDetailClient({ params }: { params: { slug: string } }) {
  const [editingStep, setEditingStep] = useState<number | null>(null)
  const [procedure, setProcedure] = useState<ProcedureData | null>(null)
  const [steps, setSteps] = useState<ProcedureStep[]>([])
  const [showPasswordModal, setShowPasswordModal] = useState(false)
  const [pendingAction, setPendingAction] = useState<() => void>(() => {})
  const { toast } = useToast()

  // Carregar procedimento do storage
  useEffect(() => {
    const manager = ProceduresManager.getInstance()
    const loadedProcedure = manager.getProcedure(params.slug)
    
    if (loadedProcedure) {
      setProcedure(loadedProcedure)
      setSteps(loadedProcedure.steps)
    }
  }, [params.slug])

  if (!procedure) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold mb-4">Procedimento não encontrado</h1>
          <p className="mb-6">O procedimento solicitado não existe ou foi removido.</p>
          <Button asChild>
            <Link href="/procedimentos/">Voltar aos Procedimentos</Link>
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

  const saveProcedure = () => {
    const manager = ProceduresManager.getInstance()
    const updatedProcedure = { ...procedure, steps }
    manager.updateProcedure(params.slug, updatedProcedure)
    setProcedure(updatedProcedure)
  }

  const handleSaveStep = (stepIndex: number, updatedStep: ProcedureStep) => {
    requestPassword(() => {
      const newSteps = steps.map((step, i) => 
        i === stepIndex ? { ...step, ...updatedStep } : step
      )
      setSteps(newSteps)
      
      // Salvar no storage
      const manager = ProceduresManager.getInstance()
      const updatedProcedure = { ...procedure, steps: newSteps }
      manager.updateProcedure(params.slug, updatedProcedure)
      setProcedure(updatedProcedure)
      
      setEditingStep(null)
      toast({
        title: "Passo atualizado",
        description: "O passo do procedimento foi atualizado com sucesso.",
      })
    })
  }

  const handleAddStep = () => {
    requestPassword(() => {
      const newStep: ProcedureStep = {
        title: "Novo Passo",
        description: "Descrição do novo passo",
        details: "Detalhes do procedimento"
      }
      const newSteps = [...steps, newStep]
      setSteps(newSteps)
      
      // Salvar no storage
      const manager = ProceduresManager.getInstance()
      const updatedProcedure = { ...procedure, steps: newSteps }
      manager.updateProcedure(params.slug, updatedProcedure)
      setProcedure(updatedProcedure)
      
      setEditingStep(steps.length)
    })
  }

  const handleDeleteStep = (stepIndex: number) => {
    requestPassword(() => {
      const newSteps = steps.filter((_, i) => i !== stepIndex)
      setSteps(newSteps)
      
      // Salvar no storage
      const manager = ProceduresManager.getInstance()
      const updatedProcedure = { ...procedure, steps: newSteps }
      manager.updateProcedure(params.slug, updatedProcedure)
      setProcedure(updatedProcedure)
      
      toast({
        title: "Passo removido",
        description: "O passo foi removido do procedimento.",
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

  const getSectorColor = (sector: string) => {
    const colors: Record<string, string> = {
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
            <Link href="/procedimentos/" className="text-gray-400 hover:text-white transition-colors">
              Procedimentos
            </Link>
          </nav>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <Link href="/procedimentos/" className="inline-flex items-center text-gray-400 hover:text-white mb-8">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Voltar aos procedimentos
          </Link>

          <div className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <Badge className={getSectorColor(procedure.sector)}>
                {procedure.sector}
              </Badge>
              <div className={`px-3 py-1 rounded-full text-xs font-medium ${getPriorityColor(procedure.priority)}`}>
                {procedure.priority}
              </div>
            </div>
            
            <h1 className="text-3xl md:text-4xl font-bold mb-2">{procedure.title}</h1>
            <p className="text-gray-500 text-sm mb-4">Desenvolvido por Pedro Junior</p>
            <p className="text-gray-400 text-lg mb-6">{procedure.description}</p>
            
            <div className="grid md:grid-cols-3 gap-4 text-sm">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-gray-400" />
                <span>Tempo estimado: {procedure.estimatedTime}</span>
              </div>
              <div className="flex items-center gap-2">
                <User className="h-4 w-4 text-gray-400" />
                <span>Autor: {procedure.author}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-gray-400" />
                <span>Atualizado: {procedure.lastUpdated}</span>
              </div>
            </div>
          </div>

          <section className="mb-12">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold">Passos do Procedimento</h2>
              <Button onClick={handleAddStep} className="bg-blue-600 hover:bg-blue-700">
                <Plus className="h-4 w-4 mr-2" />
                Adicionar Passo
              </Button>
            </div>
            
            <div className="space-y-6">
              {steps.map((step, index) => (
                <StepCard
                  key={index}
                  step={step}
                  index={index}
                  isEditing={editingStep === index}
                  onEdit={() => setEditingStep(index)}
                  onSave={(updatedStep: ProcedureStep) => handleSaveStep(index, updatedStep)}
                  onCancel={() => setEditingStep(null)}
                  onDelete={() => handleDeleteStep(index)}
                />
              ))}
            </div>
          </section>

          <div className="grid md:grid-cols-2 gap-6">
            <Card className="bg-green-500/10 border-green-500/20">
              <CardHeader>
                <CardTitle className="text-green-400">💡 Dicas Importantes</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {procedure.tips.map((tip, index) => (
                    <li key={index} className="flex items-start gap-2 text-sm">
                      <span className="text-green-500 mt-1">•</span>
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-red-500/10 border-red-500/20">
              <CardHeader>
                <CardTitle className="text-red-400">⚠️ Avisos e Cuidados</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {procedure.warnings.map((warning, index) => (
                    <li key={index} className="flex items-start gap-2 text-sm">
                      <span className="text-red-500 mt-1">•</span>
                      <span>{warning}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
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

function StepCard({ step, index, isEditing, onEdit, onSave, onCancel, onDelete }: any) {
  const [editData, setEditData] = useState(step)

  const handleSave = () => {
    onSave(editData)
  }

  const handleCancel = () => {
    setEditData(step)
    onCancel()
  }

  return (
    <Card className="bg-gray-900 border-gray-800">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="bg-blue-500 text-white text-sm rounded-full w-8 h-8 flex items-center justify-center font-medium">
              {index + 1}
            </span>
            {isEditing ? (
              <Input
                value={editData.title}
                onChange={(e) => setEditData({...editData, title: e.target.value})}
                className="bg-black border-gray-700 flex-1"
              />
            ) : (
              <CardTitle className="text-xl">{step.title}</CardTitle>
            )}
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
        
        {isEditing && (
          <div className="space-y-3">
            <Textarea
              value={editData.description}
              onChange={(e) => setEditData({...editData, description: e.target.value})}
              className="bg-black border-gray-700"
              placeholder="Descrição do passo"
            />
            <Textarea
              value={editData.details}
              onChange={(e) => setEditData({...editData, details: e.target.value})}
              className="bg-black border-gray-700"
              placeholder="Detalhes e instruções específicas"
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
        )}
      </CardHeader>
      
      {!isEditing && (
        <CardContent>
          <CardDescription className="text-gray-400 mb-4">{step.description}</CardDescription>
          <div className="bg-gray-800 rounded-lg p-4">
            <h4 className="font-medium text-gray-300 mb-2">Detalhes:</h4>
            <p className="text-gray-400 text-sm">{step.details}</p>
          </div>
          {step.media && step.media.length > 0 && (
            <div className="mt-4 pt-4 border-t border-gray-700">
              <UrlMediaManager
                media={step.media}
                onMediaChange={() => {}}
                isEditing={false}
              />
            </div>
          )}
        </CardContent>
      )}
      {isEditing && (
        <CardContent className="pt-0">
          <div className="mt-4 pt-4 border-t border-gray-700">
            <UrlMediaManager
              media={editData.media || []}
              onMediaChange={(media) => setEditData({...editData, media})}
              isEditing={true}
            />
          </div>
        </CardContent>
      )}
    </Card>
  )
}
