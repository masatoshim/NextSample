'use client';

import { useRouter } from "next/navigation";
import { type FormEvent, useRef } from "react";
import type { LayoutProps } from '@/lib/types';

// 「/books/keyword」配下に適用されるレイアウト
export default function BooksLayout({ children }: LayoutProps) {
  const router = useRouter();
  const txtkeyword = useRef<HTMLInputElement>(null);
  // 検索ボタンクリック時に「/books/keyword」へリダイレクト
  const handleSearch = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    router.push(`/books/${txtkeyword.current?.value ?? ""}`);
  }

  return (
    <>
      <form className="mt-2 mb-4" onSubmit={handleSearch}>
        <input type="text" ref={txtkeyword}
          className="bg-gray-100 text-black border border-gray-600 rounded mr-2 px-2 py-2 forcus:bg-while forcus:outline-none forcus:border-red-500" />
        <button type="submit"
          className="bg-blue-600 text-while rounded px-4 py-2 hover:bg-blue-500">
          検索</button>
      </form>
      <hr />
      { children }
    </>
  );
};