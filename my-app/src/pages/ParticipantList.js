import React, { useState, useEffect } from "react";
import { ethers } from "ethers";

const CONTRACT_ADDRESS = "0xF44e032FEc663D5942eB8edf8Da659351776631D"; // Replace with your contract address
const CONTRACT_ABI = [
  {
    "inputs": [],
    "name": "getParticipants",
    "outputs": [{ "internalType": "address[]", "name": "", "type": "address[]" }],
    "stateMutability": "view",
    "type": "function"
  },
  // Add other functions from your contract if needed
];

const ParticipantsList = () => {
  const [participants, setParticipants] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  // Function to fetch participants from the contract
  const fetchParticipants = async () => {
    if (!window.ethereum) {
      alert("Please install Metamask wallet");
      return;
    }

    try {
      setIsLoading(true);
      const provider = new ethers.providers.Web3Provider(window.ethereum);
      const signer = provider.getSigner();
      const contract = new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, signer);

      const participantsList = await contract.getParticipants();
      setParticipants(participantsList);
    } catch (error) {
      console.error("Error fetching participants: ", error);
      alert(`Error: ${error.message}`);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchParticipants();
  }, []);

  return (
    <div
      className="flex flex-col items-center py-12"
      style={{
        background: "linear-gradient(to bottom, #ff99cc, #ffe6f2)",
      }}
    >
      <h1 className="text-5xl sm:text-8xl text-center tracking-wide font-bold text-black mb-6">
        Participants{" "}
        <span className="text-white bg-black px-2 py-1 rounded-md">List</span>
      </h1>
      <p className="text-lg text-center text-neutral-800 max-w-4xl font-semibold mb-10">
        Here's the list of participants in the contract:
      </p>

      <div className="w-full bg-white border-4 border-black p-6 rounded-lg shadow-xl max-w-3xl">
        {isLoading ? (
          <p className="text-lg text-gray-500">Loading participants...</p>
        ) : (
          <ul className="space-y-4">
            {participants.length > 0 ? (
              participants.map((participant, index) => (
                <li
                  key={index}
                  className="bg-gradient-to-r from-blue-500 to-green-500 text-white py-3 px-6 rounded-md font-semibold"
                >
                  {participant}
                </li>
              ))
            ) : (
              <p className="text-lg text-gray-500">No participants yet.</p>
            )}
          </ul>
        )}

        <button
          onClick={fetchParticipants}
          disabled={isLoading}
          className="w-full bg-black text-white py-3 px-6 rounded-full shadow-lg hover:scale-105 transition transform hover:shadow-xl font-bold disabled:opacity-50 mt-6"
        >
          {isLoading ? "Loading..." : "Refresh Participants List"}
        </button>
      </div>
    </div>
  );
};

export default ParticipantsList;
