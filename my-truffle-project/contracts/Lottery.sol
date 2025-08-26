// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import {VRFConsumerBaseV2Plus} from "@chainlink/contracts/src/v0.8/vrf/dev/VRFConsumerBaseV2Plus.sol";
import {VRFV2PlusClient} from "@chainlink/contracts/src/v0.8/vrf/dev/libraries/VRFV2PlusClient.sol";

contract Lottery is VRFConsumerBaseV2Plus {
    address private _lotteryOwner;
    bool public started;
    uint256 public LotteryDuration;
    address[] public participants;
    mapping(address => uint256) public participations;

    // Chainlink VRF configuration
    uint256 private s_subscriptionId;
    bytes32 private keyHash;
    uint256[] private randomWords;
    uint256 private requestId;
    uint32 private callbackGasLimit;
    uint16 private requestConfirmations = 3;
    uint32 private numWords = 1;

    address private constant vrfCoordinator = 0x9DdfaCa8183c41ad55329BdeeD9F6A8d53168B1B; // Sepolia VRF Coordinator address
    address public winner; // Stores the lottery winner

    constructor(uint256 subscriptionId, uint32 _callbackGasLimit) VRFConsumerBaseV2Plus(vrfCoordinator) {
        _lotteryOwner = msg.sender;
        s_subscriptionId = subscriptionId;
        callbackGasLimit = _callbackGasLimit; // Set the callback gas limit
        keyHash = 0x787d74caea10b2b357790d5b5247c2f63d1d91572a9846f780606e4d953677ae; // Sepolia Key Hash
    }

    modifier onlyLotteryOwner() {
        require(msg.sender == _lotteryOwner, "Only the lottery owner can call this function");
        _;
    }

    // Function to get the lottery owner
    function lotteryOwner() public view returns (address) {
        return _lotteryOwner;
    }

    // Function to start the lottery
    function startLottery(uint256 duration) public onlyLotteryOwner {
        require(!started, "Lottery already started");
        started = true;
        LotteryDuration = duration + block.timestamp;
    }

    // Function to participate in the lottery
    function participate() public payable {
        require(started, "Lottery not started yet");
        require(msg.value >= 0.001 ether, "Amount should be greater than or equal to 0.001 ether");
        require(block.timestamp < LotteryDuration, "Lottery duration over");
        participations[msg.sender] += msg.value;
        participants.push(msg.sender);
    }

    // Function to get list of participants
    function getParticipants() public view returns (address[] memory) {
        return participants;
    }

    // Function to get the prize pool
    function getPrizePool() public view returns (uint256) {
        return address(this).balance;
    }

    // Request randomness from Chainlink VRF (using Plus version)
    function requestRandomWinner() public onlyLotteryOwner {
        require(started, "Lottery not started yet");
        require(block.timestamp > LotteryDuration, "Lottery duration not over yet");

        VRFV2PlusClient.RandomWordsRequest memory request = VRFV2PlusClient.RandomWordsRequest({
            keyHash: keyHash,
            subId: s_subscriptionId,
            requestConfirmations: requestConfirmations,
            callbackGasLimit: callbackGasLimit,
            numWords: numWords,
            extraArgs: VRFV2PlusClient._argsToBytes(VRFV2PlusClient.ExtraArgsV1({nativePayment: true}))
        });

        requestId = s_vrfCoordinator.requestRandomWords(request);
        emit LotteryRequested(requestId);
    }

    // Callback function to receive the random number and pick a winner
    function fulfillRandomWords(uint256 _requestId, uint256[] calldata _randomWords) internal override {
        require(_requestId == requestId, "Request ID mismatch");

        randomWords = _randomWords;
        uint256 randomIndex = randomWords[0] % participants.length;
        winner = participants[randomIndex];

        // Transfer the prize pool to the winner
        payable(winner).transfer(address(this).balance);

        // Reset the lottery state
        started = false;
        delete participants;
    }

    // Function to get the winner
    function getWinner() public view returns (address) {
        return winner;
    }

    // Event for logging the request
    event LotteryRequested(uint256 requestId);
}
