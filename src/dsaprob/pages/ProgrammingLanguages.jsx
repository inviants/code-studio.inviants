import { useState } from "react";

import { languages } from "../data/programmingLanguages";
import { useLanguageTopics } from "../hooks/useLanguageTopics";

import ProgrammingLanguagesHeader from "../components/programming-languages/ProgrammingLanguagesHeader";
import LanguageSelector from "../components/programming-languages/LanguageSelector";
import CourseCurriculum from "../components/programming-languages/CourseCurriculum";

export default function ProgrammingLanguages() {
  const [selectedLanguage, setSelectedLanguage] = useState(languages[0]);

  const { topics, loading, error } =
    useLanguageTopics(selectedLanguage);

  return (
    <div className="min-h-screen bg-[#0c0c0c] px-5 py-10 text-white md:px-10">
      <div className="mx-auto max-w-7xl">

        <ProgrammingLanguagesHeader />

        <LanguageSelector
          languages={languages}
          selectedLanguage={selectedLanguage.slug}
          onSelect={(slug) => {
            const language = languages.find(
              (item) => item.slug === slug
            );

            if (language) {
              setSelectedLanguage(language);
            }
          }}
        />

        {/* Selected Course */}
        <div className="mb-8 rounded-2xl border border-white/10 bg-[#151515] p-6">
          <p className="text-xs font-bold tracking-widest text-[#F0440A]">
            SELECTED COURSE
          </p>

          <h2 className="mt-2 text-2xl font-bold">
            {selectedLanguage.name} Programming
          </h2>

          <p className="mt-2 text-sm text-gray-400">
            {topics.length} published topics available
          </p>
        </div>

        {/* Curriculum */}
        <CourseCurriculum
          topics={topics}
          loading={loading}
          error={error}
          selectedLanguage={selectedLanguage.slug}
        />

      </div>
    </div>
  );
}