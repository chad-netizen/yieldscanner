'use client'

import { YieldData, CHAINS, RISK_TIERS } from '@/types'
import { TrendingUp, Shield, Zap, DollarSign } from 'lucide-react'

export function YieldCard({ data }: { data: YieldData }) {
  const chainColor = CHAINS.find(c => c.id === data.chain)?.color || '#64748b'
  const riskTier = RISK_TIERS.find(t => t.id === data.riskTier)
  
  return (
    <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-4 hover:border-slate-600 transition-all">
      <div className="flex items-start justify-between">
        {/* Protocol Info */}
        <div className="flex items-center gap-3">
          <div 
            className="w-10 h-10 rounded-lg flex items-center justify-center text-xl"
            style={{ backgroundColor: `${chainColor}20` }}
          >
            {getProtocolIcon(data.protocol)}
          </div>
          <div>
            <h3 className="font-semibold text-white">{data.protocol}</h3>
            <div className="flex items-center gap-2 text-sm">
              <span 
                className="px-2 py-0.5 rounded-full text-xs font-medium"
                style={{ 
                  backgroundColor: `${chainColor}20`,
                  color: chainColor
                }}
              >
                {data.chain}
              </span>
              <span className="text-slate-400">{data.symbol}</span>
            </div>
          </div>
        </div>

        {/* APY Badge */}
        <div className="text-right">
          <div className="flex items-center gap-1 justify-end">
            <TrendingUp className="w-4 h-4 text-emerald-400" />
            <span className="text-2xl font-bold text-emerald-400">
              {data.apy.toFixed(2)}%
            </span>
          </div>
          <span className="text-xs text-slate-400">APY</span>
        </div>
      </div>

      {/* Stats Row */}
      <div className="mt-4 grid grid-cols-3 gap-4">
        <div className="flex items-center gap-2">
          <DollarSign className="w-4 h-4 text-slate-500" />
          <div>
            <p className="text-xs text-slate-500">TVL</p>
            <p className="text-sm font-medium text-slate-300">{formatTvl(data.tvlUsd)}</p>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          {data.riskTier === 1 ? (
            <Shield className="w-4 h-4 text-emerald-500" />
          ) : data.riskTier === 2 ? (
            <Zap className="w-4 h-4 text-amber-500" />
          ) : (
            <Zap className="w-4 h-4 text-red-500" />
          )}
          <div>
            <p className="text-xs text-slate-500">Risk</p>
            <p className="text-sm font-medium text-slate-300">
              {riskTier?.name || 'Unknown'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {getCategoryIcon(data.category)}
          <div>
            <p className="text-xs text-slate-500">Type</p>
            <p className="text-sm font-medium text-slate-300 capitalize">
              {data.category.replace('-', ' ')}
            </p>
          </div>
        </div>
      </div>

      {/* Risk Indicator */}
      <div className="mt-3 pt-3 border-t border-slate-700">
        <div className="flex items-center justify-between">
          <span className="text-xs text-slate-400">{riskTier?.description}</span>
          <div 
            className="w-2 h-2 rounded-full"
            style={{ backgroundColor: riskTier?.color }}
          />
        </div>
      </div>
    </div>
  )
}

function getProtocolIcon(protocol: string): string {
  const icons: Record<string, string> = {
    'aave': '🦄',
    'compound': '🏦',
    'spark': '⚡',
    'uniswap': '🟣',
    'curve': '🔵',
    'balancer': '🔶',
    'aerodrome': '🟦',
    'ethena': '🌊',
    'staked': '💰',
    'default': '📊'
  }
  
  const key = Object.keys(icons).find(k => protocol.toLowerCase().includes(k))
  return icons[key || 'default']
}

function getCategoryIcon(category: string) {
  switch (category) {
    case 'lending':
      return <Shield className="w-4 h-4 text-emerald-500" />
    case 'lp':
      return <Zap className="w-4 h-4 text-amber-500" />
    case 'stable':
      return <DollarSign className="w-4 h-4 text-blue-500" />
    case 'liquid-staking':
      return <TrendingUp className="w-4 h-4 text-purple-500" />
    default:
      return <TrendingUp className="w-4 h-4 text-slate-500" />
  }
}

function formatTvl(tvl: number): string {
  if (tvl >= 1_000_000_000_000) return `$${(tvl / 1_000_000_000_000).toFixed(2)}T`
  if (tvl >= 1_000_000_000) return `$${(tvl / 1_000_000_000).toFixed(2)}B`
  if (tvl >= 1_000_000) return `$${(tvl / 1_000_000).toFixed(2)}M`
  return `$${tvl.toLocaleString()}`
}
