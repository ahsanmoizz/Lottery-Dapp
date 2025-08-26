import { ethers } from 'ethers';
import './ConnectWallet.css';

const contractAddress = '0x697360D648FB123aDb7a33C6b84Ce5292EcAe90F'; // Your deployed contract address
const contractABI = [ /* Your ABI as provided */ ];

let provider;
let signer;
let contract;

const connectWallet = async () => {
  // Check if window.ethereum is available (i.e., MetaMask is installed)
  if (window.ethereum) {
    try {
      // Initialize the provider and signer
      provider = new ethers.providers.Web3Provider(window.ethereum);
      signer = provider.getSigner();

      // Request account access from MetaMask
      await window.ethereum.request({ method: 'eth_requestAccounts' });

      // Create the contract instance
      contract = new ethers.Contract(contractAddress, contractABI, signer);
      console.log('Connected to wallet!');
      
      return { provider, signer, contract };
    } catch (error) {
      console.error('Failed to connect wallet:', error);
    }
  } else {
    console.error('MetaMask not detected. Please install it.');
    alert('Please install MetaMask to connect your wallet.');
  }
};

export default connectWallet;
