"use client";

import { useRedirectIfAuthenticated } from "@/hooks/useAuth";
import { SignUpForm } from "@/components/auth/SignUpForm";

export default function SignUpPage() {
  useRedirectIfAuthenticated();

  return (
    <div className="min-h-screen pt-16 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
        <div className="absolute -top-[10%] -right-[10%] w-[50%] h-[50%] rounded-full bg-pink-500/20 blur-[100px] animate-pulse" />
        <div className="absolute bottom-[10%] -left-[10%] w-[40%] h-[40%] rounded-full bg-purple-500/20 blur-[100px] animate-pulse delay-700" />
      </div>

      <div className="w-full max-w-md relative z-10">
        <div className="glass rounded-2xl shadow-2xl p-8 border-t border-white/50">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-gradient-to-tr from-pink-500 to-purple-500 rounded-2xl mx-auto mb-6 flex items-center justify-center shadow-lg transform rotate-6">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
              </svg>
            </div>
            <h1 className="text-3xl font-black gradient-text mb-2">
              Create Account
            </h1>
            <p className="text-zinc-600 dark:text-zinc-300">
              Start organizing your life today
            </p>
          </div>
          <SignUpForm />
        </div>

        <p className="text-center mt-8 text-sm text-zinc-500 dark:text-zinc-400">
          Join thousands of productive users.
        </p>
      </div>
    </div>
  );
}
