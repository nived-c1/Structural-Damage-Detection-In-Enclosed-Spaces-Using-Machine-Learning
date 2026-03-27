export default function Header() {
  return (
    <header className="border-b border-slate-700 bg-slate-900/50 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-6 py-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-100">Damage Detection System</h1>
            <p className="text-slate-400 mt-2">STRUCTURAL DAMAGE DETECTION USING MACHINE LEARNING</p>
          </div>
          <div className="px-4 py-2 rounded-lg bg-blue-500/10 border border-blue-500/30">
            <span className="text-blue-400 font-mono text-sm">Active</span>
          </div>
        </div>
      </div>
    </header>
  )
}
