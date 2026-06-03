"use client";

import Link from "next/link";
import { useState } from "react";
import { supabase } from "../lib/supabase";

export default function ListCarPage() {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [type, setType] = useState("");
  const [transmission, setTransmission] = useState("");
  const [fuel, setFuel] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  return (
    <main className="min-h-screen bg-slate-900 text-white p-10">
      <Link href="/" className="text-cyan-400 hover:underline">
        ← Back to Home
      </Link>

      <div className="max-w-3xl mx-auto mt-10 bg-slate-800 rounded-2xl p-8">
        <h1 className="text-3xl font-bold mb-2">List Your Car</h1>
        <p className="text-slate-400 mb-6">
          Add your vehicle details so customers can view and request bookings.
        </p>

        <form
          className="grid gap-4"
          onSubmit={async (e) => {
  e.preventDefault();

  let imageUrl = "";

  if (imageFile) {
    const fileName = `${Date.now()}-${imageFile.name}`;

    const { error: uploadError } = await supabase.storage
      .from("car-images")
      .upload(fileName, imageFile);

    if (uploadError) {
      console.log(uploadError);
      return;
    }

    const { data } = supabase.storage
      .from("car-images")
      .getPublicUrl(fileName);

    imageUrl = data.publicUrl;
  }

  const { error } = await supabase.from("cars").insert([
    {
      name,
      type,
      transmission,
      fuel,
      price,
      image: imageUrl,
      description,
    },
  ]);

  if (!error) {
    setSubmitted(true);

    setName("");
    setType("");
    setTransmission("");
    setFuel("");
    setPrice("");
    setDescription("");
    setImageFile(null);
  } else {
    console.log(error);
  }
}}
>
          <input
            type="text"
            placeholder="Car name e.g. Toyota Prado"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="px-4 py-3 rounded-xl bg-slate-900 border border-white/10 outline-none focus:border-cyan-400"
          />

          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="px-4 py-3 rounded-xl bg-slate-900 border border-white/10 outline-none focus:border-cyan-400"
>
            <option>Car Type</option>
            <option>SUV</option>
            <option>Compact</option>
            <option>Sedan</option>
            <option>Van</option>
          </select>

          <select
            value={transmission}
            onChange={(e) => setTransmission(e.target.value)}
            className="px-4 py-3 rounded-xl bg-slate-900 border border-white/10 outline-none focus:border-cyan-400"
>
            <option>Transmission</option>
            <option>Automatic</option>
            <option>Manual</option>
          </select>

          <select
            value={fuel}
            onChange={(e) => setFuel(e.target.value)}
            className="px-4 py-3 rounded-xl bg-slate-900 border border-white/10 outline-none focus:border-cyan-400"
>
            <option>Fuel Type</option>
            <option>Petrol</option>
            <option>Diesel</option>
            <option>Hybrid</option>
            <option>Electric</option>
          </select>

          <input
            type="text"
            placeholder="Price per day e.g. Ksh 5,000/day"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className="px-4 py-3 rounded-xl bg-slate-900 border border-white/10 outline-none focus:border-cyan-400"
          />

          <input
            type="file"
            accept="image/*"
            onChange={(e) => {
              if (e.target.files && e.target.files[0]) {
                setImageFile(e.target.files[0]);
              }
            }}
            className="px-4 py-3 rounded-xl bg-slate-900 border border-white/10 outline-none focus:border-cyan-400"
          />

          <textarea
            rows={4}
            placeholder="Car description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="px-4 py-3 rounded-xl bg-slate-900 border border-white/10 outline-none focus:border-cyan-400"
          ></textarea>

          <button
            type="submit"
            className="mt-2 py-3 rounded-xl bg-cyan-400 text-black font-semibold hover:scale-105 transition"
          >
            Submit Car Listing
          </button>
          {submitted && (
  <p className="text-green-400 text-center font-medium">
    Car listing submitted successfully!
  </p>
)}
        </form>
      </div>
    </main>
  );
}