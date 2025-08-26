import React from "react";
import video1 from "../images/imge1.jpg.jpg";
import video2 from "../images/imge2.jpg.jpg";

const HeroSection = () => {
  return (
    <div
      className="flex flex-col items-center mt-6 lg:mt-20 py-12"
      style={{
        background: "linear-gradient(to bottom, #ff99cc, #ffe6f2)", // Pink gradient background
      }}
    >
      <h1 className="text-5xl sm:text-8xl text-center tracking-wide font-bold cartoon-text text-black">
        Lottery{" "}
        <span className="text-white bg-black px-2 py-1 rounded-md">
          Dapp
        </span>
      </h1>
      <p className="mt-10 text-lg text-center text-neutral-800 max-w-4xl font-semibold">
        Participate and Test your luck with our Lottery Dapp.
      </p>
      <div className="flex justify-center my-10">
        <a
          href="#"
          className="bg-black text-white py-3 px-6 mx-3 rounded-full shadow-lg hover:scale-105 transition transform hover:shadow-xl font-bold"
        >
          License
        </a>
        <a
          href="#"
          className="py-3 px-6 mx-3 rounded-full border-4 border-black text-black hover:bg-black hover:text-white shadow-lg hover:scale-105 transition transform font-bold"
        >
          Documentation
        </a>
      </div>
      <div className="flex mt-10 justify-center gap-4">
        <img
          
          
          
          className="rounded-xl w-1/2 border-4 border-black shadow-2xl mx-2 hover:scale-105 transition transform"
          src={video1}
        />
          <img
          
          
          
          className="rounded-xl w-1/2 border-4 border-black shadow-2xl mx-2 hover:scale-105 transition transform"
          src={video2}
        />
      </div>
    </div>
  );
};

export default HeroSection;
