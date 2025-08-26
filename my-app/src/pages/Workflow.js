import React from "react";
import { CheckCircle2 } from "lucide-react";
import img45 from "../images/imge3.jpg.jpg"; // Ensure the image path is correct

const checklistItems = [
  {
    title: "Join the Decentralized Lottery",
    description: "Participate in a blockchain-based lottery with transparency and security. No central authority, just fair and randomized selection for the winner."
  },
  {
    title: "Instant Rewards",
    description: "Winners receive their prizes instantly through smart contract execution, ensuring a secure and efficient distribution process."
  },
  {
    title: "Transparent Process",
    description: "Every participant and transaction is recorded on the blockchain, making the lottery fully transparent and verifiable by anyone."
  }
];

const Workflow = () => {
  return (
    <div className="mt-20">
      <h2 className="text-3xl sm:text-5xl lg:text-6xl text-center mt-6 tracking-wide">
        Enhance your{" "}
        <span className="bg-gradient-to-r from-blue-500 to-orange-300 text-transparent bg-clip-text">
          Experience with Decentralized Lottery
        </span>
      </h2>
      <div className="flex flex-wrap justify-center mt-10">
        <div className="p-2 w-full lg:w-1/2">
          <img
            src={img45}
            alt="Decentralized File Storage"
            className="rounded-lg shadow-lg"
          />
        </div>
        <div className="pt-12 w-full lg:w-1/2">
          {checklistItems.map((item, index) => (
            <div key={index} className="flex mb-12">
              <div className="text-green-400 mx-6 bg-neutral-900 h-10 w-10 p-2 flex justify-center items-center rounded-full">
                <CheckCircle2 />
              </div>
              <div>
                <h5 className="mt-1 mb-2 text-xl">{item.title}</h5>
                <p className="text-md text-neutral-500">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lottery Section */}
      <div className="mt-20">
        <h2 className="text-3xl sm:text-5xl lg:text-6xl text-center mt-6 tracking-wide">
          Try Your Luck with{" "}
          <span className="bg-gradient-to-r from-purple-500 to-yellow-300 text-transparent bg-clip-text">
            Decentralized Lottery
          </span>
        </h2>
        <p className="text-lg text-center text-neutral-700 max-w-4xl font-semibold mb-10">
          Join the decentralized lottery and stand a chance to win exciting rewards. The process is transparent, fair, and secured using blockchain technology. 
          Here’s how it works:
        </p>
        <div className="w-full bg-white border-4 border-black p-6 rounded-lg shadow-xl max-w-3xl mx-auto">
          <h5 className="text-xl font-semibold text-blue-500 mb-4">How It Works</h5>
          <ul className="list-disc list-inside text-neutral-600">
            <li>Purchase lottery tickets using cryptocurrency.</li>
            <li>All participants are recorded on the blockchain for full transparency.</li>
            <li>The winner is randomly selected using a secure, decentralized algorithm.</li>
            <li>The prize is instantly transferred to the winner’s wallet address.</li>
          </ul>
          <p className="mt-4 text-md text-neutral-500">
            Ready to play? Get your tickets and become the next winner today!
          </p>
        </div>
      </div>
    </div>
  );
};

export default Workflow;
