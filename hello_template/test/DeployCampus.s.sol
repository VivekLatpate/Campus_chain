// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import {Script} from "forge-std/Script.sol";
import {CampusIdentity} from "../src/CampusIdentity.sol";
import {CertificateSystem} from "../src/CertificateSystem.sol";

contract DeployCampus is Script {
    function run() external {
        // Retrieve the private key from the environment or Anvil's first account
        uint256 deployerPrivateKey = 0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80;

        vm.startBroadcast(deployerPrivateKey);

        // Deploy the Identity Contract
        CampusIdentity identity = new CampusIdentity();
        
        // Deploy the Certificate Contract
        CertificateSystem certSystem = new CertificateSystem();

        vm.stopBroadcast();
    }
}