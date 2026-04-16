# 🤖 Concierge Pilot | Frontend Interface

This is the primary frontend application for the **Global AI Concierge**. It's built with **Next.js 16 (App Router)** and **Tailwind CSS 4**, featuring a high-performance "Cyber-Premium" design system.

## 🚀 Technical Stack

- **Framework**: Next.js 16 (App Router)
- **Styling**: Tailwind CSS 4 with custom glassmorphism utilities
- **Icons**: Lucide React
- **Animations**: Tailwind `animate-in` + custom keyframes
- **State Management**: React 19 Hooks (useState, useEffect)

## ✨ Core Components

### 1. Mission Control (Dashboard)
The central hub for deploying procurement agents. It includes:
- **Order Form**: Standardized input for merchant URLs and item details.
- **Safety Dashboard**: Real-time controls to freeze or resume agent operations.
- **Capital Overview**: Live tracking of managed capital on Base Mainnet.

### 2. Cognitive Audit (Terminal & Mental Model)
Transparency is key for autonomous agents.
- **Terminal**: Real-time log of execution steps (DOM scanning, navigation, card injection).
- **Mental Model**: A visualization of the agent's internal reasoning and probabilistic logic.

### 3. Card Vault (Manager)
Dynamic virtual card management interface.
- **Virtual Card Visuals**: Premium credit card mockups with real-time status (Active, Used, Expired).
- **Transaction Logs**: Detailed history of all purchases and funding events.

### 4. Operator Protocol (Auth & Profile)
- **Authentication**: High-fidelity sign-in and sign-up flows.
- **Profile**: Advanced settings for operator identity and node security.

## 🛠️ Development

To run the development server:

```bash
npm run dev
```

To build for production:

```bash
npm run build
```

## 🔒 Security & Safety

The application implements several safety layers:
- **Server-Side Guard**: Safety toggles communicate with a backend API (`/api/safety`) to enforce execution limits.
- **Non-Custodial Architecture**: Leverages Locus Protocol and Laso Finance (x402) so that private keys and capital are never exposed to the agent directly.

---
*Part of the Locus Synthesis Hackathon entry.*
