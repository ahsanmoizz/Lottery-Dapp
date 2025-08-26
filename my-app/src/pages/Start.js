import React, { useState } from 'react';
import { ethers } from 'ethers';

const CONTRACT_ADDRESS = "0xF44e032FEc663D5942eB8edf8Da659351776631D"; // Replace with your contract address
const CONTRACT_ABI = [
  {
    inputs: [
      { internalType: "uint256", name: "duration", type: "uint256" }
    ],
    name: "startLottery",
    outputs: [],
    stateMutability: "nonpayable",
    type: "function",
  },
];

const Start = () => {
  const [duration, setDuration] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  const handleStart = async () => {
    if (!duration || isNaN(duration) || parseInt(duration) <= 0) {
      alert('Please enter a valid duration in seconds');
      return;
    }

    try {
      setIsProcessing(true);
      const provider = new ethers.providers.Web3Provider(window.ethereum);
      const signer = provider.getSigner();
      const contract = new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, signer);
      const transaction = await contract.startLottery(parseInt(duration));
      await transaction.wait();
      alert('Lottery started successfully!');
    } catch (error) {
      console.error('Error while starting the lottery:', error);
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
      <h1 className="text-5xl sm:text-8xl text-center tracking-wide font-bold cartoon-text text-black mb-6">
        Start Your <span className="text-white bg-black px-2 py-1 rounded-md">Lottery</span>
      </h1>
      <p className="text-lg text-center text-neutral-800 max-w-4xl font-semibold mb-10">
        Kick off your lottery event by specifying the duration in seconds below.
      </p>
      <div className="w-full bg-white border-4 border-black p-6 rounded-lg shadow-xl max-w-3xl">
        <input
          type="text"
          value={duration}
          onChange={(e) => setDuration(e.target.value)}
          placeholder="Enter duration in seconds"
          className="w-full p-3 text-lg rounded-md border-2 border-black focus:outline-none focus:ring-4 focus:ring-blue-300 mb-6"
        />
        <button
          onClick={handleStart}
          disabled={isProcessing || !duration || isNaN(duration)}
          className="w-full bg-black text-white py-3 px-6 rounded-full shadow-lg hover:scale-105 transition transform hover:shadow-xl font-bold disabled:opacity-50"
        >
          {isProcessing ? 'Processing...' : 'Start Lottery'}
        </button>
      </div>
    </div>
  );
};

export default Start;
