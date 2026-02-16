import { YieldData, CHAINS } from '@/types'

const LLAMA_API_BASE = 'https://api.llama.fi'

// DeFi Llama API returns yields by protocol
// We'll fetch from multiple endpoints and normalize

export async function fetchYields(): Promise<YieldData[]> {
  try {
    // Fetch yields from DeFi Llama
    const response = await fetch(`${LLAMA_API_BASE}/v2/yields?dataType=filtered`, {
      next: { revalidate: 3600 } // Cache for 1 hour (free tier refresh)
    })
    
    if (!response.ok) {
      throw new Error('Failed to fetch yields from DeFi Llama')
    }
    
    const data = await response.json()
    
    // Transform and filter data
    const yields = transformYieldData(data)
    
    // Filter by our approved chains and assets
    const filtered = filterByScope(yields)
    
    return filtered
  } catch (error) {
    console.error('Error fetching yields:', error)
    // Return mock data for development if API fails
    return getMockYieldData()
  }
}

function transformYieldData(data: any): YieldData[] {
  if (!data || !Array.isArray(data)) return []
  
  return data.map((item: any, index: number) => ({
    id: `yield-${index}`,
    protocol: item.pool || item.protocol || 'Unknown',
    chain: item.chain || 'Ethereum',
    symbol: item.symbol || 'Unknown',
    apy: item.apy || 0,
    tvl: item.tvl || 0,
    tvlUsd: item.tvlUsd || 0,
    category: categorizeProtocol(item),
    riskTier: determineRiskTier(item)
  }))
}

function categorizeProtocol(item: any): 'lending' | 'lp' | 'stable' | 'liquid-staking' {
  const protocol = (item.protocol || '').toLowerCase()
  const symbol = (item.symbol || '').toLowerCase()
  
  // Check for lending protocols
  if (protocol.includes('aave') || protocol.includes('compound') || protocol.includes('spark')) {
    return 'lending'
  }
  
  // Check for liquid staking
  if (protocol.includes('staked') || symbol.includes('steth') || symbol.includes('reth')) {
    return 'liquid-staking'
  }
  
  // Check for stable pools
  if (protocol.includes('curve') && symbol.includes('3pool')) {
    return 'stable'
  }
  
  // Default to LP
  return 'lp'
}

function determineRiskTier(item: any): 1 | 2 | 3 {
  const tvlUsd = item.tvlUsd || 0
  const protocol = (item.protocol || '').toLowerCase()
  
  // Tier 1: High TVL lending protocols
  const tier1Protocols = ['aave', 'compound', 'spark']
  if (tier1Protocols.some(p => protocol.includes(p)) && tvlUsd >= 10000000) {
    return 1
  }
  
  // Tier 2: Medium TVL or LP/LSD
  if (tvlUsd >= 10000000) {
    return 2
  }
  
  // Tier 3: Everything else (filtered out by TVL anyway)
  return 3
}

function filterByScope(yields: YieldData[]): YieldData[] {
  const approvedChains = ['Ethereum', 'Base', 'Arbitrum', 'Optimism']
  const approvedAssets = ['USDC', 'USDT', 'DAI', 'USDe', 'sUSDe', 'ETH', 'wBTC']
  
  return yields.filter(item => {
    // Filter by chain
    const chainMatch = approvedChains.includes(item.chain)
    
    // Filter by asset
    const assetMatch = approvedAssets.some(asset => 
      item.symbol.toUpperCase().includes(asset)
    )
    
    // Filter by TVL ($10M minimum)
    const tvlMatch = item.tvlUsd >= 10000000
    
    // Filter by risk tier (exclude Tier 3 for MVP)
    const tierMatch = item.riskTier <= 2
    
    return chainMatch && assetMatch && tvlMatch && tierMatch
  })
}

function getMockYieldData(): YieldData[] {
  return [
    {
      id: '1',
      protocol: 'Aave',
      chain: 'Ethereum',
      symbol: 'USDC',
      apy: 4.52,
      tvl: 523000000,
      tvlUsd: 523000000,
      category: 'lending',
      riskTier: 1
    },
    {
      id: '2',
      protocol: 'Aave',
      chain: 'Base',
      symbol: 'USDC',
      apy: 8.23,
      tvl: 156000000,
      tvlUsd: 156000000,
      category: 'lending',
      riskTier: 1
    },
    {
      id: '3',
      protocol: 'Compound',
      chain: 'Ethereum',
      symbol: 'USDC',
      apy: 3.89,
      tvl: 312000000,
      tvlUsd: 312000000,
      category: 'lending',
      riskTier: 1
    },
    {
      id: '4',
      protocol: 'Spark',
      chain: 'Base',
      symbol: 'USDC',
      apy: 7.45,
      tvl: 89000000,
      tvlUsd: 89000000,
      category: 'lending',
      riskTier: 1
    },
    {
      id: '5',
      protocol: 'Uniswap V3',
      chain: 'Ethereum',
      symbol: 'USDC-ETH',
      apy: 12.34,
      tvl: 890000000,
      tvlUsd: 890000000,
      category: 'lp',
      riskTier: 2
    },
    {
      id: '6',
      protocol: 'Aerodrome',
      chain: 'Base',
      symbol: 'USDC-USDbC',
      apy: 15.67,
      tvl: 234000000,
      tvlUsd: 234000000,
      category: 'lp',
      riskTier: 2
    },
    {
      id: '7',
      protocol: 'Curve',
      chain: 'Ethereum',
      symbol: '3pool',
      apy: 4.21,
      tvl: 1200000000,
      tvlUsd: 1200000000,
      category: 'stable',
      riskTier: 2
    },
    {
      id: '8',
      protocol: 'Ethena',
      chain: 'Ethereum',
      symbol: 'USDe',
      apy: 18.9,
      tvl: 450000000,
      tvlUsd: 450000000,
      category: 'liquid-staking',
      riskTier: 2
    },
    {
      id: '9',
      protocol: 'stETH',
      chain: 'Ethereum',
      symbol: 'stETH',
      apy: 3.2,
      tvl: 15000000000,
      tvlUsd: 15000000000,
      category: 'liquid-staking',
      riskTier: 2
    },
    {
      id: '10',
      protocol: 'Uniswap V3',
      chain: 'Arbitrum',
      symbol: 'USDC-USDT',
      apy: 6.78,
      tvl: 178000000,
      tvlUsd: 178000000,
      category: 'lp',
      riskTier: 2
    },
  ]
}
