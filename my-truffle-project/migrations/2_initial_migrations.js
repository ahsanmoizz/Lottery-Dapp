
const Lottery = artifacts.require("Lottery");

module.exports = async function (deployer, network, accounts) {
  // Replace this with your actual subscription ID from Chainlink VRF Subscription Manager
  const subscriptionId = "49862763372725074891409232136496049260146434832569642886522467834977763215184"; 

  // Define the callbackGasLimit value (adjust as needed)
  const callbackGasLimit = 500000; // Set to a safe value for the VRF callback

  // Deploy the Lottery contract
  await deployer.deploy(Lottery, subscriptionId, callbackGasLimit);

  const lotteryInstance = await Lottery.deployed();

  console.log("Lottery Contract deployed at address:", lotteryInstance.address);

  // Optional: Log the owner of the contract
  const owner = await lotteryInstance.owner();
  console.log("Owner of the contract is:", owner);
};
 


const UserRegistration = artifacts.require("UserRegistration");
const MultiAssetWallet = artifacts.require("MultiAssetWallet");

module.exports = async function (deployer) {
  const walletInstance = await MultiAssetWallet.deployed();

  // Deploy UserRegistration and link it to wallet
  await deployer.deploy(UserRegistration, walletInstance.address);
  const registration = await UserRegistration.deployed();

  // Link UserRegistration to MultiAssetWallet
  await walletInstance.setRegistrationContract(registration.address);

  console.log("✅ UserRegistration deployed at:", registration.address);
  console.log("🔗 Registration linked to MultiAssetWallet");
};
