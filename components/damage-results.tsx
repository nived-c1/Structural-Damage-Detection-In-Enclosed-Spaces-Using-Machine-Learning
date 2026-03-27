import { Card } from "@/components/ui/card"
import { AlertCircle, CheckCircle2, AlertTriangle, ShieldAlert } from 'lucide-react'

interface DamageResult {
  type: string
  confidence: number
  description: string
  severity: "low" | "medium" | "high" | "critical"
}

const getSeverityColor = (severity: string) => {
  switch (severity) {
    case "critical":
      return "bg-red-500/10 border-red-500/30 text-red-400"
    case "high":
      return "bg-orange-500/10 border-orange-500/30 text-orange-400"
    case "medium":
      return "bg-yellow-500/10 border-yellow-500/30 text-yellow-400"
    case "low":
      return "bg-green-500/10 border-green-500/30 text-green-400"
    default:
      return "bg-slate-500/10 border-slate-500/30 text-slate-400"
  }
}

const getSeverityIcon = (severity: string) => {
  switch (severity) {
    case "critical":
      return <ShieldAlert className="w-6 h-6" />
    case "high":
      return <AlertCircle className="w-6 h-6" />
    case "medium":
      return <AlertTriangle className="w-6 h-6" />
    case "low":
      return <CheckCircle2 className="w-6 h-6" />
    default:
      return <CheckCircle2 className="w-6 h-6" />
  }
}

const getDamageTypeDisplay = (type: string) => {
  const displayNames: Record<string, string> = {
    no_damage: "No Damage Detected",
    rust: "Rust",
    dent: "Dent",
    crack: "Crack",
    bend: "Bend",
    corrosion: "Corrosion"
  }
  return displayNames[type] || type.replace(/_/g, " ")
}

export default function DamageResults({ result }: { result: DamageResult }) {
  return (
    <Card className="bg-slate-800 border-slate-700 overflow-hidden">
      <div className="p-8">
        <h2 className="text-xl font-semibold text-slate-100 mb-6">Detection Results</h2>

        <div className={`rounded-lg border p-6 ${getSeverityColor(result.severity)} mb-6`}>
          <div className="flex items-start gap-4">
            <div className="mt-1">{getSeverityIcon(result.severity)}</div>
            <div className="flex-1">
              <h3 className="font-semibold mb-2">{getDamageTypeDisplay(result.type)}</h3>
              <p className="text-sm opacity-90">{result.description}</p>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-slate-300 font-medium">Confidence</span>
              <span className="text-blue-400 font-mono">{(result.confidence * 100).toFixed(1)}%</span>
            </div>
            <div className="w-full bg-slate-700 rounded-full h-2">
              <div
                className="bg-blue-500 h-2 rounded-full transition-all"
                style={{ width: `${result.confidence * 100}%` }}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 mt-6 pt-6 border-t border-slate-700">
            <div>
              <p className="text-slate-400 text-sm">Severity Level</p>
              <p className="text-slate-100 font-semibold capitalize mt-1">{result.severity}</p>
            </div>
            <div>
              <p className="text-slate-400 text-sm">Status</p>
              <p className="text-slate-100 font-semibold mt-1">Analyzed</p>
            </div>
          </div>
        </div>
      </div>
    </Card>
  )
}
