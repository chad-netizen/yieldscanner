'use client'

import { useState } from 'react'
import { CHAINS, RISK_TIERS } from '@/types'
import { Filter, ArrowUpDown } from 'lucide-react'

interface FilterBarProps {
  selectedChains: string[]
  setSelectedChains: (chains: string[]) => void
  selectedTiers: number[]
  setSelectedTiers: (tiers: number[]) => void
  sortBy: 'apy' | 'tvl'
  setSortBy: (sort: 'apy' | 'tvl') => void
}

export function FilterBar({
  selectedChains,
  setSelectedChains,
  selectedTiers,
  setSelectedTiers,
  sortBy,
  setSortBy
}: FilterBarProps) {
  const [showFilters, setShowFilters] = useState(false)

  const toggleChain = (chainId: string) => {
    if (selectedChains.includes(chainId)) {
      setSelectedChains(selectedChains.filter(c => c !== chainId))
    } else {
      setSelectedChains([...selectedChains, chainId])
    }
  }

  const toggleTier = (tierId: number) => {
    if (selectedTiers.includes(tierId)) {
      setSelectedTiers(selectedTiers.filter(t => t !== tierId))
    } else {
      setSelectedTiers([...selectedTiers, tierId])
    }
  }

  const clearAll = () => {
    setSelectedChains([])
    setSelectedTiers([])
  }

  const hasFilters = selectedChains.length > 0 || selectedTiers.length > 0

  return (
    <div className="border-b border-slate-800 bg-slate-900/30">
      <div className="max-w-7xl mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Filter Toggle */}
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
              showFilters || hasFilters
                ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            <Filter className="w-4 h-4" />
            <span className="text-sm font-medium">Filters</span>
            {hasFilters && (
              <span className="w-5 h-5 bg-emerald-500 rounded-full text-xs flex items-center justify-center text-white">
                {selectedChains.length + selectedTiers.length}
              </span>
            )}
          </button>

          {/* Sort */}
          <div className="flex items-center gap-2">
            <ArrowUpDown className="w-4 h-4 text-slate-500" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'apy' | 'tvl')}
              className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              <option value="apy">Highest APY</option>
              <option value="tvl">Highest TVL</option>
            </select>
          </div>
        </div>

        {/* Expanded Filters */}
        {showFilters && (
          <div className="mt-4 pt-4 border-t border-slate-800">
            <div className="grid gap-4 md:grid-cols-2">
              {/* Chain Filter */}
              <div>
                <h4 className="text-sm font-medium text-slate-400 mb-2">Chains</h4>
                <div className="flex flex-wrap gap-2">
                  {CHAINS.map((chain) => (
                    <button
                      key={chain.id}
                      onClick={() => toggleChain(chain.id)}
                      className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
                        selectedChains.includes(chain.id)
                          ? 'text-white'
                          : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
                      }`}
                      style={{
                        backgroundColor: selectedChains.includes(chain.id) ? chain.color : undefined,
                        border: selectedChains.includes(chain.id) ? 'none' : '1px solid var(--slate-700)'
                      }}
                    >
                      {chain.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Risk Tier Filter */}
              <div>
                <h4 className="text-sm font-medium text-slate-400 mb-2">Risk Tier</h4>
                <div className="flex flex-wrap gap-2">
                  {RISK_TIERS.map((tier) => (
                    <button
                      key={tier.id}
                      onClick={() => toggleTier(tier.id)}
                      className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
                        selectedTiers.includes(tier.id)
                          ? 'text-white'
                          : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
                      }`}
                      style={{
                        backgroundColor: selectedTiers.includes(tier.id) ? tier.color : undefined,
                        border: selectedTiers.includes(tier.id) ? 'none' : '1px solid var(--slate-700)'
                      }}
                    >
                      {tier.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Clear Filters */}
            {hasFilters && (
              <div className="mt-4 pt-4 border-t border-slate-800">
                <button
                  onClick={clearAll}
                  className="text-sm text-slate-400 hover:text-white transition-colors"
                >
                  Clear all filters
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
