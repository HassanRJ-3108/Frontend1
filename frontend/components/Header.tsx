"use client";

import Link from "next/link";
import { useAuth } from "@/hooks/useAuth"
import { Button } from "@/components/ui/Button";

export function Header() {
  const { isAuthenticated, user, signOut, isLoading } = useAuth();

  // Don't render anything while loading to prevent flash
  if (isLoading) {
    return (
      <header className="fixed top-0 left-0 right-0 z-40 glass border-b border-purple-100/50 dark:border-purple-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="text-2xl font-black gradient-text tracking-tight">
              Todo App
            </Link>
          </div>
        </div>
      </header>
    );
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-40 glass border-b border-purple-100/50 dark:border-purple-900/50 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link
            href={isAuthenticated ? "/dashboard" : "/"}
            className="text-2xl font-black gradient-text tracking-tight hover:opacity-80 transition-opacity"
          >
            Todo App
          </Link>

          {/* Navigation */}
          <nav className="flex items-center gap-4">
            {isAuthenticated ? (
              <>
                <Link
                  href="/dashboard"
                  className="text-sm font-medium text-zinc-600 hover:text-purple-600 dark:text-zinc-400 dark:hover:text-purple-400 transition-colors"
                >
                  Dashboard
                </Link>
                <div className="hidden sm:flex items-center px-3 py-1 bg-purple-50 dark:bg-purple-900/30 rounded-full border border-purple-100 dark:border-purple-800">
                  <span className="w-2 h-2 rounded-full bg-green-500 mr-2 animate-pulse"></span>
                  <span className="text-xs font-medium text-zinc-600 dark:text-zinc-300">
                    {user?.email?.split('@')[0]}
                  </span>
                </div>
                <Button variant="ghost" size="sm" onClick={signOut}>
                  Sign Out
                </Button>
              </>
            ) : (
              <>
                <Link
                  href="/auth/signin"
                  className="text-sm font-medium text-zinc-600 hover:text-purple-600 dark:text-zinc-400 dark:hover:text-purple-400 transition-colors"
                >
                  Sign In
                </Link>
                <Link href="/auth/signup">
                  <Button variant="primary" size="sm" className="shadow-lg shadow-purple-500/20">
                    Get Started
                  </Button>
                </Link>
              </>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
}
