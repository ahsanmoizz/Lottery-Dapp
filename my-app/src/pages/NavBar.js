import React, { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import { Link } from "react-router-dom";
import ConnectWallet from "./ConnectWallet";
import logo1 from "../images/logo1.png";

function Navbar() {
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  const navItems = [
    { label: "Owner", href: "/Owner" },
    { label: "Start", href: "/Start" },
    { label: "Participate", href: "/Participate" },
    { label: "ParticipantsList", href: "/ParticipantsList" },
    { label: "Winner", href: "/Winner" },
    { label: "RequestRandomWinner", href: "/RequestRandomWinner" },
    { label: "PrizePool", href: "/PrizePool" },
  ];

  const toggleNavbar = () => {
    setMobileDrawerOpen(!mobileDrawerOpen);
  };

  const handleConnectWallet = async () => {
    const walletDetails = await ConnectWallet();
    if (walletDetails) {
      alert("Wallet connected successfully!");
    }
  };

  return (
    <nav className="navbar sticky top-0 z-50 py-4 backdrop-blur-lg bg-pink-300 border-b-4 border-black">
      <div className="container flex justify-between items-center px-4 mx-auto">
        <div className="flex items-center">
          <img className="h-12 w-12 mr-3" src={logo1} alt="logo" />
          <span className="text-3xl font-bold tracking-tight cartoon-text text-black">
            Web3Revolution
          </span>
        </div>
        <ul className="nav-links hidden lg:flex space-x-8">
          {navItems.map((item, index) => (
            <li key={index}>
              <Link
                to={item.href}
                className="text-black font-bold hover:text-white hover:bg-black px-3 py-2 rounded transition"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="hidden lg:flex space-x-4">
          <button
            onClick={handleConnectWallet}
            className="bg-black text-white py-2 px-4 rounded-full shadow-lg hover:scale-105 transform transition font-bold"
          >
            Connect Wallet
          </button>
        </div>
        <button className="lg:hidden text-black" onClick={toggleNavbar}>
          {mobileDrawerOpen ? <FaTimes size={28} /> : <FaBars size={28} />}
        </button>
      </div>
      {mobileDrawerOpen && (
        <div className="lg:hidden flex flex-col mt-4 space-y-4 bg-white p-4 rounded-lg shadow-lg border border-black">
          {navItems.map((item, index) => (
            <Link
              key={index}
              to={item.href}
              className="block px-4 py-2 text-black font-bold rounded hover:bg-black hover:text-white transition"
              onClick={() => setMobileDrawerOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <button
            onClick={handleConnectWallet}
            className="bg-black text-white py-2 px-4 rounded-full shadow-lg hover:scale-105 transform transition font-bold"
          >
            Connect Wallet
          </button>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
