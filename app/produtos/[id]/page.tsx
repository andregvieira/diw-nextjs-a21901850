"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import useSWR from "swr";
import ProdutoDetalhe from "@/components/ProdutoDetalhe/ProdutoDetalhe";
import { Product } from "@/models/interfaces";

const fetcher = async (url: string) => {
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`Erro ${res.status}: ${res.statusText}`);
  }
  return res.json();
};

export default function ProdutoPage() {
  const params = useParams();
  const url = `https://deisishop.pw.deisi.ulusofona.pt/products/${params.id}`;

  const { data, error, isLoading } = useSWR<Product>(url, fetcher);

  if (error) return <p>Erro ao carregar o produto.</p>;
  if (isLoading) return <p>A carregar...</p>;
  if (!data) return <p>Produto inexistente.</p>;

  return (
    <>
      <ProdutoDetalhe produto={data} />
      <Link
        href="/produtos"
        className="rounded bg-blue-500 px-3 py-2 text-white hover:bg-blue-600"
      >
        ← Voltar aos produtos
      </Link>
    </>
  );
}