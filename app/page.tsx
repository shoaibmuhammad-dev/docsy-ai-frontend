import { hasValidSession } from "@/lib/session";
import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import StaticPreview from "@/components/sections/StaticPreview";
import Features from "@/components/sections/Features";
import Footer from "@/components/layout/Footer";

export const metadata = {
  title: "DocsyAI · Intelligent document analysis with page citations",
  description:
    "Upload PDFs and chat with an AI assistant with clickable citation markers, split-screen PDF reader, and real-time streaming.",
};

export default async function LandingPage() {
  const isAuthenticated = await hasValidSession();
  const primaryHref = isAuthenticated ? "/documents" : "/signup";
  const demoHref = isAuthenticated ? "/chats/chat-1" : "/login";

  return (
    <div className="min-h-screen flex flex-col bg-zinc-50 text-zinc-900">
      {/* Top Bar Contract: Brand, Nav links, Action */}
      <Navbar demoHref={demoHref} isAuthenticated={isAuthenticated} />

      {/* Hero Section */}
      <Hero primaryHref={primaryHref} demoHref={demoHref} />

      {/* Static Preview Section (Built from real UI components) */}
      <StaticPreview />

      {/* Feature Cards Section */}
      <Features />

      {/* Simple Footer */}
      <Footer demoHref={demoHref} />
    </div>
  );
}
