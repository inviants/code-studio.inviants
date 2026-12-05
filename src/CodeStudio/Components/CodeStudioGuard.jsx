import { useEffect, useState } from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { LockKeyhole, Mail, ArrowRight, ShieldCheck } from "lucide-react";

import { useAuth } from "../../context/AuthContext";
import { supabase } from "../../lib/supabase";

function CodeStudioGuard() {
  const { user, loading } = useAuth();
  const location = useLocation();

  const [access, setAccess] = useState({
    checking: true,
    allowed: false,
    error: null,
  });

  useEffect(() => {
    if (loading) return;

    if (!user) {
      setAccess({
        checking: false,
        allowed: false,
        error: null,
      });
      return;
    }

    let active = true;
    let checking = false;

    const checkAccess = async () => {
      if (checking) return;

      checking = true;

      try {
        const { data, error } = await supabase.functions.invoke(
          "verify-code-studio-access"
        );

        if (!active) return;

        if (error || !data?.success) {
          setAccess({
            checking: false,
            allowed: false,
            error: "Unable to verify access. Please try again.",
          });
          return;
        }

        setAccess({
          checking: false,
          allowed: data.allowed === true,
          error: null,
        });
      } catch {
        if (!active) return;

        setAccess({
          checking: false,
          allowed: false,
          error: "Access verification failed. Please try again.",
        });
      } finally {
        checking = false;
      }
    };

    checkAccess();

    const interval = setInterval(checkAccess, 30000);

    return () => {
      active = false;
      clearInterval(interval);
    };
  }, [user?.id, loading]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F8F9FB]">
        <div className="text-center">
          <div className="w-8 h-8 border-[3px] border-gray-200 border-t-black rounded-full animate-spin mx-auto" />
          <p className="mt-4 text-sm text-gray-500">Loading your account...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <Navigate
        to="/code-studio/login"
        replace
        state={{ from: location }}
      />
    );
  }

  if (access.checking) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F8F9FB] px-5">
        <div className="text-center">
          <div className="w-10 h-10 border-[3px] border-gray-200 border-t-black rounded-full animate-spin mx-auto" />
          <p className="mt-5 text-sm font-medium text-gray-600">
            Verifying your access
          </p>
          <p className="mt-1 text-xs text-gray-400">
            Please wait while we check your permissions.
          </p>
        </div>
      </div>
    );
  }

  if (!access.allowed) {
    return (
      <div className="min-h-screen bg-[#F8F9FB] flex items-center justify-center px-5 py-12">
        <div className="w-full max-w-lg">

          {/* Brand */}
          <div className="flex items-center justify-center gap-2 mb-10">
            <div className="w-9 h-9 rounded-xl bg-black flex items-center justify-center">
              <span className="text-white text-lg font-bold">C</span>
            </div>
            <span className="text-lg font-semibold tracking-tight text-gray-900">
              Code Studio
            </span>
          </div>

          {/* Main Card */}
          <div className="bg-white border border-gray-200/80 rounded-3xl p-8 sm:p-10 shadow-[0_12px_50px_rgba(0,0,0,0.04)] text-center">

            {/* Lock Icon */}
            <div className="w-16 h-16 rounded-2xl bg-[#F4F4F2] border border-gray-100 flex items-center justify-center mx-auto mb-7">
              <LockKeyhole size={27} strokeWidth={1.7} className="text-gray-800" />
            </div>

            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-50 border border-amber-100 mb-5">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
              <span className="text-[11px] font-semibold tracking-wide uppercase text-amber-700">
                Access Required
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-gray-950">
              You're almost there.
            </h1>

            <p className="text-sm sm:text-base leading-7 text-gray-500 mt-4 max-w-sm mx-auto">
              Code Studio access is currently not enabled for your account.
              Contact our team to request access and start your coding journey.
            </p>

            {/* User Email */}
            <div className="mt-7 p-4 rounded-xl bg-[#F8F9FB] border border-gray-100 text-left">
              <p className="text-[11px] uppercase tracking-wider font-semibold text-gray-400 mb-1">
                Signed in as
              </p>
              <p className="text-sm font-medium text-gray-800 break-all">
                {user.email}
              </p>
            </div>

            {/* CTA */}
            <a
              href={`mailto:inviants@gmail.com?subject=${encodeURIComponent(
                "Request for Code Studio Access"
              )}&body=${encodeURIComponent(
                `Hello Inviants Team,\n\nI would like to request access to Code Studio.\n\nMy registered email: ${user.email}\n\nPlease enable access for my account.\n\nThank you.`
              )}`}
              className="group mt-7 w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl bg-black text-white text-sm font-semibold hover:bg-gray-800 transition-all duration-200"
            >
              <Mail size={17} />
              Request Access
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-1"
              />
            </a>

            <p className="text-xs text-gray-400 mt-4">
              Please email us using your registered account email.
            </p>

            {access.error && (
              <p className="text-xs text-red-500 mt-4">
                {access.error}
              </p>
            )}

            <button
              onClick={() => window.location.reload()}
              className="mt-6 text-sm font-medium text-gray-500 hover:text-black transition-colors"
            >
              Try checking again
            </button>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-center gap-2 mt-7 text-xs text-gray-400">
            <ShieldCheck size={14} />
            <span>Protected access by Inviants</span>
          </div>

        </div>
      </div>
    );
  }

  return <Outlet />;
}

export default CodeStudioGuard;