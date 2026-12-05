import { Route } from "react-router-dom";

import DSALayout from "./layouts/DSALayout";
import Dashboard from "./pages/Dashboard";
import Problems from "./pages/Problems";
import ProblemWorkspace from "./pages/ProblemWorkspace";
import Submissions from "./pages/Submissions";
import Leaderboard from "./pages/Leaderboard";
import ProgrammingLanguages from "./pages/ProgrammingLanguages";

import CodeStudioProvider from "./CodeStudioProvider";
import CodeStudioGuard from "../CodeStudio/Components/CodeStudioGuard";

import Login from "../Pages/auth/Login";
import Signup from "../Pages/auth/Signup";
import Profile from "./pages/profile";

export function getDSARoutes() {
  return (
    <Route
      path="/code-studio"
      element={
        <CodeStudioProvider>
          <DSALayout />
        </CodeStudioProvider>
      }
    >
      {/* PUBLIC ROUTES */}
      <Route path="login" element={<Login />} />
      <Route path="signup" element={<Signup />} />

      {/* PROTECTED ROUTES */}
      <Route
        element={
          <CodeStudioGuard />
        }
      >
        <Route index element={<Dashboard />} />

        <Route path="problems" element={<Problems />} />
        <Route path="problems/:slug" element={<ProblemWorkspace />} />
        <Route path="submissions" element={<Submissions />} />
        <Route path="leaderboard" element={<Leaderboard />} />

        <Route
          path="programming-languages"
          element={<ProgrammingLanguages />}
        />

        <Route path="profile" element={<Profile />} />
      </Route>
    </Route>
  );
}