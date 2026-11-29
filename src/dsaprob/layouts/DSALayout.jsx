import { useState } from "react";
import { Outlet } from "react-router-dom";

import Navbar from "../components/navbar/Navbar";
import Sidebar from "../components/sidebar/Sidebar";

import { useProblems } from "../hooks/useProblems";

function DSALayout() {
  const [mobileMenu, setMobileMenu] = useState(false);

  const { problems } = useProblems();

  // Extract unique topics
  const topics = [
    ...new Map(
      problems
        .filter((problem) => problem.topic)
        .flatMap((problem) =>
          problem.topic.split(",").map((name) => name.trim())
        )
        .filter(Boolean)
        .map((name) => [name.toLowerCase(), { name }])
    ).values(),
  ];

  return (
    <div className="min-h-screen bg-[#F7F7F5] text-[#101010] transition-colors dark:bg-[#111111] dark:text-white">

      {/* NAVBAR */}
      <Navbar
        mobileMenu={mobileMenu}
        setMobileMenu={setMobileMenu}
      />

      {/* SIDEBAR */}
      <Sidebar
        mobileMenu={mobileMenu}
        setMobileMenu={setMobileMenu}
      />

      {/* MAIN CONTENT */}
      <main className="min-h-screen pt-16 transition-all duration-300 lg:pl-[260px]">
        <div className="min-h-[calc(100vh-64px)]">
          <Outlet
            context={{
              topics,
              totalTopics: topics.length,
            }}
          />
        </div>
      </main>

    </div>
  );
}

export default DSALayout;