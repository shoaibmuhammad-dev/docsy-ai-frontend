import { Link } from "lucide-react";
import React from "react";
import { FiFileText } from "react-icons/fi";

const Footer = ({ demoHref }: { demoHref: string }) => {
  return (
    <footer className="mt-auto py-10 px-4 sm:px-6 bg-zinc-50 border-t border-zinc-200 text-xs text-zinc-500">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2 font-medium text-zinc-700">
          <div className="w-5 h-5 rounded-md bg-indigo-600 flex items-center justify-center text-white text-[10px]">
            <FiFileText className="w-3 h-3" />
          </div>
          <span>DocsyAI</span>
          <span className="text-zinc-400 font-normal">
            · Clean document intelligence
          </span>
        </div>

        {/* <div className="flex items-center gap-6">
          <Link href="/login" className="hover:text-zinc-900 transition-colors">
            Sign In
          </Link>
          <Link
            href="/signup"
            className="hover:text-zinc-900 transition-colors"
          >
            Register
          </Link>
          <Link
            href={demoHref}
            className="hover:text-zinc-900 transition-colors"
          >
            Live Demo
          </Link>
        </div> */}

        <div className="text-zinc-400">
          &copy; {new Date().getFullYear()} DocsyAI. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
