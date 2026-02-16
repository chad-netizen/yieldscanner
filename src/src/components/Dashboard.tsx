'use client'

import { useState, useMemo } from 'react'
import { YieldData, CHAINS, RISK_TIERS } from '@/types'
import { YieldCard } from './YieldCard'
import { FilterBar } from './FilterBar'
import { TrendingUp, RefreshCw } from 'lucide-react'

interface DashboardProps {
  initialData: YieldData[]
}

export function Dashboard({ initialData }: DashboardProps) {
  const [selectedChains, setSelectedChains] = useState<string[]>([])
  const [selectedTiers, setSelectedTiers] = useState<number[]>([])
  const [sortBy, setSortBy] = useState<'apy' | 'tvl'>('apy')
  const [lastUpdated] = useState(new Date())

  const filteredData = useMemo(() => {
    return initialData
      .filter(item => {
        if (selectedChains.length > 0 && !selectedChains.includes(item.chain)) {
          return false
        }
        if (selectedTiers.length > 0 && !selectedTiers.includes(item.riskTier)) {
          return false
        }
        return true
      })
      .sort((a, b) => {
        if (sortBy === 'apy') return b.apy - a.apy
        return b.tvlUsd - a.tvlUsd
      })
  }, [initialData, selectedChains, selectedTiers, sortBy])

  const stats = useMemo(() => {
    const totalTvl = filteredData.reduce((sum, item) => sum + item.tvlUsd, 0)
    const avgApy = filteredData.length > 0 
      ? filteredData.reduce((sum, item) => sum + item.apy, 0) / filteredData.length 
      : 0
    const bestApy = filteredData.length > 0 ? Math.max(...filteredData.map(d => d.apy)) : 0
    
    return { totalTvl, avgApy, bestApy, count: filteredData.length }
  }, [filteredData])

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-emerald-400 to-cyan-500 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-white">YieldScanner</h1>
                <p className="text-xs text-slate-400">The Home of Onchain Yields</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="text-right hidden sm:block">
                <p className="text-xs text-slate-400">Last updated</p>
                <p className="text-sm text-slate-300">
                  {lastUpdated.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
              <button className="p-2 hover:bg-slate-800 rounded-lg transition-colors">
                <RefreshCw className="w-5 h-5 text-slate-400" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Stats Bar */}
      <div className="border-b border-slate-800 bg-slate-900/30">
        <div className="max-w-7xl mx-auto px-4 py-3">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <StatCard label="Opportunities" value={stats.count.toLocaleString()} />
            <StatCard label="Total TVL" value={formatTvl(stats.totalTvl)} />
            <StatCard label="Average APY" value={`${stats.avgApy.toFixed(2)}%`} />
            <StatCard label="Best APY" value={`${stats.bestApy.toFixed(2)}%`} highlight />
          </div>
        </div>
      </div>

      {/* Filters */}
      <FilterBar
        selectedChains={selectedChains}
        setSelectedChains={setSelectedChains}
        selectedTiers={selectedTiers}
        setSelectedTiers={setSelectedTiers}
        sortBy={sortBy}
        setSortBy={setSortBy}
      />

      {/* Yield Grid */}
      <main className="max-w-7xl mx-auto px-4 py-6">
        {filteredData.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-slate-400">No yield opportunities match your filters.</p>
          </div>
        ) : (
          <div className="grid gap-4">
            {filteredData.map((item) => (
              <YieldCard key={item.id} data={item} />
            ))}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800 mt-8 py-6">
        <div className="max-w-7xl mx-auto px-4 text-center text-sm text-slate-500">
          <p>Data provided by DeFi Llama • TVL filter: $10M+ • Free tier refreshes daily at 8AM EST</p>
        </div>
      </footer>
    </div>
  )
}

function StatCard({ label, value, highlight = false }: { label: string; value: string; highlight?: boolean }) {
  return (
    <div className={`px-4 py-2 rounded-lg ${highlight ? 'bg-emerald-500/10 border border-emerald-500/20' : ''}`}>
      <p className="text-xs text-slate-400">{label}</p>
      <p className={`text-lg font-semibold ${highlight ? 'text-emerald-400' : 'text-white'}`}>{value}</p>
    </div>
  )
}

function formatTvl(tvl: number): string {
  if (tvl >= 1_000_000_000_000) return `$${(tvl / 1_000_000_000_000).toFixed(2)}T`
  if (tvl >= 1_000_000_000) return `$${(tvl / 1_000_000_000).toFixed(2)}B`
  if (tvl >= 1_000_000) return `$${(tvl / 1_000_000).toFixed(2)}M`
  return `$${tvl.toLocaleString()}`
}
