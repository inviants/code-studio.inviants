export default function CourseOverview({
  language,
  topics,
}) {
  const notesCount = topics.filter(
    (topic) => topic.class_notes_pdf
  ).length;

  const lecturesCount = topics.filter(
    (topic) => topic.video_url
  ).length;

  return (
    <section className="mb-8 rounded-2xl border border-white/10 bg-[#151515] p-6 md:p-8">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
        <div>
          <p className="mb-2 text-xs font-bold tracking-widest text-[#F0440A]">
            SELECTED COURSE
          </p>

          <h2 className="text-2xl font-bold md:text-3xl">
            {language?.name} Programming
          </h2>

          <p className="mt-2 text-sm text-gray-400">
            Learn {language?.name} from fundamentals to advanced concepts.
          </p>
        </div>

        <div className="flex flex-wrap gap-5 text-sm text-gray-400">
          <div>
            <p className="text-2xl font-bold text-white">
              {topics.length}
            </p>
            <p>Topics</p>
          </div>

          <div>
            <p className="text-2xl font-bold text-white">
              {notesCount}
            </p>
            <p>Notes</p>
          </div>

          <div>
            <p className="text-2xl font-bold text-white">
              {lecturesCount}
            </p>
            <p>Lectures</p>
          </div>
        </div>
      </div>
    </section>
  );
}