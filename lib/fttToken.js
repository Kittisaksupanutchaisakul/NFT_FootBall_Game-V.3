import { ethers } from "ethers";

const ABI = [
  "function balanceOf(address) view returns (uint256)",
  "function burn(uint256 amount)"
];

export async function getFTTContract() {
  const provider = new ethers.BrowserProvider(window.ethereum);
  const signer = await provider.getSigner();

  return new ethers.Contract(
    process.env.NEXT_PUBLIC_FTT_ADDRESS,
    ABI,
    signer
  );
}
