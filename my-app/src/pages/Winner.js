import React, { useState, useEffect } from "react";
import { ethers } from "ethers";

const CONTRACT_ADDRESS = "0xF44e032FEc663D5942eB8edf8Da659351776631D";
const CONTRACT_ABI = [
  {
    inputs: [],
    name: "getWinner",
    outputs: [{ internalType: "address", name: "", type: "address" }],
    stateMutability: "view",
    type: "function",
  },
];

const Winner = () => {
  const [winner, setWinner] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const fetchWinner = async () => {
    if (!window.ethereum) {
      alert("Please install Metamask wallet.");
      return;
    }

    try {
      setIsLoading(true);
      const provider = new ethers.providers.Web3Provider(window.ethereum);
      const signer = provider.getSigner();
      const contract = new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, signer);

      const winnerAddress = await contract.getWinner();
      setWinner(winnerAddress);
    } catch (error) {
      console.error("Error fetching winner: ", error);
      alert(`Error: ${error.message}`);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchWinner();
  }, []);

  return (
    <div
      className="flex flex-col items-center py-12"
      style={{
        background: "linear-gradient(to bottom, #ff99cc, #ffe6f2)", // Matching the HeroSection gradient
      }}
    >
      <h1 className="text-5xl sm:text-8xl text-center tracking-wide font-bold cartoon-text text-black mb-6">
        Lottery{" "}
        <span className="text-white bg-black px-2 py-1 rounded-md">Winner</span>
      </h1>
      <p className="text-lg text-center text-neutral-800 max-w-4xl font-semibold mb-10">
        View the latest winner from the lottery contract securely below.
      </p>
      <div className="w-full bg-white border-4 border-black p-6 rounded-lg shadow-xl max-w-3xl">
        {isLoading ? (
          <p className="text-lg text-gray-500 animate-pulse">Loading winner...</p>
        ) : (
          <p className="text-xl font-semibold text-green-500">
            {winner || "No winner yet"}
          </p>
        )}
      </div>
      <button
        onClick={fetchWinner}
        disabled={isLoading}
        className="mt-10 bg-black text-white py-3 px-6 mx-3 rounded-full shadow-lg hover:scale-105 transition transform hover:shadow-xl font-bold disabled:opacity-50"
      >
        {isLoading ? "Refreshing..." : "Refresh Winner"}
      </button>
    </div>
  );
};

export default Winner;
