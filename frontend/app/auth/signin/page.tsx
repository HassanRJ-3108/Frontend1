"use client";

import { useRedirectIfAuthenticated } from "@/hooks/useAuth";
import { SignInForm } from "@/components/auth/SignInForm";

export default function SignInPage() {
  useRedirectIfAuthenticated();

  return (
    <div className="min-h-screen pt-16 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
        <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-purple-500/20 blur-[100px] animate-pulse" />
        <div className="absolute top-[40%] -right-[10%] w-[40%] h-[40%] rounded-full bg-indigo-500/20 blur-[100px] animate-pulse delay-1000" />
      </div>

      <div className="w-full max-w-md relative z-10">
        <div className="glass rounded-2xl shadow-2xl p-8 border-t border-white/50">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-gradient-to-tr from-purple-500 to-indigo-500 rounded-2xl mx-auto mb-6 flex items-center justify-center shadow-lg transform -rotate-6">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
              </svg>
            </div>
            <h1 className="text-3xl font-black gradient-text mb-2">
              Welcome Back
            </h1>
            <p className="text-zinc-600 dark:text-zinc-300">
              Sign in to continue your journey
            </p>
          </div>
          <SignInForm />
        </div>

        <p className="text-center mt-8 text-sm text-zinc-500 dark:text-zinc-400">
          Secure, simple, and productive.
        </p>
      </div>
    </div>
  );
}
