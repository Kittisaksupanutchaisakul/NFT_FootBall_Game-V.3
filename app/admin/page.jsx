"use client";
import { useState } from "react";

export default function AdminPage() {
  const [id, setId] = useState("");
  const [name, setName] = useState("");
  const [league, setLeague] = useState("");
  const [club, setClub] = useState("");
  const [position, setPosition] = useState("");
  const [rating, setRating] = useState("");
  const [rarity, setRarity] = useState("");
  const [minStamina, setMinStamina] = useState("");
  const [maxStamina, setMaxStamina] = useState("");
  const [packs, setPacks] = useState([]);
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);

  const togglePack = (pack) => {
    setPacks(prev =>
      prev.includes(pack)
        ? prev.filter(p => p !== pack)
        : [...prev, pack]
    );
  };

  const addPlayer = async () => {
    if (
      !id || !name || !league || !club || !position ||
      !rating || !rarity || !minStamina || !maxStamina || !image
    ) {
      alert("กรุณากรอกข้อมูลให้ครบ");
      return;
    }

    const formData = new FormData();
    formData.append("id", id);
    formData.append("name", name);
    formData.append("league", league);
    formData.append("club", club);
    formData.append("position", position);
    formData.append("rating", rating);
    formData.append("rarity", rarity);
    formData.append("minStamina", minStamina);
    formData.append("maxStamina", maxStamina);
    formData.append("packs", JSON.stringify(packs));
    formData.append("image", image);

    const res = await fetch("/api/admin", {
      method: "POST",
      body: formData,
    });

    const data = await res.json();

    if (res.ok) {
      alert("✅ เพิ่มนักเตะสำเร็จแล้ว");
      setId("");
      setName("");
      setPosition("");
      setRating("");
      setMinStamina("");
      setMaxStamina("");
      setPacks([]);
      setImage(null);
      setPreview(null);
    } else {
      alert(data.error || "❌ เพิ่มนักเตะไม่สำเร็จ");
    }
  };

  return (
    <div style={{ padding: 40 }}>
      <h1>ADMIN เพิ่มนักเตะ (รูปแบบเดียวกับ MongoDB เดิม)</h1>

      <input placeholder="ID (เช่น 130)" value={id}
        onChange={e => setId(e.target.value)} />

      <input placeholder="Name" value={name}
        onChange={e => setName(e.target.value)} />

      <input placeholder="League" value={league}
        onChange={e => setLeague(e.target.value)} />

      <input placeholder="Club" value={club}
        onChange={e => setClub(e.target.value)} />

      <input placeholder="Position (DF, FW)" value={position}
        onChange={e => setPosition(e.target.value)} />

      <input type="number" placeholder="Rating" value={rating}
        onChange={e => setRating(e.target.value)} />

      <select value={rarity} onChange={e => setRarity(e.target.value)}>
      <option value="">-- เลือก Rarity --</option>
        <option value="Common">Common</option>
        <option value="Rare">Rare</option>
        <option value="Epic">Epic</option>
        <option value="Legendary">Legendary</option>
      </select>

      <input type="number" placeholder="Min Stamina" value={minStamina}
        onChange={e => setMinStamina(e.target.value)} />

      <input type="number" placeholder="Max Stamina" value={maxStamina}
        onChange={e => setMaxStamina(e.target.value)} />

      <div>
        <b>เลือก Pack:</b><br />
        {["Bronze Pack", "Silver Pack", "Gold Pack"].map(pack => (
          <label key={pack} style={{ marginRight: 10 }}>
            <input
              type="checkbox"
              checked={packs.includes(pack)}
              onChange={() => togglePack(pack)}
            /> {pack}
          </label>
        ))}
      </div>

      <input
        type="file"
        accept="image/*"
        onChange={(e) => {
          const file = e.target.files[0];
          setImage(file);
          if (file) setPreview(URL.createObjectURL(file));
        }}
      />

      {preview && <img src={preview} width={120} />}

      <br /><br />
      <button onClick={addPlayer}>✅ เพิ่มนักเตะ</button>
    </div>
  );
}
