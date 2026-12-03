"use client";

import { useEffect, useState } from "react";

interface ContadorPersonalizadoProps {
  title: string;
}

export default function ContadorPersonalizado({ title }: ContadorPersonalizadoProps) {
  const [likes, setLikes] = useState(0);

  useEffect(() => {
    setLikes(parseInt(localStorage.getItem(title) || "0"));
  }, [title]);

  useEffect(() => {
    localStorage.setItem(title, `${likes}`);
  }, [likes, title]);

  return (
    <button
      onClick={() => setLikes((prev) => prev + 1)}
      className="cursor-pointer rounded-full bg-pink-100 px-4 py-1 hover:bg-pink-200"
    >
      ❤️ {likes}
    </button>
  );
}