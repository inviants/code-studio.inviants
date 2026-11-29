import { BookOpen, ArrowUpRight } from "lucide-react";

export default function CourseBook({ book }) {
  if (!book) return null;

  return (
    <section className="mb-10 flex flex-col justify-between gap-5 rounded-xl border border-white/10 bg-[#151515] p-6 md:flex-row md:items-center">
      <div className="flex items-center gap-4">
        <div className="rounded-xl bg-[#F0440A]/10 p-4 text-[#F0440A]">
          <BookOpen size={27} />
        </div>

        <div>
          <p className="text-xs font-bold text-[#F0440A]">
            REFERENCE BOOK
          </p>

          <h3 className="mt-1 font-semibold">
            {book.book_title}
          </h3>

          <p className="mt-1 text-xs text-gray-500">
            {book.book_author}
          </p>
        </div>
      </div>

      <a
        href={book.book_pdf}
        target="_blank"
        rel="noreferrer"
        className="flex items-center justify-center gap-2 rounded-lg bg-white/10 px-5 py-3 text-sm font-semibold transition hover:bg-[#F0440A]"
      >
        Read Book
        <ArrowUpRight size={16} />
      </a>
    </section>
  );
}