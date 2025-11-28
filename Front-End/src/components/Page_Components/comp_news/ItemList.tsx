import SingleItem from "./SingleItem";
import type { noticeType } from "@/types/notice";

export default function NewsList({ items }: { items: noticeType[] }) {
  if (!items.length)
    return <p className="text-gray-600 text-center">Nenhuma notícia encontrada.</p>;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 items-center w-full gap-5 mt-3">
      {items.map((currObj) => (
        <SingleItem {...currObj} key={currObj._id} />
      ))}
    </div>
  );
}
