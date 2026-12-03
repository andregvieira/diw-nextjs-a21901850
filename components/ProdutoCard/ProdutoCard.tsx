import Image from "next/image";
import Link from "next/link";
import { Product } from "@/models/interfaces";

interface ProdutoCardProps {
  produto: Product;
  textoBotao: string;
  onClick: (produto: Product) => void;
}

export default function ProdutoCard({ produto, textoBotao, onClick }: ProdutoCardProps) {
  return (
    <article className="flex flex-col items-center gap-2 rounded-xl bg-white p-4 text-center shadow">
      <Image
        src={`https://deisishop.pw.deisi.ulusofona.pt${produto.image}`}
        alt={produto.title}
        width={120}
        height={120}
      />
      <h3 className="font-bold">{produto.title}</h3>
      <p>{Number(produto.price).toFixed(2)} €</p>
      <div className="flex gap-2">
        <Link
          href={`/produtos/${produto.id}`}
          className="rounded bg-blue-500 px-3 py-1 text-white hover:bg-blue-600"
        >
          +info
        </Link>
        <button
          onClick={() => onClick(produto)}
          className="cursor-pointer rounded bg-green-500 px-3 py-1 text-white hover:bg-green-600"
        >
          {textoBotao}
        </button>
      </div>
    </article>
  );
}