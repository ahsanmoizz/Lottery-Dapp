import { ethers } from 'ethers';

// Replace this with your contract's ABI and address
const contractAddress = '0x05B3bb917284FfDa50E4274c5cD8490A658a551e'; // Your deployed contract address
const contractABI = [
  {
    "inputs": [],
    "stateMutability": "nonpayable",
    "type": "constructor"
  },
  {
    "inputs": [
      {
        "internalType": "string",
        "name": "_fileHash",
        "type": "string"
      },
      {
        "internalType": "string",
        "name": "_fileName",
        "type": "string"
      },
      {
        "internalType": "string",
        "name": "_fileType",
        "type": "string"
      }
    ],
    "name": "uploadFile",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "uint256",
        "name": "_fileId",
        "type": "uint256"
      }
    ],
    "name": "getFile",
    "outputs": [
      {
        "internalType": "struct DecentralizedFileStorage.File",
        "name": "",
        "type": "tuple",
        "components": [
          {
            "internalType": "string",
            "name": "fileHash",
            "type": "string"
          },
          {
            "internalType": "string",
            "name": "fileName",
            "type": "string"
          },
          {
            "internalType": "string",
            "name": "fileType",
            "type": "string"
          },
          {
            "internalType": "uint256",
            "name": "timestamp",
            "type": "uint256"
          },
          {
            "internalType": "address",
            "name": "owner",
            "type": "address"
          }
        ]
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "uint256",
        "name": "_fileId",
        "type": "uint256"
      }
    ],
    "name": "deleteFile",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "getFileIds",
    "outputs": [
      {
        "internalType": "uint256[]",
        "name": "",
        "type": "uint256[]"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "uint256",
        "name": "_fileId",
        "type": "uint256"
      }
    ],
    "name": "onlyFileOwner",
    "outputs": [],
    "stateMutability": "pure",
    "type": "modifier"
  },
  {
    "inputs": [],
    "name": "owner",
    "outputs": [
      {
        "internalType": "address",
        "name": "",
        "type": "address"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "fileCount",
    "outputs": [
      {
        "internalType": "uint256",
        "name": "",
        "type": "uint256"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "folder",
    "outputs": [
      {
        "internalType": "uint256[]",
        "name": "",
        "type": "uint256[]"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "string",
        "name": "fileHash",
        "type": "string"
      }
    ],
    "name": "fileExists",
    "outputs": [
      {
        "internalType": "bool",
        "name": "",
        "type": "bool"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  }
]

  


let provider;
let signer;
let contract;
const ConnectWallet = async () => {
  // Check if window.ethereum is available (i.e., MetaMask is installed)
  if (window.ethereum) {
    try {
      // Initialize the provider and signer
      provider = new ethers.utils.Web3Provider(window.ethereum);
      signer = provider.getSigner();

      // Request account access from MetaMask
      await window.ethereum.request({ method: 'eth_requestAccounts' });

      // Create the contract instance
      contract = new ethers.Contract(contractAddress, contractABI, signer);
      console.log('Connected to wallet!');
      
      return { provider, signer, contract };
    } catch (error) {
      console.error('Failed to connect wallet:', error);
      alert('Connection failed. Please check the console for details.');
    }
  } else {
    console.error('MetaMask not detected. Please install it.');
    alert('Please install MetaMask to connect your wallet.');
  }
};

export default ConnectWallet;

