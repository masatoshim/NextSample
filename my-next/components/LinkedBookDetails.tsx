import Link from "next/link";
import BookDetails from "./BookDetails";
import type { Book } from "@/lib/types";

type BookDetailsType = {
  index: number,
  book: Book,
};

export default function LinkedBookDetails({ index, book }: BookDetailsType) {
  // BookDetailsコンポーネントにリンクを付与
  return (
    <Link href={`/edit/${book.id}`}>
      <div className="hover:bg-green-50">
        <BookDetails index={index} book={book} />
      </div>
    </Link>
  )
}