# 🎲 Winfinity/Lottery DApp (Smart Contract + Frontend)

A decentralized lottery application built with **Solidity**, powered by **Chainlink VRF (Verifiable Random Function)** for secure randomness, and integrated with a **React + TailwindCSS** frontend.

---

##  Overview

This project is a **decentralized lottery system** where:
- The lottery owner can start and stop lotteries.
- Participants can join the lottery by paying a minimum of **0.001 ETH**.
- A **winner is selected randomly and fairly** using **Chainlink VRF**.
- The entire prize pool is automatically transferred to the winner.

---

## ⚙️ Smart Contract

### Key Features
- **Start/Stop Lottery**: Only the owner can start the lottery.
- **Participation**: Anyone can join by sending ≥ `0.001 ETH`.
- **Secure Randomness**: Winner is chosen with Chainlink VRF (Sepolia testnet).
- **Automatic Payout**: Prize pool is transferred to the winner.
- **Reset Mechanism**: After each round, participants list is cleared.

### Tech
- Solidity `^0.8.20`
- Chainlink VRF v2.5 (Sepolia testnet)

Contract address will be added here after deployment.

---

## 🎨 Frontend

The frontend is built using:
- **React** (Next.js optional)
- **Tailwind CSS** (for styling)
- **Ethers.js** or **wagmi/rainbowkit** (to interact with MetaMask)
- **React Query** (for managing blockchain state, optional)

### Features
- Connect wallet (MetaMask)
- Start a lottery (owner only)
- Enter the lottery (with minimum ETH amount)
- View participants list
- View prize pool
- Display winner after lottery ends

---

## 🛠️ Setup & Installation

### 1. Clone the repository
```bash
git clone https://github.com/ahsanmoizz/Winfinity.git
cd Smart-Contracts
2. Smart Contract
Install dependencies:

bash
Copy
Edit
npm install
Compile contract:

bash
Copy
Edit
npx hardhat compile
Deploy to Sepolia:

bash
Copy
Edit
npx hardhat run scripts/deploy.js --network sepolia
3. Frontend
Go to frontend folder:

bash
Copy
Edit
cd frontend
Install dependencies:

bash
Copy
Edit
npm install
Run dev server:

bash
Copy
Edit
npm run dev
📸 Screenshots 
![Lottery UI](my-app/public/screenshots/lottery-ui.png)
![Lottery UI](my-app/public/screenshots/lottery-ui%20(2).png)

🔗 Resources
Chainlink VRF Docs

Hardhat Docs

Tailwind CSS

React Docs

📜 License
This project is licensed under the MIT License.

💡 Built with ❤️ using Solidity, Chainlink, React, and Tailwind.