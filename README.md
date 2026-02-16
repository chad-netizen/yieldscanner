# YieldScanner MVP

**Product:** YieldScanner.io (working title)
**Mission:** The home of onchain yields — a dashboard that aggregates, structures, and surfaces yield opportunities across chains and risk profiles.

**Stage Gate:** Phase 3 (Build) — IN PROGRESS

---

## 📋 APPROVED SCOPE (MVP)

### Assets
- **Stablecoins:** USDC, USDT, DAI, USDe, sUSDe
- **ETH:** Native ETH
- **BTC:** wBTC

### Chains
- Ethereum L1
- Base
- Arbitrum
- Optimism

### Risk Tiers
- **Tier 1 (Low Risk):** Lending protocols (Aave, Compound, Spark)
- **Tier 2 (Medium Risk):** LP positions (Uniswap V3, Curve), Liquid Staking (stETH, rETH, cbETH)
- **Tier 3 (High Risk):** Deferred to Phase 2 (airdrop hunting, new protocols)

### Data Sources
- **Primary:** DeFi Llama API
- **Filter:** Protocols with TVL > $10M only
- **Refresh:** 1h (Pro), 24h (Free, 8am EST)

### Monetization
- **Free:** View yields (daily refresh)
- **Pro ($9/mo):** Real-time data, watchlists, alerts, export
- **Pro+ ($29/mo):** API access, Telegram bot

---

## 🎯 SUCCESS CRITERIA (MVP)

1. Dashboard displays yields for all approved assets across 4 chains
2. Filtering by chain and risk tier works
3. Data sourced from DeFi Llama API
4. TVL filter ($10M+) applied
5. Clean, mobile-friendly UI
6. Deployable to Vercel

---

## 📁 File Structure

```
vibe-output/products/yieldscanner/
├── README.md              # This file
├── spec.md                # Detailed specification
├── src/                   # Next.js application
│   ├── app/
│   ├── components/
│   ├── lib/
│   └── types/
├── deploy/
│   └── vercel.json
└── .env.example
```

---

## 🔗 References

- DeFi Llama API: https://defillama.com/docs/api
- Vercel: https://vercel.com
- Next.js: https://nextjs.org/docs
- Tailwind: https://tailwindcss.com
- Shadcn/UI: https://ui.shadcn.com

---

**Last Updated:** 2026-02-16
**Next Review:** Phase 4 (MVP Review)
