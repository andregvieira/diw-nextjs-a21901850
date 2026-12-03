"use client";

import { useEffect, useState } from "react";
import useSWR from "swr";
import ProdutoCard from "@/components/ProdutoCard/ProdutoCard";
import { Product } from "@/models/interfaces";

const fetcher = async (url: string) => {
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`Erro ${res.status}: ${res.statusText}`);
  }
  return res.json();
};

export default function ProdutosPage() {
  const [search, setSearch] = useState("");
  const [filteredData, setFilteredData] = useState<Product[]>([]);
  const [ordem, setOrdem] = useState("nome-asc");
  const [cart, setCart] = useState<Product[]>([]);
  const [estudante, setEstudante] = useState(false);
  const [cupao, setCupao] = useState("");
  const [nome, setNome] = useState("");
  const [resposta, setResposta] = useState("");

  const { data, error, isLoading } = useSWR<Product[]>(
    "https://deisishop.pw.deisi.ulusofona.pt/products",
    fetcher,
  );

  useEffect(() => {
    if (!data) return;

    const lista = data.filter((produto) =>
      produto.title.toLowerCase().includes(search.toLowerCase()),
    );

    if (ordem === "nome-asc") lista.sort((a, b) => a.title.localeCompare(b.title));
    if (ordem === "nome-desc") lista.sort((a, b) => b.title.localeCompare(a.title));
    if (ordem === "preco-asc") lista.sort((a, b) => Number(a.price) - Number(b.price));
    if (ordem === "preco-desc") lista.sort((a, b) => Number(b.price) - Number(a.price));

    setFilteredData(lista);
  }, [search, ordem, data]);

  useEffect(() => {
    setCart(JSON.parse(localStorage.getItem("cart") || "[]"));
  }, []);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  function adicionarAoCart(produto: Product) {
    setCart([...cart, produto]);
  }

  function removerDoCart(produto: Product) {
    const indice = cart.findIndex((p) => p.id === produto.id);
    setCart(cart.filter((_, i) => i !== indice));
  }

  const total = cart.reduce((soma, produto) => soma + Number(produto.price), 0);

  function buy() {
    fetch("https://deisishop.pw.deisi.ulusofona.pt/buy", {
      method: "POST",
      body: JSON.stringify({
        products: cart.map((product) => product.id),
        name: nome,
        student: estudante,
        coupon: cupao,
      }),
      headers: {
        "Content-Type": "application/json",
      },
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error(response.statusText);
        }
        return response.json();
      })
      .then((response) => {
        setCart([]);
        setResposta(
          `${response.message} Valor final: ${response.totalCost} €. Referência: ${response.reference}`,
        );
      })
      .catch(() => {
        console.log("error ao comprar");
        setResposta("Erro ao comprar.");
      });
  }

  if (error) return <p>Erro ao carregar os produtos.</p>;
  if (isLoading) return <p>A carregar...</p>;
  if (!data) return <p>Não há produtos.</p>;

  return (
    <>
      <h2>DEISI Shop</h2>

      <div className="mt-4 flex flex-wrap gap-2">
        <input
          type="text"
          placeholder="Pesquisar produto..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="rounded bg-white px-3 py-2"
        />
        <select
          value={ordem}
          onChange={(e) => setOrdem(e.target.value)}
          className="rounded bg-white px-3 py-2"
        >
          <option value="nome-asc">Nome (A-Z)</option>
          <option value="nome-desc">Nome (Z-A)</option>
          <option value="preco-asc">Preço (crescente)</option>
          <option value="preco-desc">Preço (decrescente)</option>
        </select>
      </div>

      <section className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {filteredData.map((produto) => (
          <ProdutoCard
            key={produto.id}
            produto={produto}
            textoBotao="+ Carrinho"
            onClick={adicionarAoCart}
          />
        ))}
      </section>

      <h2 className="mt-8">Carrinho</h2>

      <section className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {cart.map((produto, index) => (
          <ProdutoCard
            key={index}
            produto={produto}
            textoBotao="- Remover"
            onClick={removerDoCart}
          />
        ))}
      </section>

      <p className="mt-4 font-bold">Total: {total.toFixed(2)} €</p>

      <div className="mt-4 flex flex-col gap-2">
        <input
          type="text"
          placeholder="O seu nome"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          className="rounded bg-white px-3 py-2"
        />
        <label>
          <input
            type="checkbox"
            checked={estudante}
            onChange={(e) => setEstudante(e.target.checked)}
          />{" "}
          Estudante DEISI
        </label>
        <input
          type="text"
          placeholder="Cupão de desconto"
          value={cupao}
          onChange={(e) => setCupao(e.target.value)}
          className="rounded bg-white px-3 py-2"
        />
        <button
          onClick={buy}
          className="cursor-pointer rounded bg-green-500 px-4 py-2 font-bold text-white hover:bg-green-600"
        >
          Comprar
        </button>
        {resposta && <p>{resposta}</p>}
      </div>
    </>
  );
}