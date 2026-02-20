# StellarStake - DeFi Token Staking Platform

![CI Status](https://img.shields.io/github/actions/workflow/status/your-username/stellar-stake/ci.yml?branch=main&label=CI%20Status&style=flat-square)

StellarStake is a production-ready Decentralized Finance (DeFi) staking application built on the Stellar Testnet using Soroban smart contracts. Users can stake their assets and earn custom Stellar Stake Tokens (SST) as rewards.

## Project Overview

The StellarStake mechanism involves a dual-contract architecture designed for security, scalability, and seamless user interaction.

### 🏗️ Architecture Diagram
```mermaid
graph TD
    A[StellarStake UI React] -->|User Stakes Token| B(Staking Contract)
    B -->|Logs| E[StakeEvent]
    
    A -->|User Claims Rewards| B
    B -->|Inter-Contract Call: Mint Rewards| C(SST Token Contract)
    C -->|Sends SST| A
    B -->|Logs| F[RewardClaimed Event]
    
    A -->|User Unstakes| B
    B -->|Logs| G[UnstakeEvent]
    
    E -->|Stream to UI| A
    F -->|Stream to UI| A
    G -->|Stream to UI| A
```

## Features

* **Custom SST Token Deployment:** ERC20-like representation for reward logging.
* **Inter-contract communication:** The staking contract directly talks to the SST script to mint claimable rewards to the user.
* **Advanced Real-Time Event Streaming:** The React frontend automatically subscribes to Soroban Events emitted by the Smart Contract.
* **Mobile-First Responsive Design:** Built using Tailwind CSS, providing full responsiveness for Mobile wallets.
* **Wallet Integration:** Supports both Freighter and xBull seamlessly via `@creit.tech/stellar-wallets-kit`.
* **CI/CD Pipeline:** Includes robust GitHub Actions ensuring tests pass on every pull request to Main.

## Setup Instructions

### Pre-requisites
* Install [Rust](https://www.rust-lang.org/tools/install) and add `wasm32-unknown-unknown`
* Install [Node.js](https://nodejs.org/) v20+
* Install `soroban-cli`

### 1. Backend (Smart Contracts)
```bash
# Build contracts
cargo build --target wasm32-unknown-unknown --release
# Run tests
cargo test
```

### 2. Frontend
```bash
cd frontend
npm install
npm run dev
```

## Contract Addresses (Testnet)
*   **Token Address (SST):** `[To be deployed]`
*   **Staking Address:** `[To be deployed]`

## Live Demo & Screenshots
*   **Live Demo Link:** `[Add Vercel/Netlify Link Here]`

### Mobile Responsive UI
![Mobile Screenshot](./assets/mobile-preview.png)
*(Note: Replace with actual deployed screenshot link)*

### CI Badge Demonstration
![CI Overview Screenshot](./assets/ci-preview.png)
*(Note: Replace with an actual GitHub actions pass screenshot link)*
