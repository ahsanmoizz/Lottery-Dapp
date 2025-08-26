import React, { useState, useEffect } from "react";
import { ethers } from "ethers";

const CONTRACT_ADDRESS = "0xF44e032FEc663D5942eB8edf8Da659351776631D"; // Replace with your contract address
const CONTRACT_ABI = [
  {
    inputs: [],
    name: "getPrizePool",
    outputs: [{ internalType: "uint256", name: "", type: "uint256" }],
    stateMutability: "view",
    type: "function",
  },
];

const PrizePool = () => {
  const [prizePool, setPrizePool] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const fetchPrizePool = async () => {
    if (!window.ethereum) {
      alert("Please install Metamask wallet");
      return;
    }

    try {
      setIsLoading(true);
      const provider = new ethers.providers.Web3Provider(window.ethereum);
      const signer = provider.getSigner();
      const contract = new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, signer);

      const prizePoolBalance = await contract.getPrizePool();
      setPrizePool(ethers.utils.formatEther(prizePoolBalance));
    } catch (error) {
      console.error("Error fetching prize pool: ", error);
      alert(`Error: ${error.message}`);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchPrizePool();
  }, []);

  return (
    <div
      className="flex flex-col items-center py-12"
      style={{
        background: "linear-gradient(to bottom, #ff99cc, #ffe6f2)",
      }}
    >
      <h1 className="text-5xl sm:text-8xl text-center tracking-wide font-bold text-black mb-6">
        Prize Pool{" "}
        <span className="text-white bg-black px-2 py-1 rounded-md">Balance</span>
      </h1>
      <p className="text-lg text-center text-neutral-800 max-w-4xl font-semibold mb-10">
        Here&apos;s the current prize pool balance in the contract:
      </p>
      <div className="w-full bg-white border-4 border-black p-6 rounded-lg shadow-xl max-w-3xl">
        <div className="flex justify-center">
          {isLoading ? (
            <p className="text-lg text-gray-500 animate-pulse">🔄 Loading prize pool...</p>
          ) : (
            <p
              className={`text-3xl font-semibold ${
                prizePool !== null ? "text-green-500" : "text-red-500"
              }`}
            >
              {prizePool !== null ? `${prizePool} ETH` : "No data available"}
            </p>
          )}
        </div>
        <button
          onClick={fetchPrizePool}
          disabled={isLoading}
          className="w-full bg-black text-white py-3 px-6 rounded-full shadow-lg hover:scale-105 transition transform hover:shadow-xl font-bold disabled:opacity-50 mt-6"
        >
          {isLoading ? "Refreshing..." : "Refresh Prize Pool"}
        </button>
      </div>
    </div>
  );
};

export default PrizePool;
