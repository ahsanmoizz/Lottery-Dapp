import React, { useState } from "react";
import { ethers } from "ethers"; // Ensure ethers is properly imported

const CONTRACT_ADDRESS = "0xF44e032FEc663D5942eB8edf8Da659351776631D"; // Replace with your contract address
const CONTRACT_ABI = [
  {
    "inputs": [
      { "internalType": "uint256", "name": "subscriptionId", "type": "uint256" },
      { "internalType": "uint32", "name": "_callbackGasLimit", "type": "uint32" }
    ],
    "stateMutability": "nonpayable",
    "type": "constructor"
  },
  {
    "inputs": [], "name": "lotteryOwner", "outputs": [{ "internalType": "address", "name": "", "type": "address" }], "stateMutability": "view", "type": "function"
  }
];

const Owner = () => {
  const [isProcessing, setIsProcessing] = useState(false); // Loading state
  const [ownerAddress, setOwnerAddress] = useState(""); // State to store the owner address
  const [errorMessage, setErrorMessage] = useState(""); // Error message state

  const fetchOwner = async () => {
    if (!window.ethereum) {
      alert("Please install Metamask.");
      return;
    }

    try {
      setIsProcessing(true); // Show loading state
      const provider = new ethers.providers.Web3Provider(window.ethereum);
      const signer = provider.getSigner();
      const contract = new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, signer);

      // Call the lotteryOwner function
      const ownerAddress = await contract.lotteryOwner(); // Fetch the owner address
      setOwnerAddress(ownerAddress); // Update the state with the owner address

      alert("Owner address fetched successfully!");
    } catch (error) {
      console.error("Error while fetching address:", error);
      setErrorMessage(`Error: ${error.message}`);
    } finally {
      setIsProcessing(false); // Reset loading state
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
        Lottery{" "}
        <span className="text-white bg-black px-2 py-1 rounded-md">
          Owner
        </span>
      </h1>
      <p className="text-lg text-center text-neutral-800 max-w-4xl font-semibold mb-10">
        Fetch the Owner Address of this Lottery.
      </p>

      {/* Error Message Display */}
      {errorMessage && (
        <div className="bg-red-100 text-red-700 mt-4 text-lg font-semibold px-4 py-2 rounded-md border border-red-300 shadow-sm">
          {errorMessage}
        </div>
      )}

      <div className="w-full bg-white border-4 border-black p-6 rounded-lg shadow-xl max-w-3xl">
        {/* Fetch Owner Button */}
        <button
          onClick={fetchOwner}
          disabled={isProcessing || !window.ethereum} // Disable button if the user is not connected
          className="w-full bg-black text-white py-3 px-6 rounded-full shadow-lg hover:scale-105 transition transform hover:shadow-xl font-bold disabled:opacity-50"
        >
          {isProcessing ? (
            <span className="animate-spin">🔄 Fetching...</span>
          ) : (
            "Fetch Owner"
          )}
        </button>
      </div>

      {/* Display the owner address */}
      {ownerAddress && (
        <div className="mt-6 w-full bg-gradient-to-r from-blue-500 to-green-500 text-white py-3 px-6 rounded-md font-semibold text-center max-w-3xl">
          Lottery Owner Address: {ownerAddress}
        </div>
      )}
    </div>
  );
};

export default Owner;
