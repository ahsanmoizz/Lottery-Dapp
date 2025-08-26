import React, { useState } from "react";
import { ethers } from "ethers";

const CONTRACT_ADDRESS = "0xF44e032FEc663D5942eB8edf8Da659351776631D"; // Replace with your contract address
const CONTRACT_ABI = [
  {
    "inputs": [],
    "name": "participate",
    "outputs": [],
    "stateMutability": "payable",
    "type": "function"
  },
  // Add other contract functions and events as needed
];

const Participate = () => {
  const [isProcessing, setIsProcessing] = useState(false);

  const handleParticipate = async () => {
    if (!window.ethereum) {
      alert("Please install Metamask wallet");
      return;
    }

    try {
      setIsProcessing(true);
      const provider = new ethers.providers.Web3Provider(window.ethereum);
      const signer = provider.getSigner();
      const contract = new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, signer);

      // Call participate function with 0.001 ether
      const transaction = await contract.participate({
        value: ethers.utils.parseEther("0.001") // send 0.001 ether with the transaction
      });

      // Wait for the transaction to be mined
      await transaction.wait();
      alert("Successfully participated in the lottery!");
    } catch (error) {
      console.error("Error while participating in the lottery: ", error);
      alert(`Error: ${error.message}`);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div
      className="flex flex-col items-center py-12"
      style={{
        background: "linear-gradient(to bottom, #ff99cc, #ffe6f2)",
      }}
    >
      <h1 className="text-5xl sm:text-8xl text-center tracking-wide font-bold text-black mb-6">
        Participate{" "}
        <span className="text-white bg-black px-2 py-1 rounded-md">in the Lottery</span>
      </h1>
      <p className="text-lg text-center text-neutral-800 max-w-4xl font-semibold mb-10">
        Participate in the lottery by clicking the button below and ensure you have 0.001 ETH in your wallet.
      </p>
      <div className="w-full bg-white border-4 border-black p-6 rounded-lg shadow-xl max-w-3xl">
        <button
          onClick={handleParticipate}
          disabled={isProcessing}
          className="w-full bg-black text-white py-3 px-6 rounded-full shadow-lg hover:scale-105 transition transform hover:shadow-xl font-bold disabled:opacity-50 mt-6"
        >
          {isProcessing ? "Processing..." : "Participate in Lottery"}
        </button>
      </div>
    </div>
  );
};

export default Participate;
