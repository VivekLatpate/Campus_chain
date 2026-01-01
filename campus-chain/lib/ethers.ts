import { ethers } from "ethers";

declare global {
  interface Window {
    ethereum?: any;
  }
}

export const getSigner = async () => {
  if (!window.ethereum) {
    throw new Error("MetaMask not installed");
  }

  const provider = new ethers.BrowserProvider(window.ethereum);
  await provider.send("eth_requestAccounts", []);
  return await provider.getSigner();
};
