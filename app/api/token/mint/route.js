import { NextResponse } from "next/server";
import { ethers } from "ethers";

export async function POST(req) {
  try {
    const body = await req.json();
    const { wallet, amount } = body;

    if (!wallet || !amount) {
      return NextResponse.json(
        { success: false, error: "Missing wallet or amount" },
        { status: 400 }
      );
    }

    const provider = new ethers.JsonRpcProvider(process.env.SEPOLIA_RPC);
    const signer = new ethers.Wallet(process.env.PRIVATE_KEY, provider);

    const tokenAbi = [
      "function mintForFarm(address to, uint256 amount) external",
    ];

    const token = new ethers.Contract(
      process.env.NEXT_PUBLIC_FTT_ADDRESS,
      tokenAbi,
      signer
    );

    const tx = await token.mintForFarm(
      wallet,
      ethers.parseEther(amount.toString())
    );

    await tx.wait();

    return NextResponse.json({
      success: true,
      txHash: tx.hash,
    });
  } catch (err) {
    console.error("🔥 MINT ERROR:", err);

    return NextResponse.json(
      {
        success: false,
        error: err.message || "Mint failed",
      },
      { status: 500 }
    );
  }
}
