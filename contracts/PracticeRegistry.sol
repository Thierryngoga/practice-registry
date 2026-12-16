// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract PracticeRegistry {
    mapping(bytes32 => address) public issuerOf;

    event Registered(bytes32 indexed recordHash, address indexed issuer);

    function register(bytes32 recordHash) external {
        require(recordHash != bytes32(0), "Empty hash");
        require(issuerOf[recordHash] == address(0), "Already registered");
        issuerOf[recordHash] = msg.sender;
        emit Registered(recordHash, msg.sender);
    }
}
