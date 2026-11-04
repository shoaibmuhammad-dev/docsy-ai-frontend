import Link from "next/link";
import React from "react";
import { FiArrowRight, FiFileText } from "react-icons/fi";
import { Button } from "../ui/Button";

const Navbar = async ({
  demoHref,
  isAuthenticated,
}: {
  demoHref: string;
  isAuthenticated: Boolean;
}) => {
  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-xs border-b border-zinc-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-8">
        {/* Brand */}
        <Link
          href="/"
          className="flex items-center gap-2.5 text-zinc-900 font-semibold text-sm hover:opacity-85 transition-opacity whitespace-nowrap shrink-0"
        >
          <div className="w-7 h-7 rounded-lg bg-indigo-600 flex items-center justify-center text-white shadow-xs">
            <FiFileText className="w-3.5 h-3.5" />
          </div>
          <span className="font-bold tracking-tight">DocsyAI</span>
        </Link>

        {/* Nav links */}
        {/* <nav className="hidden md:flex items-center gap-6 text-xs font-medium text-zinc-600">
          <a
            href="#features"
            className="hover:text-zinc-900 transition-colors whitespace-nowrap shrink-0"
          >
            Features
          </a>
          <a
            href="#preview"
            className="hover:text-zinc-900 transition-colors whitespace-nowrap shrink-0"
          >
            Interactive Preview
          </a>
          <a
            href="#security"
            className="hover:text-zinc-900 transition-colors whitespace-nowrap shrink-0"
          >
            Privacy & Security
          </a>
          <Link
            href={demoHref}
            className="hover:text-zinc-900 transition-colors whitespace-nowrap shrink-0"
          >
            Live Demo
          </Link>
        </nav> */}

        {/* Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          {isAuthenticated ? (
            <Link href="/documents">
              <Button
                variant="primary"
                size="sm"
                rightIcon={<FiArrowRight className="w-3.5 h-3.5" />}
              >
                Go to Documents
              </Button>
            </Link>
          ) : (
            <div className="flex items-center gap-2">
              <Link href="/login">
                <Button variant="ghost" size="sm">
                  Sign in
                </Button>
              </Link>
              <Link href="/signup">
                <Button
                  variant="primary"
                  size="sm"
                  rightIcon={<FiArrowRight className="w-3.5 h-3.5" />}
                >
                  Get Started Free
                </Button>
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
