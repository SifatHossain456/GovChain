# GovChain — DAO Governance Platform

On-chain governance dashboard for the GovChain protocol. Create proposals, cast votes, manage the treasury, and delegate voting power — all in a polished, dark-themed interface built for Web3 communities.

## Features

- **Dashboard** — Live DAO stats: total voting power, active proposals, quorum progress, treasury value, and recent activity feed with a treasury growth chart
- **Proposals** — Filterable proposal list (Active / Passed / Failed / Pending) with search; per-proposal detail pages with full vote breakdown, quorum progress, and recent vote history
- **Vote** — Cast For / Against / Abstain with optional on-chain reason; three-step confirm flow with success state
- **Create Proposal** — Multi-step form to submit a new GIP with type selection and 1–14 day voting period
- **Treasury** — Multi-asset treasury overview with portfolio allocation pie chart, TVL over time chart, and recent transaction log
- **Members** — Top delegate directory with voting power rankings and one-click delegation

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 App Router |
| Styling | Tailwind CSS v4 + CSS custom properties |
| Charts | Recharts |
| Icons | Lucide React |
| Data | Static mock data (easily swappable for on-chain reads) |

## Getting Started

```bash
git clone https://github.com/SifatHossain456/govchain.git
cd govchain
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). No environment variables required.

## Project Structure

```
app/
├── page.tsx                  # DAO dashboard
├── proposals/
│   ├── page.tsx              # Proposals list with filter/search
│   └── [id]/page.tsx         # Proposal detail + generateMetadata
├── treasury/page.tsx         # Treasury overview + charts
└── members/page.tsx          # Delegate directory
components/
├── Sidebar.tsx               # Navigation sidebar
├── Navbar.tsx                # Top bar with wallet connect
├── ProposalCard.tsx          # Proposal summary card
├── ProposalDetail.tsx        # Full proposal view with voting
├── VoteBar.tsx               # For/Against/Abstain progress bar
├── VoteModal.tsx             # Three-step vote flow modal
├── CreateProposalModal.tsx   # New proposal form
└── TreasuryChart.tsx         # Area + pie charts (Recharts)
lib/
├── data.ts                   # Mock DAO data (proposals, treasury, members)
├── types.ts                  # TypeScript types
└── utils.ts                  # Formatters and helpers
```

## Extending with Real On-Chain Data

The app uses static mock data in `lib/data.ts`. To connect to a real DAO:

1. Replace `PROPOSALS` with a wagmi `useContractRead` call to your Governor contract
2. Replace `TREASURY_TOKENS` with a multicall to your ERC-20 balances
3. Replace `MEMBERS` with an on-chain delegate enumeration or The Graph query
4. Add `wagmi` + `RainbowKit` for real wallet-signed voting

## License

MIT
