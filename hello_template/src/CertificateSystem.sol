// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

// Fix: Named imports
import {ERC721URIStorage} from "@openzeppelin/contracts/token/ERC721/extensions/ERC721URIStorage.sol";
import {ERC721} from "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import {Ownable} from "@openzeppelin/contracts/access/Ownable.sol";

contract CertificateSystem is ERC721URIStorage, Ownable {
    uint256 private _nextTokenId;
    mapping(address => bool) public authorizedTeachers;
    mapping(uint256 => bool) public isRevoked;

    constructor() ERC721("Campus Certificate", "CERT") Ownable(msg.sender) {}

    modifier onlyAuthorized() {
        require(msg.sender == owner() || authorizedTeachers[msg.sender], "Not authorized");
        _;
    }

    function addTeacher(address teacher) public onlyOwner {
        authorizedTeachers[teacher] = true;
    }

    function issueCertificate(address student, string memory ipfsHash) public onlyAuthorized {
        uint256 tokenId = _nextTokenId++;
        _safeMint(student, tokenId);
        _setTokenURI(tokenId, ipfsHash);
    }

    function revokeCertificate(uint256 tokenId) public onlyAuthorized {
        isRevoked[tokenId] = true;
    }
}