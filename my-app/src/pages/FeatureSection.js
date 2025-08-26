import React from "react";

const features = [
  {
    icon: "🎟️",
    text: "Decentralized Lottery",
    description: "Join a transparent, decentralized lottery where every transaction is recorded on the blockchain for verifiable fairness.",
  },
  {
    icon: "⚡",
    text: "Instant Rewards",
    description: "Get instant rewards through smart contracts once the lottery is drawn, ensuring secure and efficient prize distribution.",
  },
  {
    icon: "🔒",
    text: "End-to-End Encryption",
    description: "Every entry and transaction is securely encrypted, ensuring that only authorized participants can join the lottery.",
  },
  {
    icon: "🌍",
    text: "Global Accessibility",
    description: "Access and participate in the lottery from anywhere around the world, with no borders or centralized control.",
  },
  {
    icon: "💸",
    text: "Low Fees",
    description: "With blockchain technology, we eliminate intermediaries, reducing the cost and ensuring low transaction fees for participants.",
  },
  {
    icon: "🛡️",
    text: "Fairness & Transparency",
    description: "The lottery process is fully transparent, allowing participants to verify all entries and results directly on the blockchain.",
  },
];

const FeatureSection = () => {
  return (
    <div className="relative mt-20 border-b border-neutral-800 min-h-[800px] bg-gradient-to-b from-blue-500 to-purple-700">
      <div className="text-center">
        <span className="bg-neutral-900 text-blue-500 rounded-full h-6 text-sm font-medium px-2 py-1 uppercase">
          Features
        </span>
        <h2 className="text-3xl sm:text-5xl lg:text-6xl mt-10 lg:mt-20 tracking-wide text-white">
          Secure your{" "}
          <span className="bg-gradient-to-r from-yellow-400 to-red-500 text-transparent bg-clip-text">
            Lottery Participation
          </span>
        </h2>
      </div>

      <div className="flex flex-wrap mt-10 lg:mt-20">
        {features.map((feature, index) => (
          <div key={index} className="w-full sm:w-1/2 lg:w-1/3 px-4">
            <div className="flex p-6 bg-white rounded-lg shadow-xl">
              <div className="flex mx-6 h-14 w-14 p-2 bg-neutral-900 text-blue-700 justify-center items-center rounded-full">
                {feature.icon}
              </div>
              <div>
                <h5 className="mt-1 mb-2 text-xl font-semibold text-black">{feature.text}</h5>
                <p className="text-md text-neutral-600">{feature.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FeatureSection;
