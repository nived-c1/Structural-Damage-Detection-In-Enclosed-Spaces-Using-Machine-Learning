"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import DamageResults from "@/components/damage-results"
import { Upload, Loader2 } from 'lucide-react'
import { runInference, initializeModel } from "@/lib/model-inference"

interface DamageResult {
  type: string
  confidence: number
  description: string
  severity: "low" | "medium" | "high" | "critical"
}

export default function ImageUploader() {
  const [image, setImage] = useState<string | null>(null)
  const [results, setResults] = useState<DamageResult | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [serverReady, setServerReady] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    const checkServer = async () => {
      try {
        await initializeModel()
        console.log("[v0] Model initialized")
        setServerReady(true)
      } catch (err) {
        console.log("[v0] Model initialization failed")
        setServerReady(false)
      }
    }
    checkServer()
  }, [])

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    try {
      setError(null)
      setResults(null)
      setLoading(true)

      const reader = new FileReader()
      reader.onload = async (e) => {
        const base64 = e.target?.result as string
        setImage(base64)

        try {
          console.log("[v0] Starting inference...")
          const data = await runInference(base64)
          console.log("[v0] Inference complete")
          setResults(data)
        } catch (err) {
          console.error("[v0] Inference error:", err)
          setError(err instanceof Error ? err.message : "Detection failed. Please try another image.")
        } finally {
          setLoading(false)
        }
      }
      
      reader.onerror = () => {
        setError("Failed to read image file")
        setLoading(false)
      }
      
      reader.readAsDataURL(file)
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred")
      setLoading(false)
    }
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    const file = e.dataTransfer.files?.[0]
    if (file) {
      if (fileInputRef.current) {
        const dataTransfer = new DataTransfer()
        dataTransfer.items.add(file)
        fileInputRef.current.files = dataTransfer.files
        handleFileSelect({ target: fileInputRef.current } as any)
      }
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      {serverReady ? (
        <div className="mb-6 p-3 bg-green-500/10 border border-green-500/30 rounded-lg">
          <p className="text-green-400 text-sm">AI damage detection ready - running in browser</p>
        </div>
      ) : (
        <div className="mb-6 p-3 bg-blue-500/10 border border-blue-500/30 rounded-lg">
          <p className="text-blue-400 text-sm">Loading AI model...</p>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Upload Section */}
        <Card className="bg-slate-800 border-slate-700 overflow-hidden">
          <div className="p-8">
            <h2 className="text-xl font-semibold text-slate-100 mb-6">Upload Image</h2>

            <div
              onDragOver={handleDragOver}
              onDrop={handleDrop}
              className="relative border-2 border-dashed border-slate-600 rounded-lg p-12 text-center cursor-pointer hover:border-blue-500 hover:bg-blue-500/5 transition-all"
              onClick={() => fileInputRef.current?.click()}
            >
              <input ref={fileInputRef} type="file" accept="image/*" onChange={handleFileSelect} className="hidden" />

              {image ? (
                <div className="space-y-4">
                  <div className="relative h-48 w-full">
                    <Image src={image || "/placeholder.svg"} alt="Uploaded image" fill className="object-contain" />
                  </div>
                  <p className="text-sm text-slate-400">Click to change image</p>
                </div>
              ) : (
                <div className="space-y-4">
                  <Upload className="w-12 h-12 mx-auto text-slate-400" />
                  <div>
                    <p className="text-slate-100 font-medium mb-2">Drag and drop your image here</p>
                    <p className="text-slate-400 text-sm">or click to select a file</p>
                  </div>
                </div>
              )}
            </div>

            {error && (
              <div className="mt-6 p-4 bg-red-500/10 border border-red-500/30 rounded-lg">
                <p className="text-red-400 text-sm">{error}</p>
              </div>
            )}

            <Button
              onClick={() => {
                setImage(null)
                setResults(null)
                setError(null)
              }}
              disabled={!image}
              variant="outline"
              className="w-full mt-6"
            >
              Clear
            </Button>
          </div>
        </Card>

        {/* Results Section */}
        <div>
          {loading ? (
            <Card className="bg-slate-800 border-slate-700 p-8 flex items-center justify-center h-full">
              <div className="text-center">
                <Loader2 className="w-12 h-12 animate-spin text-blue-500 mx-auto mb-4" />
                <p className="text-slate-300">Analyzing image...</p>
              </div>
            </Card>
          ) : results ? (
            <DamageResults result={results} />
          ) : (
            <Card className="bg-slate-800 border-slate-700 p-8 h-full flex items-center justify-center">
              <p className="text-slate-400 text-center">Upload an image to analyze structural damage</p>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
