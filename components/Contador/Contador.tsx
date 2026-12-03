"use client";

import { useEffect, useState } from "react";

export default function Contador() {
  const [count, setCount] = useState(0);
  const [historico, setHistorico] = useState<number[]>([]);

  useEffect(() => {
    setCount(parseInt(localStorage.getItem("count") || "0"));
  }, []);

  useEffect(() => {
    localStorage.setItem("count", `${count}`);
  }, [count]);

  function getCor() {
    if (count <= 3) return "text-red-600";
    if (count <= 7) return "text-yellow-500";
    return "text-green-600";
  }

  function alterarValor(novo: number) {
    if (novo < 0 || novo > 10) return;
    setCount(novo);
    setHistorico([...historico, novo]);
  }

  return (
    <section className="m-3 rounded-xl bg-blue-300 p-4 text-center">
      <p className={`text-6xl font-bold ${getCor()}`}>{count}</p>

      <div className="mt-4 flex justify-center gap-2">
        <button
          onClick={() => alterarValor(count - 1)}
          className="cursor-pointer rounded bg-white px-4 py-2 font-bold hover:bg-gray-200"
        >
          -
        </button>
        <button
          onClick={() => alterarValor(0)}
          className="cursor-pointer rounded bg-white px-4 py-2 font-bold hover:bg-gray-200"
        >
          Reset
        </button>
        <button
          onClick={() => alterarValor(count + 1)}
          className="cursor-pointer rounded bg-white px-4 py-2 font-bold hover:bg-gray-200"
        >
          +
        </button>
      </div>

      <h3 className="mt-4 font-bold">Histórico</h3>
      <ul className="text-left">
        {historico.map((valor, index) => (
          <li key={index}>{valor}</li>
        ))}
      </ul>
    </section>
  );
}