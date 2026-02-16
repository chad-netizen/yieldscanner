export interface YieldData {
  id: string
  protocol: string
  chain: string
  symbol: string
  apy: number
  tvl: number
  tvlUsd: number
  category: 'lending' | 'lp' | 'stable' | 'liquid-staking'
  riskTier: 1 | 2 | 3
}

export interface FilterState {
  chains: string[]
  riskTiers: number[]
  assets: string[]
}

export const CHAINS = [
  { id: 'Ethereum', name: 'Ethereum', color: '#627EEA' },
  { id: 'Base', name: 'Base', color: '#0052FF' },
  { id: 'Arbitrum', name: 'Arbitrum', color: '#28A0F0' },
  { id: 'Optimism', name: 'Optimism', color: '#FF0420' },
] as const

export const ASSETS = [
  { id: 'USDC', name: 'USDC', type: 'stable' },
  { id: 'USDT', name: 'USDT', type: 'stable' },
  { id: 'DAI', name: 'DAI', type: 'stable' },
  { id: 'USDe', name: 'USDe', type: 'stable' },
  { id: 'sUSDe', name: 'sUSDe', type: 'stable' },
  { id: 'ETH', name: 'ETH', type: 'crypto' },
  { id: 'wBTC', name: 'wBTC', type: 'crypto' },
] as const

export const RISK_TIERS = [
  { id: 1, name: 'Low Risk', description: 'Lending protocols (Aave, Compound)', color: '#22c55e' },
  { id: 2, name: 'Medium Risk', description: 'LP positions & Liquid Staking', color: '#f59e0b' },
  { id: 3, name: 'High Risk', description: 'New protocols & airdrop hunting', color: '#ef4444' },
] as const

export const PROTOCOL_ICONS: Record<string, string> = {
  'aave': '🦄',
  'compound': '🏦',
  'spark': '⚡',
  'uniswap': '🟣',
  'curve': '🔵',
  'balancer': '🔶',
  'aerodrome': '🟦',
}
