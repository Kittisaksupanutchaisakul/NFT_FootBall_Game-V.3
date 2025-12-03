import { NextResponse } from "next/server";
import { ethers } from "ethers";
import { connectDB } from "@/lib/db";
import Player from "@/models/Player";

const COIN_PER_FTT = 500; // 500 Coin = 1 FTT

export async function POST(req) {
  try {
    const body = await req.json();
    const wallet = body.wallet;
    const coinAmount = Number(body.coinAmount);

    if (!wallet || !coinAmount || coinAmount <= 0) {
      return NextResponse.json(
        { success: false, error: "Invalid data" },
        { status: 400 }
      );
    }

    await connectDB();

    const player = await Player.findOne({ wallet });
    if (!player) {
      return NextResponse.json(
        { success: false, error: "Player not found" },
        { status: 404 }
      );
    }

    const currentCoin = Number(player.totalCoin || 0);

    if (currentCoin < coinAmount) {
      return NextResponse.json(
        { success: false, error: "Coin ไม่พอ" },
        { status: 400 }
      );
    }

    // ✅ บังคับหารลงตัวเท่านั้น
    if (coinAmount % COIN_PER_FTT !== 0) {
      return NextResponse.json(
        { success: false, error: `ต้องใช้ Coin เป็นทวีคูณของ ${COIN_PER_FTT}` },
        { status: 400 }
      );
    }

    const fttAmount = coinAmount / COIN_PER_FTT;

    // ✅ เตรียม mint ก่อน (ยังไม่หัก Coin)
    const provider = new ethers.JsonRpcProvider(process.env.SEPOLIA_RPC);
    const signer = new ethers.Wallet(process.env.PRIVATE_KEY, provider);

    const abi = [
      "function mintForFarm(address to, uint256 amount) external",
    ];

    const token = new ethers.Contract(
      process.env.NEXT_PUBLIC_FTT_ADDRESS,
      abi,
      signer
    );

    const tx = await token.mintForFarm(
      wallet,
      ethers.parseEther(fttAmount.toString())
    );

    await tx.wait();

    // ✅ ค่อยหัก Coin หลัง mint สำเร็จจริงเท่านั้น
    player.totalCoin = currentCoin - coinAmount;
    await player.save();

    return NextResponse.json({
      success: true,
      coinLeft: player.totalCoin,
      fttMinted: fttAmount,
      txHash: tx.hash,
    });

  } catch (err) {
    console.error("BUY FTT ERROR:", err);
    return NextResponse.json(
      { success: false, error: "Blockchain error" },
      { status: 500 }
    );
  }
}
