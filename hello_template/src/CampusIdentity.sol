// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

// Fix: Use "Named Imports" to silence the import warnings
import {ERC721URIStorage} from "@openzeppelin/contracts/token/ERC721/extensions/ERC721URIStorage.sol";
import {ERC721} from "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import {Ownable} from "@openzeppelin/contracts/access/Ownable.sol";

// Fix: Inherit from ERC721URIStorage to enable metadata storage
contract CampusIdentity is ERC721URIStorage, Ownable {
    uint256 private _nextTokenId;

    constructor() ERC721("Campus Student ID", "CSID") Ownable(msg.sender) {}

    // Fix: Changed function name to 'issueId' (mixedCase) to silence warning
    function issueId(address student, string memory metadataURI) public onlyOwner {
        uint256 tokenId = _nextTokenId++;
        _safeMint(student, tokenId);
        
        // Fix: Actually store the IPFS link!
        _setTokenURI(tokenId, metadataURI);
    }

    // THE SOULBOUND LOGIC: Prevent all transfers
    // Note: We need to override from ERC721URIStorage now
    function _update(address to, uint256 tokenId, address auth) internal override(ERC721) returns (address) {
        address from = _ownerOf(tokenId);
        
        // Allow minting (from address(0)), but block all other transfers
        if (from != address(0) && to != address(0)) {
            revert("This ID is Soulbound and cannot be transferred.");
        }
        
        return super._update(to, tokenId, auth);
    }

    // Required override for ERC721URIStorage
    function tokenURI(uint256 tokenId) public view override(ERC721URIStorage) returns (string memory) {
        return super.tokenURI(tokenId);
    }
    
    // Required override for ERC721URIStorage
    function supportsInterface(bytes4 interfaceId) public view override(ERC721URIStorage) returns (bool) {
        return super.supportsInterface(interfaceId);
    }
}