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
*   **Staking Contract:** `CB5OTHXG6G5HRSZGFAIXZNBJJHSXMFKH5DB4WKYTGWSUKO4KCKUT2ZDS`

## Live Demo & Screenshots
<img width="1280" height="626" alt="Screenshot 2026-03-16 at 4 50 32 PM" src="https://github.com/user-attachments/assets/1c3850d4-7627-46ae-a86a-89e1c9656939" />

<img width="1280" height="622" alt="Screenshot 2026-03-16 at 11 43 21 PM" src="https://github.com/user-attachments/assets/2f718551-6480-4c14-9952-ca5ab5dbf193" />

<img width="1280" height="641" alt="Screenshot 2026-03-16 at 11 44 07 PM" src="https://github.com/user-attachments/assets/e6c11b18-97e3-43d1-8a6a-d22f589d1055" />

<img width="1280" height="618" alt="Screenshot 2026-03-16 at 11 44 39 PM" src="https://github.com/user-attachments/assets/36064f29-0711-4514-a908-cd03b310197f" />

