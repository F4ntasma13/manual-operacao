"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Upload, X, Image, Video, LinkIcon, Youtube } from 'lucide-react'

interface MediaItem {
  id: string
  type: 'image' | 'video' | 'link' | 'youtube'
  url: string
  title: string
  description?: string
  file?: File
}

interface MediaUploaderProps {
  media: MediaItem[]
  onMediaChange: (media: MediaItem[]) => void
  isEditing: boolean
}

export function MediaUploader({ media, onMediaChange, isEditing }: MediaUploaderProps) {
  const [newMediaUrl, setNewMediaUrl] = useState("")
  const [newMediaTitle, setNewMediaTitle] = useState("")
  const [newMediaType, setNewMediaType] = useState<'image' | 'video' | 'link' | 'youtube'>('image')
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [youtubeEmbed, setYoutubeEmbed] = useState("")

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setSelectedFile(file)
      // Criar URL temporária para preview
      const tempUrl = URL.createObjectURL(file)
      setNewMediaUrl(tempUrl)
    }
  }

  const extractYouTubeId = (url: string) => {
    const regex = /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/
    const match = url.match(regex)
    return match ? match[1] : null
  }

  const addMedia = () => {
    if (newMediaType === 'youtube' && youtubeEmbed.trim()) {
      // Para YouTube, usar o código embed diretamente
      const newMedia: MediaItem = {
        id: Date.now().toString(),
        type: 'youtube',
        url: youtubeEmbed.trim(),
        title: newMediaTitle.trim() || "Vídeo do YouTube"
      }
      onMediaChange([...media, newMedia])
      setYoutubeEmbed("")
      setNewMediaTitle("")
      return
    }

    if ((newMediaUrl.trim() || selectedFile) && newMediaTitle.trim()) {
      const newMedia: MediaItem = {
        id: Date.now().toString(),
        type: newMediaType,
        url: newMediaUrl.trim(),
        title: newMediaTitle.trim(),
        file: selectedFile || undefined
      }
      onMediaChange([...media, newMedia])
      setNewMediaUrl("")
      setNewMediaTitle("")
      setSelectedFile(null)
      // Reset file input
      const fileInput = document.querySelector('input[type="file"]') as HTMLInputElement
      if (fileInput) fileInput.value = ""
    }
  }

  const removeMedia = (id: string) => {
    onMediaChange(media.filter(item => item.id !== id))
  }

  const getMediaIcon = (type: string) => {
    switch (type) {
      case 'image': return <Image className="h-4 w-4" />
      case 'video': return <Video className="h-4 w-4" />
      case 'youtube': return <Youtube className="h-4 w-4" />
      case 'link': return <LinkIcon className="h-4 w-4" />
      default: return <Image className="h-4 w-4" />
    }
  }

  const renderYouTubeEmbed = (embedCode: string) => {
    // Se for um iframe completo, usar diretamente
    if (embedCode.includes('<iframe')) {
      return (
        <div 
          className="w-full aspect-video rounded-md overflow-hidden"
          dangerouslySetInnerHTML={{ __html: embedCode }}
        />
      )
    }
    
    // Se for apenas um ID, criar o iframe
    const youtubeId = extractYouTubeId(embedCode)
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
        Código do YouTube inválido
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
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => removeMedia(item.id)}
                      className="text-red-400 hover:text-red-300"
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                {item.type === 'image' && (
                  <img 
                    src={item.url || "/placeholder.svg"} 
                    alt={item.title}
                    className="w-full max-h-48 object-contain rounded-md bg-gray-900"
                    onError={(e) => {
                      e.currentTarget.src = '/placeholder.svg?height=192&width=300&text=Imagem+não+encontrada'
                    }}
                  />
                )}
                {item.type === 'video' && (
                  <video 
                    src={item.url} 
                    controls
                    className="w-full max-h-48 rounded-md"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none'
                      const errorDiv = document.createElement('div')
                      errorDiv.className = 'w-full h-32 bg-gray-700 rounded-md flex items-center justify-center text-gray-400 text-sm'
                      errorDiv.textContent = 'Vídeo não encontrado'
                      e.currentTarget.parentNode?.appendChild(errorDiv)
                    }}
                  />
                )}
                {item.type === 'youtube' && renderYouTubeEmbed(item.url)}
                {item.type === 'link' && (
                  <a 
                    href={item.url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-blue-400 hover:text-blue-300 text-sm break-all block p-3 bg-gray-900 rounded-md"
                  >
                    🔗 {item.url}
                  </a>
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
              <label className="block text-sm font-medium mb-1">Tipo</label>
              <select
                value={newMediaType}
                onChange={(e) => {
                  setNewMediaType(e.target.value as 'image' | 'video' | 'link' | 'youtube')
                  setNewMediaUrl("")
                  setSelectedFile(null)
                  setYoutubeEmbed("")
                }}
                className="w-full bg-black border border-gray-700 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="image">Imagem (Upload)</option>
                <option value="video">Vídeo (Upload)</option>
                <option value="youtube">YouTube (Embed)</option>
                <option value="link">Link Útil</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Título</label>
              <Input
                value={newMediaTitle}
                onChange={(e) => setNewMediaTitle(e.target.value)}
                placeholder="Nome da mídia"
                className="bg-black border-gray-700"
              />
            </div>

            {newMediaType === 'youtube' ? (
              <div>
                <label className="block text-sm font-medium mb-1">Código Embed do YouTube</label>
                <Textarea
                  value={youtubeEmbed}
                  onChange={(e) => setYoutubeEmbed(e.target.value)}
                  placeholder='Cole aqui o código embed completo: <iframe src="https://www.youtube.com/embed/..." ...'
                  className="bg-black border-gray-700 h-20"
                />
                <p className="text-xs text-gray-500 mt-1">
                  Cole o código embed completo do YouTube ou apenas a URL do vídeo
                </p>
              </div>
            ) : newMediaType === 'link' ? (
              <div>
                <label className="block text-sm font-medium mb-1">URL do Link</label>
                <Input
                  value={newMediaUrl}
                  onChange={(e) => setNewMediaUrl(e.target.value)}
                  placeholder="https://exemplo.com/recurso-util"
                  className="bg-black border-gray-700"
                />
              </div>
            ) : (
              <div>
                <label className="block text-sm font-medium mb-1">
                  {newMediaType === 'image' ? 'Upload de Imagem' : 'Upload de Vídeo'}
                </label>
                <input
                  type="file"
                  accept={newMediaType === 'image' ? 'image/*' : 'video/*'}
                  onChange={handleFileSelect}
                  className="w-full bg-black border border-gray-700 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 file:mr-4 file:py-1 file:px-2 file:rounded file:border-0 file:text-sm file:bg-blue-600 file:text-white hover:file:bg-blue-700"
                />
                {selectedFile && (
                  <p className="text-xs text-gray-400 mt-1">
                    Arquivo selecionado: {selectedFile.name}
                  </p>
                )}
              </div>
            )}

            <Button
              onClick={addMedia}
              disabled={
                newMediaType === 'youtube' 
                  ? !youtubeEmbed.trim() || !newMediaTitle.trim()
                  : newMediaType === 'link'
                  ? !newMediaUrl.trim() || !newMediaTitle.trim()
                  : !selectedFile || !newMediaTitle.trim()
              }
              className="w-full bg-blue-600 hover:bg-blue-700"
            >
              <Upload className="h-4 w-4 mr-2" />
              Adicionar Mídia
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
