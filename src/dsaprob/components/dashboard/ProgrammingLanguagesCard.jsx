import { Link } from "react-router-dom";
import { Code2, ArrowUpRight } from "lucide-react";

export default function ProgrammingLanguagesCard() {
  const languages = ["Java", "Python", "C", "C++", "JavaScript"];

  return (
    <div className="rounded-xl border border-white/10 bg-[#171717] p-6 transition-all duration-300 hover:border-[#F0440A]/40">

      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <p className="mb-3 text-[11px] font-bold tracking-[1.5px] text-[#F0440A]">
            LEARN & EXPLORE
          </p>

          <h2 className="text-xl font-bold tracking-tight text-white">
            Programming <span className="text-[#F0440A]">&</span> Languages
          </h2>

          <p className="mt-3 text-sm text-gray-400">
            Explore programming languages and build your coding foundation.
          </p>
        </div>

        <Code2 size={24} className="text-[#F0440A]" />
      </div>

      {/* Divider */}
      <div className="my-5 border-t border-white/10" />

      {/* Languages & Button */}
      <div className="flex flex-wrap items-center justify-between gap-5">

        <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
          {languages.map((language) => (
            <span
              key={language}
              className="flex items-center gap-2 text-sm text-gray-400"
            >
              <span className="h-2 w-2 rounded-full bg-[#F0440A]" />
              {language}
            </span>
          ))}
        </div>

        <Link
          to="/code-studio/programming-languages"
          className="inline-flex items-center gap-2 rounded-lg bg-[#F0440A] px-5 py-3 text-xs font-bold text-white transition-all hover:bg-[#d93b08]"
        >
          <Code2 size={15} />
          Explore Languages
          <ArrowUpRight size={16} />
        </Link>

      </div>
    </div>
  );
}