"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { X, Image, Youtube, Plus, Edit, Save } from 'lucide-react'

interface MediaItem {
  id: string
  type: 'image' | 'youtube'
  url: string
  title: string
  description?: string
}

interface UrlMediaManagerProps {
  media: MediaItem[]
  onMediaChange: (media: MediaItem[]) => void
  isEditing: boolean
}

export function UrlMediaManager({ media, onMediaChange, isEditing }: UrlMediaManagerProps) {
  const [newMediaUrl, setNewMediaUrl] = useState("")
  const [newMediaTitle, setNewMediaTitle] = useState("")
  const [newMediaDescription, setNewMediaDescription] = useState("")
  const [editingItem, setEditingItem] = useState<string | null>(null)
  const [editData, setEditData] = useState<MediaItem | null>(null)

  const detectMediaType = (url: string): 'image' | 'youtube' | null => {
    // YouTube detection
    if (url.includes('youtube.com') || url.includes('youtu.be')) {
      return 'youtube'
    }
    
    // Image detection (common image extensions or image hosting services)
    if (url.match(/\.(jpg|jpeg|png|gif|webp|svg)$/i) || 
        url.includes('images.unsplash.com') ||
        url.includes('imgur.com') ||
        url.includes('cloudinary.com')) {
      return 'image'
    }
    
    return null
  }

  const extractYouTubeId = (url: string): string | null => {
    const regex = /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/
    const match = url.match(regex)
    return match ? match[1] : null
  }

  const addMedia = () => {
    if (!newMediaUrl.trim() || !newMediaTitle.trim()) return

    const mediaType = detectMediaType(newMediaUrl.trim())
    if (!mediaType) {
      alert('URL não reconhecida. Use URLs de imagem (jpg, png, etc.) ou vídeos do YouTube.')
      return
    }

    const newMedia: MediaItem = {
      id: Date.now().toString(),
      type: mediaType,
      url: newMediaUrl.trim(),
      title: newMediaTitle.trim(),
      description: newMediaDescription.trim() || undefined
    }

    onMediaChange([...media, newMedia])
    setNewMediaUrl("")
    setNewMediaTitle("")
    setNewMediaDescription("")
  }

  const removeMedia = (id: string) => {
    onMediaChange(media.filter(item => item.id !== id))
  }

  const startEdit = (item: MediaItem) => {
    setEditingItem(item.id)
    setEditData({ ...item })
  }

  const saveEdit = () => {
    if (!editData) return

    const mediaType = detectMediaType(editData.url)
    if (!mediaType) {
      alert('URL não reconhecida. Use URLs de imagem ou vídeos do YouTube.')
      return
    }

    const updatedMedia = media.map(item => 
      item.id === editingItem 
        ? { ...editData, type: mediaType }
        : item
    )
    
    onMediaChange(updatedMedia)
    setEditingItem(null)
    setEditData(null)
  }

  const cancelEdit = () => {
    setEditingItem(null)
    setEditData(null)
  }

  const getMediaIcon = (type: string) => {
    switch (type) {
      case 'image': return <Image className="h-4 w-4" />
      case 'youtube': return <Youtube className="h-4 w-4" />
      default: return <Image className="h-4 w-4" />
    }
  }

  const renderYouTubeEmbed = (url: string) => {
    const youtubeId = extractYouTubeId(url)
    if (youtubeId) {
      return (
        <iframe
          className="w-full aspect-video rounded-md"
          src={`https://www.youtube.com/embed/${youtubeId}`}
          title="YouTube video"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      )
    }
    
    return (
      <div className="w-full aspect-video bg-gray-700 rounded-md flex items-center justify-center text-gray-400 text-sm">
        URL do YouTube inválida
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <h4 className="font-medium text-gray-300">Mídias de Apoio</h4>
      
      {/* Lista de mídias existentes */}
      {media.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {media.map((item) => (
            <Card key={item.id} className="bg-gray-800 border-gray-700">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {getMediaIcon(item.type)}
                    <span className="text-sm font-medium">{item.title}</span>
                  </div>
                  {isEditing && (
                    <div className="flex gap-1">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => startEdit(item)}
                        className="text-blue-400 hover:text-blue-300"
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => removeMedia(item.id)}
                        className="text-red-400 hover:text-red-300"
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  )}
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                {editingItem === item.id ? (
                  <div className="space-y-3">
                    <Input
                      value={editData?.title || ''}
                      onChange={(e) => setEditData(prev => prev ? {...prev, title: e.target.value} : null)}
                      placeholder="Título da mídia"
                      className="bg-black border-gray-700"
                    />
                    <Input
                      value={editData?.url || ''}
                      onChange={(e) => setEditData(prev => prev ? {...prev, url: e.target.value} : null)}
                      placeholder="URL da imagem ou vídeo do YouTube"
                      className="bg-black border-gray-700"
                    />
                    <Textarea
                      value={editData?.description || ''}
                      onChange={(e) => setEditData(prev => prev ? {...prev, description: e.target.value} : null)}
                      placeholder="Descrição (opcional)"
                      className="bg-black border-gray-700 h-16"
                    />
                    <div className="flex gap-2">
                      <Button size="sm" onClick={saveEdit}>
                        <Save className="h-4 w-4 mr-1" />
                        Salvar
                      </Button>
                      <Button size="sm" variant="outline" onClick={cancelEdit}>
                        Cancelar
                      </Button>
                    </div>
                  </div>
                ) : (
                  <>
                    {item.type === 'image' && (
                      <img 
                        src={item.url || "/placeholder.svg"} 
                        alt={item.title}
                        className="w-full max-h-48 object-cover rounded-md bg-gray-900"
                        onError={(e) => {
                          e.currentTarget.src = '/placeholder.svg?height=192&width=300&text=Imagem+não+encontrada'
                        }}
                      />
                    )}
                    {item.type === 'youtube' && renderYouTubeEmbed(item.url)}
                    {item.description && (
                      <p className="text-xs text-gray-400 mt-2">{item.description}</p>
                    )}
                  </>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Formulário para adicionar nova mídia */}
      {isEditing && (
        <Card className="bg-gray-800 border-gray-700">
          <CardHeader>
            <CardTitle className="text-sm">Adicionar Nova Mídia</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div>
              <label className="block text-sm font-medium mb-1">Título</label>
              <Input
                value={newMediaTitle}
                onChange={(e) => setNewMediaTitle(e.target.value)}
                placeholder="Nome da mídia"
                className="bg-black border-gray-700"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">URL</label>
              <Input
                value={newMediaUrl}
                onChange={(e) => setNewMediaUrl(e.target.value)}
                placeholder="Cole a URL da imagem ou vídeo do YouTube"
                className="bg-black border-gray-700"
              />
              <p className="text-xs text-gray-500 mt-1">
                Suporte: Imagens (.jpg, .png, etc.) e vídeos do YouTube
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Descrição (opcional)</label>
              <Textarea
                value={newMediaDescription}
                onChange={(e) => setNewMediaDescription(e.target.value)}
                placeholder="Descrição da mídia"
                className="bg-black border-gray-700 h-16"
              />
            </div>

            <Button
              onClick={addMedia}
              disabled={!newMediaUrl.trim() || !newMediaTitle.trim()}
              className="w-full bg-blue-600 hover:bg-blue-700"
            >
              <Plus className="h-4 w-4 mr-2" />
              Adicionar Mídia
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
