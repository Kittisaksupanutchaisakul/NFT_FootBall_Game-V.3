import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import MasterPlayer from "@/models/MasterPlayer";
import fs from "fs";
import path from "path";

export async function POST(req) {
  try {
    await connectDB();

    const formData = await req.formData();

    const id = Number(formData.get("id"));
    const name = formData.get("name");
    const league = formData.get("league");
    const club = formData.get("club");
    const position = formData.get("position");
    const rating = Number(formData.get("rating"));
    const rarity = formData.get("rarity");
    const minStamina = Number(formData.get("minStamina"));
    const maxStamina = Number(formData.get("maxStamina"));
    const packs = JSON.parse(formData.get("packs") || "[]");
    const image = formData.get("image");

    if (
      !id || !name || !league || !club || !position ||
      !rating || !rarity || !minStamina || !maxStamina || !image
    ) {
      return NextResponse.json(
        { error: "ข้อมูลไม่ครบ" },
        { status: 400 }
      );
    }

  
    const bytes = await image.arrayBuffer();
    const buffer = Buffer.from(bytes);

    const uploadDir = path.join(process.cwd(), "public/players");
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }

    const filename = `${id}.png`; 
    const filepath = path.join(uploadDir, filename);
    fs.writeFileSync(filepath, buffer);

    const imageUrl = `/players/${filename}`;

    const newPlayer = await MasterPlayer.findOneAndUpdate(
      { id },
      {
        id,
        name,
        league,
        club,
        position,
        rating,
        rarity,
        minStamina,
        maxStamina,
        image: imageUrl,
        packs
      },
      { upsert: true, new: true }
    );

    return NextResponse.json({
      success: true,
      player: newPlayer,
    });

  } catch (err) {
    console.error("❌ ADD PLAYER ERROR:", err);
    return NextResponse.json(
      { error: err.message },
      { status: 500 }
    );
  }
}
