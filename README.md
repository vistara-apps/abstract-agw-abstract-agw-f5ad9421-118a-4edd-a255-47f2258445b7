# TokenMint Pro - Abstract AGW dApp

Simplified token minting on Abstract with gasless transactions and AGW integration.

## Features

- 🚀 **Gasless Token Minting** - Users mint without paying gas fees
- 🎨 **Customizable Mint Pages** - Drag-and-drop builder for branded pages
- 👤 **AGW Integration** - Social login, passkeys, seamless wallet setup
- 💳 **Fiat On-Ramps** - Accept credit cards via x402 integration
- ⚙️ **Configurable Mechanics** - Set mint price, supply, limits, whitelists
- 📊 **Analytics Dashboard** - Track minting volume, conversion rates, demographics

## Tech Stack

- **Next.js 15** with App Router
- **React 19**
- **Abstract Global Wallet (AGW)** - @abstract-foundation/agw-react & agw-client
- **Wagmi v2** - Ethereum interactions
- **Viem v2** - Low-level blockchain utilities
- **Tailwind CSS** - Styling (standard classes only)
- **TypeScript** - Type safety

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:

\`\`\`bash
npm install
\`\`\`

3. Run the development server:

\`\`\`bash
npm run dev
\`\`\`

4. Open [http://localhost:3000](http://localhost:3000)

## Abstract Integration

This dApp is built on **Abstract Testnet**:

- **Chain ID:** 11124
- **RPC:** https://api.testnet.abs.xyz
- **Explorer:** https://explorer.testnet.abs.xyz

### AGW Features

- Social login (Google, Apple, email, passkeys)
- Cross-application smart contract wallet
- Native account abstraction (ERC-4337)
- Gasless transactions via account abstraction
- Designed for 100M+ users

## Project Structure

\`\`\`
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Home page
│   ├── providers.tsx       # AGW & React Query providers
│   └── globals.css         # Global styles
├── components/
│   ├── Header.tsx          # Navigation header
│   ├── Hero.tsx            # Landing page hero
│   ├── Features.tsx        # Feature showcase
│   ├── Dashboard.tsx       # Main dashboard
│   ├── CreateProject.tsx   # Token creation form
│   ├── ProjectList.tsx     # Project management
│   └── MintInterface.tsx   # Token minting UI
└── package.json
\`\`\`

## Scaling Considerations

Built to handle 100M+ users:

- ✅ AbstractWalletProvider for global state
- ✅ React Query for efficient data fetching
- ✅ Proper error boundaries and loading states
- ✅ Bundle optimization with dynamic imports
- ✅ SEO optimization with Next.js metadata
- ✅ CDN-ready static assets

## Deployment

### Build for Production

\`\`\`bash
npm run build
npm start
\`\`\`

### Deploy to Vercel

The easiest way to deploy is using [Vercel](https://vercel.com):

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

## License

MIT License - see LICENSE file for details

## Support

For issues and questions:
- Abstract Docs: https://docs.abs.xyz
- AGW Documentation: https://docs.abs.xyz/abstract-global-wallet
