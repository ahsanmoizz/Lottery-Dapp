import React, { useState } from "react";
import { ethers } from "ethers";

const CONTRACT_ADDRESS = "0xF44e032FEc663D5942eB8edf8Da659351776631D"; // Replace with your contract address
const CONTRACT_ABI = [
  {
    inputs: [],
    name: "requestRandomWinner",
    outputs: [],
    stateMutability: "nonpayable",
    type: "function",
  },
];

const RequestRandomWinner = () => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleRequestRandomWinner = async () => {
    if (!window.ethereum) {
      alert("Please install Metamask wallet");
      return;
    }

    try {
      setIsProcessing(true);
      const provider = new ethers.providers.Web3Provider(window.ethereum);
      const signer = provider.getSigner();
      const contract = new ethers.Contract(
        CONTRACT_ADDRESS,
        CONTRACT_ABI,
        signer
      );

      // Calling the requestRandomWinner function in the contract
      const tx = await contract.requestRandomWinner();
      await tx.wait(); // Wait for the transaction to be mined

      alert("Random winner request submitted successfully!");
    } catch (error) {
      console.error("Error requesting random winner: ", error);
      setErrorMessage(`Error: ${error.message}`);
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
        Request{" "}
        <span className="text-white bg-black px-2 py-1 rounded-md">
          Random Winner
        </span>
      </h1>
      <p className="text-lg text-center text-neutral-800 max-w-4xl font-semibold mb-10">
        Only the lottery owner can request a random winner. Make sure the
        lottery has started and the duration is over.
      </p>

      {/* Error Message Display */}
      {errorMessage && (
        <div className="bg-red-100 text-red-700 mt-4 text-lg font-semibold px-4 py-2 rounded-md border border-red-300 shadow-sm">
          {errorMessage}
        </div>
      )}

      {/* Request Random Winner Button */}
      <div className="w-full bg-white border-4 border-black p-6 rounded-lg shadow-xl max-w-3xl">
        <button
          onClick={handleRequestRandomWinner}
          disabled={isProcessing}
          className="w-full bg-black text-white py-3 px-6 rounded-full shadow-lg hover:scale-105 transition transform hover:shadow-xl font-bold disabled:opacity-50"
        >
          {isProcessing ? (
            <span className="animate-spin">🔄 Processing...</span>
          ) : (
            "Request Random Winner"
          )}
        </button>
      </div>
    </div>
  );
};

export default RequestRandomWinner;
