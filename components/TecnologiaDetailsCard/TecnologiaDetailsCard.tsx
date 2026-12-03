import Image from "next/image";
import ContadorPersonalizado from "@/components/ContadorPersonalizado/ContadorPersonalizado";

interface TecnologiaDetailsCardProps {
  title: string;
  image: string;
  description: string;
  rating: number;
}

export default function TecnologiaDetailsCard({
  title,
  image,
  description,
  rating,
}: TecnologiaDetailsCardProps) {
  return (
    <article className="m-3 flex flex-col items-center gap-3 rounded-xl bg-white p-6 text-center shadow">
      <Image src={`/tecnologias/${image}`} alt={`Logótipo de ${title}`} width={128} height={128} />
      <h2>{title}</h2>
      <p>{description}</p>
      <p className="text-2xl text-yellow-500">
        {"★".repeat(rating)}
        {"☆".repeat(5 - rating)}
      </p>
      <ContadorPersonalizado title={title} />
    </article>
  );
}